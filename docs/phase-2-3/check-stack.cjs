const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");

async function check(browser, url, screenshots) {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(url);
  await page.getByRole("button", { name: "TECH STACK" }).click();
  const stack = page.getByRole("region", { name: "Tech stack" });
  await stack.waitFor();
  assert.equal(await stack.locator("li").count(), 44);
  assert.equal(await page.locator("canvas").count(), 0);

  for (const width of [320, 360, 390, 480, 600, 620, 621, 639, 640, 720, 768,
    820, 900, 1023, 1024, 1060, 1100, 1152, 1200, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const { overflow, cards, readable } = await stack.evaluate((root) => ({
      overflow: document.documentElement.scrollWidth > innerWidth,
      cards: Array.from(root.querySelectorAll("section"), (card) =>
        card.getBoundingClientRect().toJSON()),
      readable: Array.from(root.querySelectorAll("li, h3, p")).every((el) =>
        parseFloat(getComputedStyle(el).fontSize) >= 14 && el.scrollWidth <= el.clientWidth),
    }));
    assert(!overflow && readable, String(width));
    assert.equal(cards.length, 5);
    for (const [i, card] of cards.entries()) {
      assert(card.left >= 24 && card.right <= width - 24);
      if (i === 0) continue;
      const prev = cards[i - 1];
      if (width >= 1024 && i > 1) {
        assert(card.left > prev.right && card.top === prev.top);
      } else {
        assert(card.top > prev.bottom);
      }
    }
    if (screenshots && [390, 768, 1024, 1440].includes(width)) {
      await stack.screenshot({ path: screenshots + "/stack-" + width + ".png" });
    }
  }
  await page.getByRole("button", { name: "WORK" }).click();
  await page.locator("canvas").first().waitFor();
  assert.deepEqual(errors, []);
  console.log("Tech Stack passed at 20 widths and Work remounted.");
}

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    await check(browser, process.argv[2] || "http://localhost:3000", process.argv[3]);
  } finally {
    await browser.close();
  }
})();
