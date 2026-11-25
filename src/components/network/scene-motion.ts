// Pure maths for the network's two states, hero and quiet. No three.js objects in here, just numbers,
// so each rule can be read (and tested) on its own. `quiet` goes from 0 (hero) to 1 (page moved on).
import type { Vec3 } from "./network-layout";

function mix(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

// How brightly the network is lit (0 = almost dark, 1 = fully lit).
export function networkGlow(quiet: number) {
  return mix(0.85, 0.22, quiet);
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
  const distance = isPhone ? 22 : 14.5;
  const stepBack = isPhone ? 4 : 3;
  return { target: [0, 0, 0], distance: distance + quiet * stepBack, offset: isPhone ? 0.17 : 0.27 };
}
