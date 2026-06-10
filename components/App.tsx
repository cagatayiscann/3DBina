'use client';

import { useEffect } from 'react';
import { TourProvider, useTour } from './TourContext';
import { Experience } from './Experience';
import { Hud } from './ui/Hud';
import { Minimap } from './ui/Minimap';
import { InfoPanel } from './ui/InfoPanel';
import { StartOverlay } from './ui/StartOverlay';
import { TouchControls } from './controls/TouchControls';

function PanelLockBridge() {
  const tour = useTour();
  // Bilgi paneli açılınca pointer lock'u bırak → fare ile panel kullanılabilir
  useEffect(() => {
    if (tour.activeRoomId && document.pointerLockElement) {
      document.exitPointerLock();
    }
  }, [tour.activeRoomId]);
  return null;
}

export default function App() {
  return (
    <TourProvider>
      <div className="fixed inset-0 bg-slate-950">
        <Experience />
        <Hud />
        <Minimap />
        <InfoPanel />
        <TouchControls />
        <StartOverlay />
        <PanelLockBridge />
      </div>
    </TourProvider>
  );
}
