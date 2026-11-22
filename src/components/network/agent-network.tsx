"use client";

// The living network: modules, cables and the light pulse, driven by the page scroll.
//
// How a frame works (useFrame below):
// 1. Ease the current state towards the scroll targets (so motion follows the scroll, smoothly).
// 2. Place the camera for that state.
// 3. If the state changed, move the modules and rebuild the cables between them.
// 4. Light the cluster in focus, dim the rest.
// 5. Run the light pulse if one is travelling, and fade the LEDs.
// 6. Ask for another frame only while something is still moving. Otherwise rendering stops.
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildNetwork, type Vec3 } from "./network-layout";
import { readScrollTargets, type SceneTargets } from "./scroll-targets";
import { bridgeGlow, bridgeVisibility, cameraFraming, clusterGlow, nodePosition } from "./scene-motion";
import {
  ACCENT,
  LED_IDLE,
  createGlowTexture,
  createNetworkMaterials,
  setBridgeGlow,
  setClusterGlow,
} from "./network-materials";
import { AgentNode } from "./agent-node";
import { PatchCable, makeCableCurve, makeCableGeometry, placePlug } from "./patch-cable";

const HERO_PULSE_GAP = 3.2; // seconds of calm between two pulses in the hero
const PULSE_SPEED = 2.6; // world units per second along the cable
const TRAIL_LENGTH = 0.14; // share of the cable the light streak covers

type Pulse = { cable: number; startedAt: number; duration: number };

// Everything that changes from frame to frame lives in one plain object (kept in a ref),
// so updating it never re-renders React.
type LiveState = {
  targets: SceneTargets; // latest values read from the scroll position
  eased: SceneTargets; // values that chase the targets
  shapeKey: string; // the eased values the cables were last built for
  curves: THREE.CubicBezierCurve3[];
  pulse: Pulse | null;
  nextPulseAt: number;
  lastPulseCable: number;
  lastPulsedCluster: number;
  ledFlash: number[]; // 0 to 1 per node: how blue its LED currently is
};

type AgentNetworkProps = {
  isPhone: boolean;
  reducedMotion: boolean;
};

