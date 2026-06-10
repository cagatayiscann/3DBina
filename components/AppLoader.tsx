'use client';

// Canvas içeren uygulama yalnızca istemcide yüklenir (SSR kapalı) —
// Vercel build'inde WebGL/window erişim sorunlarını önler.

import dynamic from 'next/dynamic';

const App = dynamic(() => import('./App'), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 flex items-center justify-center bg-slate-950">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-slate-700 border-t-amber-400" />
    </div>
  ),
});

export function AppLoader() {
  return <App />;
}
