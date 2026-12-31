"use client";

import { memo } from "react";
import ProjectCanvas from "./ProjectCanvas";

export default function ProjectDCanvas({ model, ...canvasProps }) {
  return (
    <ProjectCanvas {...canvasProps} environmentIntensity={1.2}>
      <Model model={model} />
    </ProjectCanvas>
  );
}

const Model = memo(function Model({ model }) {
  const { nodes, materials } = model;

  return (
    <group scale={2.6} position={[0, -0.3, 0]} dispose={null}>
      <group scale={0.001}>
        <group scale={10}>
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Mat_02_mat_02_0001.geometry}
            material={materials['mat_02.001']}
            position={[0, -46.199, -3.64]}
          />
        </group>
      </group>
      <group position={[0, 0, 0.37]} rotation={[-Math.PI / 2, 0, 0]} scale={0.004}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Object_2001.geometry}
          material={materials['Scene_-_Root.001']}
          position={[-2.864, 8.9, 39.571]}
          rotation={[-Math.PI, 1.566, -Math.PI]}
        />
      </group>
      <group position={[0, -0.151, -0.08]} rotation={[-Math.PI / 2, 0, 0]} scale={0.004}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Object_2002.geometry}
          material={materials['Scene_-_Root.002']}
          position={[11.424, 8.9, 39.571]}
          rotation={[-Math.PI, 1.566, -Math.PI]}
        />
      </group>
      <group position={[0.16, -0.18, 0.287]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes['crash_guard_single_mesh_revamped_del-1'].geometry}
          material={materials.mattesteel}
          position={[-0.127, 0.138, -0.039]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes['slider(acetal)-1'].geometry}
          material={materials.blackmediumglossplastic}
          position={[0.114, 0.138, -0.039]}
          rotation={[0.209, 0, 0]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes['slider_fastener-1'].geometry}
          material={materials.polishedsteel}
          position={[0.156, 0.138, -0.039]}
          rotation={[0, 0, -Math.PI / 2]}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes['bike_chassis-1'].geometry}
        material={materials.defaultplastic}
        position={[0.004, -0.482, 0.823]}
      />
    </group>
  );
});
