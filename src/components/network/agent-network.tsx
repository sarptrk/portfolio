"use client";

// The living network in the hero: modules, cables and a light pulse that travels between agents.
// The modules never move, so the cables are built once. What changes is the camera, the brightness
// and the pulse.
//
// How a frame works (useFrame below):
// 1. Ease `quiet` towards the scroll value (0 = hero, 1 = the page has moved on).
// 2. Place the camera: in the hero it frames the network, going quiet it steps back.
// 3. Breathing: in the hero only, the network rises and falls very slowly.
// 4. Dim the materials and the floor as the page goes quiet.
// 5. Run the light pulse if one is travelling (hero only), and fade the LEDs.
// 6. Ask for another frame only while something is still moving. Otherwise rendering stops.
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildNetwork } from "./network-layout";
import { readQuiet } from "./scroll-targets";
import { cameraFraming, networkGlow } from "./scene-motion";
import { ACCENT_COLOR, LED_IDLE, createGlowTexture, createNetworkMaterials, setNetworkGlow } from "./network-materials";
import { AgentNode } from "./agent-node";
import { PatchCable, makeCableCurve } from "./patch-cable";

const PULSE_GAP = 3.2; // seconds of calm between two pulses
const PULSE_SPEED = 2.6; // world units per second along the cable
const PULSE_CABLE_STEP = 7; // step through the cable list; not +1, so pulses do not walk in order
const TRAIL_LENGTH = 0.18; // share of the cable the light streak covers
const FLOOR_STRENGTH = 0.22; // how bright the pool of light on the floor is when the network is fully lit
const QUIET_SNAP = 0.0005; // stop easing when this close to the target
const STILL_EPSILON = 0.001; // below this, a quiet/breathing value counts as zero
const CAMERA_LIFT = 0.14; // camera height above the target, as a share of its distance

// Scratch vectors reused every frame: the render loop must not create new objects.
const LOOK_AT = new THREE.Vector3();
const PULSE_POINT = new THREE.Vector3();

type Pulse = { cable: number; startedAt: number; duration: number };

