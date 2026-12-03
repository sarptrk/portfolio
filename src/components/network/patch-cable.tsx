// A patch cable: a rubber tube hanging between two modules, with a plug at each end.
// The modules never move, so each cable is built once.
// No "use client": only agent-network.tsx imports this, so it is already in the client bundle.
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { cablePoints, type Vec3 } from "./network-layout";

const CABLE_RADIUS = 0.02;
const UP = new THREE.Vector3(0, 1, 0);

// The cable's path: from one module's side port to the other's, sagging in between.
export function makeCableCurve(from: Vec3, to: Vec3) {
  const [start, handleA, handleB, end] = cablePoints(from, to);
  return new THREE.CubicBezierCurve3(
    new THREE.Vector3(...start),
    new THREE.Vector3(...handleA),
    new THREE.Vector3(...handleB),
    new THREE.Vector3(...end),
  );
}

// Where a plug sits on one end of the cable, pointing along the cable.
function plugPlacement(curve: THREE.Curve<THREE.Vector3>, atStart: boolean) {
  const t = atStart ? 0 : 1;
  const tangent = curve.getTangent(t);
  if (!atStart) tangent.negate();
  return { position: curve.getPoint(t), quaternion: new THREE.Quaternion().setFromUnitVectors(UP, tangent) };
}

type PatchCableProps = {
  curve: THREE.Curve<THREE.Vector3>;
  segments: number; // how smooth the tube is (fewer on phones)
  material: THREE.Material;
  plugMaterial: THREE.Material;
};

export function PatchCable({ curve, segments, material, plugMaterial }: PatchCableProps) {
  const geometry = useMemo(() => new THREE.TubeGeometry(curve, segments, CABLE_RADIUS, 8, false), [curve, segments]);
  useEffect(() => () => geometry.dispose(), [geometry]); // free GPU memory when the cable goes away
  const start = plugPlacement(curve, true);
  const end = plugPlacement(curve, false);

  return (
    <>
      <mesh geometry={geometry} material={material} />
      <mesh position={start.position} quaternion={start.quaternion} material={plugMaterial}>
        <cylinderGeometry args={[0.032, 0.032, 0.11, 12]} />
      </mesh>
      <mesh position={end.position} quaternion={end.quaternion} material={plugMaterial}>
        <cylinderGeometry args={[0.032, 0.032, 0.11, 12]} />
      </mesh>
    </>
  );
}
