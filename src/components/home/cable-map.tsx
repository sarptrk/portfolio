"use client";

// The work section as a cable map (Sarp's own layout, sketched 2026-11-23):
// a node on the left, the project card on the right, and one cable that runs down the page
// from node to node. Between two cards the cable swings out to the right and back, like a loose cable.
//
// How it moves (only when you scroll; nothing runs on a timer):
// - The cable is lit down to a line 60% down the screen. Scroll down and it grows, scroll up and it shrinks.
// - A small blue light sits at the tip of the lit cable: the signal travelling down (the only blue here).
// - When the tip reaches a project's node, the node lights up in the project's colour and the card rises into place.
// Reduced motion: the whole cable is lit at once and every card is simply there.
// Without JavaScript the cards are plain and readable; only the cable is missing.
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import type { Project } from "@/content/projects";
import { workSection } from "@/content/ui";
import { ClusterMark } from "@/components/network/cluster-mark";
import { ACCENT } from "@/lib/accent";

const DRAW_LINE = 0.6; // where the tip of the cable sits, as a share of the screen height
const NODE_X = { phone: 7, desktop: 24 }; // the cable's x position inside the map, in px
const SWING = 0.5; // how far right the cable swings between two cards (share of the free width)

// A soft radial gradient in the project's colour, behind the card.
const CARD_HALO =
  "pointer-events-none absolute -inset-x-6 -inset-y-14 -z-10 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--tone)_24%,transparent),transparent)] md:-inset-x-20 md:-inset-y-24";
// The card surface: a grid with a faint wash of the project's colour from the top-right.
const CARD_SHELL =
  "grid overflow-hidden rounded-3xl border bg-surface bg-[radial-gradient(120%_90%_at_100%_0%,color-mix(in_oklab,var(--tone)_20%,transparent),transparent_65%)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]";
// The current project's card: a lit edge and glow in its colour.
const CARD_CURRENT =
  "border-[color-mix(in_oklab,var(--tone)_45%,transparent)] shadow-[0_0_80px_-24px_color-mix(in_oklab,var(--tone)_55%,transparent)]";
// The live dot beside the period: a small glow in the project's colour.
const LIVE_DOT =
  "mr-2.5 inline-block size-1.5 rounded-full bg-(--tone) align-middle shadow-[0_0_8px_2px_color-mix(in_oklab,var(--tone)_60%,transparent)]";
// A radial gradient in the project's colour for cards without a screenshot.
const CLUSTER_HALO =
  "absolute inset-0 flex flex-col justify-center bg-[radial-gradient(120%_90%_at_50%_0%,color-mix(in_oklab,var(--tone)_26%,transparent),transparent)] p-5";

type Sample = { y: number; length: number };

// Builds the cable as one SVG path: straight down beside each card, an S-curve out and back in each gap.
function buildPath(x: number, nodes: number[], cards: { top: number; bottom: number }[], width: number) {
  let d = `M ${x} 0 L ${x} ${nodes[0]}`;
  const swingX = x + (width - x) * SWING;
  for (let i = 0; i < nodes.length - 1; i++) {
    const from = cards[i].bottom;
    const to = cards[i + 1].top;
    const gap = to - from;
    const mid = from + gap / 2;
    d += ` L ${x} ${from}`;
    d += ` C ${x} ${from + gap * 0.3} ${swingX} ${mid - gap * 0.3} ${swingX} ${mid}`;
    d += ` C ${swingX} ${mid + gap * 0.3} ${x} ${to - gap * 0.3} ${x} ${to}`;
    d += ` L ${x} ${nodes[i + 1]}`;
  }
  return d;
}

// The path only ever goes down, so "how much cable reaches height y" is a simple lookup.
function lengthAtY(samples: Sample[], y: number) {
  if (y <= samples[0].y) return 0;
  const last = samples[samples.length - 1];
  if (y >= last.y) return last.length;
  let low = 0;
  let high = samples.length - 1;
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if (samples[middle].y <= y) low = middle;
    else high = middle;
  }
  const a = samples[low];
  const b = samples[high];
  const t = b.y === a.y ? 0 : (y - a.y) / (b.y - a.y);
  return a.length + (b.length - a.length) * t;
}

