'use client';

// 2D kat planı minimap'i: layout verisinden duvarları çizer,
// oyuncu konumu + bakış yönünü rAF ile günceller. Kat otomatik algılanır.

import { useEffect, useRef, useState } from 'react';
import { mapWalls } from '@/lib/layout';
import { ROOMS } from '@/lib/rooms';
import { STAIR } from '@/lib/constants';
import { useTour } from '@/components/TourContext';

const W = 210;
const H = 160;
const SCALE = 13;

function toMap(x: number, z: number): [number, number] {
  return [W / 2 + x * SCALE, H / 2 + z * SCALE];
}

export function Minimap() {
  const tour = useTour();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [floor, setFloor] = useState(0);
  const floorRef = useRef(0);
  const { player, activeRoomId, started } = tour;
  const activeRef = useRef<string | null>(null);
  activeRef.current = activeRoomId;

  useEffect(() => {
    if (!started) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let raf = 0;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      const p = player.current;
      const f = p.y > 1.5 ? 1 : 0;
      if (f !== floorRef.current) {
        floorRef.current = f;
        setFloor(f);
      }

      ctx.clearRect(0, 0, W, H);

      // Oda dolguları
      for (const room of ROOMS) {
        if (room.level !== f) continue;
        const [x1, z1] = toMap(room.rect.x1, room.rect.z1);
        const [x2, z2] = toMap(room.rect.x2, room.rect.z2);
        ctx.fillStyle =
          activeRef.current === room.id ? `${room.accent}55` : 'rgba(148,163,184,0.10)';
        ctx.fillRect(x1, z1, x2 - x1, z2 - z1);
      }

      // Merdiven (her iki katta görünür)
      {
        const [sx1, sz1] = toMap(STAIR.x1, STAIR.topZ);
        const [sx2, sz2] = toMap(STAIR.x2, STAIR.bottomZ);
        ctx.strokeStyle = 'rgba(226,232,240,0.45)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 6; i++) {
          const zz = sz1 + ((sz2 - sz1) * i) / 6;
          ctx.beginPath();
          ctx.moveTo(sx1, zz);
          ctx.lineTo(sx2, zz);
          ctx.stroke();
        }
      }

      // Duvarlar
      ctx.fillStyle = '#dbe3ec';
      for (const wall of mapWalls(f)) {
        const [x1, z1] = toMap(wall.x1, wall.z1);
        const [x2, z2] = toMap(wall.x2, wall.z2);
        ctx.fillRect(x1, z1, Math.max(1.6, x2 - x1), Math.max(1.6, z2 - z1));
      }

      // Oyuncu: görüş konisi + nokta
      const [px, pz] = toMap(p.x, p.z);
      const dirX = -Math.sin(p.yaw);
      const dirZ = -Math.cos(p.yaw);
      const ang = Math.atan2(dirZ, dirX);

      ctx.save();
      ctx.translate(px, pz);
      ctx.rotate(ang);
      const cone = ctx.createLinearGradient(0, 0, 22, 0);
      cone.addColorStop(0, 'rgba(251,191,36,0.5)');
      cone.addColorStop(1, 'rgba(251,191,36,0)');
      ctx.fillStyle = cone;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 22, -0.45, 0.45);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#fbbf24';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(px, pz, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    };

    draw();
    return () => cancelAnimationFrame(raf);
  }, [started, player]);

  if (!started) return null;

  return (
    <div className="pointer-events-none fixed right-3 top-3 z-30 overflow-hidden rounded-xl border border-white/10 bg-slate-950/70 shadow-lg shadow-black/40 backdrop-blur-md">
      <div className="flex items-center justify-between px-3 pt-2">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
          Kat Planı
        </span>
        <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
          {floor === 0 ? 'Zemin' : '1. Kat'}
        </span>
      </div>
      <canvas ref={canvasRef} width={W} height={H} className="block" />
    </div>
  );
}