// Everything that changes from frame to frame lives in one plain object (kept in a ref),
// so updating it never re-renders React.
type LiveState = {
  quietTarget: number; // latest value read from the scroll position
  quiet: number; // the value that chases it
  pulse: Pulse | null;
  nextPulseAt: number;
  lastPulseCable: number;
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
  const curves = useMemo(
    () => network.cables.map((cable) => makeCableCurve(network.nodes[cable.from].position, network.nodes[cable.to].position)),
    [network],
  );

  const groupRef = useRef<THREE.Group>(null);
  const pulseHeadRef = useRef<THREE.Group>(null);
  const pulseLightRef = useRef<THREE.PointLight>(null);
  const trailRef = useRef<THREE.Mesh>(null);
  const floorRef = useRef<THREE.MeshBasicMaterial>(null);

  const live = useRef<LiveState | null>(null);
  if (live.current === null) {
    live.current = { quietTarget: 0, quiet: 0, pulse: null, nextPulseAt: 1.5, lastPulseCable: -1, ledFlash: [] };
  }

  const invalidate = useThree((state) => state.invalidate);

  // Follow the page: read the scroll value and request a frame only when it changed.
  // Once quiet has settled at 1 nothing moves, so scroll events must not wake the renderer.
  useEffect(() => {
    function readScroll() {
      const s = live.current;
      if (!s) return;
      const nextQuiet = readQuiet();
      if (nextQuiet === s.quietTarget) return; // same position: nothing to redraw
      s.quietTarget = nextQuiet;
      invalidate();
    }
    // A resize changes the camera framing even when the scroll value stays the same.
    function onResize() {
      readScroll();
      invalidate();
    }
    readScroll();
    invalidate(); // draw the first frame
    // A hidden tab gets no frames from the browser. On return, catch up on a resize or a scroll.
    function onVisibilityChange() {
      if (document.visibilityState === "visible") onResize();
    }
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [invalidate]);

  // Free GPU memory when the scene goes away (or is rebuilt for a phone/desktop switch).
  useEffect(() => () => glowTexture.dispose(), [glowTexture]);
  useEffect(
    () => () => Object.values(materials).forEach((material) => material.dispose()),
    [materials],
  );
  useEffect(() => () => ledMaterials.forEach((material) => material.dispose()), [ledMaterials]);

  useFrame((state, frameDelta) => {
    const now = state.clock.elapsedTime;
    const delta = Math.min(frameDelta, 0.1); // a long pause should not cause a jump
    const s = live.current!;
    let stillMoving = false;

    // 1. Ease towards the scroll value. damp() is frame-rate independent and starts from the
    //    current value, so a new scroll simply redirects the motion. Reduced motion: jump straight there.
    const next = reducedMotion ? s.quietTarget : THREE.MathUtils.damp(s.quiet, s.quietTarget, 4.5, delta);
    s.quiet = Math.abs(next - s.quietTarget) < QUIET_SNAP ? s.quietTarget : next;
    if (s.quiet !== s.quietTarget) stillMoving = true;
    const quiet = s.quiet;

    // 2. Camera. The network sits right of centre on desktop, above centre on phones.
    const camera = state.camera as THREE.PerspectiveCamera;
    const framing = cameraFraming(quiet, isPhone);
    const visibleHeight = 2 * framing.distance * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const visibleWidth = visibleHeight * camera.aspect;
    LOOK_AT.set(...framing.target);
    if (isPhone) LOOK_AT.y -= framing.offset * visibleHeight;
    else LOOK_AT.x -= framing.offset * visibleWidth;
    camera.position.set(LOOK_AT.x, LOOK_AT.y + framing.distance * CAMERA_LIFT, LOOK_AT.z + framing.distance);
    camera.lookAt(LOOK_AT);
    if (state.scene.fog instanceof THREE.Fog) {
      state.scene.fog.near = framing.distance - 2.5;
      state.scene.fog.far = framing.distance + 7;
    }

    // 3. Breathing: in the hero only, the whole network rises and falls very slowly.
    const breathing = reducedMotion ? 0 : 1 - quiet;
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin((now * Math.PI * 2) / 9) * 0.07 * breathing;
      groupRef.current.rotation.y = Math.sin((now * Math.PI * 2) / 18) * 0.05 * breathing;
    }
    if (breathing > STILL_EPSILON) stillMoving = true;

    // 4. Brightness. (three.js materials are meant to be changed in place every frame;
    //    that is how R3F animates without re-rendering React.)
    const glow = networkGlow(quiet);
    setNetworkGlow(materials, glow);
    if (floorRef.current) floorRef.current.opacity = glow * FLOOR_STRENGTH;

    // 5. The light pulse: agents talk every few seconds, one cable at a time, in the hero only.
    if (s.ledFlash.length !== network.nodes.length) s.ledFlash = network.nodes.map(() => 0);
    if (quiet > STILL_EPSILON) s.pulse = null; // leaving the hero cancels it
    const inHero = quiet < STILL_EPSILON;
    if (!s.pulse && !reducedMotion && inHero && now >= s.nextPulseAt) {
      const cable = (s.lastPulseCable + PULSE_CABLE_STEP) % network.cables.length;
      s.pulse = { cable, startedAt: now, duration: Math.max(0.9, curves[cable].getLength() / PULSE_SPEED) };
      s.ledFlash[network.cables[cable].from] = 1; // the sending agent lights up
      s.lastPulseCable = cable;
    }

    const head = pulseHeadRef.current;
    const trail = trailRef.current;
    const light = pulseLightRef.current;
    if (s.pulse && head && trail && light) {
      const pulse = s.pulse;
      const curve = curves[pulse.cable];
      const progress = (now - pulse.startedAt) / pulse.duration;
      if (progress >= 1) {
        s.ledFlash[network.cables[pulse.cable].to] = 1; // the receiving agent lights up
        s.pulse = null;
        s.nextPulseAt = now + PULSE_GAP;
      } else {
        const t = easeInOut(progress);
        head.position.copy(curve.getPoint(t, PULSE_POINT));
        light.position.copy(head.position);
        // Rebuilt each frame on purpose: the streak is the last slice of the curve, so its shape
        // changes with the head. At 12 x 8 segments the cost is tiny, and rebuilding is simpler
        // than reshaping a buffer in place while the pulse moves.
        trail.geometry.dispose();
        trail.geometry = makeTrailGeometry(curve, t);
      }
      stillMoving = true;
    }
    const pulseVisible = s.pulse !== null;
    if (head) head.visible = pulseVisible;
    if (trail) trail.visible = pulseVisible;
    if (light) light.intensity = pulseVisible ? 2.4 : 0;

    // LEDs: neutral and dimmed with the network, blue for a moment when their agent talks.
    network.nodes.forEach((_, i) => {
      s.ledFlash[i] *= Math.exp(-delta * 2.2);
      if (s.ledFlash[i] < 0.01) s.ledFlash[i] = 0;
      else stillMoving = true;
      ledMaterials[i].color.copy(LED_IDLE).multiplyScalar(0.25 + glow * 0.75).lerp(ACCENT_COLOR, s.ledFlash[i]);
    });

    // 6. Keep rendering only while something moves. In demand mode a still scene costs nothing.
    if (stillMoving) state.invalidate();
  });

  return (
    <>
      <group ref={groupRef}>
        {network.nodes.map((node, i) => (
          <AgentNode key={node.id} node={node} materials={materials} ledMaterial={ledMaterials[i]} />
        ))}

        {network.cables.map((cable, i) => (
          <PatchCable
            key={cable.id}
            curve={curves[i]}
            segments={isPhone ? 24 : 40}
            material={materials.cable}
            plugMaterial={materials.plug}
          />
        ))}

        {/* The pulse: a bright streak inside the cable, a soft halo and a small light. */}
        <mesh ref={trailRef} visible={false}>
          <bufferGeometry />
          <meshBasicMaterial color={ACCENT_COLOR} toneMapped={false} transparent opacity={0.95} />
        </mesh>
        <group ref={pulseHeadRef} visible={false}>
          <mesh>
            <sphereGeometry args={[0.036, 16, 16]} />
            <meshBasicMaterial color="#dbe8ff" toneMapped={false} />
          </mesh>
          <sprite scale={0.8}>
            <spriteMaterial
              map={glowTexture}
              color={ACCENT_COLOR}
              transparent
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              toneMapped={false}
            />
          </sprite>
        </group>
        <pointLight ref={pulseLightRef} color={ACCENT_COLOR} intensity={0} distance={2.2} decay={2} />
      </group>

      {/* The floor: a faint pool of light under the network, so it stands on something instead of
          floating. Outside the breathing group, so it stays put. Desktop only: on phones the network
          sits above the text and the floor would land behind the words. */}
      {!isPhone && (
        <mesh rotation-x={-Math.PI / 2} position={[0, -2.3, 0]} scale={[10, 6, 1]}>
          <planeGeometry />
          <meshBasicMaterial
            ref={floorRef}
            map={glowTexture}
            color="#aab0bd"
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
      )}
    </>
  );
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
  // A zero-length streak has no direction; nudge its last point so the curve stays valid.
  if (headT - tailT < 0.001) points[8].x += 0.0001;
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 12, 0.027, 8, false);
}
