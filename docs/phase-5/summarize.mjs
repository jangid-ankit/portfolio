// Input is the fixed, unquoted CSV emitted by ../phase-1-8/measure.cjs.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const input = process.argv[2] || new URL("./runs.csv", import.meta.url);
const [header, ...lines] = readFileSync(input, "utf8").trim().split(/\r?\n/);
const fields = header.split(",");
const runs = lines.map(line => {
  const values = line.split(",");
  assert.equal(values.length, fields.length);
  const row = Object.fromEntries(fields.map((name, i) => [name, values[i]]));
  // Find the first model within each run before taking the median across runs.
  const draws = fields.filter(key => key.endsWith("_first_ms") && row[key]).map(key => Number(row[key]));
  assert.equal(draws.length, Number(row.initial_models));
  return { ...row, first: Math.min(...draws) };
});

const metrics = [
  ["Initial transfer (MB)", "bytes", 1e6, 2],
  ["After scrolling (MB)", "all_models_bytes", 1e6, 2],
  ["Initial JS (KB)", "js_bytes", 1e3, 1],
  ["Initial requests", "requests"],
  ["FCP (ms)", "fcp_ms"],
  ["LCP (ms)", "lcp_ms"],
  ["CLS", "cls", 1, 3],
  ["First model draw (ms)", "first"],
  ["Crash guard draw (ms)", "guard_first_ms"],
  ["Initially drawing models", "initial_models"],
  ["WebGL draw calls/s", "draws_per_sec"],
];

const columns = [];
for (const profile of ["desktop", "mobile"]) {
  for (const version of ["original", "current"]) {
    const samples = runs.filter(row => row.profile === profile && row.version === version);
    assert.deepEqual(samples.map(row => Number(row.run)).sort(), [1, 2, 3], profile + " " + version);
    columns.push(samples);
  }
}

console.log("| Median | Original desktop | Final desktop | Original phone | Final phone |");
console.log("| --- | ---: | ---: | ---: | ---: |");
for (const [label, key, scale = 1, decimals = 0] of metrics) {
  const cells = columns.map(samples => {
    const values = samples.map(row => Number(row[key]));
    assert(values.every(Number.isFinite), key);
    const median = values.sort((a, b) => a - b)[1];
    return (median / scale).toFixed(decimals);
  });
  console.log("| " + [label, ...cells].join(" | ") + " |");
}
