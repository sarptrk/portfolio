"use client";

// The WebGL canvas. Loaded only in the browser (see network-stage.tsx), never on the server.
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { AgentNetwork } from "./agent-network";

type NetworkSceneProps = {
  isPhone: boolean;
  reducedMotion: boolean;
  onReady: () => void;
};

export default function NetworkScene({ isPhone, reducedMotion, onReady }: NetworkSceneProps) {
  return (
    <Canvas
      // "demand": draw a frame only when something asks for one (scroll, breathing, a pulse).
      // Nothing asks while the scene is quiet, so it stops; a hidden tab gets no frames at all.
      frameloop="demand"
      // Cap the pixel ratio: sharp enough, but a phone doesn't render 3x the pixels.
      dpr={[1, isPhone ? 1.25 : 1.5]}
      camera={{ fov: 30, near: 0.1, far: 80, position: [0, 0, 11] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={onReady}
    >
      <fog attach="fog" args={["#0b0b0c", 8, 18]} />
      <StudioLighting />
      <AgentNetwork isPhone={isPhone} reducedMotion={reducedMotion} />
    </Canvas>
  );
}

// Light like a product shot: soft boxes the metal and glass reflect. Built from shapes in the
// scene itself (no image file to download). frames={1}: rendered once, then reused.
function StudioLighting() {
  return (
    <>
      <ambientLight intensity={0.08} />
      <directionalLight position={[-4, 6, 5]} intensity={0.9} />
      <Environment frames={1} resolution={256}>
        {/* big soft box above */}
        <Lightformer form="rect" intensity={4} position={[0, 6, 1]} rotation-x={Math.PI / 2} scale={[12, 4, 1]} />
        {/* long strip on the left: gives the modules a bright edge */}
        <Lightformer form="rect" intensity={6} position={[-7, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 0.8, 1]} />
        {/* softer strip on the right */}
        <Lightformer form="rect" intensity={2} position={[7, 0, 0]} rotation-y={-Math.PI / 2} scale={[8, 1.5, 1]} />
        {/* faint fill from the front so the glass tops are never pitch black */}
        <Lightformer form="rect" intensity={0.4} position={[0, 0, 9]} scale={[10, 4, 1]} />
      </Environment>
    </>
  );
}
