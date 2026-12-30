"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";

export default function ProjectCanvas({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = container.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      setMounted(true);
      setVisible(true);
      return;
    }

    // Load one thumbnail height ahead. Keep the scene and its rotation on exit.
    const preload = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMounted(true);
          preload.disconnect();
        }
      },
      { rootMargin: "240px 0px" },
    );
    const visibility = new IntersectionObserver((entries) => {
      setVisible(entries[entries.length - 1].isIntersecting);
    });

    preload.observe(element);
    visibility.observe(element);
    return () => {
      preload.disconnect();
      visibility.disconnect();
    };
  }, []);

  return (
    <div ref={container} className="h-full w-full bg-[#EBEBEB]">
      {mounted && (
        <Canvas
          frameloop={visible ? "always" : "never"}
          shadows
          camera={{ position: [0, -2, 8], fov: 25 }}
          style={{ touchAction: "none" }}
        >
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      )}
    </div>
  );
}
