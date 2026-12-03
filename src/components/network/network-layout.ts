// The agent network as plain data: where every node sits and which nodes a cable joins.
// agent-network.tsx (3D), cluster-mark.tsx (the small maps) and network-fallback.tsx (static SVG)
// all build from it, so they show the same network. Units are three.js world units (roughly metres).

export type Vec3 = [number, number, number];

export type AgentNode = {
  id: number;
  cluster: number; // which project this node belongs to (0 to CLUSTER_COUNT - 1)
  position: Vec3; // where the module sits in the 3D scene: one loose network
  ring: Vec3; // position inside its project's cluster, relative to the cluster's centre (drawn by cluster-mark.tsx)
  turn: number; // small rotation so the modules don't look copy-pasted
};

export type CableLink = {
  id: number;
  from: number; // node id
  to: number; // node id
  cluster: number | null; // null = a cable that links two clusters
};

export type Network = {
  nodes: AgentNode[];
  cables: CableLink[];
};

export const CLUSTER_COUNT = 6; // one per project in projects.ts (keep the two in step)

// A tiny seeded random generator (mulberry32). Same seed = same network on every load,
// which keeps the server-rendered SVG fallback and the 3D scene identical.
function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function distance(a: Vec3, b: Vec3) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

// Phones get fewer nodes and a narrower, taller network (same idea, less work for the GPU).
export function buildNetwork(isPhone: boolean): Network {
  const nodesPerCluster = isPhone ? 3 : 4;
  // Hero layout: the groups sit around an ellipse, each one loosely scattered,
  // so cables stay short and the whole thing reads as one calm network.
  const ellipseX = isPhone ? 1.15 : 2.2;
  const ellipseY = isPhone ? 1.9 : 1.2;
  const scatter = isPhone ? 0.75 : 0.95;
  const random = seededRandom(7);
  const nodes: AgentNode[] = [];

  for (let cluster = 0; cluster < CLUSTER_COUNT; cluster++) {
    const groupAngle = (cluster / CLUSTER_COUNT) * Math.PI * 2 + 0.5;
    const groupCenter: Vec3 = [
      Math.cos(groupAngle) * ellipseX,
      Math.sin(groupAngle) * ellipseY,
      (random() * 2 - 1) * 0.8,
    ];

    for (let slot = 0; slot < nodesPerCluster; slot++) {
      // Idle: a random spot near the group's centre, retrying if it is too close to another node.
      let position: Vec3 = groupCenter;
      for (let attempt = 0; attempt < 80; attempt++) {
        position = [
          groupCenter[0] + (random() * 2 - 1) * scatter,
          groupCenter[1] + (random() * 2 - 1) * scatter * 0.8,
          groupCenter[2] + (random() * 2 - 1) * scatter,
        ];
        if (nodes.every((other) => distance(other.position, position) > 0.85)) break;
      }

      // Ring: inside its cluster, each node sits on a small tilted ring (used by the cluster mark).
      const angle = (slot / nodesPerCluster) * Math.PI * 2 + cluster * 0.9;
      const ringRadius = isPhone ? 0.62 : 0.8;
      const ring: Vec3 = [
        Math.cos(angle) * ringRadius,
        Math.sin(angle) * ringRadius * 0.55,
        Math.sin(angle + 1.2) * ringRadius * 0.6,
      ];

      nodes.push({
        id: nodes.length,
        cluster,
        position,
        ring,
        turn: (random() * 2 - 1) * 0.5,
      });
    }
  }

  const cables: CableLink[] = [];

  // Inside each cluster: a ring of cables (node 0 -> 1 -> 2 -> ... -> back to 0).
  for (let cluster = 0; cluster < CLUSTER_COUNT; cluster++) {
    const first = cluster * nodesPerCluster;
    for (let slot = 0; slot < nodesPerCluster; slot++) {
      const from = first + slot;
      const to = first + ((slot + 1) % nodesPerCluster);
      cables.push({ id: cables.length, from, to, cluster });
    }
  }

  // Between clusters: one cable from each cluster to the next, so it stays one network.
  for (let cluster = 0; cluster < CLUSTER_COUNT - 1; cluster++) {
    const from = cluster * nodesPerCluster;
    const to = (cluster + 1) * nodesPerCluster + 1;
    cables.push({ id: cables.length, from, to, cluster: null });
  }

  return { nodes, cables };
}

// A cable as four points (a cubic curve): it leaves one module's side port, hangs, and
// enters the other module's side port, like a real patch cable.
//   start/end:     the ports, on the left or right face of each module
//   handles:       pull the cable out sideways from each port, and down a little (the sag)
export function cablePoints(from: Vec3, to: Vec3): [Vec3, Vec3, Vec3, Vec3] {
  // Leave through the side that faces the other module.
  const side = to[0] >= from[0] ? 1 : -1;
  const start: Vec3 = [from[0] + side * 0.31, from[1] - 0.02, from[2]];
  const end: Vec3 = [to[0] - side * 0.31, to[1] - 0.02, to[2]];

  // Longer cables sag more. A cubic curve's middle drops by 3/4 of the handle drop.
  const sag = 0.1 + distance(start, end) * 0.14;
  const drop = sag / 0.75;
  const reach = 0.35 + distance(start, end) * 0.2; // how far the cable sticks out before it bends

  const handleA: Vec3 = [start[0] + side * reach, start[1] - drop, start[2]];
  const handleB: Vec3 = [end[0] - side * reach, end[1] - drop, end[2]];
  return [start, handleA, handleB, end];
}
