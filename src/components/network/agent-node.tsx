"use client";

// One agent: a small metal module with a glass top and a status LED.
import type { Ref } from "react";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import type { AgentNode as AgentNodeData } from "./network-layout";
import type { ClusterMaterials } from "./network-materials";

type AgentNodeProps = {
  node: AgentNodeData;
  materials: ClusterMaterials;
  ledMaterial: THREE.MeshBasicMaterial;
  ref: Ref<THREE.Group>;
};

export function AgentNode({ node, materials, ledMaterial, ref }: AgentNodeProps) {
  return (
    // Tilted towards the camera so the glass top and the LED read from the front.
    <group ref={ref} position={node.idle} rotation={[0.36, node.turn, 0]}>
      <RoundedBox args={[0.62, 0.16, 0.42]} radius={0.05} smoothness={4} material={materials.body} />
      <RoundedBox
        args={[0.5, 0.03, 0.3]}
        radius={0.012}
        smoothness={2}
        position={[0, 0.075, 0]}
        material={materials.glass}
      />
      <mesh position={[0.21, 0.095, 0.16]} material={ledMaterial}>
        <sphereGeometry args={[0.018, 12, 12]} />
      </mesh>
    </group>
  );
}
