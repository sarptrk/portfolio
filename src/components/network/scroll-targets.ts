// Turns the page's scroll position into one number the 3D scene animates towards.
// The scene never runs on a timer of its own for this: it only changes when you scroll.
//
//   quiet  0 = hero: the network is lit, breathes and sends light pulses
//          1 = the page has moved on: the network settles, dims and holds still
//
// The page marks where the hero ends with data-scene-quiet on the first section after it.

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const t = clamp01((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function readQuiet(): number {
  const quietSection = document.querySelector<HTMLElement>("[data-scene-quiet]");
  if (!quietSection) return 0;

  // Quiet fades in while that section rises from the bottom of the screen to about a third of the way up.
  const viewportHeight = window.innerHeight;
  const top = quietSection.getBoundingClientRect().top;
  return smoothstep(viewportHeight * 0.95, viewportHeight * 0.35, top);
}
