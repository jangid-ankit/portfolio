"use client";

import { Edges, useAnimations } from "@react-three/drei";
import { memo, useEffect, useRef } from "react";
import ProjectCanvas from "./ProjectCanvas";
import { useBatchedParts } from "./useBatchedParts";

export default function ProjectCCanvas({ model, ...canvasProps }) {
  return (
    <ProjectCanvas {...canvasProps}>
      <Model model={model} />
    </ProjectCanvas>
  );
}

const Model = memo(function Model({ model }) {
  const group = useRef(null);
  const { nodes, materials, animations } = model;
  const { actions } = useAnimations(animations, group);
  useBatchedParts(group, animations);

  useEffect(() => {
    // Play all available animations
    if (actions) {
      Object.values(actions).forEach((action) => {
        action.reset().play();
      });
    }
  }, [actions]);

  const translucentMaterial1 =
    materials["0.101961_0.101961_0.101961_0.000000_0.000000"].clone();
  translucentMaterial1.transparent = true;
  translucentMaterial1.opacity = 0.6;

  return (
    <group ref={group} scale={18} position={[0, -0.8, 0]} dispose={null}>
      <group name="Scene">
        <group name="base" position={[0, 0.014, 0]} rotation={[-3.14, 0, 0]}>
          <mesh
            name="mesh24_mesh"
            castShadow
            receiveShadow
            geometry={nodes.mesh24_mesh.geometry}
            material={translucentMaterial1}
            showEdges={true}
          />
          <mesh
            name="mesh24_mesh_1"
            castShadow
            receiveShadow
            geometry={nodes.mesh24_mesh_1.geometry}
            material={materials["1.000000_1.000000_1.000000_0.000000_0.000000"]}
          >
            <Edges scale={1} color="black" threshold={15} lineWidth={1} />
          </mesh>
        </group>
        <group name="motor_house" position={[0.014, 0.075, -0.004]}>
          <mesh
            name="mesh267_mesh_3"
            castShadow
            receiveShadow
            geometry={nodes.mesh267_mesh_3.geometry}
            material={materials["0.101961_0.101961_0.101961_0.000000_0.000000"]}
          />
        </group>
        <mesh
          name="top"
          castShadow
          receiveShadow
          geometry={nodes.top.geometry}
          material={translucentMaterial1}
          position={[0, 0.118, 0]}
        >
          <Edges scale={1} color="black" threshold={15} lineWidth={1} />
        </mesh>
        <group name="fan_blade" position={[0.014, 0.075, -0.004]}>
          <mesh
            name="mesh3480_mesh"
            castShadow
            receiveShadow
            geometry={nodes.mesh3480_mesh.geometry}
            material={materials["0.796078_0.823529_0.937255_0.000000_0.000000"]}
          />
        </group>
        <group
          name="pi_4"
          position={[0, 0.046, 0]}
          rotation={[Math.PI, -0.001, Math.PI]}
        >
          <group name="254_mm_DUPONT_MALE_PIN_HEADER,_IO,_2X20,_RPi4ModelB_<1>">
            <group
              name="occurrence_of_254_mm_DUPONT_MALE_PIN_HEADER,_IO,_2X20,_RPi012"
              position={[-0.01, 0.001, -0.024]}
            >
              <mesh
                name="254_mm_DUPONT_MALE_PIN_HEADER,_IO,_2X20,_RPi4ModelB013"
                castShadow
                receiveShadow
                geometry={
                  nodes[
                    "254_mm_DUPONT_MALE_PIN_HEADER,_IO,_2X20,_RPi4ModelB013"
                  ].geometry
                }
                material={
                  materials["0.250980_0.250980_0.250980_0.000000_0.001"]
                }
              />
            </group>
          </group>

          <group name="Broadcom_BCM2711B0_CPU,_RPi4ModelB_<1>">
            <group
              name="occurrence_of_Broadcom_BCM2711B0_CPU,_RPi4ModelB"
              position={[-0.013, 0.001, -0.004]}
            >
              <mesh
                name="Broadcom_BCM2711B0_CPU,_RPi4ModelB"
                castShadow
                receiveShadow
                geometry={nodes["Broadcom_BCM2711B0_CPU,_RPi4ModelB"].geometry}
                material={
                  materials["0.901961_0.901961_0.901961_0.000000_0.001"]
                }
              />
            </group>
            <group
              name="occurrence_of_Broadcom_BCM2711B0_CPU,_RPi4ModelB001"
              position={[-0.013, 0.001, -0.004]}
            />
          </group>

          <group name="Microphone_Plug,_RPi4ModelB_<1>">
            <group
              name="occurrence_of_Microphone_Plug,_RPi4ModelB002"
              position={[0.011, 0.001, 0.022]}
            >
              <mesh
                name="Microphone_Plug,_RPi4ModelB002"
                castShadow
                receiveShadow
                geometry={nodes["Microphone_Plug,_RPi4ModelB002"].geometry}
                material={translucentMaterial1}
              />
            </group>
          </group>
          <group
            name="occurrence_of_2X_USB20_PORTS,_RPi4ModelB"
            position={[0.037, 0.001, 0.019]}
          >
            <group name="2X_USB20_PORTS,_RPi4ModelB">
              <mesh
                name="mesh694_mesh001"
                castShadow
                receiveShadow
                geometry={nodes.mesh694_mesh001.geometry}
                material={
                  materials["0.901961_0.901961_0.901961_0.000000_0.001"]
                }
              />
              <mesh
                name="mesh694_mesh001_1"
                castShadow
                receiveShadow
                geometry={nodes.mesh694_mesh001_1.geometry}
                material={
                  materials["0.501961_0.501961_0.501961_0.000000_0.002"]
                }
              />
              <mesh
                name="mesh694_mesh001_2"
                castShadow
                receiveShadow
                geometry={nodes.mesh694_mesh001_2.geometry}
                material={
                  materials["1.000000_0.807843_0.501961_0.000000_0.001"]
                }
              />
            </group>
          </group>
          <group
            name="occurrence_of_2X_USB30_PORTS,_RPi4ModelB"
            position={[0.037, 0.001, 0.001]}
          >
            <group name="2X_USB30_PORTS,_RPi4ModelB">
              <mesh
                name="mesh4169_mesh001"
                castShadow
                receiveShadow
                geometry={nodes.mesh4169_mesh001.geometry}
                material={
                  materials["0.901961_0.901961_0.901961_0.000000_0.001"]
                }
              />
              <mesh
                name="mesh4169_mesh001_1"
                castShadow
                receiveShadow
                geometry={nodes.mesh4169_mesh001_1.geometry}
                material={
                  materials["0.007843_0.235294_0.823529_0.000000_0.001"]
                }
              />
              <mesh
                name="mesh4169_mesh001_2"
                castShadow
                receiveShadow
                geometry={nodes.mesh4169_mesh001_2.geometry}
                material={
                  materials["0.901961_0.901961_0.901961_0.000000_0.001"]
                }
              />
            </group>
          </group>
          <group
            name="occurrence_of_91D77_D9WHV_778K,_4_GB_LPDDR4_SDRAM,_RPi4ModelB"
            position={[0.002, 0.001, -0.004]}
          >
            <group name="91D77_D9WHV_778K,_4_GB_LPDDR4_SDRAM,_RPi4ModelB">
              <mesh
                name="mesh2235_mesh001"
                castShadow
                receiveShadow
                geometry={nodes.mesh2235_mesh001.geometry}
                material={
                  materials["0.901961_0.901961_0.901961_0.000000_0.001"]
                }
              />
              <mesh
                name="mesh2235_mesh001_1"
                castShadow
                receiveShadow
                geometry={nodes.mesh2235_mesh001_1.geometry}
                material={
                  materials["0.901961_0.901961_0.901961_0.000000_0.001"]
                }
              />
            </group>
          </group>

          <group
            name="occurrence_of_Cypress_CYW43455_Wireless_Module_Cover,_RPi4Model"
            position={[-0.03, 0.001, -0.014]}
          >
            <mesh
              name="Cypress_CYW43455_Wireless_Module_Cover,_RPi4ModelB"
              castShadow
              receiveShadow
              geometry={
                nodes["Cypress_CYW43455_Wireless_Module_Cover,_RPi4ModelB"]
                  .geometry
              }
              material={materials["0.901961_0.901961_0.901961_0.000000_0.001"]}
            />
          </group>
          <group
            name="occurrence_of_Female_Micro_HDMI_Connector,_RPi4ModelB"
            position={[-0.016, 0.001, 0.027]}
          >
            <group name="Female_Micro_HDMI_Connector,_RPi4ModelB">
              <mesh
                name="mesh2689_mesh001"
                castShadow
                receiveShadow
                geometry={nodes.mesh2689_mesh001.geometry}
                material={
                  materials["0.968627_0.878431_0.600000_0.000000_0.001"]
                }
              />
              <mesh
                name="mesh2689_mesh001_1"
                castShadow
                receiveShadow
                geometry={nodes.mesh2689_mesh001_1.geometry}
                material={
                  materials["0.901961_0.901961_0.901961_0.000000_0.001"] // this was copied
                }
              />
            </group>
          </group>
          <group
            name="occurrence_of_Female_Micro_HDMI_Connector,_RPi4ModelB001"
            position={[-0.003, 0.001, 0.027]}
          >
            <group name="Female_Micro_HDMI_Connector,_RPi4ModelB001">
              <mesh
                name="mesh2689_mesh001"
                castShadow
                receiveShadow
                geometry={nodes.mesh2689_mesh001.geometry}
                material={
                  materials["0.968627_0.878431_0.600000_0.000000_0.001"]
                }
              />
              <mesh
                name="mesh2689_mesh001_1"
                castShadow
                receiveShadow
                geometry={nodes.mesh2689_mesh001_1.geometry}
                material={
                  materials["0.901961_0.901961_0.901961_0.000000_0.001"]
                }
              />
            </group>
          </group>
          <group
            name="occurrence_of_Female_USB_Type_C_Connector,_RPi4ModelB"
            position={[-0.031, 0.001, 0.027]}
          >
            <group name="Female_USB_Type_C_Connector,_RPi4ModelB">
              <mesh
                name="mesh297_mesh001"
                castShadow
                receiveShadow
                geometry={nodes.mesh297_mesh001.geometry}
                material={
                  materials["0.968627_0.878431_0.600000_0.000000_0.001"]
                }
              />
              <mesh
                name="mesh297_mesh001_1"
                castShadow
                receiveShadow
                geometry={nodes.mesh297_mesh001_1.geometry}
                material={
                  materials["0.968627_0.878431_0.600000_0.000000_0.001"]
                }
              />
            </group>
          </group>
          <group
            name="occurrence_of_Gigabit_Ethernet_Port,_RPi4ModelB"
            position={[0.045, 0.008, -0.018]}
            rotation={[0, 1.571, 0]}
          >
            <group name="Gigabit_Ethernet_Port,_RPi4ModelB">
              <mesh
                name="mesh1769_mesh001"
                castShadow
                receiveShadow
                geometry={nodes.mesh1769_mesh001.geometry}
                material={
                  materials["0.901961_0.901961_0.901961_0.000000_0.001"]
                }
              />
              <mesh
                name="mesh1769_mesh001_1"
                castShadow
                receiveShadow
                geometry={nodes.mesh1769_mesh001_1.geometry}
                material={
                  materials["0.901961_0.901961_0.901961_0.000000_0.001"]
                }
              />
              <mesh
                name="mesh1769_mesh001_2"
                castShadow
                receiveShadow
                geometry={nodes.mesh1769_mesh001_2.geometry}
                material={
                  materials["1.000000_1.000000_0.000000_0.000000_0.001"]
                }
              />
              <mesh
                name="mesh1769_mesh001_3"
                castShadow
                receiveShadow
                geometry={nodes.mesh1769_mesh001_3.geometry}
                material={
                  materials["1.000000_0.807843_0.501961_0.000000_0.001"]
                }
              />
              <mesh
                name="mesh1769_mesh001_4"
                castShadow
                receiveShadow
                geometry={nodes.mesh1769_mesh001_4.geometry}
                material={
                  materials["0.501961_0.501961_0.501961_0.000000_0.002"]
                }
              />
            </group>
          </group>

          <group name="occurrence_of_PCB,_RPi4ModelB">
            <group name="PCB,_RPi4ModelB">
              <mesh
                name="mesh6155_mesh001"
                castShadow
                receiveShadow
                geometry={nodes.mesh6155_mesh001.geometry}
                material={
                  materials["0.000000_0.752941_0.000000_0.000000_0.001"]
                }
              />
              <mesh
                name="mesh6155_mesh001_1"
                castShadow
                receiveShadow
                geometry={nodes.mesh6155_mesh001_1.geometry}
                material={
                  materials["1.000000_1.000000_0.501961_0.000000_0.001"]
                }
              />
            </group>
          </group>
        </group>
      </group>
    </group>
  );
});
