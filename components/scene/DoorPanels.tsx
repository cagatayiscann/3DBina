'use client';

// Açık duran kapı kanatları. Kasa kutuları layout.ts'te (Structure içinde),
// kanatlar burada menteşe noktasından döndürülerek çizilir.

import { COLORS as C, DOOR_H } from '@/lib/constants';
import { doors } from '@/lib/layout';
import { B, Cy } from './prims';

export function DoorPanels() {
  return (
    <>
      {doors.map((d, i) => {
        const [hx, hy, hz] = d.hinge;
        const [dx, dz] = d.dir;
        // Üç boyutta +X eksenini (dx, dz) yönüne çeviren açı
        const angle = Math.atan2(-dz, dx);
        const w = d.width - 0.06;
        return (
          <group key={i} position={[hx, hy, hz]} rotation={[0, angle, 0]}>
            <B p={[w / 2, (DOOR_H - 0.05) / 2, 0]} s={[w, DOOR_H - 0.05, 0.05]} c={C.doorWood} rough={0.7} />
            {/* kapı kolu */}
            <Cy p={[w - 0.12, 1.05, -0.05]} s={[0.035, 0.12, 0.035]} c="#c8ccd2" metal={0.8} rough={0.3} r={[Math.PI / 2, 0, 0]} shadow={false} />
          </group>
        );
      })}
    </>
  );
}
