'use client';

// Düşük maliyetli paylaşılan primitifler:
// tek geometri + renk başına önbelleğe alınmış materyal → minimum GPU yükü.

import * as THREE from 'three';

export const unitBox = new THREE.BoxGeometry(1, 1, 1);
export const unitCylinder = new THREE.CylinderGeometry(0.5, 0.5, 1, 20);
export const unitSphere = new THREE.SphereGeometry(0.5, 18, 14);

const cache = new Map<string, THREE.MeshStandardMaterial>();

export function mat(color: string, roughness = 0.85, metalness = 0): THREE.MeshStandardMaterial {
  const key = `${color}|${roughness}|${metalness}`;
  let m = cache.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({ color, roughness, metalness });
    cache.set(key, m);
  }
  return m;
}

export const glassMat = new THREE.MeshStandardMaterial({
  color: '#9fc6d6',
  roughness: 0.12,
  metalness: 0.15,
  transparent: true,
  opacity: 0.32,
  depthWrite: false,
});

type PrimProps = {
  p: [number, number, number];
  s: [number, number, number];
  c: string;
  r?: [number, number, number];
  rough?: number;
  metal?: number;
  shadow?: boolean;
};

/** Kutu primitifi */
export function B({ p, s, c, r, rough = 0.85, metal = 0, shadow = true }: PrimProps) {
  return (
    <mesh
      geometry={unitBox}
      material={mat(c, rough, metal)}
      position={p}
      scale={s}
      rotation={r}
      castShadow={shadow}
      receiveShadow
    />
  );
}

/** Silindir primitifi — s: [çap, yükseklik, çap] */
export function Cy({ p, s, c, r, rough = 0.85, metal = 0, shadow = true }: PrimProps) {
  return (
    <mesh
      geometry={unitCylinder}
      material={mat(c, rough, metal)}
      position={p}
      scale={s}
      rotation={r}
      castShadow={shadow}
      receiveShadow
    />
  );
}

/** Küre primitifi — s: [çap, çap, çap] */
export function Sp({ p, s, c, rough = 0.85, metal = 0, shadow = true }: PrimProps) {
  return (
    <mesh
      geometry={unitSphere}
      material={mat(c, rough, metal)}
      position={p}
      scale={s}
      castShadow={shadow}
      receiveShadow
    />
  );
}

/** Cam panel */
export function Gl({ p, s, r }: { p: [number, number, number]; s: [number, number, number]; r?: [number, number, number] }) {
  return <mesh geometry={unitBox} material={glassMat} position={p} scale={s} rotation={r} />;
}
