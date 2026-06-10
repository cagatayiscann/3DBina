// Basit daire (oyuncu) vs AABB (duvar/mobilya) çarpışma çözümü.

import { RADIUS, STAIR, rampY } from './constants';
import { colliders, type Collider } from './layout';

const BODY_LOW = 0.25; // küçük eşikleri/halıları aşabilsin
const BODY_HIGH = 1.7;

function hits(x: number, z: number, y: number, list: Collider[]): boolean {
  const b1 = y + BODY_LOW;
  const b2 = y + BODY_HIGH;
  for (const c of list) {
    if (c.y1 >= b2 || c.y2 <= b1) continue;
    const cx = Math.max(c.x1, Math.min(x, c.x2));
    const cz = Math.max(c.z1, Math.min(z, c.z2));
    const dx = x - cx;
    const dz = z - cz;
    if (dx * dx + dz * dz < RADIUS * RADIUS) return true;
  }
  return false;
}

/**
 * Eksen ayrımlı hareket çözümü: X ve Z ayrı test edilir,
 * böylece duvar boyunca kayma mümkün olur.
 */
export function resolveMovement(
  px: number,
  pz: number,
  nx: number,
  nz: number,
  y: number,
): [number, number] {
  let rx = px;
  let rz = pz;
  if (!hits(nx, rz, y, colliders)) rx = nx;
  if (!hits(rx, nz, y, colliders)) rz = nz;
  // Dünya sınırları
  rx = Math.max(-30, Math.min(30, rx));
  rz = Math.max(-30, Math.min(30, rz));
  return [rx, rz];
}

/** Oyuncunun ayak yüksekliği hedefi: merdiven rampası veya kat seviyesi. */
export function targetY(x: number, z: number, currentY: number): number {
  if (x >= STAIR.x1 && x <= STAIR.x2 && z >= STAIR.topZ - 0.2 && z <= STAIR.bottomZ + 0.1) {
    return rampY(z);
  }
  return currentY > 1.5 ? 3 : 0;
}
