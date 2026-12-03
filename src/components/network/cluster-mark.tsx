// A small map of the project clusters with one of them lit: "you are here".
// Drawn from the same network data as the 3D scene, laid out in a row.
import { CLUSTER_COUNT, buildNetwork } from "./network-layout";
import { ACCENT } from "@/lib/accent";

const ROW_GAP = 2.4; // horizontal distance between clusters in the drawing

type ClusterMarkProps = {
  active: number;
  className?: string;
  led?: boolean;
  zoom?: boolean; // crop to the lit cluster: the picture on project cards without a screenshot
};

export function ClusterMark({ active, className, led = true, zoom = false }: ClusterMarkProps) {
  const { nodes, cables } = buildNetwork(false);

  // Each node keeps its shape inside the cluster, but clusters sit side by side.
  const points = nodes.map((node) => ({
    x: (node.cluster - (CLUSTER_COUNT - 1) / 2) * ROW_GAP + node.ring[0],
    y: -node.ring[1] - node.ring[2] * 0.25,
  }));

  // The whole row by default. Zoomed: a box around the lit cluster's own modules, with some room
  // around them, so the neighbours only peek in at the edges.
  // The whole row: as wide as the clusters need, plus room for their rings at both ends.
  const half = ((CLUSTER_COUNT - 1) / 2) * ROW_GAP + 1.4;
  let viewBox = `${-half} -1.1 ${half * 2} 2.2`;
  if (zoom) {
    const own = points.filter((_, i) => nodes[i].cluster === active);
    const left = Math.min(...own.map((p) => p.x)) - 0.7;
    const right = Math.max(...own.map((p) => p.x)) + 0.7;
    const top = Math.min(...own.map((p) => p.y)) - 0.6;
    const bottom = Math.max(...own.map((p) => p.y)) + 0.8;
    viewBox = `${left} ${top} ${right - left} ${bottom - top}`;
  }
  // Zoomed in, the same line widths would look chunky, so they get thinner.
  const line = zoom ? 0.45 : 1;

  return (
    <svg viewBox={viewBox} className={className} aria-hidden="true" focusable="false">
      {cables.map((cable) => {
        const from = points[cable.from];
        const to = points[cable.to];
        const lit = cable.cluster === active;
        const sag = 0.18 + Math.hypot(to.x - from.x, to.y - from.y) * 0.08;
        return (
          <path
            key={cable.id}
            d={`M ${from.x} ${from.y} Q ${(from.x + to.x) / 2} ${(from.y + to.y) / 2 + sag * 2} ${to.x} ${to.y}`}
            fill="none"
            stroke={lit ? "#8e9099" : "#2c2d32"}
            strokeWidth={0.04 * line}
          />
        );
      })}
      {nodes.map((node, i) => {
        const lit = node.cluster === active;
        return (
          <rect
            key={node.id}
            x={points[i].x - 0.24}
            y={points[i].y - 0.1}
            width={0.48}
            height={0.2}
            rx={0.05}
            fill={lit ? "#5a5d66" : "#1d1e22"}
            stroke={lit ? "#9a9da6" : "#2f3036"}
            strokeWidth={0.02 * line}
          />
        );
      })}
      {/* One blue LED on the lit cluster: the only accent on the page header. Off where blue is already used nearby. */}
      {led && (
        <circle
          cx={points[active * (nodes.length / CLUSTER_COUNT)].x + 0.15}
          cy={points[active * (nodes.length / CLUSTER_COUNT)].y - 0.02}
          r={0.035}
          fill={ACCENT}
        />
      )}
    </svg>
  );
}
