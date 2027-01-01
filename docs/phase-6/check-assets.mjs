import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";

const base = process.argv[2] || "http://localhost:3000";
const root = "public/portfolio-assets";
const html = await (await fetch(base)).text();
const files = await readdir(root, { recursive: true, withFileTypes: true });
let count = 0;
for (const file of files) {
  if (!file.isFile()) continue;
  const path = `${file.parentPath}/${file.name}`.slice("public".length);
  assert.match(path, /^\/portfolio-assets\/[0-9a-f]{16}\//);
  if (path.includes("/previews/") || path.includes("/portraits/profile-")) {
    assert(html.includes(path), `Missing from static HTML: ${path}`);
  }
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, path);
  const cache = response.headers.get("cache-control") || "";
  assert.match(cache, /max-age=31536000/, path);
  assert.match(cache, /immutable/, path);
  const original = path.split("/").slice(3).join("/");
  const source = await readFile(`public/${original}`);
  assert(source.equals(Buffer.from(await response.arrayBuffer())), path);
  count++;
}
assert(count > 0);
console.log(`Verified ${count} versioned files, cache headers and static preview URLs.`);
