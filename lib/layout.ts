// Binanın TEK veri kaynağı.
// Buradaki kutu listeleri hem 3D geometri (tek InstancedMesh), hem collision,
// hem de minimap çizimi için kullanılır.

import { BLD, COLORS as C, DOOR_H, STAIR, WALL_H, WALL_T } from './constants';

export type BoxDef = {
  x: number;
  /** Alt kenar y'si. (rot verilmişse merkez y'si) */
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  color: string;
  rot?: [number, number, number];
  kind?: 'wall' | 'misc';
  level?: number;
};

export type Collider = {
  x1: number;
  x2: number;
  z1: number;
  z2: number;
  y1: number;
  y2: number;
};

export type Opening = { a: number; b: number; y0?: number; y1?: number };

export type GlassDef = { x: number; y: number; z: number; w: number; h: number; d: number };

export type DoorDef = {
  /** Menteşe noktası */
  hinge: [number, number, number]; // x, yBase, z
  /** Açık kapı kanadının yönü (birim vektör, xz) */
  dir: [number, number];
  width: number;
};

export const boxes: BoxDef[] = [];
export const colliders: Collider[] = [];
export const glassBoxes: GlassDef[] = [];
export const doors: DoorDef[] = [];

function pushBox(b: BoxDef, solid = true) {
  boxes.push(b);
  if (solid) {
    colliders.push({
      x1: b.x - b.w / 2,
      x2: b.x + b.w / 2,
      z1: b.z - b.d / 2,
      z2: b.z + b.d / 2,
      y1: b.y,
      y2: b.y + b.h,
    });
  }
}

// ---------------------------------------------------------------------------
// Duvar üreticileri: açıklıkların (kapı/pencere) etrafını parçalara böler
// ---------------------------------------------------------------------------

function wallX(
  z: number,
  xa: number,
  xb: number,
  yBase: number,
  openings: Opening[] = [],
  color = C.interior,
  h = WALL_H,
  t = WALL_T,
) {
  const level = Math.round(yBase / 3);
  const seg = (x1: number, x2: number, y: number, hh: number) => {
    if (x2 - x1 < 0.02 || hh < 0.02) return;
    pushBox({ x: (x1 + x2) / 2, y, z, w: x2 - x1, h: hh, d: t, color, kind: 'wall', level });
  };
  const ops = [...openings].sort((p, q) => p.a - q.a);
  let cur = xa;
  for (const o of ops) {
    seg(cur, o.a, yBase, h);
    const y0 = o.y0 ?? 0;
    const y1 = o.y1 ?? DOOR_H;
    if (y0 > 0) seg(o.a, o.b, yBase, y0);
    if (y1 < h) seg(o.a, o.b, yBase + y1, h - y1);
    cur = o.b;
  }
  seg(cur, xb, yBase, h);
}

function wallZ(
  x: number,
  za: number,
  zb: number,
  yBase: number,
  openings: Opening[] = [],
  color = C.interior,
  h = WALL_H,
  t = WALL_T,
) {
  const level = Math.round(yBase / 3);
  const seg = (z1: number, z2: number, y: number, hh: number) => {
    if (z2 - z1 < 0.02 || hh < 0.02) return;
    pushBox({ x, y, z: (z1 + z2) / 2, w: t, h: hh, d: z2 - z1, color, kind: 'wall', level });
  };
  const ops = [...openings].sort((p, q) => p.a - q.a);
  let cur = za;
  for (const o of ops) {
    seg(cur, o.a, yBase, h);
    const y0 = o.y0 ?? 0;
    const y1 = o.y1 ?? DOOR_H;
    if (y0 > 0) seg(o.a, o.b, yBase, y0);
    if (y1 < h) seg(o.a, o.b, yBase + y1, h - y1);
    cur = o.b;
  }
  seg(cur, zb, yBase, h);
}

// ---------------------------------------------------------------------------
// Pencereler — çerçeve çıtaları structure kutularına, camlar glassBoxes'a
// ---------------------------------------------------------------------------

const WIN = { w: 1.3, y0: 0.95, y1: 2.35 };

function winOp(cx: number): Opening {
  return { a: cx - WIN.w / 2, b: cx + WIN.w / 2, y0: WIN.y0, y1: WIN.y1 };
}

type WinOpts = { w?: number; y0?: number; y1?: number };

