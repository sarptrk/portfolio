// The look of the network: materials for the modules and cables, plus the pulse's glow.
// No "use client": only agent-network.tsx imports this, so it is already in the client bundle.
import * as THREE from "three";
import { ACCENT } from "@/lib/accent";

export const ACCENT_COLOR = new THREE.Color(ACCENT);
export const LED_IDLE = new THREE.Color("#c9ccd3");
const BODY_COLOR = new THREE.Color("#9a9ea8");

export function createNetworkMaterials() {
  return {
    // brushed dark metal shell
    body: new THREE.MeshPhysicalMaterial({
      color: BODY_COLOR,
      metalness: 0.85,
      roughness: 0.36,
      clearcoat: 0.35,
      clearcoatRoughness: 0.25,
    }),
    // glossy glass panel on top
    glass: new THREE.MeshPhysicalMaterial({
      color: "#07080a",
      metalness: 0.2,
      roughness: 0.05,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      transparent: true,
      opacity: 0.85,
    }),
    // rubber cable with a glossy coat: the coat catches the studio lights as a thin bright edge
    cable: new THREE.MeshPhysicalMaterial({
      color: "#222226",
      metalness: 0.3,
      roughness: 0.4,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    }),
    plug: new THREE.MeshPhysicalMaterial({ color: "#8d9097", metalness: 1, roughness: 0.3 }),
  };
}

export type NetworkMaterials = ReturnType<typeof createNetworkMaterials>;

// Lights or dims the whole network. Metal and glass mostly show reflections,
// so turning the reflections (envMapIntensity) down is what makes the network go dark.
export function setNetworkGlow(materials: NetworkMaterials, glow: number) {
  materials.body.color.copy(BODY_COLOR).multiplyScalar(0.3 + glow * 0.7);
  materials.body.envMapIntensity = 0.08 + glow * 1.1;
  materials.glass.envMapIntensity = 0.08 + glow * 1.3;
  materials.cable.envMapIntensity = 0.05 + glow * 1.2;
  materials.plug.envMapIntensity = 0.1 + glow * 0.9;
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
