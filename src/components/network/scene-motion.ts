// Pure maths for the network's two states, hero and quiet. No three.js objects in here, just numbers,
// so each rule can be read (and tested) on its own. `quiet` goes from 0 (hero) to 1 (page moved on).
import type { Vec3 } from "./network-layout";

function mix(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

// Brightness of the network in the two states.
const GLOW_HERO = 0.85; // fully lit in the hero
const GLOW_QUIET = 0.22; // dimmed once the page has moved on

// Camera placement in the two states.
const HERO_DISTANCE = { phone: 27, desktop: 14.5 }; // how far the camera stands from the network
const QUIET_STEP_BACK = { phone: 4, desktop: 3 }; // extra distance once the page has moved on
const SIDE_OFFSET = 0.27; // how far the network sits from the screen centre, as a share of the screen

// How brightly the network is lit (0 = almost dark, 1 = fully lit).
export function networkGlow(quiet: number) {
  return mix(GLOW_HERO, GLOW_QUIET, quiet);
}

export type CameraFraming = {
  target: Vec3; // the point the shot is about
  distance: number; // how far the camera stands in front of it
  offset: number; // how far the subject sits from the screen centre, as a share of the screen
};

// On desktop the network sits right of centre (the text is on the left); on phones it sits
// above centre (the text is below). The distance keeps every module clear of the headline and the nav.
// Going quiet, the camera steps back a little, so the network sinks into the background.
export function cameraFraming(quiet: number, isPhone: boolean): CameraFraming {
  const distance = isPhone ? HERO_DISTANCE.phone : HERO_DISTANCE.desktop;
  const stepBack = isPhone ? QUIET_STEP_BACK.phone : QUIET_STEP_BACK.desktop;
  return { target: [0, 0, 0], distance: distance + quiet * stepBack, offset: SIDE_OFFSET };
}
