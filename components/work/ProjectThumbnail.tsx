"use client";

import {
  Component,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
import { preload } from "react-dom";
import type { loadProject } from "./ProjectCanvas";

export const environmentFile = "/venice_sunset_1k.hdr";

type Assets = Awaited<ReturnType<typeof loadProject>>;
type SceneComponent = ComponentType<
  Assets & { visible: boolean; eventSource: HTMLDivElement; onFirstFrame: () => void }
>;
type Scene = { Component: SceneComponent; assets: Assets };
type MountedScene = Scene & { target: HTMLDivElement };

// Fiber creates the renderer asynchronously, outside React's error boundaries.
let webGLAvailable: boolean | undefined;
function supportsWebGL() {
  if (webGLAvailable === undefined) {
    const context = document.createElement("canvas").getContext("webgl2");
    webGLAvailable = !!context;
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return webGLAvailable;
}

class ThumbnailBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function createThumbnail(
  modelUrl: string,
  load: () => Promise<{ default: SceneComponent }>,
) {
  async function loadScene() {
    const [{ default: Component }, assets] = await Promise.all([
      load(),
      import("./ProjectCanvas").then(({ loadProject }) => loadProject(modelUrl)),
    ]);
    return { Component, assets };
  }

  // Keep decoded assets across tab switches. Retry failed loads on remount.
  let cached: Promise<Scene> | undefined;
  function prepare() {
    cached ??= loadScene().catch((error) => {
      cached = undefined;
      throw error;
    });
    return cached;
  }

  // biome-ignore lint/correctness/noComponentHookFactories: Called once per model at module scope to share decoded assets.
  return function Thumbnail({ animate }: { animate: boolean | null }) {
    if (!animate) return <Preview modelUrl={modelUrl} />;
    return <ProjectThumbnail modelUrl={modelUrl} prepare={prepare} />;
  };
}

function ProjectThumbnail({
  modelUrl,
  prepare,
}: {
  modelUrl: string;
  prepare: () => Promise<Scene>;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState<MountedScene | "failed">();
  const [drawn, setDrawn] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = container.current;
    if (!element) return;

    const mountScene = () => {
      if (!supportsWebGL()) {
        setScene("failed");
        return;
      }
      // Fetch the assets alongside the lazy renderer, without importing Three.js here.
      const options = { as: "fetch", crossOrigin: "anonymous" } as const;
      preload(modelUrl, options);
      preload(environmentFile, options);
      if (typeof WebAssembly === "object") {
        preload("/draco/draco_wasm_wrapper.js", options);
        preload("/draco/draco_decoder.wasm", options);
      }
      // Give Fiber a concrete event target even if the tab changes during setup.
      prepare().then(
        (ready) => setScene({ ...ready, target: element }),
        () => setScene("failed"),
      );
    };

    if (typeof IntersectionObserver === "undefined") {
      mountScene();
      setVisible(true);
      return;
    }

    // Load one thumbnail height ahead. Keep the scene and its rotation on exit.
    const near = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          mountScene();
          near.disconnect();
        }
      },
      { rootMargin: "240px 0px" },
    );
    const visibility = new IntersectionObserver((entries) => {
      setVisible(entries[entries.length - 1].isIntersecting);
    });

    near.observe(element);
    visibility.observe(element);
    return () => {
      near.disconnect();
      visibility.disconnect();
    };
  }, [modelUrl, prepare]);

  const preview = <Preview modelUrl={modelUrl} />;

  return (
    <div ref={container} className="relative h-full w-full bg-[#EBEBEB]">
      <ThumbnailBoundary fallback={preview}>
        {!drawn && preview}
        {scene && scene !== "failed" && (
          <scene.Component
            {...scene.assets}
            visible={visible}
            eventSource={scene.target}
            onFirstFrame={() => setDrawn(true)}
          />
        )}
      </ThumbnailBoundary>
    </div>
  );
}

function Preview({ modelUrl }: { modelUrl: string }) {
  return (
    <img
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      loading="lazy"
      src={`/previews${modelUrl.replace(/\.glb$/, ".png")}`}
      width={320}
      height={240}
      alt=""
    />
  );
}
