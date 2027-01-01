import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants";
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { portfolio } from "./lib/portfolio";
import {
  defaultPortrait,
  portraitSize,
  portraitUrl,
  universeOptions,
} from "./lib/portraits";

const nextConfig: NextConfig = {
  // Only the article media endpoint needs optimizer URLs with a revision query.
  images: { localPatterns: [{ pathname: "/media/*/*" }] },
  async headers() {
    return [{
      source: "/portfolio-assets/:hash([a-f0-9]{16})/:path*",
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    }];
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

const decoderFiles = ["draco_decoder.wasm", "draco_wasm_wrapper.js", "draco_decoder.js"];

function versionAssets() {
  const root = "public/portfolio-assets";
  rmSync(root, { recursive: true, force: true });
  const versions: Record<string, string> = {};
  function publish(path: string, files = [path]) {
    const hash = createHash("sha256");
    for (const file of files) hash.update(readFileSync(join("public", file)));
    const version = hash.digest("hex").slice(0, 16);
    versions[path] = version;
    for (const file of files) {
      const target = join(root, version, file);
      mkdirSync(dirname(target), { recursive: true });
      copyFileSync(join("public", file), target);
    }
  }

  // DRACOLoader resolves its wrapper and binaries relative to one directory.
  publish("/draco/", decoderFiles.map(file => `/draco/${file}`));
  publish("/venice_sunset_1k.hdr");
  for (const { model } of portfolio) {
    publish(`/${model}.glb`);
    publish(`/previews/${model}.png`);
  }
  for (const { image } of [defaultPortrait, ...universeOptions]) {
    publish(portraitUrl(image, 1));
    publish(portraitUrl(image, 2));
  }
  return versions;
}

export default async function config(phase: string) {
  if (phase === PHASE_DEVELOPMENT_SERVER || phase === PHASE_PRODUCTION_BUILD) {
    await preparePortraits();

    // Serve the glTF decoder as static assets, including the non-WASM fallback.
    const source = "node_modules/three/examples/jsm/libs/draco/gltf";
    const destination = "public/draco";
    mkdirSync(destination, { recursive: true });
    for (const file of decoderFiles) {
      copyFileSync(join(source, file), join(destination, file));
    }
  }
  if (phase === PHASE_PRODUCTION_BUILD) {
    return { ...nextConfig, env: { PORTFOLIO_ASSET_VERSIONS: JSON.stringify(versionAssets()) } };
  }
  return nextConfig;
}
