'use client';

// Çevre: zemin, giriş yolu, prosedürel ağaçlar (instanced).

import { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
import { COLORS as C } from '@/lib/constants';
import { mat, unitCylinder, unitSphere } from './prims';

// [x, z, ölçek]
const TREES: Array<[number, number, number]> = [
  [-12, 8, 1.1],
  [12, 6.5, 1.3],
  [-10.5, -8.5, 1.0],
  [11, -9, 1.25],
  [-14, -1, 1.2],
  [14.5, 1, 1.0],
  [6.5, 12, 0.9],
  [-6.5, 13, 1.15],
  [-17, 5, 1.0],
  [17, -5, 1.1],
];

const tmp = new THREE.Object3D();

function Trees() {
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const leafRef = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const trunk = trunkRef.current;
    const leaf = leafRef.current;
    if (!trunk || !leaf) return;
    TREES.forEach(([x, z, s], i) => {
      tmp.position.set(x, 1.1 * s, z);
      tmp.scale.set(0.32 * s, 2.2 * s, 0.32 * s);
      tmp.rotation.set(0, 0, 0);
      tmp.updateMatrix();
      trunk.setMatrixAt(i, tmp.matrix);

      tmp.position.set(x, 2.9 * s, z);
      tmp.scale.set(2.6 * s, 2.4 * s, 2.6 * s);
      tmp.updateMatrix();
      leaf.setMatrixAt(i, tmp.matrix);
    });
    trunk.instanceMatrix.needsUpdate = true;
    leaf.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <>
      <instancedMesh
        ref={trunkRef}
        args={[unitCylinder, mat(C.trunk, 0.95), TREES.length]}
        castShadow
        receiveShadow
      />
      <instancedMesh
        ref={leafRef}
        args={[unitSphere, mat(C.leaf, 0.95), TREES.length]}
        castShadow
        receiveShadow
      />
    </>
  );
}

export function Ground() {
  return (
    <group>
      {/* Arazi */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[90, 90]} />
        <meshStandardMaterial color={C.ground} roughness={1} />
      </mesh>
      {/* Giriş yolu */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 10.5]} receiveShadow>
        <planeGeometry args={[2.2, 9.5]} />
        <meshStandardMaterial color={C.path} roughness={0.95} />
      </mesh>
      {/* Bina çevresi kaldırım bandı */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, 0]} receiveShadow>
        <planeGeometry args={[16.4, 12.4]} />
        <meshStandardMaterial color="#8b877e" roughness={0.95} />
      </mesh>
      <Trees />
    </group>
  );
}
