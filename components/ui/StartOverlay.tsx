'use client';

// Kurumsal inşaat firması giriş ekranı (landing) + duraklatma overlay'i.

import { useTour } from '@/components/TourContext';

function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden>
      <rect x="3" y="14" width="12" height="23" rx="1" fill="#f59e0b" />
      <rect x="17" y="6" width="12" height="31" rx="1" fill="#fbbf24" opacity="0.85" />
      <rect x="31" y="20" width="6" height="17" rx="1" fill="#f59e0b" opacity="0.6" />
      <rect x="6" y="18" width="2.5" height="3" fill="#0f172a" />
      <rect x="10.5" y="18" width="2.5" height="3" fill="#0f172a" />
      <rect x="6" y="24" width="2.5" height="3" fill="#0f172a" />
      <rect x="10.5" y="24" width="2.5" height="3" fill="#0f172a" />
      <rect x="20" y="10" width="2.5" height="3" fill="#0f172a" />
      <rect x="24.5" y="10" width="2.5" height="3" fill="#0f172a" />
      <rect x="20" y="16" width="2.5" height="3" fill="#0f172a" />
      <rect x="24.5" y="16" width="2.5" height="3" fill="#0f172a" />
      <rect x="20" y="22" width="2.5" height="3" fill="#0f172a" />
      <rect x="24.5" y="22" width="2.5" height="3" fill="#0f172a" />
    </svg>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <LogoMark />
      <div className="leading-tight">
        <p className="text-lg font-extrabold tracking-tight text-white">
          ATLAS <span className="text-amber-400">YAPI</span>
        </p>
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-slate-400">
          İnşaat &amp; Gayrimenkul
        </p>
      </div>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-xl font-extrabold text-white sm:text-2xl">{value}</span>
      <span className="text-[10px] font-medium uppercase tracking-widest text-slate-400">
        {label}
      </span>
    </div>
  );
}

function ControlRow({ k, label }: { k: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="min-w-16 rounded-md border border-white/15 bg-white/5 px-2 py-1 text-center text-[11px] font-bold text-slate-200">
        {k}
      </span>
      <span className="text-xs text-slate-400">{label}</span>
    </div>
  );
}

