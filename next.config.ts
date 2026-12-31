import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants";
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import {
  defaultPortrait,
  portraitSize,
  portraitUrl,
  universeOptions,
} from "./lib/portraits";

const nextConfig: NextConfig = {
  async headers() {
    return ["/venice_sunset_1k.hdr", "/draco/:file"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
    }));
  },
};

// Prebuild the same centered crop as object-cover for static hosts without an image server.
async function preparePortraits() {
  const { default: sharp } = await import("sharp");
  mkdirSync("public/portraits", { recursive: true });
  for (const { image } of [defaultPortrait, ...universeOptions]) {
    const input = join("public", image);
    const source = sharp(input);
    const { width, height, format } = await source.metadata();
    for (const density of [1, 2] as const) {
      const output = join("public", portraitUrl(image, density));
      if (format === "webp" && Math.max(width, height) <= portraitSize * density) {
        copyFileSync(input, output);
        continue;
      }
      const size = Math.min(portraitSize * density, width, height);
      await source.clone()
        .resize(size, size)
        .webp({ quality: density === 1 ? 88 : 80 })
        .toFile(output);
    }
  }
}

export default async function config(phase: string) {
  if (phase === PHASE_DEVELOPMENT_SERVER || phase === PHASE_PRODUCTION_BUILD) {
    await preparePortraits();

    // Serve the glTF decoder as static assets, including the non-WASM fallback.
    const source = "node_modules/three/examples/jsm/libs/draco/gltf";
    const destination = "public/draco";
    mkdirSync(destination, { recursive: true });
    for (const file of ["draco_decoder.wasm", "draco_wasm_wrapper.js", "draco_decoder.js"]) {
      copyFileSync(join(source, file), join(destination, file));
    }
  }
  return nextConfig;
}
