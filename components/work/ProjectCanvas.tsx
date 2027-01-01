"use client";

import { PresentationControls } from "@react-three/drei";
import { buildGraph, Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, type ReactNode } from "react";
import { EquirectangularReflectionMapping, type Group, type Texture } from "three";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";
import { decoderPath, environmentFile } from "../../lib/assets";

// Share one decoder pool across the four Draco-compressed models.
const decoder = new DRACOLoader().setDecoderPath(decoderPath);
const loader = new GLTFLoader().setDRACOLoader(decoder);

// The renderer is imported on demand. Share one HDR across the visible cards.
const lighting = new RGBELoader()
  .loadAsync(environmentFile)
  .then((texture) => {
    texture.mapping = EquirectangularReflectionMapping;
    return texture;
  })
  .catch(() => null);

export async function loadProject(modelUrl: string) {
  const [gltf, environment] = await Promise.all([loader.loadAsync(modelUrl), lighting]);
  const model = { ...buildGraph(gltf.scene), animations: gltf.animations };
  return { model, environment };
}

function RotatingModel({ children, onFirstFrame }: {
  children: ReactNode;
  onFirstFrame: () => void;
}) {
  const frame = useRef<number | null>(null);
  useEffect(() => () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
  }, []);
  const group = useRef<Group>(null);
  useFrame(() => {
    // Fiber draws after useFrame callbacks. Keep the still until the next paint.
    if (frame.current === null) frame.current = requestAnimationFrame(onFirstFrame);
    if (group.current) group.current.rotation.y += 0.001;
  });
  return <group ref={group}>{children}</group>;
}

type ProjectCanvasProps = {
  children: ReactNode;
  visible: boolean;
  eventSource: HTMLDivElement;
  onFirstFrame: () => void;
  environment: Texture | null;
  environmentIntensity?: number;
  yaw?: number;
  polar?: [number, number];
};

export default function ProjectCanvas({
  children,
  visible,
  eventSource,
  onFirstFrame,
  environment,
  environmentIntensity = 0.6,
  yaw = Math.PI / 4,
  polar = [-Math.PI / 3, Math.PI / 3],
}: ProjectCanvasProps) {
  return (
    <Canvas
      frameloop={visible ? "always" : "never"}
      shadows
      camera={{ position: [0, -2, 8], fov: 25 }}
      scene={{ environment, environmentIntensity }}
      eventSource={eventSource}
      style={{ touchAction: "none", pointerEvents: "auto" }}
    >
      {!environment && <ambientLight intensity={1.5} />}
      <spotLight
        position={[10, 10, 10]}
        angle={0.15}
        penumbra={1}
        shadow-mapSize={2048}
        castShadow
      />
      <PresentationControls
        global
        snap
        rotation={[Math.atan(1 / Math.sqrt(2)), yaw, 0]}
        polar={polar}
        azimuth={[-Math.PI / 1.4, Math.PI / 2]}
      >
        <RotatingModel onFirstFrame={onFirstFrame}>{children}</RotatingModel>
      </PresentationControls>
    </Canvas>
  );
}