export function StartOverlay() {
  const tour = useTour();

  const start = () => {
    tour.setStarted(true);
    if (!tour.isTouch) tour.lockRef.current();
  };

  // Duraklatma: desktop'ta pointer lock bırakıldığında (panel açık değilken)
  if (tour.started) {
    if (tour.isTouch || tour.locked || tour.activeRoomId) return null;
    return (
      <div className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm">
        <div className="flex flex-col items-center gap-5 rounded-2xl border border-white/10 bg-slate-900/90 p-8 shadow-2xl">
          <Brand />
          <h2 className="text-xl font-bold text-white">Tur Duraklatıldı</h2>
          <p className="max-w-xs text-center text-sm text-slate-400">
            Gezintiye devam edebilir veya ana sayfaya dönebilirsiniz.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => tour.lockRef.current()}
              className="rounded-xl bg-amber-400 px-8 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
            >
              Devam Et
            </button>
            <button
              onClick={tour.goHome}
              className="rounded-xl border border-white/15 px-8 py-3 text-sm font-bold text-slate-200 transition hover:border-amber-400/60 hover:text-amber-300"
            >
              Ana Sayfaya Dön
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950">
      {/* Arka plan dokusu */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl" />

      <div className="relative mx-auto flex min-h-full w-full max-w-6xl flex-col px-5 py-5 sm:px-8">
        {/* Üst bar */}
        <header className="flex items-center justify-between border-b border-white/10 pb-5">
          <Brand />
          <nav className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-widest text-slate-400 md:flex">
            <span className="cursor-default transition hover:text-white">Kurumsal</span>
            <span className="cursor-default transition hover:text-white">Projeler</span>
            <span className="cursor-default transition hover:text-white">Sürdürülebilirlik</span>
            <span className="cursor-default transition hover:text-white">İletişim</span>
          </nav>
          <a
            href="tel:+908502000000"
            className="rounded-lg border border-white/15 px-3.5 py-2 text-xs font-bold text-slate-200 transition hover:border-amber-400/60 hover:text-amber-300"
          >
            0850 200 00 00
          </a>
        </header>

        {!tour.ready ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 py-24">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-slate-700 border-t-amber-400" />
            <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
              Örnek daire hazırlanıyor…
            </p>
          </div>
        ) : (
          <main className="animate-fade-in grid flex-1 items-center gap-10 py-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            {/* Sol: tanıtım */}
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3.5 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                <span className="text-[11px] font-semibold uppercase tracking-widest text-amber-300">
                  1989&apos;dan beri güvenle inşa ediyoruz
                </span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Vista Konakları
                <span className="block text-2xl font-bold text-slate-400 sm:text-3xl lg:text-4xl">
                  Örnek Villayı 3D Gezin
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
                Atlas Yapı kalitesiyle tasarlanan 3 katlı modern villamızı, satış ofisine gelmeden
                birinci şahıs bakışıyla keşfedin. Odalarda dolaşın, merdivenleri çıkın ve
                işaretçilere tıklayarak mahal detaylarını inceleyin.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={start}
                  className="group flex items-center gap-3 rounded-xl bg-amber-400 px-7 py-4 text-sm font-extrabold uppercase tracking-wide text-slate-950 shadow-lg shadow-amber-400/20 transition hover:bg-amber-300"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:translate-x-0.5" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  3D Sanal Turu Başlat
                </button>
                <span className="cursor-default rounded-xl border border-white/15 px-6 py-4 text-sm font-bold text-slate-300 transition hover:border-white/30">
                  Proje Broşürü (PDF)
                </span>
              </div>

              <div className="mt-10 grid max-w-md grid-cols-4 gap-4 border-t border-white/10 pt-6">
                <Stat value="3" label="Kat" />
                <Stat value="280" label="m² Brüt" />
                <Stat value="4+1" label="Oda" />
                <Stat value="2027" label="Teslim" />
              </div>
            </div>

            {/* Sağ: tur kartı */}
            <aside className="rounded-3xl border border-white/10 bg-slate-900/70 p-7 shadow-2xl shadow-black/50 backdrop-blur-xl">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-sm font-bold uppercase tracking-widest text-white">
                  Tur Kontrolleri
                </h2>
                <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  Canlı Demo
                </span>
              </div>

              <div className="grid gap-2.5">
                {tour.isTouch ? (
                  <>
                    <ControlRow k="Sol Joystick" label="Hareket et" />
                    <ControlRow k="Sağ Bölge" label="Sürükleyerek etrafa bak" />
                    <ControlRow k="Dokun" label="Mahal bilgi kartlarını aç" />
                  </>
                ) : (
                  <>
                    <ControlRow k="W A S D" label="Hareket et" />
                    <ControlRow k="Fare" label="Etrafa bak" />
                    <ControlRow k="Shift" label="Koş" />
                    <ControlRow k="Sol Tık" label="Mahal bilgi kartlarını aç" />
                    <ControlRow k="ESC" label="Turu duraklat" />
                  </>
                )}
              </div>

              <div className="mt-6 rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                <p className="text-xs leading-relaxed text-slate-400">
                  Bu sanal tur, projenin <span className="font-semibold text-slate-200">B Tipi
                  örnek villasını</span> birebir ölçekte yansıtır. Mutfak adası, banyolar ve yatak
                  odaları dahil tüm mahaller gezilebilir.
                </p>
              </div>

              <div className="mt-5 flex items-center gap-4 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                <span className="rounded border border-white/10 px-2 py-1">ISO 9001</span>
                <span className="rounded border border-white/10 px-2 py-1">TSE Belgeli</span>
                <span className="rounded border border-white/10 px-2 py-1">A+ Enerji</span>
              </div>
            </aside>
          </main>
        )}

        {/* Alt bar */}
        <footer className="flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-4 text-[11px] text-slate-500 sm:flex-row">
          <span>© 2026 Atlas Yapı İnşaat A.Ş. — Tüm hakları saklıdır.</span>
          <span>Merkez: Maslak, İstanbul · info@atlasyapi.com.tr</span>
        </footer>
      </div>
    </div>
  );
}
