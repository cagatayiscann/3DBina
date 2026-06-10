'use client';

// First-person kontrolcü:
// - Desktop: Pointer Lock + fare ile bakış, WASD/ok tuşları + Shift koşma
// - Mobil: sağ yarı ekran sürükleme ile bakış (joystick TouchControls'ta)
// - Eksen ayrımlı AABB collision, merdiven rampası, kilitliyken merkez raycast

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { EYE, RUN_SPEED, SPAWN, WALK_SPEED } from '@/lib/constants';
import { resolveMovement, targetY } from '@/lib/collision';
import { useKeyboard } from '@/hooks/useKeyboard';
import { useTour } from '@/components/TourContext';

const raycaster = new THREE.Raycaster();
const CENTER = new THREE.Vector2(0, 0);

export function PlayerControls() {
  const { camera, gl } = useThree();
  const tour = useTour();
  const keys = useKeyboard();

  const pos = useRef(new THREE.Vector3(SPAWN.x, 0, SPAWN.z));
  const yaw = useRef(SPAWN.yaw);
  const pitch = useRef(0);

  const {
    flags,
    isTouch,
    setLocked,
    setActiveRoomId,
    lockRef,
    resetRef,
    interactives,
    player,
    touchMove,
  } = tour;

  // Ana sayfaya dönüşte oyuncuyu başlangıç noktasına al
  useEffect(() => {
    resetRef.current = () => {
      pos.current.set(SPAWN.x, 0, SPAWN.z);
      yaw.current = SPAWN.yaw;
      pitch.current = 0;
    };
  }, [resetRef]);

  // Pointer lock + fare bakışı + merkez tıklama (desktop)
  useEffect(() => {
    const el = gl.domElement;
    lockRef.current = () => {
      el.requestPointerLock();
    };

    const onLockChange = () => setLocked(document.pointerLockElement === el);

    const onMouseMove = (e: MouseEvent) => {
      if (document.pointerLockElement !== el) return;
      yaw.current -= e.movementX * 0.0023;
      pitch.current = THREE.MathUtils.clamp(pitch.current - e.movementY * 0.0023, -1.45, 1.45);
    };

    const onMouseDown = (e: MouseEvent) => {
      if (document.pointerLockElement !== el || e.button !== 0) return;
      raycaster.setFromCamera(CENTER, camera);
      const hits = raycaster.intersectObjects(interactives.current, false);
      const hit = hits.find((h) => h.distance < 12 && h.object.userData.roomId);
      if (hit) setActiveRoomId(hit.object.userData.roomId as string);
    };

    document.addEventListener('pointerlockchange', onLockChange);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    return () => {
      document.removeEventListener('pointerlockchange', onLockChange);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
    };
  }, [camera, gl, lockRef, setLocked, setActiveRoomId, interactives]);

  // Mobil bakış: sağ bölgede sürükleme
  useEffect(() => {
    if (!isTouch) return;
    const el = gl.domElement;
    let lookId = -1;
    let lx = 0;
    let ly = 0;

    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return;
      if (lookId === -1 && e.clientX > window.innerWidth * 0.4) {
        lookId = e.pointerId;
        lx = e.clientX;
        ly = e.clientY;
      }
    };
    const move = (e: PointerEvent) => {
      if (e.pointerId !== lookId) return;
      yaw.current -= (e.clientX - lx) * 0.005;
      pitch.current = THREE.MathUtils.clamp(pitch.current - (e.clientY - ly) * 0.005, -1.45, 1.45);
      lx = e.clientX;
      ly = e.clientY;
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId === lookId) lookId = -1;
    };

    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    return () => {
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
    };
  }, [isTouch, gl]);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const active = flags.current.locked || (isTouch && flags.current.started);

    let ix = 0;
    let iz = 0;
    if (active) {
      const k = keys.current;
      if (k.KeyW || k.ArrowUp) iz += 1;
      if (k.KeyS || k.ArrowDown) iz -= 1;
      if (k.KeyA || k.ArrowLeft) ix -= 1;
      if (k.KeyD || k.ArrowRight) ix += 1;
      ix += touchMove.current.x;
      iz += touchMove.current.z;
    }

    const len = Math.hypot(ix, iz);
    if (len > 1) {
      ix /= len;
      iz /= len;
    }

    if (len > 0.01) {
      const running = keys.current.ShiftLeft || keys.current.ShiftRight;
      const speed = running ? RUN_SPEED : WALK_SPEED;
      const sin = Math.sin(yaw.current);
      const cos = Math.cos(yaw.current);
      // forward = (-sin, -cos), right = (cos, -sin)
      const dx = (-sin * iz + cos * ix) * speed * dt;
      const dz = (-cos * iz - sin * ix) * speed * dt;
      const [nx, nz] = resolveMovement(
        pos.current.x,
        pos.current.z,
        pos.current.x + dx,
        pos.current.z + dz,
        pos.current.y,
      );
      pos.current.x = nx;
      pos.current.z = nz;
    }

    // Merdiven / kat yüksekliği
    const ty = targetY(pos.current.x, pos.current.z, pos.current.y);
    pos.current.y += (ty - pos.current.y) * Math.min(1, dt * 14);
    if (Math.abs(ty - pos.current.y) < 0.005) pos.current.y = ty;

    camera.position.set(pos.current.x, pos.current.y + EYE, pos.current.z);
    camera.rotation.order = 'YXZ';
    camera.rotation.set(pitch.current, yaw.current, 0);

    // Minimap için durum paylaş
    const p = player.current;
    p.x = pos.current.x;
    p.y = pos.current.y;
    p.z = pos.current.z;
    p.yaw = yaw.current;
  });

  return null;
}
