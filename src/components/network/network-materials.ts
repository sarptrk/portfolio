"use client";

// The look of the network: materials for the modules and cables, plus the pulse's glow.
// Each project cluster gets its own set of materials, so one cluster can be lit while the rest dim.
import * as THREE from "three";
import { CLUSTER_COUNT } from "./network-layout";

export const ACCENT = new THREE.Color("#3d8bff");
export const LED_IDLE = new THREE.Color("#c9ccd3");
const BODY_COLOR = new THREE.Color("#9a9ea8");

export type ClusterMaterials = {
  body: THREE.MeshPhysicalMaterial; // brushed dark metal shell
  glass: THREE.MeshPhysicalMaterial; // glossy glass panel on top
  cable: THREE.MeshStandardMaterial; // matte rubber cable
};

function createClusterMaterialSet(): ClusterMaterials {
  return {
    body: new THREE.MeshPhysicalMaterial({
      color: BODY_COLOR,
      metalness: 0.85,
      roughness: 0.36,
      clearcoat: 0.35,
      clearcoatRoughness: 0.25,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: "#07080a",
      metalness: 0.2,
      roughness: 0.05,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      transparent: true,
      opacity: 0.85,
    }),
    cable: new THREE.MeshStandardMaterial({
      color: "#222226",
      metalness: 0.3,
      roughness: 0.32,
    }),
  };
}

export function createNetworkMaterials() {
  return {
    clusters: Array.from({ length: CLUSTER_COUNT }, createClusterMaterialSet),
    plug: new THREE.MeshPhysicalMaterial({ color: "#8d9097", metalness: 1, roughness: 0.3 }),
    // Cables between clusters (and their plugs) can fade out, so they need their own materials.
    bridge: new THREE.MeshStandardMaterial({ color: "#222226", metalness: 0.3, roughness: 0.32, transparent: true }),
    bridgePlug: new THREE.MeshPhysicalMaterial({ color: "#8d9097", metalness: 1, roughness: 0.3, transparent: true }),
  };
}

export type NetworkMaterials = ReturnType<typeof createNetworkMaterials>;

// Dims or lights one material set. Metal and glass mostly show reflections,
// so turning the reflections (envMapIntensity) down is what makes a cluster go dark.
export function setClusterGlow(set: ClusterMaterials, glow: number) {
  set.body.color.copy(BODY_COLOR).multiplyScalar(0.3 + glow * 0.7);
  set.body.envMapIntensity = 0.08 + glow * 1.1;
  set.glass.envMapIntensity = 0.08 + glow * 1.3;
  set.cable.envMapIntensity = 0.05 + glow * 0.9;
}

// The cables between clusters: `visibility` 1 = fully there, 0 = faded out.
export function setBridgeGlow(
  cable: THREE.MeshStandardMaterial,
  plug: THREE.MeshPhysicalMaterial,
  glow: number,
  visibility: number,
) {
  cable.envMapIntensity = 0.05 + glow * 0.6;
  cable.opacity = visibility;
  plug.opacity = visibility;
  // Fully faded cables are skipped, so they cost nothing to draw.
  cable.visible = visibility > 0.01;
  plug.visible = visibility > 0.01;
}

// A soft round glow drawn once on a small canvas, used as the halo around the light pulse.
export function createGlowTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (context) {
    const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.25, "rgba(255,255,255,0.45)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
