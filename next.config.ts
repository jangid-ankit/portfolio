import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants";
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const nextConfig: NextConfig = {
  async headers() {
    return ["/venice_sunset_1k.hdr", "/draco/:file"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
    }));
  },
};

export default function config(phase: string) {
  // Serve the glTF decoder as static assets, including the non-WASM fallback.
  if (phase === PHASE_DEVELOPMENT_SERVER || phase === PHASE_PRODUCTION_BUILD) {
    const source = "node_modules/three/examples/jsm/libs/draco/gltf";
    const destination = "public/draco";
    mkdirSync(destination, { recursive: true });
    for (const file of ["draco_decoder.wasm", "draco_wasm_wrapper.js", "draco_decoder.js"]) {
      copyFileSync(join(source, file), join(destination, file));
    }
  }
  return nextConfig;
}