/**
 * X boyunca uzanan duvara (normali Z) pencere takımı ekler.
 * out: duvar merkezinden dışa kaydırma (2. kat yüzeye monte camlar için).
 */
function addWindowX(cx: number, cz: number, yBase: number, out = 0, opts: WinOpts = {}) {
  const w = opts.w ?? WIN.w;
  const y0 = opts.y0 ?? WIN.y0;
  const y1 = opts.y1 ?? WIN.y1;
  const H = y1 - y0;
  const yc = yBase + (y0 + y1) / 2;
  const bd = 0.27; // çıta derinliği (duvar normali yönünde)
  const bt = 0.07; // çıta kalınlığı
  const bar = (off: number, oy: number, len: number, hh: number) => {
    pushBox(
      { x: cx + off, y: yc + oy - hh / 2, z: cz + out, w: len, h: hh, d: bd, color: C.frame },
      false,
    );
  };
  bar(0, H / 2 - bt / 2, w, bt); // üst
  bar(0, -H / 2 + bt / 2, w, bt); // alt
  bar(-(w / 2 - bt / 2), 0, bt, H); // sol
  bar(w / 2 - bt / 2, 0, bt, H); // sağ
  bar(0, 0, 0.045, H - 2 * bt); // orta dikme
  glassBoxes.push({ x: cx, y: yc - (H - 0.12) / 2, z: cz + out, w: w - 0.12, h: H - 0.12, d: 0.03 });
}

/** Z boyunca uzanan duvara (normali X) pencere takımı ekler. */
function addWindowZ(cx: number, cz: number, yBase: number, out = 0, opts: WinOpts = {}) {
  const w = opts.w ?? WIN.w;
  const y0 = opts.y0 ?? WIN.y0;
  const y1 = opts.y1 ?? WIN.y1;
  const H = y1 - y0;
  const yc = yBase + (y0 + y1) / 2;
  const bd = 0.27;
  const bt = 0.07;
  const bar = (off: number, oy: number, len: number, hh: number) => {
    pushBox(
      { x: cx + out, y: yc + oy - hh / 2, z: cz + off, w: bd, h: hh, d: len, color: C.frame },
      false,
    );
  };
  bar(0, H / 2 - bt / 2, w, bt);
  bar(0, -H / 2 + bt / 2, w, bt);
  bar(-(w / 2 - bt / 2), 0, bt, H);
  bar(w / 2 - bt / 2, 0, bt, H);
  bar(0, 0, 0.045, H - 2 * bt);
  glassBoxes.push({ x: cx + out, y: yc - (H - 0.12) / 2, z: cz, w: 0.03, h: H - 0.12, d: w - 0.12 });
}

// ---------------------------------------------------------------------------
// Kapı kasaları + kanat verileri
// ---------------------------------------------------------------------------

function addDoorFrameZ(x: number, za: number, zb: number, yBase: number) {
  // X'e dik duvardaki (wallZ) kapı kasası
  const t = 0.26;
  pushBox({ x, y: yBase, z: za - 0.035, w: t, h: DOOR_H + 0.06, d: 0.07, color: C.frame }, false);
  pushBox({ x, y: yBase, z: zb + 0.035, w: t, h: DOOR_H + 0.06, d: 0.07, color: C.frame }, false);
  pushBox({ x, y: yBase + DOOR_H, z: (za + zb) / 2, w: t, h: 0.08, d: zb - za, color: C.frame }, false);
}

function addDoorFrameX(z: number, xa: number, xb: number, yBase: number) {
  const t = 0.26;
  pushBox({ x: xa - 0.035, y: yBase, z, w: 0.07, h: DOOR_H + 0.06, d: t, color: C.frame }, false);
  pushBox({ x: xb + 0.035, y: yBase, z, w: 0.07, h: DOOR_H + 0.06, d: t, color: C.frame }, false);
  pushBox({ x: (xa + xb) / 2, y: yBase + DOOR_H, z, w: xb - xa, h: 0.08, d: t, color: C.frame }, false);
}

// ===========================================================================
// BİNA İNŞASI
// ===========================================================================

