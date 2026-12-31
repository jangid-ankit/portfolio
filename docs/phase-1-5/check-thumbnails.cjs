const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");

const url = process.argv[2] || "http://localhost:3000/";

async function check(browser, scenario, expectedLive, blocked) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  const requests = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("request", (request) => requests.push(new URL(request.url()).pathname));

  await page.addInitScript((disabled) => {
    if (disabled) {
      const getContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        return type.startsWith("webgl") ? null : getContext.call(this, type, ...args);
      };
      return;
    }
    const gl = WebGL2RenderingContext.prototype;
    const draw = gl.drawElements;
    gl.drawElements = function (...args) {
      this.canvas.draws = (this.canvas.draws || 0) + 1;
      return draw.apply(this, args);
    };
  }, scenario === "WebGL disabled");

  if (blocked) {
    await page.route(blocked, (route) => route.fulfill({ status: 404, body: "" }));
  }

  await page.goto(url);
  await page.waitForFunction((live) => {
    const previews = [...document.querySelectorAll('img[src^="/previews/"]')];
    const canvases = [...document.querySelectorAll("canvas")];
    return (
      previews.length === 4 - live &&
      previews.every((img) => img.naturalWidth === 320) &&
      canvases.length === live &&
      canvases.every((canvas) => canvas.draws > 0)
    );
  }, expectedLive);

  // Confirm that every surviving canvas continues submitting frames.
  const counts = await page.locator("canvas").evaluateAll((els) => els.map((el) => el.draws));
  await page.waitForFunction((before) => {
    const canvases = [...document.querySelectorAll("canvas")];
    return before.every((count, i) => canvases[i]?.draws > count);
  }, counts);

  assert.equal(await page.locator('a[href^="/work/"]').count(), 4);
  assert.equal(requests.filter((path) => path.startsWith("/previews/")).length, 4 - expectedLive);
  if (scenario === "WebGL disabled") {
    assert(!requests.some((path) => /\.glb$|\.hdr$|^\/draco\//.test(path)));
  }
  if (scenario === "missing model") {
    assert(requests.includes("/previews/mini_cs.png"));
  }
  assert.deepEqual(errors, []);
  console.log("Passed", scenario);
  await page.close();
}

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    await check(browser, "normal", 4);
    await check(browser, "missing model", 3, "**/mini_cs.glb");
    await check(browser, "missing lighting", 4, "**/*.hdr");
    await check(browser, "missing decoder", 0, "**/*.wasm");
    await check(browser, "WebGL disabled", 0);
  } finally {
    await browser.close();
  }
})();
