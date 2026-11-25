// Turns the page's scroll position into three numbers the 3D scene animates towards.
// The scene never runs on a timer of its own for these: it only moves when you scroll.
//
//   regroup  0 = hero (one loose network)   1 = work (one cluster per project)
//   focus    which project is in the middle of the screen (0 to 4, fractions in between)
//   quiet    0 = normal                      1 = about/contact (network settles and dims)
//
// The page marks the sections it cares about with data attributes:
//   data-project-chapter  on each project in the work section (in order)
//   data-scene-quiet      on the first section after the work section

export type SceneTargets = {
  regroup: number;
  focus: number;
  quiet: number;
};

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const t = clamp01((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function readScrollTargets(): SceneTargets {
  const viewportHeight = window.innerHeight;
  const middle = viewportHeight / 2;

  const chapters = Array.from(document.querySelectorAll<HTMLElement>("[data-project-chapter]"));

  // Vertical centre of each project chapter, relative to the top of the screen.
  const centers = chapters.map((chapter) => {
    const box = chapter.getBoundingClientRect();
    return box.top + box.height / 2;
  });

  // Regroup runs while the first project scrolls from one screen below the middle up to the middle.
  // (No chapters on the page, e.g. the cable-map work section: the network keeps its hero shape.)
  const regroup = centers.length > 0 ? smoothstep(0, 1, 1 - (centers[0] - middle) / viewportHeight) : 0;

  // Focus: between two projects, hold still while one is centred, then move in the gap.
  // That way the camera rests while you read and only glides between projects.
  let focus = 0;
  for (let i = 0; i < centers.length - 1; i++) {
    if (middle >= centers[i]) {
      const progress = (middle - centers[i]) / (centers[i + 1] - centers[i]);
      focus = i + smoothstep(0.3, 0.7, progress);
    }
  }

  // Quiet fades in as the section after the work section rises into the lower half of the screen.
  const quietSection = document.querySelector<HTMLElement>("[data-scene-quiet]");
  let quiet = 0;
  if (quietSection) {
    const top = quietSection.getBoundingClientRect().top;
    quiet = smoothstep(viewportHeight * 0.95, viewportHeight * 0.35, top);
  }

  return { regroup, focus, quiet };
}
