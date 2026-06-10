'use client';

// Binanın tüm yapısal kutuları (duvarlar, döşemeler, merdiven, parapet,
// pencere çıtaları, balkonlar...) TEK InstancedMesh ile çizilir → 1 draw call.
// Camlar ayrı bir InstancedMesh'tedir (transparan materyal).

import { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
import { boxes, glassBoxes } from '@/lib/layout';
import { glassMat, unitBox } from './prims';

const tmpPos = new THREE.Vector3();
const tmpQuat = new THREE.Quaternion();
const tmpScale = new THREE.Vector3();
const tmpEuler = new THREE.Euler();
const tmpMat = new THREE.Matrix4();
const tmpColor = new THREE.Color();

export function Structure() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const glassRef = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    boxes.forEach((b, i) => {
      const cy = b.rot ? b.y : b.y + b.h / 2;
      tmpPos.set(b.x, cy, b.z);
      if (b.rot) tmpEuler.set(b.rot[0], b.rot[1], b.rot[2]);
      else tmpEuler.set(0, 0, 0);
      tmpQuat.setFromEuler(tmpEuler);
      tmpScale.set(b.w, b.h, b.d);
      tmpMat.compose(tmpPos, tmpQuat, tmpScale);
      mesh.setMatrixAt(i, tmpMat);
      mesh.setColorAt(i, tmpColor.set(b.color));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, []);

  useLayoutEffect(() => {
    const mesh = glassRef.current;
    if (!mesh) return;
    glassBoxes.forEach((g, i) => {
      tmpPos.set(g.x, g.y + g.h / 2, g.z);
      tmpQuat.identity();
      tmpScale.set(g.w, g.h, g.d);
      tmpMat.compose(tmpPos, tmpQuat, tmpScale);
      mesh.setMatrixAt(i, tmpMat);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <>
      <instancedMesh
        ref={ref}
        args={[unitBox, undefined, boxes.length]}
        castShadow
        receiveShadow
        frustumCulled={false}
      >
        <meshStandardMaterial roughness={0.92} />
      </instancedMesh>
      <instancedMesh
        ref={glassRef}
        args={[unitBox, glassMat, glassBoxes.length]}
        frustumCulled={false}
      />
    </>
  );
}
