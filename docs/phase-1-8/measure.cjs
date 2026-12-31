const assert = require('node:assert/strict')
const { chromium } = require('playwright-core')

const profiles = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
}

// Count attached canvases only. A microtask marks the end of each synchronous render.
function instrument() {
  window.paints = { cls: 0 }
  for (const type of ['paint', 'largest-contentful-paint', 'layout-shift']) {
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (type === 'paint') window.paints[entry.name] = entry.startTime
        if (type === 'largest-contentful-paint') window.paints.lcp = entry.startTime
        if (type === 'layout-shift' && !entry.hadRecentInput) window.paints.cls += entry.value
      }
    }).observe({ type, buffered: true })
  }

  const gl = WebGL2RenderingContext.prototype
  for (const name of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) {
    const draw = gl[name]
    gl[name] = function (...args) {
      if (this.canvas.isConnected) {
        const stats = this.canvas.stats ??= { first: performance.now(), draws: 0, frames: 0 }
        stats.draws++
        if (!stats.pending) {
          stats.pending = true
          queueMicrotask(() => {
            stats.frames++
            stats.pending = false
          })
        }
      }
      return draw.apply(this, args)
    }
  }
}

function snapshot() {
  return {
    ...window.paints,
    now: performance.now(),
    ttfb: performance.getEntriesByType('navigation')[0].responseStart,
    canvases: [...document.querySelectorAll('canvas')].map((canvas) => canvas.stats),
  }
}

async function measure(browser, url, profile) {
  const page = await browser.newPage(profiles[profile])
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Network.enable')
  await cdp.send('Network.clearBrowserCache')
  if (profile === 'mobile') {
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
    await cdp.send('Network.emulateNetworkConditions', {
      offline: false, latency: 80, downloadThroughput: 1250000, uploadThroughput: 250000,
    })
  }

  const requests = new Map()
  cdp.on('Network.responseReceived', ({ requestId, response }) => {
    if (response.url.startsWith('http')) {
      requests.set(requestId, { url: new URL(response.url), status: response.status })
    }
  })
  cdp.on('Network.loadingFinished', ({ requestId, encodedDataLength }) => {
    const request = requests.get(requestId)
    if (request) request.bytes = encodedDataLength
  })
  const total = (rows, pattern = /./) => rows
    .filter(({ url }) => pattern.test(url.pathname))
    .reduce((sum, { bytes }) => sum + bytes, 0)

  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('requestfailed', (request) => errors.push(request.url()))
  await page.addInitScript(instrument)
  await page.goto(url)
  await page.waitForFunction(() => {
    const canvases = [...document.querySelectorAll('canvas')]
    return canvases.length >= (innerWidth >= 1024 ? 4 : 1) &&
      canvases.every((canvas) => canvas.stats?.frames >= 5)
  })
  await page.waitForTimeout(1000)
  const start = await page.evaluate(snapshot)
  await page.waitForTimeout(2000)
  const end = await page.evaluate(snapshot)
  const initial = [...requests.values()]
  const draws = end.canvases.reduce((n, canvas, i) => n + canvas.draws - start.canvases[i].draws, 0)
  const first = start.canvases.map((canvas) => Math.round(canvas.first))
  const active = start.canvases.length
  assert.ok(start.lcp > 0)
  assert.ok(initial.every((row) => Number.isFinite(row.bytes)))

  // Take a second transfer reading once every thumbnail has been in view.
  if (profile === 'mobile') {
    for (const y of [875, 10000]) {
      await page.evaluate((offset) => scrollTo(0, offset), y)
      await page.waitForFunction(() => {
        const canvases = [...document.querySelectorAll('canvas')]
        return canvases.length === 4 && canvases.every((canvas) =>
          canvas.getBoundingClientRect().top >= innerHeight || canvas.stats?.frames >= 5)
      })
    }
    await page.waitForTimeout(500)
  }
  const all = [...requests.values()]
  assert.ok(all.every((row) => Number.isFinite(row.bytes) && row.status < 400))
  assert.equal(all.filter(({ url }) => url.pathname.endsWith('.glb')).length, 4)
  await page.context().close()
  if (errors.length) console.error(url, [...new Set(errors)])
  return {
    ttfb_ms: Math.round(start.ttfb), fcp_ms: start['first-contentful-paint'], lcp_ms: start.lcp,
    cls: end.cls, requests: initial.length, bytes: total(initial), js_bytes: total(initial, /\.js$/),
    glb_bytes: total(initial, /\.glb$/), hdr_bytes: total(initial, /\.hdr$/),
    guard_first_ms: first[0], mechanics_first_ms: first[1], control_first_ms: first[2],
    pi_first_ms: first[3], draws_per_sec: Math.round(1000 * draws / (end.now - start.now)),
    initial_models: active, all_models_bytes: total(all), errors: errors.length,
  }
}

async function main() {
  const [current = 'http://127.0.0.1:3000/', original] = process.argv.slice(2)
  const targets = [['current', current]]
  if (original) targets.push(['original', original])
  const browser = await chromium.launch({ channel: 'chrome' })
  console.error('Chrome', browser.version())
  try {
    let header = true
    for (const profile of Object.keys(profiles)) {
      for (let run = 1; run <= 3; run++) {
        for (const [version, url] of targets) {
          const row = { version, profile, run, ...await measure(browser, url, profile) }
          if (header) console.log(Object.keys(row).join(','))
          header = false
          console.log(Object.values(row).join(','))
        }
        targets.reverse()
      }
    }
  } finally {
    await browser.close()
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