// The card boxes and the node centres, in pixels from the map's top edge.
function measureStops(stops: HTMLElement[], mapTop: number) {
  const cards = stops.map((stop) => {
    const rect = stop.getBoundingClientRect();
    return { top: rect.top - mapTop, bottom: rect.bottom - mapTop };
  });
  const nodeYs = stops.map((stop) => {
    const node = stop.querySelector<HTMLElement>("[data-cable-node]");
    const rect = (node ?? stop).getBoundingClientRect();
    return rect.top + rect.height / 2 - mapTop;
  });
  return { cards, nodeYs };
}

// Sizes the SVG, draws the path into both layers, and returns its total length.
function drawCable(
  svg: SVGSVGElement,
  route: SVGPathElement,
  lit: SVGPathElement,
  x: number,
  nodeYs: number[],
  cards: { top: number; bottom: number }[],
  width: number,
  height: number,
) {
  svg.setAttribute("width", String(width));
  svg.setAttribute("height", String(height));
  const d = buildPath(x, nodeYs, cards, width);
  route.setAttribute("d", d);
  lit.setAttribute("d", d);
  return lit.getTotalLength();
}

// Samples the path every few pixels, so a screen height can be turned into a cable length.
function sampleCable(lit: SVGPathElement, total: number) {
  const samples: Sample[] = [];
  for (let length = 0; length <= total; length += 4) {
    samples.push({ y: lit.getPointAtLength(length).y, length });
  }
  samples.push({ y: lit.getPointAtLength(total).y, length: total });
  return samples;
}

// Lights the cable down to `length` and moves the blue tip to its end.
function drawTip(lit: SVGPathElement, tip: SVGGElement, total: number, length: number, still: boolean) {
  lit.style.strokeDashoffset = `${total - length}`;
  const point = lit.getPointAtLength(length);
  tip.setAttribute("transform", `translate(${point.x} ${point.y})`);
  tip.style.opacity = !still && length > 0 && length < total ? "1" : "0";
}

// Marks every project the cable has reached; the last one is the current project.
function markReached(stops: HTMLElement[], nodeYs: number[], lineY: number, still: boolean) {
  let current = -1;
  stops.forEach((stop, i) => {
    const reached = still || nodeYs[i] <= lineY;
    stop.toggleAttribute("data-reached", reached);
    if (reached) current = i;
  });
  stops.forEach((stop, i) => stop.toggleAttribute("data-current", i === current));
}

type Props = { projects: Project[] };

