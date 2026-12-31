const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({channel: "chrome"});
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const base = process.argv[2] || "http://localhost:3000";
    await page.goto(base + "/work/raspberry-pi-cooling-case");
    await page.locator(".mermaid svg").waitFor({timeout: 8000});
    assert.equal(await page.locator("h1").count(), 1);
    assert.equal(await page.locator("ol").count(), 1);
    assert.equal(await page.locator("ol li").count(), 3);
    assert.equal(await page.locator("ul li").count(), 2);
    assert.equal(await page.locator("blockquote").innerText(), "Keep the workload the same across runs.");
    assert.equal(await page.locator("p .katex").count(), 1);
    const links = page.getByRole("link", {name: "Back to work"});
    assert.equal(await links.count(), 2);
    for (const width of [320, 360, 390, 640, 768, 1024, 1440]) {
      await page.setViewportSize({width, height:900});
      assert(await links.first().isVisible());
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      assert((await page.locator("article").boundingBox()).width <= 672);
      if (process.argv[3] && [390, 1440].includes(width)) {
        await page.screenshot({path: process.argv[3] + "/article-" + width + ".png"});
      }
    }
    await links.last().click();
    await page.getByRole("list", {name: "Projects"}).waitFor();
    await page.goto(base + "/work/unknown");
    await page.getByText("Project not found").waitFor();
    assert.deepEqual(errors, []);
    console.log("Article layout, content, navigation and missing project passed.");
  } finally {
    await browser.close();
  }
})();