// --- ZEMİN KAT (y=0) — dış cephe: koyu kaplama -----------------------------
wallX(BLD.z2, BLD.x1, BLD.x2, 0, [
  { a: -0.8, b: 0.8, y0: 0, y1: 2.2 }, // giriş kapısı
  winOp(-5.6), winOp(-3.4), winOp(3.4), winOp(5.6),
], C.extDark);
addWindowX(-5.6, BLD.z2, 0);
addWindowX(-3.4, BLD.z2, 0);
addWindowX(3.4, BLD.z2, 0);
addWindowX(5.6, BLD.z2, 0);
addDoorFrameX(BLD.z2, -0.8, 0.8, 0);
doors.push({ hinge: [-0.76, 0, BLD.z2], dir: [0.36, -0.93], width: 1.5 });

wallX(BLD.z1, BLD.x1, BLD.x2, 0, [
  winOp(-5.6), winOp(-3.4), winOp(0), winOp(3.4), winOp(5.6),
], C.extDark);
[-5.6, -3.4, 0, 3.4, 5.6].forEach((cx) => addWindowX(cx, BLD.z1, 0));

wallZ(BLD.x1, BLD.z1, BLD.z2, 0, [winOp(-3.5), winOp(-1.5), winOp(1.5), winOp(3.5)], C.extDark);
[-3.5, -1.5, 1.5, 3.5].forEach((cz) => addWindowZ(BLD.x1, cz, 0));

wallZ(BLD.x2, BLD.z1, BLD.z2, 0, [winOp(-3.5), winOp(-1.5), winOp(1.5), winOp(3.5)], C.extDark);
[-3.5, -1.5, 1.5, 3.5].forEach((cz) => addWindowZ(BLD.x2, cz, 0));

// --- ZEMİN KAT iç duvarlar --------------------------------------------------
// Salon / hol duvarı: geniş kasasız geçiş
wallZ(-1.5, BLD.z1, BLD.z2, 0, [{ a: 0.5, b: 2.5, y0: 0, y1: 2.2 }]);
// Hol / mutfak+banyo duvarı
wallZ(1.5, BLD.z1, BLD.z2, 0, [
  { a: -2.4, b: -1.4 }, // banyo kapısı
  { a: 4.0, b: 4.9 }, // mutfak kapısı
]);
addDoorFrameZ(1.5, -2.4, -1.4, 0);
doors.push({ hinge: [1.5, 0, -2.36], dir: [0.97, 0.26], width: 0.96 });
addDoorFrameZ(1.5, 4.0, 4.9, 0);
doors.push({ hinge: [1.5, 0, 4.86], dir: [0.97, -0.26], width: 0.86 });
// Mutfak / banyo ayırıcı
wallX(0, 1.5, BLD.x2, 0);

// --- 1. KAT (y=3) — dış cephe: açık renk ------------------------------------
wallX(BLD.z2, BLD.x1, BLD.x2, 3, [
  winOp(-6.2),
  { a: -4.7, b: -3.3, y0: 0, y1: 2.2 }, // yatak odası balkon kapısı (geçilebilir)
  winOp(3.4), winOp(5.6),
], C.extLight);
addWindowX(-6.2, BLD.z2, 3);
addWindowX(3.4, BLD.z2, 3);
addWindowX(5.6, BLD.z2, 3);
addDoorFrameX(BLD.z2, -4.7, -3.3, 3);

wallX(BLD.z1, BLD.x1, BLD.x2, 3, [
  winOp(-5.6), winOp(-3.4), winOp(0), winOp(3.4), winOp(5.6),
], C.extLight);
[-5.6, -3.4, 0, 3.4, 5.6].forEach((cx) => addWindowX(cx, BLD.z1, 3));

wallZ(BLD.x1, BLD.z1, BLD.z2, 3, [winOp(-3.5), winOp(-1.5), winOp(1.5), winOp(3.5)], C.extLight);
[-3.5, -1.5, 1.5, 3.5].forEach((cz) => addWindowZ(BLD.x1, cz, 3));

wallZ(BLD.x2, BLD.z1, BLD.z2, 3, [winOp(-3.5), winOp(-1.5), winOp(1.5), winOp(3.5)], C.extLight);
[-3.5, -1.5, 1.5, 3.5].forEach((cz) => addWindowZ(BLD.x2, cz, 3));

// --- 1. KAT iç duvarlar ------------------------------------------------------
wallZ(-1.5, BLD.z1, BLD.z2, 3, [
  { a: -2.4, b: -1.4 }, // çalışma odası
  { a: 1.4, b: 2.4 }, // yatak odası
]);
addDoorFrameZ(-1.5, -2.4, -1.4, 3);
doors.push({ hinge: [-1.5, 3, -1.44], dir: [-0.97, 0.26], width: 0.96 });
addDoorFrameZ(-1.5, 1.4, 2.4, 3);
doors.push({ hinge: [-1.5, 3, 1.44], dir: [-0.97, -0.26], width: 0.96 });

