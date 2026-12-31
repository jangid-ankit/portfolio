import assert from "node:assert/strict";
import sharp from "sharp";

const base = process.argv[2] || "http://localhost:3000";
const origin = process.argv[3] || "https://portfolio.example";
const request = path => fetch(base + path, { headers: { "User-Agent": "Twitterbot" } });
const read = async path => (await request(path)).text();

assert((await read("/robots.txt")).includes("Sitemap: " + origin + "/sitemap.xml"));
const sitemap = await read("/sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert.equal(new Set(urls).size, 5);
const titles = new Set();
const descriptions = new Set();
for (const url of urls) {
  assert.equal(new URL(url).origin, origin);
  const path = new URL(url).pathname;
  const head = (await read(path)).split("</head>")[0];
  const image = origin + "/share/" + (path.split("/").pop() || "home");
  assert.equal(new URL(head.match(/rel="canonical" href="([^"]+)"/)[1]).href, url);
  assert.equal(new URL(head.match(/property="og:url" content="([^"]+)"/)[1]).href, url);
  for (const fragment of [
    'property="og:image" content="' + image + '"',
    'name="twitter:image" content="' + image + '"',
    'name="twitter:card" content="summary_large_image"',
  ]) assert(head.includes(fragment), path + " missing " + fragment);
  assert(!head.includes("noindex"));
  titles.add(head.match(/<title>(.+?)<\/title>/)[1]);
  descriptions.add(head.match(/name="description" content="([^"]+)"/)[1]);
  const response = await request(new URL(image).pathname);
  assert.equal(response.status, 200);
  const { width, height, format } = await sharp(await response.arrayBuffer()).metadata();
  assert.deepEqual([width, height, format], [1200, 630, "png"]);
}
assert.equal(titles.size, 5);
assert.equal(descriptions.size, 5);
assert.match(await read("/work/not-a-project"), /name="robots" content="noindex/);
console.log("Five pages, social cards, sitemap, robots and missing project passed.");
