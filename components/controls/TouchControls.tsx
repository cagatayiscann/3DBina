'use client';

// Mobil sanal joystick (sol alt). Bakış sürüklemesi PlayerControls içinde
// doğrudan canvas'a bağlıdır; bu bileşen yalnızca hareket vektörünü üretir.

import { useRef } from 'react';
import { useTour } from '@/components/TourContext';

const SIZE = 128;
const THUMB = 52;
const MAX = (SIZE - THUMB) / 2;

export function TouchControls() {
  const tour = useTour();
  const baseRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const pointerId = useRef(-1);

  if (!tour.isTouch || !tour.started) return null;

  const setThumb = (dx: number, dz: number) => {
    if (thumbRef.current) {
      thumbRef.current.style.transform = `translate(${dx}px, ${dz}px)`;
    }
  };

  const update = (clientX: number, clientY: number) => {
    const base = baseRef.current;
    if (!base) return;
    const rect = base.getBoundingClientRect();
    let dx = clientX - (rect.left + rect.width / 2);
    let dz = clientY - (rect.top + rect.height / 2);
    const len = Math.hypot(dx, dz);
    if (len > MAX) {
      dx = (dx / len) * MAX;
      dz = (dz / len) * MAX;
    }
    setThumb(dx, dz);
    // Ekranda yukarı sürükleme = ileri (+z girişi)
    tour.touchMove.current.x = dx / MAX;
    tour.touchMove.current.z = -dz / MAX;
  };

  const reset = () => {
    pointerId.current = -1;
    setThumb(0, 0);
    tour.touchMove.current.x = 0;
    tour.touchMove.current.z = 0;
  };

  return (
    <div
      ref={baseRef}
      className="fixed bottom-6 left-5 z-30 touch-none select-none rounded-full border border-white/15 bg-slate-950/50 backdrop-blur-md"
      style={{ width: SIZE, height: SIZE }}
      onPointerDown={(e) => {
        pointerId.current = e.pointerId;
        e.currentTarget.setPointerCapture(e.pointerId);
        update(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (e.pointerId === pointerId.current) update(e.clientX, e.clientY);
      }}
      onPointerUp={reset}
      onPointerCancel={reset}
    >
      <div
        ref={thumbRef}
        className="absolute rounded-full border border-white/20 bg-amber-400/90 shadow-lg shadow-black/40"
        style={{
          width: THUMB,
          height: THUMB,
          left: (SIZE - THUMB) / 2,
          top: (SIZE - THUMB) / 2,
        }}
      />
    </div>
  );
}
