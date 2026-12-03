// The still picture of the network: shown while the 3D scene loads and when WebGL is missing.
// Drawn from the same data as the 3D scene (network-layout.ts), flattened with a simple perspective.
import { buildNetwork, cablePoints, type Vec3 } from "./network-layout";
import { ACCENT } from "@/lib/accent";

const CAMERA_DISTANCE = 13.5;
const FOCAL = 9; // bigger = more zoomed in

// 3D point -> 2D point on the SVG, like a camera looking straight at the network.
function project([x, y, z]: Vec3) {
  const scale = FOCAL / (CAMERA_DISTANCE - z);
  return { x: x * scale, y: -y * scale, scale };
}

export function NetworkFallback({ isPhone = false }: { isPhone?: boolean }) {
  const { nodes, cables } = buildNetwork(isPhone);
  const pulseCable = 3; // one cable shows a frozen pulse of light

  return (
    <svg
      viewBox={isPhone ? "-1.9 -2.6 3.8 5.2" : "-3.3 -2.1 6.6 4.2"}
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="fallback-module" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a4c53" />
          <stop offset="1" stopColor="#1d1e22" />
        </linearGradient>
        <radialGradient id="fallback-glow">
          <stop offset="0" stopColor={ACCENT} stopOpacity="0.9" />
          <stop offset="1" stopColor={ACCENT} stopOpacity="0" />
        </radialGradient>
      </defs>

      {cables.map((cable, i) => {
        const [start, handleA, handleB, end] = cablePoints(nodes[cable.from].position, nodes[cable.to].position).map(project);
        const path = `M ${start.x} ${start.y} C ${handleA.x} ${handleA.y} ${handleB.x} ${handleB.y} ${end.x} ${end.y}`;
        return (
          <g key={cable.id}>
            <path d={path} fill="none" stroke="#2c2d32" strokeWidth={0.045} strokeLinecap="round" />
            {i === pulseCable && (
              <path
                d={path}
                fill="none"
                stroke={ACCENT}
                strokeWidth={0.05}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="0.12 1"
                strokeDashoffset={-0.45}
              />
            )}
          </g>
        );
      })}

      {nodes.map((node) => {
        const point = project(node.position);
        const width = 0.62 * point.scale;
        const height = 0.26 * point.scale;
        return (
          <g key={node.id} opacity={0.55 + point.scale * 0.35}>
            <rect
              x={point.x - width / 2}
              y={point.y - height / 2}
              width={width}
              height={height}
              rx={0.06}
              fill="url(#fallback-module)"
              stroke="#5a5c63"
              strokeWidth={0.012}
            />
            <circle cx={point.x + width * 0.34} cy={point.y - height * 0.1} r={0.022} fill="#c9ccd3" />
          </g>
        );
      })}
    </svg>
  );
}
