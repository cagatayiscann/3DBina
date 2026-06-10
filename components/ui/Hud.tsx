'use client';

// HUD: başlık, crosshair, kontrol ipuçları, fullscreen butonu.

import { useEffect, useState } from 'react';
import { useTour } from '@/components/TourContext';

function FullscreenButton() {
  const [fs, setFs] = useState(false);

  useEffect(() => {
    const onChange = () => setFs(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const toggle = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen();
  };

  return (
    <button
      onClick={toggle}
      aria-label="Tam ekran"
      className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-slate-950/70 text-slate-200 backdrop-blur-md transition hover:bg-slate-800/80"
    >
      {fs ? (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}

function HomeButton() {
  const tour = useTour();
  return (
    <button
      onClick={tour.goHome}
      aria-label="Ana sayfaya dön"
      title="Ana Sayfaya Dön"
      className="pointer-events-auto flex h-9 items-center gap-2 rounded-xl border border-white/10 bg-slate-950/70 px-3 text-xs font-semibold text-slate-200 backdrop-blur-md transition hover:bg-slate-800/80 hover:text-amber-300"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 11.5 12 4l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5.5 9.8V20h13V9.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Ana Sayfa
    </button>
  );
}

export function Hud() {
  const tour = useTour();
  if (!tour.started) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-20">
      {/* Başlık + ana sayfa */}
      <div className="absolute left-3 top-3 flex items-start gap-2">
        <div className="rounded-xl border border-white/10 bg-slate-950/70 px-3.5 py-2 backdrop-blur-md">
          <h1 className="text-sm font-extrabold tracking-tight text-white">
            ATLAS <span className="text-amber-400">YAPI</span>
          </h1>
          <p className="text-[10px] font-medium uppercase tracking-widest text-slate-400">
            Vista Konakları · 3D Sanal Tur
          </p>
        </div>
        <HomeButton />
      </div>

      {/* Crosshair (yalnızca pointer lock'tayken) */}
      {tour.locked && (
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="h-1.5 w-1.5 rounded-full bg-white/80 ring-2 ring-black/30" />
        </div>
      )}

      {/* Kontrol ipuçları */}
      {!tour.isTouch && tour.locked && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-slate-950/70 px-4 py-1.5 text-[11px] font-medium text-slate-300 backdrop-blur-md">
          WASD · Fare ile bak · Shift koş · İşaretçilere tıkla · ESC menü
        </div>
      )}

      {/* Sağ alt: fullscreen */}
      <div className="absolute bottom-4 right-3 flex flex-col gap-2">
        <FullscreenButton />
      </div>
    </div>
  );
}
