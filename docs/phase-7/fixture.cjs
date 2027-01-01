// Preload only for a local production test. Use a separate database ID from
// other fixtures because the Next Data Cache persists across server restarts.
const fs = require('node:fs');
const originalFetch = globalThis.fetch;
const file = (id, ext) => ({
  id, type: 'image', last_edited_time: 'v1',
  image: { type: 'file', caption: [], file: {
    url: `https://prod-files-secure.s3.us-west-2.amazonaws.com/sample.${ext}?signature=temporary`,
    expiry_time: new Date(Date.now() + 3600000).toISOString(),
  } },
});
let fail = true;
globalThis.fetch = async (input, options) => {
  const url = new URL(input.url || input);
  if (url.hostname === 'prod-files-secure.s3.us-west-2.amazonaws.com') {
    const png = fs.readFileSync("public/previews/pi.png");
    if (new Headers(options?.headers || input.headers).has("range")) {
      return new Response(png.subarray(0, 4096), { status: 206 });
    }
    return new Response(png, { headers: { 'Content-Type': 'image/png' } });
  }
  if (url.hostname !== 'api.notion.com') return originalFetch(input, options);
  const index = url.pathname.endsWith('/query');
  if (!index && url.pathname.includes('/retry/') && fail) {
    fail = false;
    throw new Error('fixture block failure');
  }
  if (!index) await new Promise(resolve => setTimeout(resolve, 150));
  const results = index ? ['sample', 'retry'].map(id => ({
    id, properties: {Name: { title: [{ plain_text: id, text: { content: id }, annotations: {} }] }},
  })) : [file('still', 'png'), file('animation', 'gif'),
    { id: 'youtube', type: 'embed', embed: {url: 'https://www.youtube.com/watch?v=sample'} }];
  return Response.json({object:'list', results, next_cursor:null, has_more:false});
};
