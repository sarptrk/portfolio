// One agent: a small metal module with a glass top and a status LED.
// No "use client": only agent-network.tsx imports this, so it is already in the client bundle.
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import type { AgentNode as AgentNodeData } from "./network-layout";
import type { NetworkMaterials } from "./network-materials";

type AgentNodeProps = {
  node: AgentNodeData;
  materials: NetworkMaterials;
  ledMaterial: THREE.MeshBasicMaterial;
};

export function AgentNode({ node, materials, ledMaterial }: AgentNodeProps) {
  return (
    // Tilted towards the camera so the glass top and the LED read from the front.
    <group position={node.position} rotation={[0.36, node.turn, 0]}>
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
