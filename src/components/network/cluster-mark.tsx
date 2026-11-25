// A small map of the five project clusters with one of them lit: "you are here".
// Drawn from the same network data as the 3D scene, laid out in a row.
import { CLUSTER_COUNT, buildNetwork, clusterCenter } from "./network-layout";

const ROW_GAP = 2.4; // horizontal distance between clusters in the drawing

export function ClusterMark({ active, className, led = true }: { active: number; className?: string; led?: boolean }) {
  const { nodes, cables } = buildNetwork(false);

  // Each node keeps its shape inside the cluster, but clusters sit side by side.
  const points = nodes.map((node) => {
    const center = clusterCenter(node.cluster);
    return {
      x: (node.cluster - (CLUSTER_COUNT - 1) / 2) * ROW_GAP + (node.grouped[0] - center[0]),
      y: -(node.grouped[1] - center[1]) - (node.grouped[2] - center[2]) * 0.25,
    };
  });

  return (
    <svg viewBox="-6.2 -1.1 12.4 2.2" className={className} aria-hidden="true" focusable="false">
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
            strokeWidth={0.04}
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
            strokeWidth={0.02}
          />
        );
      })}
      {/* One blue LED on the lit cluster: the only accent on the page header. Off where blue is already used nearby. */}
      {led && (
        <circle
        cx={points[active * (nodes.length / CLUSTER_COUNT)].x + 0.15}
        cy={points[active * (nodes.length / CLUSTER_COUNT)].y - 0.02}
        r={0.035}
          fill="#3d8bff"
        />
      )}
    </svg>
  );
}
