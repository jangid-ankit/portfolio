// Local production test only. Simulate the Notion database with public project titles.
const titles = [
  "Engineering a Safer Crash Guard",
  "Smart Planter Mechanics and Fog System",
  "Smart Planter Control System",
  "Raspberry Pi 4 Enclosure",
];
const originalFetch = globalThis.fetch;
globalThis.fetch = async (input, options) => {
  const url = new URL(input.url || input);
  if (url.hostname !== "api.notion.com") return originalFetch(input, options);
  const results = url.pathname.endsWith("/query") ? titles.map((title, index) => ({
    id: String(index),
    properties: {
      Name: { title: [{ plain_text: title, text: { content: title }, annotations: {} }] },
    },
    last_edited_time: "2026-05-01T00:00:00Z",
  })) : [];
  return Response.json({ object: "list", results, next_cursor: null, has_more: false });
};
