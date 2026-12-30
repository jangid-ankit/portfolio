import { useLayoutEffect, type RefObject } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

type Part = THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;

// These CAD exports use plain, double-sided materials that differ only in color.
// Leave outlines, transparent surfaces and textured parts on their own meshes.
function isSolidPart(node: THREE.Object3D): node is Part {
  if (!(node instanceof THREE.Mesh) || node.children.length) return false;
  const { geometry, material } = node;
  return (
    node.castShadow &&
    node.receiveShadow &&
    geometry.index !== null &&
    !!geometry.attributes.normal &&
    material.type === "MeshStandardMaterial" &&
    material.side === THREE.DoubleSide &&
    !material.transparent &&
    !material.vertexColors &&
    !Object.values(material).some((value) => value instanceof THREE.Texture) &&
    material.emissive.getHex() === 0 &&
    material.metalness === 0 &&
    material.roughness === 1
  );
}

function combine(parts: Part[], parent: THREE.Object3D) {
  const inverse = parent.matrixWorld.clone().invert();
  const geometries = parts.map(({ geometry, material, matrixWorld }) => {
    // useGLTF caches the source buffers. Transform only the copies.
    const part = new THREE.BufferGeometry();
    part.setIndex(geometry.index);
    part.setAttribute("position", geometry.attributes.position.clone());
    part.setAttribute("normal", geometry.attributes.normal.clone());
    part.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse, matrixWorld));

    const colors = new Float32Array(3 * geometry.attributes.position.count);
    for (let i = 0; i < colors.length; i += 3) material.color.toArray(colors, i);
    part.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return part;
  });

  return mergeGeometries(geometries);
}

export function useBatchedParts(
  root: RefObject<THREE.Group | null>,
  animations: THREE.AnimationClip[],
) {
  useLayoutEffect(() => {
    const model = root.current;
    if (!model) return;

    // A moving assembly can share one draw, but must stay under its animation target.
    const moving = new Set(
      animations.flatMap((clip) =>
        clip.tracks.map((track) => THREE.PropertyBinding.parseTrackName(track.name).nodeName),
      ),
    );
    const batches = new Map<THREE.Object3D, Part[]>();
    model.updateWorldMatrix(true, true);
    model.traverseVisible((node) => {
      if (!isSolidPart(node) || moving.has(node.name)) return;
      let parent = node.parent;
      while (parent && parent !== model && !moving.has(parent.name)) {
        parent = parent.parent;
      }
      if (!parent) return;
      const parts = batches.get(parent);
      if (parts) parts.push(node);
      else batches.set(parent, [node]);
    });

    const material = new THREE.MeshStandardMaterial({
      side: THREE.DoubleSide,
      vertexColors: true,
    });
    const merged: THREE.Mesh[] = [];
    for (const [parent, parts] of batches) {
      if (parts.length < 2) continue;
      const geometry = combine(parts, parent);
      if (!geometry) continue;
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = mesh.receiveShadow = true;
      parent.add(mesh);
      merged.push(mesh);
      for (const part of parts) part.visible = false;
    }

    return () => {
      for (const mesh of merged) {
        mesh.removeFromParent();
        mesh.geometry.dispose();
      }
      material.dispose();
      for (const parts of batches.values()) {
        for (const part of parts) part.visible = true;
      }
    };
  }, [root, animations]);
}
