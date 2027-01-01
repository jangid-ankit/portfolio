// Next embeds the build manifest in both the prerendered page and client bundles.
// Development uses the original paths so edits are visible without rebuilding.
const versions: Record<string, string> = JSON.parse(process.env.PORTFOLIO_ASSET_VERSIONS || "{}");

export function assetUrl(path: string) {
  return versions[path] ? `/portfolio-assets/${versions[path]}${path}` : path;
}

export const decoderPath = assetUrl("/draco/");
export const environmentFile = assetUrl("/venice_sunset_1k.hdr");
