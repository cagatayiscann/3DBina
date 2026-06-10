'use client';

// Sağdan kayan oda bilgi paneli — koyu glassmorphism, gradient resim placeholder'ı.

import { roomArea, roomById } from '@/lib/rooms';
import { useTour } from '@/components/TourContext';

export function InfoPanel() {
  const tour = useTour();
  const room = roomById(tour.activeRoomId);
  if (!room) return null;

  const close = () => {
    tour.setActiveRoomId(null);
    if (!tour.isTouch && tour.started) {
      // Kapat butonuna tıklama bir kullanıcı jesti → pointer lock geri alınabilir
      tour.lockRef.current();
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 z-40 flex w-full max-w-sm flex-col p-3 sm:p-4">
      <div className="animate-slide-in flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950/85 shadow-2xl shadow-black/60 backdrop-blur-xl">
        {/* Resim placeholder'ı */}
        <div
          className="relative h-44 shrink-0 overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${room.accent} 0%, #0f172a 80%)`,
          }}
        >
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.18) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
            }}
          />
          <svg
            viewBox="0 0 24 24"
            className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-white/70"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          >
            <path d="M3 11.5 12 4l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5.5 9.8V20h13V9.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 20v-5.5h4V20" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="absolute bottom-2 right-3 text-[10px] font-medium uppercase tracking-widest text-white/55">
            Görsel Placeholder
          </span>
          <button
            onClick={close}
            aria-label="Paneli kapat"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white/90 transition hover:bg-black/70"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* İçerik */}
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-5">
          <div>
            <div className="mb-1.5 flex items-center gap-2">
              <span
                className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-slate-950"
                style={{ backgroundColor: room.accent }}
              >
                {room.level === 0 ? 'Zemin Kat' : '1. Kat'}
              </span>
              <span className="text-xs font-medium text-slate-400">~{roomArea(room)} m²</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white">{room.name}</h2>
          </div>

          <p className="text-sm leading-relaxed text-slate-300">{room.description}</p>

          <div>
            <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
              Özellikler
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {room.features.map((f) => (
                <span
                  key={f}
                  className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-200"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={close}
            className="mt-auto w-full rounded-xl py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
            style={{ backgroundColor: room.accent }}
          >
            Kapat ve Tura Devam Et
          </button>
        </div>
      </div>
    </div>
  );
}
