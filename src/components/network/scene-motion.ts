// Pure maths for the three network states. No three.js objects in here, just numbers,
// so each rule can be read (and tested) on its own.
import { CLUSTER_COUNT, CLUSTER_SPACING, clusterCenter, type AgentNode, type Vec3 } from "./network-layout";
import type { SceneTargets } from "./scroll-targets";

function mix(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function mixVec(a: Vec3, b: Vec3, t: number): Vec3 {
  return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
}

// In the quiet state the network gathers again, below the last cluster, where the camera already is.
const QUIET_CENTER = clusterCenter(CLUSTER_COUNT - 1);

// Where a node sits for the current (eased) scroll values.
export function nodePosition(node: AgentNode, state: SceneTargets): Vec3 {
  const working = mixVec(node.idle, node.grouped, state.regroup);
  const settled: Vec3 = [
    QUIET_CENTER[0] + node.idle[0] * 0.8,
    QUIET_CENTER[1] + node.idle[1] * 0.8,
    QUIET_CENTER[2] + node.idle[2] * 0.8,
  ];
  return mixVec(working, settled, state.quiet);
}

// How brightly a cluster is lit (0 = almost dark, 1 = fully lit).
// Hero: everything evenly lit. Work: only the project in focus. Quiet: everything dim.
export function clusterGlow(cluster: number, state: SceneTargets) {
  const heroGlow = 0.85;
  const distanceFromFocus = Math.abs(state.focus - cluster);
  const workGlow = Math.max(0.12, 1 - distanceFromFocus * 1.8);
  const glow = mix(heroGlow, workGlow, state.regroup);
  return mix(glow, 0.22, state.quiet);
}

// Glow for the cables that link two clusters: lit in the hero, background in the work section.
export function bridgeGlow(state: SceneTargets) {
  return mix(mix(0.85, 0.2, state.regroup), 0.22, state.quiet);
}

// The cables between clusters fade out while the network regroups (in the work section
// they would hang as long lines across the screen) and come back when it settles.
export function bridgeVisibility(state: SceneTargets) {
  return mix(1 - state.regroup, 1, state.quiet);
}

export type CameraFraming = {
  target: Vec3; // the point the shot is about
  distance: number; // how far the camera stands in front of it
  offset: number; // how far the subject sits from the screen centre, as a share of the screen
};

// The camera for each state. On desktop the subject sits right of centre (text is on the left);
// on phones it sits above centre (text is below).
export function cameraFraming(state: SceneTargets, isPhone: boolean): CameraFraming {
  const focusY = -state.focus * CLUSTER_SPACING; // same spacing as clusterCenter()

  // Hero: pulled back and pushed right/up far enough that no module touches the headline or the nav.
  const hero = { target: [0, 0, 0] as Vec3, distance: isPhone ? 22 : 14.5, offset: isPhone ? 0.17 : 0.27 };
  const work = { target: [0, focusY, 0] as Vec3, distance: isPhone ? 9 : 6.6, offset: isPhone ? 0.24 : 0.22 };
  const quiet = { target: QUIET_CENTER, distance: isPhone ? 20 : 12, offset: isPhone ? 0.2 : 0.22 };

  const target = mixVec(mixVec(hero.target, work.target, state.regroup), quiet.target, state.quiet);
  const distance = mix(mix(hero.distance, work.distance, state.regroup), quiet.distance, state.quiet);
  const offset = mix(mix(hero.offset, work.offset, state.regroup), quiet.offset, state.quiet);
  return { target, distance, offset };
}
