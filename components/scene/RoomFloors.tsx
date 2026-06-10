'use client';

// Oda bazlı zemin kaplamaları: hem görsel (parke/seramik) hem de
// tıklanabilir hotspot yüzeyi (raycast hedefi).

import { useEffect, useRef } from 'react';
import type * as THREE from 'three';
import type { ThreeEvent } from '@react-three/fiber';
import { ROOMS, type RoomDef } from '@/lib/rooms';
import { useTour } from '@/components/TourContext';
import { mat } from './prims';

function RoomFloor({ room }: { room: RoomDef }) {
  const tour = useTour();
  const ref = useRef<THREE.Mesh>(null);
  const { x1, z1, x2, z2 } = room.rect;
  const y = room.level * 3 + 0.012;

  useEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    mesh.userData.roomId = room.id;
    const list = tour.interactives.current;
    list.push(mesh);
    return () => {
      const idx = list.indexOf(mesh);
      if (idx >= 0) list.splice(idx, 1);
    };
  }, [room.id, tour.interactives]);

  const onClick = (e: ThreeEvent<MouseEvent>) => {
    // Pointer lock aktifken merkez-raycast (PlayerControls) devrede; çift tetiklemeyi önle
    if (document.pointerLockElement) return;
    e.stopPropagation();
    tour.setActiveRoomId(room.id);
  };

  return (
    <mesh
      ref={ref}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[(x1 + x2) / 2, y, (z1 + z2) / 2]}
      material={mat(room.floorColor, 0.8)}
      receiveShadow
      onClick={onClick}
    >
      <planeGeometry args={[x2 - x1, z2 - z1]} />
    </mesh>
  );
}

export function RoomFloors() {
  return (
    <>
      {ROOMS.map((room) => (
        <RoomFloor key={room.id} room={room} />
      ))}
    </>
  );
}
