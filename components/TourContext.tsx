'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from 'react';
import type * as THREE from 'three';
import { EYE, SPAWN } from '@/lib/constants';

export type PlayerState = { x: number; y: number; z: number; yaw: number };

type TourContextValue = {
  ready: boolean;
  setReady: (v: boolean) => void;
  started: boolean;
  setStarted: (v: boolean) => void;
  locked: boolean;
  setLocked: (v: boolean) => void;
  isTouch: boolean;
  activeRoomId: string | null;
  setActiveRoomId: (id: string | null) => void;
  /** Frame döngüsünün re-render olmadan okuduğu bayraklar */
  flags: MutableRefObject<{ started: boolean; locked: boolean }>;
  /** Minimap için oyuncu durumu (mutasyonla güncellenir) */
  player: MutableRefObject<PlayerState>;
  /** Sanal joystick girdisi (-1..1) */
  touchMove: MutableRefObject<{ x: number; z: number }>;
  /** Pointer lock isteği (PlayerControls tarafından doldurulur) */
  lockRef: MutableRefObject<() => void>;
  /** Oyuncuyu başlangıç noktasına döndürür (PlayerControls doldurur) */
  resetRef: MutableRefObject<() => void>;
  /** Turu kapatıp ana sayfaya (giriş ekranına) döner */
  goHome: () => void;
  /** Raycast hedefi tıklanabilir mesh kayıtları */
  interactives: MutableRefObject<THREE.Object3D[]>;
};

const TourContext = createContext<TourContextValue | null>(null);

export function TourProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);
  const [locked, setLocked] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);

  const flags = useRef({ started: false, locked: false });
  const player = useRef<PlayerState>({ x: SPAWN.x, y: EYE, z: SPAWN.z, yaw: SPAWN.yaw });
  const touchMove = useRef({ x: 0, z: 0 });
  const lockRef = useRef<() => void>(() => {});
  const resetRef = useRef<() => void>(() => {});
  const interactives = useRef<THREE.Object3D[]>([]);

  const goHome = useCallback(() => {
    if (document.pointerLockElement) document.exitPointerLock();
    setActiveRoomId(null);
    setStarted(false);
    resetRef.current();
  }, []);

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  useEffect(() => {
    flags.current.started = started;
    flags.current.locked = locked;
  }, [started, locked]);

  const value = useMemo<TourContextValue>(
    () => ({
      ready,
      setReady,
      started,
      setStarted,
      locked,
      setLocked,
      isTouch,
      activeRoomId,
      setActiveRoomId,
      flags,
      player,
      touchMove,
      lockRef,
      resetRef,
      goHome,
      interactives,
    }),
    [ready, started, locked, isTouch, activeRoomId, goHome],
  );

  return <TourContext.Provider value={value}>{children}</TourContext.Provider>;
}

export function useTour(): TourContextValue {
  const ctx = useContext(TourContext);
  if (!ctx) throw new Error('useTour must be used within TourProvider');
  return ctx;
}