wallZ(1.5, BLD.z1, BLD.z2, 3, [
  { a: -2.4, b: -1.4 }, // misafir odası
  { a: 4.0, b: 4.9 }, // üst banyo
]);
addDoorFrameZ(1.5, -2.4, -1.4, 3);
doors.push({ hinge: [1.5, 3, -1.44], dir: [0.97, 0.26], width: 0.96 });
addDoorFrameZ(1.5, 4.0, 4.9, 3);
doors.push({ hinge: [1.5, 3, 4.86], dir: [0.97, -0.26], width: 0.86 });

wallX(0, BLD.x1, -1.5, 3); // yatak / çalışma ayırıcı
wallX(0, 1.5, BLD.x2, 3); // misafir / üst banyo ayırıcı

// --- 2. KAT (y=6) — yalnız dış cephe, camlar yüzeye monte --------------------
wallX(BLD.z2, BLD.x1, BLD.x2, 6, [], C.extLight);
[-5.6, -3.4].forEach((cx) => addWindowX(cx, BLD.z2, 6, 0.17));
addWindowX(4.0, BLD.z2, 6, 0.17, { w: 1.5, y0: 0.15, y1: 2.3 }); // balkon cam kapı (görsel)
wallX(BLD.z1, BLD.x1, BLD.x2, 6, [], C.extLight);
[-5.6, -3.4, 0, 3.4, 5.6].forEach((cx) => addWindowX(cx, BLD.z1, 6, -0.17));
wallZ(BLD.x1, BLD.z1, BLD.z2, 6, [], C.extLight);
[-3.5, -1.5, 1.5, 3.5].forEach((cz) => addWindowZ(BLD.x1, cz, 6, -0.17));
wallZ(BLD.x2, BLD.z1, BLD.z2, 6, [], C.extLight);
[-3.5, -1.5, 1.5, 3.5].forEach((cz) => addWindowZ(BLD.x2, cz, 6, 0.17));

// --- DÖŞEMELER ---------------------------------------------------------------
// NOT: Döşeme plakaları collider DEĞİL (solid=false). Oyuncu yüksekliği rampa/kat
// mantığıyla belirlenir; plaka kenarı collider olursa merdiven tepesinde
// (yumuşatılmış y plaka üstüne ulaşmadan) oyuncu kenara takılır.
// Zemin plak
pushBox({ x: 0, y: -0.2, z: 0, w: 14.5, h: 0.2, d: 10.5, color: C.slab }, false);
// 1. kat döşemesi (merdiven boşluğu hariç 4 parça)
pushBox({ x: -3.35, y: 2.8, z: 0, w: 7.3, h: 0.2, d: 10, color: C.slab }, false);
pushBox({ x: 0.9, y: 2.8, z: -2.7, w: 1.2, h: 0.2, d: 4.6, color: C.slab }, false);
pushBox({ x: 0.9, y: 2.8, z: 4.5, w: 1.2, h: 0.2, d: 1.0, color: C.slab }, false);
pushBox({ x: 4.25, y: 2.8, z: 0, w: 5.5, h: 0.2, d: 10, color: C.slab }, false);
// 2. kat döşemesi + çatı plağı
pushBox({ x: 0, y: 5.8, z: 0, w: 14, h: 0.2, d: 10, color: C.slab }, false);
pushBox({ x: 0, y: 8.8, z: 0, w: 14.5, h: 0.2, d: 10.5, color: C.slab }, false);

// --- PARAPET + KAT SİLMELERİ ---------------------------------------------------
wallX(BLD.z2 + 0.02, -7.25, 7.25, 9, [], C.parapet, 0.55, 0.18);
wallX(BLD.z1 - 0.02, -7.25, 7.25, 9, [], C.parapet, 0.55, 0.18);
wallZ(BLD.x1 - 0.02, -5.25, 5.25, 9, [], C.parapet, 0.55, 0.18);
wallZ(BLD.x2 + 0.02, -5.25, 5.25, 9, [], C.parapet, 0.55, 0.18);