export function AgentNetwork({ isPhone, reducedMotion }: AgentNetworkProps) {
  const network = useMemo(() => buildNetwork(isPhone), [isPhone]);
  const materials = useMemo(() => createNetworkMaterials(), []);
  const ledMaterials = useMemo(
    () => network.nodes.map(() => new THREE.MeshBasicMaterial({ color: LED_IDLE, toneMapped: false })),
    [network],
  );
  const glowTexture = useMemo(() => createGlowTexture(), []);
  const cableSegments = isPhone ? 24 : 40;

  // Cables start out in the hero shape; useFrame rebuilds them when the network regroups.
  const startCurves = useMemo(
    () => network.cables.map((cable) => makeCableCurve(network.nodes[cable.from].idle, network.nodes[cable.to].idle)),
    [network],
  );
  const startGeometries = useMemo(
    () => startCurves.map((curve) => makeCableGeometry(curve, cableSegments)),
    [startCurves, cableSegments],
  );

  const groupRef = useRef<THREE.Group>(null);
  const nodeRefs = useRef<(THREE.Group | null)[]>([]);
  const cableRefs = useRef<(THREE.Mesh | null)[]>([]);
  const startPlugRefs = useRef<(THREE.Mesh | null)[]>([]);
  const endPlugRefs = useRef<(THREE.Mesh | null)[]>([]);
  const pulseHeadRef = useRef<THREE.Group>(null);
  const pulseLightRef = useRef<THREE.PointLight>(null);
  const trailRef = useRef<THREE.Mesh>(null);

  const live = useRef<LiveState | null>(null);
  if (live.current === null) {
    live.current = {
      targets: { regroup: 0, focus: 0, quiet: 0 },
      eased: { regroup: 0, focus: 0, quiet: 0 },
      shapeKey: "",
      curves: [],
      pulse: null,
      nextPulseAt: 1.5,
      lastPulseCable: -1,
      lastPulsedCluster: -1,
      ledFlash: [],
    };
  }

  const invalidate = useThree((state) => state.invalidate);

  // Follow the page: read the scroll targets on every scroll and resize, then request a frame.
  useEffect(() => {
    function onScroll() {
      if (live.current) live.current.targets = readScrollTargets();
      invalidate();
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [invalidate]);

  // Free GPU memory when the scene goes away.
  useEffect(() => {
    return () => {
      startGeometries.forEach((geometry) => geometry.dispose());
      glowTexture.dispose();
    };
  }, [startGeometries, glowTexture]);

  useFrame((state, frameDelta) => {
    const now = state.clock.elapsedTime;
    const delta = Math.min(frameDelta, 0.1); // a long pause should not cause a jump
    const s = live.current!;
    let stillMoving = false;

    // 1. Ease towards the scroll targets. damp() is frame-rate independent and starts
    //    from the current value, so a new scroll simply redirects the motion.
    //    Reduced motion: jump straight to the target, no animation.
    for (const key of ["regroup", "focus", "quiet"] as const) {
      const next = reducedMotion ? s.targets[key] : THREE.MathUtils.damp(s.eased[key], s.targets[key], 4.5, delta);
      s.eased[key] = Math.abs(next - s.targets[key]) < 0.0005 ? s.targets[key] : next;
      if (s.eased[key] !== s.targets[key]) stillMoving = true;
    }
    const eased = s.eased;

    // 2. Camera. The subject sits right of centre on desktop, above centre on phones.
    const camera = state.camera as THREE.PerspectiveCamera;
    const framing = cameraFraming(eased, isPhone);
    const visibleHeight = 2 * framing.distance * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const visibleWidth = visibleHeight * camera.aspect;
    const lookAt = new THREE.Vector3(...framing.target);
    if (isPhone) lookAt.y -= framing.offset * visibleHeight;
    else lookAt.x -= framing.offset * visibleWidth;
    camera.position.set(lookAt.x, lookAt.y + framing.distance * 0.14, lookAt.z + framing.distance);
    camera.lookAt(lookAt);
    if (state.scene.fog instanceof THREE.Fog) {
      state.scene.fog.near = framing.distance - 2.5;
      state.scene.fog.far = framing.distance + 7;
    }

    // 3. Move modules and rebuild cables, but only when the shape actually changed.
    const shapeKey = `${eased.regroup.toFixed(4)}|${eased.quiet.toFixed(4)}`;
    if (shapeKey !== s.shapeKey) {
      s.shapeKey = shapeKey;
      const positions: Vec3[] = network.nodes.map((node) => nodePosition(node, eased));
      network.nodes.forEach((node, i) => {
        const group = nodeRefs.current[i];
        if (!group) return;
        group.position.set(...positions[i]);
        // In the clusters the modules turn to face the camera a little more.
        group.rotation.y = node.turn * (1 - eased.regroup * 0.6);
      });
      s.curves = network.cables.map((cable, i) => {
        const curve = makeCableCurve(positions[cable.from], positions[cable.to]);
        const mesh = cableRefs.current[i];
        if (mesh) {
          if (mesh.geometry !== startGeometries[i]) mesh.geometry.dispose();
          mesh.geometry = makeCableGeometry(curve, cableSegments);
        }
        const startPlug = startPlugRefs.current[i];
        const endPlug = endPlugRefs.current[i];
        if (startPlug) placePlug(startPlug, curve, true);
        if (endPlug) placePlug(endPlug, curve, false);
        return curve;
      });
    }

    // Breathing: in the hero only, the whole network rises and falls very slowly.
    const breathing = reducedMotion ? 0 : (1 - eased.regroup) * (1 - eased.quiet);
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin((now * Math.PI * 2) / 9) * 0.07 * breathing;
      groupRef.current.rotation.y = Math.sin((now * Math.PI * 2) / 18) * 0.05 * breathing;
    }
    if (breathing > 0.001) stillMoving = true;

    // 4. Light the cluster in focus, dim the others. (three.js materials are meant to be
    //    changed in place every frame; that is how R3F animates without re-rendering React.)
    materials.clusters.forEach((set, cluster) => setClusterGlow(set, clusterGlow(cluster, eased)));
    setBridgeGlow(materials.bridge, materials.bridgePlug, bridgeGlow(eased), bridgeVisibility(eased));

    // 5. The light pulse. It only starts when nothing else moves (one motion at a time).
    if (s.ledFlash.length !== network.nodes.length) s.ledFlash = network.nodes.map(() => 0);
    if (s.pulse && stillMoving && breathing < 0.001) s.pulse = null; // scrolling cancels it
    if (!s.pulse && !reducedMotion) {
      const inHero = eased.regroup < 0.001 && eased.quiet < 0.001;
      const inWork = eased.regroup > 0.999 && eased.quiet < 0.001 && !stillMoving;
      if (inHero && now >= s.nextPulseAt) {
        // Hero: agents talk every few seconds, one cable at a time.
        const cable = (s.lastPulseCable + 7) % network.cables.length;
        s.pulse = startPulse(cable, now, s.curves[cable] ?? startCurves[cable]);
        s.ledFlash[network.cables[cable].from] = 1; // the sending agent lights up
        s.lastPulseCable = cable;
        s.lastPulsedCluster = -1;
      } else if (inWork) {
        // Work: one single pulse when a project's cluster comes into focus. No loop.
        const active = Math.round(eased.focus);
        if (active !== s.lastPulsedCluster) {
          const cable = network.cables.findIndex((c) => c.cluster === active);
          if (cable >= 0) {
            s.pulse = startPulse(cable, now, s.curves[cable] ?? startCurves[cable]);
            s.ledFlash[network.cables[cable].from] = 1;
          }
          s.lastPulsedCluster = active;
        }
      }
    }

    const head = pulseHeadRef.current;
    const trail = trailRef.current;
    const light = pulseLightRef.current;
    if (s.pulse && head && trail && light) {
      const pulse = s.pulse;
      const curve = s.curves[pulse.cable] ?? startCurves[pulse.cable];
      const progress = (now - pulse.startedAt) / pulse.duration;
      if (progress >= 1) {
        s.ledFlash[network.cables[pulse.cable].to] = 1; // the receiving agent lights up
        s.pulse = null;
        s.nextPulseAt = now + HERO_PULSE_GAP;
      } else {
        const t = easeInOut(progress);
        head.position.copy(curve.getPoint(t));
        light.position.copy(head.position);
        trail.geometry.dispose();
        trail.geometry = makeTrailGeometry(curve, t);
      }
      stillMoving = true;
    }
    const pulseVisible = s.pulse !== null;
    if (head) head.visible = pulseVisible;
    if (trail) trail.visible = pulseVisible;
    if (light) light.intensity = pulseVisible ? 1.2 : 0;

    // LEDs: neutral and dimmed with their cluster, blue for a moment when their agent talks.
    network.nodes.forEach((node, i) => {
      s.ledFlash[i] *= Math.exp(-delta * 2.2);
      if (s.ledFlash[i] < 0.01) s.ledFlash[i] = 0;
      else stillMoving = true;
      const glow = clusterGlow(node.cluster, eased);
      ledMaterials[i].color.copy(LED_IDLE).multiplyScalar(0.25 + glow * 0.75).lerp(ACCENT, s.ledFlash[i]);
    });

    // 6. Keep rendering only while something moves. In demand mode a still scene costs nothing.
    if (stillMoving) state.invalidate();
  });

  return (
    <group ref={groupRef}>
      {network.nodes.map((node, i) => (
        <AgentNode
          key={node.id}
          node={node}
          materials={materials.clusters[node.cluster]}
          ledMaterial={ledMaterials[i]}
          ref={(element) => {
            nodeRefs.current[i] = element;
          }}
        />
      ))}

      {network.cables.map((cable, i) => (
        <PatchCable
          key={cable.id}
          geometry={startGeometries[i]}
          material={cable.cluster === null ? materials.bridge : materials.clusters[cable.cluster].cable}
          plugMaterial={cable.cluster === null ? materials.bridgePlug : materials.plug}
          ref={(element) => {
            cableRefs.current[i] = element;
          }}
          startPlugRef={(element) => {
            startPlugRefs.current[i] = element;
          }}
          endPlugRef={(element) => {
            endPlugRefs.current[i] = element;
          }}
        />
      ))}

      {/* The pulse: a bright streak inside the cable, a soft halo and a small light. */}
      <mesh ref={trailRef} visible={false}>
        <bufferGeometry />
        <meshBasicMaterial color={ACCENT} toneMapped={false} transparent opacity={0.95} />
      </mesh>
      <group ref={pulseHeadRef} visible={false}>
        <mesh>
          <sphereGeometry args={[0.03, 16, 16]} />
          <meshBasicMaterial color="#cfe0ff" toneMapped={false} />
        </mesh>
        <sprite scale={0.55}>
          <spriteMaterial
            map={glowTexture}
            color={ACCENT}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </sprite>
      </group>
      <pointLight ref={pulseLightRef} color={ACCENT} intensity={0} distance={1.6} decay={2} />
    </group>
  );
}

function startPulse(cable: number, now: number, curve: THREE.Curve<THREE.Vector3>): Pulse {
  return { cable, startedAt: now, duration: Math.max(0.9, curve.getLength() / PULSE_SPEED) };
}

// Starts gently, travels, arrives gently.
function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
}

// The streak of light: a slightly thicker, glowing piece of the cable behind the pulse head.
function makeTrailGeometry(curve: THREE.Curve<THREE.Vector3>, headT: number) {
  const tailT = Math.max(0, headT - TRAIL_LENGTH);
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= 8; i++) points.push(curve.getPoint(tailT + ((headT - tailT) * i) / 8));
  if (headT - tailT < 0.001) points[8] = points[8].clone().add(new THREE.Vector3(0.0001, 0, 0));
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 12, 0.024, 8, false);
}
