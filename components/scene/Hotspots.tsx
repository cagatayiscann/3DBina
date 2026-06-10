'use client';

// Odalardaki tıklanabilir bilgi işaretçileri.
// Kamera karşısına dönen (billboard) halka + nokta; hafif salınım animasyonlu.

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import type { ThreeEvent } from '@react-three/fiber';
import { Billboard } from '@react-three/drei';
import { ROOMS, type RoomDef } from '@/lib/rooms';
import { useTour } from '@/components/TourContext';

function Marker({ room }: { room: RoomDef }) {
  const tour = useTour();
  const group = useRef<THREE.Group>(null);
  const hitRef = useRef<THREE.Mesh>(null);
  const ringMat = useRef<THREE.MeshBasicMaterial>(null);
  const active = tour.activeRoomId === room.id;

  useEffect(() => {
    const mesh = hitRef.current;
    if (!mesh) return;
    mesh.userData.roomId = room.id;
    const list = tour.interactives.current;
    list.push(mesh);
    return () => {
      const idx = list.indexOf(mesh);
      if (idx >= 0) list.splice(idx, 1);
    };
  }, [room.id, tour.interactives]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const g = group.current;
    if (g) {
      g.position.y = room.hotspot[1] + Math.sin(t * 1.8 + room.hotspot[0]) * 0.07;
      const s = 1 + Math.sin(t * 2.4) * 0.07;
      g.scale.setScalar(s);
    }
    if (ringMat.current) {
      ringMat.current.opacity = 0.55 + Math.sin(t * 2.4) * 0.25;
    }
  });

  const onClick = (e: ThreeEvent<MouseEvent>) => {
    if (document.pointerLockElement) return; // kilitliyken merkez raycast devrede
    e.stopPropagation();
    tour.setActiveRoomId(room.id);
  };

  const onOver = () => {
    if (!document.pointerLockElement) document.body.style.cursor = 'pointer';
  };
  const onOut = () => {
    document.body.style.cursor = 'auto';
  };

  return (
    <group ref={group} position={room.hotspot}>
      <Billboard>
        {/* Görünmez ama raycast'i kolaylaştıran geniş hedef */}
        <mesh ref={hitRef} onClick={onClick} onPointerOver={onOver} onPointerOut={onOut}>
          <circleGeometry args={[0.34, 16]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        <mesh>
          <circleGeometry args={[0.13, 24]} />
          <meshBasicMaterial color={active ? '#ffffff' : room.accent} transparent opacity={0.95} depthWrite={false} />
        </mesh>
        <mesh>
          <ringGeometry args={[0.2, 0.25, 32]} />
          <meshBasicMaterial
            ref={ringMat}
            color={active ? '#ffffff' : room.accent}
            transparent
            opacity={0.7}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      </Billboard>
    </group>
  );
}

export function Hotspots() {
  return (
    <>
      {ROOMS.map((room) => (
        <Marker key={room.id} room={room} />
      ))}
    </>
  );
}