for (const y of [2.76, 5.76, 8.72]) {
  const h = y > 8 ? 0.42 : 0.3;
  pushBox({ x: 0, y, z: BLD.z2 + 0.08, w: 14.4, h, d: 0.14, color: C.trim }, false);
  pushBox({ x: 0, y, z: BLD.z1 - 0.08, w: 14.4, h, d: 0.14, color: C.trim }, false);
  pushBox({ x: BLD.x1 - 0.08, y, z: 0, w: 0.14, h, d: 10.4, color: C.trim }, false);
  pushBox({ x: BLD.x2 + 0.08, y, z: 0, w: 0.14, h, d: 10.4, color: C.trim }, false);
}

// --- MERDİVEN ------------------------------------------------------------------
const stepD = STAIR.run / STAIR.steps; // 0.28
const stepH = STAIR.rise / STAIR.steps; // 0.2
for (let i = 0; i < STAIR.steps; i++) {
  pushBox(
    {
      x: (STAIR.x1 + STAIR.x2) / 2,
      y: 0,
      z: STAIR.bottomZ - (i + 0.5) * stepD,
      w: STAIR.x2 - STAIR.x1,
      h: stepH * (i + 1),
      d: stepD,
      color: C.step,
    },
    false, // basamaklar collider değil — rampa mantığı taşır
  );
}
// Eğimli küpeşte/korkuluk duvarı (batı tarafı)
const slope = Math.atan2(STAIR.rise, STAIR.run); // ~0.62 rad
pushBox(
  {
    x: STAIR.x1 + 0.03,
    y: 2.0, // rot'lu kutularda y = merkez
    z: (STAIR.bottomZ + STAIR.topZ) / 2,
    w: 0.06,
    h: 1.1,
    d: 5.5,
    color: C.rail,
    rot: [slope, 0, 0],
  },
  false,
);
// Merdiven yan korkuluğu collider'ı (tüm yükseklik)
colliders.push({ x1: STAIR.x1 - 0.06, x2: STAIR.x1 + 0.12, z1: STAIR.topZ - 0.1, z2: STAIR.bottomZ + 0.2, y1: 0, y2: 4.6 });
// Zemin katta kuzeyden merdiven altına girişi engelle
colliders.push({ x1: STAIR.x1, x2: STAIR.x2, z1: STAIR.topZ - 0.35, z2: STAIR.topZ - 0.05, y1: 0, y2: 1.5 });
// Merdiven altı dolap (görsel + collider)
pushBox({ x: 0.9, y: 0, z: -0.62, w: 1.18, h: 2.3, d: 0.42, color: C.interior });

// 1. kat boşluk korkulukları
pushBox({ x: 0.9, y: 3, z: 4.0, w: STAIR.x2 - STAIR.x1, h: 0.95, d: 0.06, color: C.rail }, false);
colliders.push({ x1: STAIR.x1, x2: STAIR.x2, z1: 3.95, z2: 4.06, y1: 2.7, y2: 4.2 });
pushBox({ x: STAIR.x1, y: 3, z: 1.8, w: 0.06, h: 0.95, d: 4.4, color: C.rail }, false);

// --- BALKONLAR -------------------------------------------------------------------
// 1. kat balkonu (yatak odasından geçilebilir)
pushBox({ x: -4, y: 2.8, z: 5.72, w: 3.2, h: 0.22, d: 1.5, color: C.slab });
pushBox({ x: -4, y: 3.02, z: 6.43, w: 3.2, h: 1.0, d: 0.07, color: C.rail });
pushBox({ x: -5.57, y: 3.02, z: 5.72, w: 0.07, h: 1.0, d: 1.5, color: C.rail });
pushBox({ x: -2.43, y: 3.02, z: 5.72, w: 0.07, h: 1.0, d: 1.5, color: C.rail });
// 2. kat balkonu (dekoratif)
pushBox({ x: 4, y: 5.8, z: 5.72, w: 3.2, h: 0.22, d: 1.5, color: C.slab });
pushBox({ x: 4, y: 6.02, z: 6.43, w: 3.2, h: 1.0, d: 0.07, color: C.rail });
pushBox({ x: 2.43, y: 6.02, z: 5.72, w: 0.07, h: 1.0, d: 1.5, color: C.rail });
pushBox({ x: 5.57, y: 6.02, z: 5.72, w: 0.07, h: 1.0, d: 1.5, color: C.rail });