export function CableMap({ projects }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const litRef = useRef<SVGPathElement>(null);
  const tipRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const map = mapRef.current;
    const svg = svgRef.current;
    const route = routeRef.current;
    const lit = litRef.current;
    const tip = tipRef.current;
    if (!map || !svg || !route || !lit || !tip) return;

    const stops = Array.from(map.querySelectorAll<HTMLElement>("[data-cable-stop]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let samples: Sample[] = [];
    let total = 0;
    let nodeYs: number[] = [];
    let frame = 0;

    // Applies the current scroll position: lights the cable and marks the reached projects.
    const update = () => {
      frame = 0;
      if (samples.length === 0) return;
      const box = map.getBoundingClientRect();
      const lineY = window.innerHeight * DRAW_LINE - box.top;
      const still = reducedMotion.matches;
      const length = still ? total : lengthAtY(samples, lineY);
      drawTip(lit, tip, total, length, still);
      markReached(stops, nodeYs, lineY, still);
    };

    // Measures the cards, redraws the path, samples it, then updates once. Runs again on every resize.
    const measure = () => {
      const box = map.getBoundingClientRect();
      const isPhone = !window.matchMedia("(min-width: 48rem)").matches; // the same switch as Tailwind's md:
      const x = isPhone ? NODE_X.phone : NODE_X.desktop;
      const measured = measureStops(stops, box.top);
      nodeYs = measured.nodeYs;

      total = drawCable(svg, route, lit, x, measured.nodeYs, measured.cards, box.width, box.height);
      lit.style.strokeDasharray = `${total}`;
      samples = sampleCable(lit, total);
      map.setAttribute("data-cable-armed", "");
      update();
    };

    // Coalesces scroll events into at most one update per animation frame.
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const resize = new ResizeObserver(measure);
    resize.observe(map);
    window.addEventListener("scroll", onScroll, { passive: true });
    reducedMotion.addEventListener("change", update);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", onScroll);
      reducedMotion.removeEventListener("change", update);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={mapRef} className="relative">
      {/* The cable: a faint route for the whole way, the lit part on top, and the blue tip. */}
      <svg ref={svgRef} aria-hidden="true" focusable="false" className="pointer-events-none absolute top-0 left-0 overflow-visible">
        <path ref={routeRef} fill="none" stroke="rgb(255 255 255 / 0.07)" strokeWidth={2} />
        <path ref={litRef} fill="none" stroke="rgb(245 245 247 / 0.5)" strokeWidth={2} strokeLinecap="round" />
        <g ref={tipRef} style={{ opacity: 0 }}>
          <circle r={11} fill={ACCENT} fillOpacity={0.22} />
          <circle r={3.5} fill={ACCENT} />
        </g>
      </svg>

      <div className="pl-8 pt-[14svh] pb-[16svh] md:pl-24 md:pt-[18svh] md:pb-[22svh]">
        <h2 id="work-heading" className="type-label text-muted">
          {workSection.heading}
        </h2>
        <p className="type-heading mt-4 max-w-[36rem] text-balance">{workSection.intro}</p>
      </div>

      <ol className="flex flex-col gap-[22svh] pb-[22svh] md:gap-[26svh]">
        {projects.map((project, index) => (
          <CableStop key={project.slug} project={project} index={index} />
        ))}
      </ol>
    </div>
  );
}

function CableStop({ project, index }: { project: Project; index: number }) {
  const current = project.current === true;

  return (
    <li data-cable-stop className="relative pl-8 md:pl-24" style={{ "--tone": project.tone } as CSSProperties}>
      {/* The node on the cable, level with the card's first line. */}
      <span data-cable-node aria-hidden="true" className="cable-node absolute top-10 left-0 md:top-14 md:left-[17px]" />

      <article aria-labelledby={`project-${project.slug}`} className="cable-card relative isolate">
        {/* A soft light in the project's colour behind the card. */}
        <div aria-hidden="true" className={CARD_HALO} />

        {/* The project running right now (Sam) gets a lit edge in its colour instead of the plain one. */}
        <div className={`${CARD_SHELL} ${current ? CARD_CURRENT : "border-white/[0.08]"}`}>
          <div className="flex flex-col p-6 md:p-10">
            <p className="type-label text-(--tone)">
              {/* Live dot: this one is running right now. Static, the cable tip is the only motion here. */}
              {current && (
                <span aria-hidden="true" className={LIVE_DOT} />
              )}
              {project.period} · {project.role}
            </p>
            <h3 id={`project-${project.slug}`} className="type-heading mt-4 scroll-mt-[38svh]">
              {project.title}
            </h3>
            <p className="mt-3 text-lg leading-snug tracking-[-0.01em] md:text-xl">{project.tagline}</p>
            {/* One line on what came out of it. The full story is on the project page. */}
            <p className="mt-5 text-[15px] leading-relaxed text-muted">{project.outcome}</p>
            <Link
              href={`/work/${project.slug}`}
              className="pressable mt-8 inline-flex items-center gap-2 self-start rounded-full border border-white/15 px-5 py-2.5 text-[15px] hover:border-white/40 hover:bg-white/[0.04]"
            >
              {workSection.readMore}
              <span className="sr-only">: {project.title}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="order-first p-3 md:order-none md:p-4 md:pl-0">
            <figure className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-graphite md:aspect-auto md:h-full md:min-h-[22rem]">
              {project.visual ? (
                <Image
                  src={project.visual.src}
                  alt={project.visual.alt}
                  fill
                  sizes="(min-width: 768px) 40rem, 100vw"
                  className="object-cover object-left-top"
                />
              ) : (
                // No screenshot (and none coming for some projects): the project's cluster drawing instead.
                <div className={CLUSTER_HALO}>
                  <ClusterMark active={index} led={false} zoom className="mx-auto max-h-[80%] w-[72%]" />
                </div>
              )}
            </figure>
          </div>
        </div>
      </article>
    </li>
  );
}
