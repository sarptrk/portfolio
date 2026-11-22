"use client";

// A patch cable: a rubber tube hanging between two modules, with a plug at each end.
import type { Ref } from "react";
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

// The tube around that path. Rebuilt only while the network is regrouping.
export function makeCableGeometry(curve: THREE.Curve<THREE.Vector3>, segments: number) {
  return new THREE.TubeGeometry(curve, segments, CABLE_RADIUS, 8, false);
}

// Puts a plug on one end of the cable, pointing along the cable.
export function placePlug(plug: THREE.Object3D, curve: THREE.Curve<THREE.Vector3>, atStart: boolean) {
  const t = atStart ? 0 : 1;
  const tangent = curve.getTangent(t);
  if (!atStart) tangent.negate();
  plug.position.copy(curve.getPoint(t));
  plug.quaternion.setFromUnitVectors(UP, tangent);
}

type PatchCableProps = {
  geometry: THREE.BufferGeometry;
  material: THREE.Material;
  plugMaterial: THREE.Material;
  ref: Ref<THREE.Mesh>;
  startPlugRef: Ref<THREE.Mesh>;
  endPlugRef: Ref<THREE.Mesh>;
};

export function PatchCable({ geometry, material, plugMaterial, ref, startPlugRef, endPlugRef }: PatchCableProps) {
  return (
    <>
      <mesh ref={ref} geometry={geometry} material={material} />
      <mesh ref={startPlugRef} material={plugMaterial}>
        <cylinderGeometry args={[0.032, 0.032, 0.11, 12]} />
      </mesh>
      <mesh ref={endPlugRef} material={plugMaterial}>
        <cylinderGeometry args={[0.032, 0.032, 0.11, 12]} />
      </mesh>
    </>
  );
}
