// Local sample content for the production server. No live Notion access.
const originalFetch = globalThis.fetch;
const text = (content, annotations = {}) => ({
  type: "text", text: { content }, plain_text: content, annotations,
});
const block = (type, content, props = {}) => ({
  type, [type]: { rich_text: [text(content)], ...props },
});
const blocks = [
  block("paragraph", "A small enclosure has to do two jobs. It needs to keep the board cool and leave enough room to reach every connector."),
  block("heading_1", "Testing the airflow"),
  block("paragraph", "Start with an open board to get a baseline. Then repeat the same workload with the cover in place."),
  block("numbered_list_item", "Measure the room temperature."),
  block("numbered_list_item", "Record the board temperature at idle."),
  block("numbered_list_item", "Run the workload and record the peak."),
  block("quote", "", { rich_text: [text("Keep the "), text("workload", {bold: true}), text(" the same across runs.")] }),
  block("heading_2", "Comparing runs"),
  block("paragraph", "", { rich_text: [text("Compare "), text("delta", {code:true}), text(" across both setups where "), {type:"equation", equation:{expression:"t > 0"}}, text(".")] }),
  block("code", "const delta = Math.max(...samples.map(sample => sample.temperature)) - ambientTemperature;", {language:"javascript"}),
  block("bulleted_list_item", "Open board"),
  block("bulleted_list_item", "Enclosed board"),
  block("equation", "", {expression: "T_{max} - T_{ambient} = " + "x + ".repeat(24) + "y"}),
  block("paragraph", "", { rich_text: [{ ...text("link"), text: {content:"https://example.org/" + "x".repeat(110), link:{url:"https://example.org/"}} }] }),
  block("code", "flowchart LR; A[Sensor] --> B[Logger];", {language:"mermaid"}),
];
globalThis.fetch = async (input, options) => {
  const url = new URL(input.url || input);
  if (url.hostname !== "api.notion.com") return originalFetch(input, options);
  const results = url.pathname.endsWith("/query")
    ? [{
        id: "sample",
        properties: {
          Name: {title: [text("Raspberry Pi Cooling Case")]},
          Executed: {date: {start: "2026-05-01"}},
        },
        last_edited_time: "2026-06-06",
      }]
    : blocks.map((item, id) => ({...item, id: String(id)}));
  return Response.json({object:"list", results, next_cursor:null, has_more:false});
};
