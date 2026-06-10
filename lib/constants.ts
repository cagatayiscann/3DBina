// Global bina ve oyuncu sabitleri — tüm modüller buradan beslenir.

export const WALL_T = 0.2; // duvar kalınlığı
export const WALL_H = 2.8; // kat içi net duvar yüksekliği
export const SLAB_T = 0.2; // döşeme kalınlığı
export const STORY = WALL_H + SLAB_T; // 3.0 — kat yüksekliği
export const DOOR_H = 2.1;

// Bina taban alanı (dış duvar eksenleri)
export const BLD = { x1: -7, x2: 7, z1: -5, z2: 5 };

// Oyuncu
export const EYE = 1.6;
export const RADIUS = 0.35;
export const WALK_SPEED = 3.2;
export const RUN_SPEED = 5.6;
export const SPAWN = { x: 0, z: 9, yaw: 0 };

// Merdiven: holün doğusunda, güneyden (z=3.8) kuzeye (z=-0.4) çıkar
export const STAIR = {
  x1: 0.3,
  x2: 1.5,
  bottomZ: 3.8, // y = 0
  topZ: -0.4, // y = 3
  run: 4.2,
  rise: STORY,
  steps: 15,
};

/** Merdiven rampası üzerindeki yükseklik */
export function rampY(z: number): number {
  const t = (STAIR.bottomZ - z) / STAIR.run;
  return Math.min(STAIR.rise, Math.max(0, t * STAIR.rise));
}

export const COLORS = {
  extDark: '#454b54', // zemin kat dış cephe (modern koyu kaplama)
  extLight: '#ded9cf', // üst katlar dış cephe
  interior: '#edeae3', // iç duvarlar
  slab: '#c9c4ba',
  trim: '#2e3238',
  parapet: '#383d45',
  frame: '#23272e', // pencere/kapı kasaları
  glass: '#a9cbd9',
  step: '#b6aea1',
  rail: '#2c3036',
  doorWood: '#7a5a3a',
  ground: '#5d6b51',
  path: '#9b958a',
  trunk: '#6b4f35',
  leaf: '#4d6a42',
};