// --- GİRİŞ SUNDURMASI ---------------------------------------------------------------
pushBox({ x: 0, y: -0.16, z: 5.8, w: 2.9, h: 0.18, d: 1.7, color: C.slab });
pushBox({ x: 0, y: 2.5, z: 5.85, w: 3.1, h: 0.16, d: 1.8, color: C.trim }, false);
pushBox({ x: -1.42, y: 0, z: 6.55, w: 0.14, h: 2.5, d: 0.14, color: C.trim });
pushBox({ x: 1.42, y: 0, z: 6.55, w: 0.14, h: 2.5, d: 0.14, color: C.trim });

// --- ÇATI EKİPMANLARI ----------------------------------------------------------------
pushBox({ x: 0.6, y: 9.0, z: 1.6, w: 2.4, h: 2.2, d: 2.8, color: C.extDark }, false);
pushBox({ x: -3.6, y: 9.0, z: -2.2, w: 0.95, h: 0.75, d: 0.5, color: '#9aa1a8' }, false);
pushBox({ x: -5.1, y: 9.0, z: -2.2, w: 0.95, h: 0.75, d: 0.5, color: '#9aa1a8' }, false);

// --- MOBİLYA COLLIDER'LARI (mobilya geometrisi component'lerde) -----------------------
const F: Array<[number, number, number, number, number, number]> = [
  // salon
  [-7, -5.8, -3.0, 0.0, 0, 1.1], // kanepe
  [-3.8, -2.85, -2.0, -1.0, 0, 1.2], // berjer
  [-4.95, -3.45, 2.55, 3.85, 0, 1.1], // yemek masası
  [-2.35, -1.6, -2.75, -0.25, 0, 0.6], // tv ünitesi
  [-6.25, -4.75, -4.9, -4.4, 0, 1.95], // kitaplık
  // mutfak
  [6.15, 7, 0.1, 4.9, 0, 1.0], // doğu tezgah
  [2.5, 6.2, 0.05, 0.9, 0, 1.0], // kuzey tezgah
  [1.6, 2.5, 0.1, 1.0, 0, 2.1], // buzdolabı
  [3.1, 5.3, 2.05, 3.2, 0, 1.05], // ada
  // zemin banyo
  [5.78, 7, -4.65, -2.55, 0, 0.65], // küvet
  [5.45, 7, -1.55, -0.1, 0, 2.1], // duş
  [1.6, 2.55, -3.95, -2.6, 0, 1.0], // lavabo dolabı
  [1.6, 2.55, -4.9, -4.0, 0, 0.9], // klozet
  // hol
  [-1.45, -1.0, 3.6, 4.9, 0, 1.0], // konsol
  // yatak odası (1. kat)
  [-7, -4.6, 1.85, 3.95, 3, 3.9], // yatak
  [-5.6, -2.85, 0.1, 0.9, 3, 5.25], // gardırop
  [-2.0, -1.6, 3.3, 4.8, 3, 4.0], // şifonyer
  // çalışma odası
  [-7, -6.0, -3.4, -1.6, 3, 4.0], // masa
  [-5.15, -2.85, -4.9, -4.4, 3, 5.0], // kitaplık
  [-3.0, -1.95, -1.5, -0.5, 3, 4.2], // koltuk
  // misafir odası
  [4.7, 7, -4.15, -2.25, 3, 3.9], // yatak
  [2.85, 5.15, -4.9, -4.1, 3, 5.25], // gardırop
  [1.9, 3.1, -1.3, -0.3, 3, 4.2], // berjer
  // üst banyo
  [5.5, 7, 0.1, 1.45, 3, 5.1], // duş
  [5.95, 7, 2.0, 3.2, 3, 4.0], // lavabo
  [5.95, 7, 3.4, 4.4, 3, 3.9], // klozet
];
for (const [x1, x2, z1, z2, y1, y2] of F) {
  colliders.push({ x1, x2, z1, z2, y1, y2 });
}

// ---------------------------------------------------------------------------
// Minimap için duvar dikdörtgenleri
// ---------------------------------------------------------------------------

export type MapRect = { x1: number; z1: number; x2: number; z2: number };

export function mapWalls(level: number): MapRect[] {
  return boxes
    .filter((b) => b.kind === 'wall' && b.level === level && b.h > 1.4)
    .map((b) => ({
      x1: b.x - b.w / 2,
      z1: b.z - b.d / 2,
      x2: b.x + b.w / 2,
      z2: b.z + b.d / 2,
    }));
}
