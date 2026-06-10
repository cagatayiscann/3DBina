'use client';

import { B, Cy, Gl } from '../prims';

/** Zemin kat aile banyosu: küvet + duş + lavabo + klozet */
export function BathroomGround() {
  return (
    <group>
      {/* Küvet */}
      <B p={[6.37, 0.3, -3.6]} s={[1.06, 0.6, 2.05]} c="#e8eaec" rough={0.35} />
      <B p={[6.37, 0.56, -3.6]} s={[0.82, 0.1, 1.78]} c="#bcd5dd" rough={0.2} shadow={false} />
      <Cy p={[6.8, 0.78, -3.6]} s={[0.04, 0.36, 0.04]} c="#b8bec4" metal={0.8} rough={0.25} />
      <B p={[6.68, 0.94, -3.6]} s={[0.22, 0.035, 0.035]} c="#b8bec4" metal={0.8} rough={0.25} shadow={false} />

      {/* Duş alanı: tekne + cam paneller + duş başlığı */}
      <B p={[6.2, 0.05, -0.82]} s={[1.36, 0.1, 1.32]} c="#dfe3e6" rough={0.4} />
      <Gl p={[5.54, 1.08, -0.82]} s={[0.04, 1.95, 1.32]} />
      <Gl p={[6.2, 1.08, -1.46]} s={[1.36, 1.95, 0.04]} />
      <Cy p={[6.75, 2.0, -0.5]} s={[0.035, 0.45, 0.035]} c="#b8bec4" metal={0.8} rough={0.25} r={[0, 0, Math.PI / 2.6]} />
      <Cy p={[6.55, 2.18, -0.5]} s={[0.16, 0.02, 0.16]} c="#cfd4d9" metal={0.8} rough={0.25} shadow={false} />

      {/* Lavabo dolabı + ayna */}
      <B p={[2.05, 0.42, -3.3]} s={[0.8, 0.84, 1.3]} c="#5b5246" />
      <B p={[2.05, 0.87, -3.3]} s={[0.88, 0.05, 1.38]} c="#e8e4dc" rough={0.4} />
      <Cy p={[2.05, 0.94, -3.3]} s={[0.44, 0.13, 0.44]} c="#f2f3f4" rough={0.25} />
      <B p={[1.64, 1.7, -3.3]} s={[0.04, 0.95, 1.05]} c="#a8c4cc" metal={0.85} rough={0.08} shadow={false} />

      {/* Klozet */}
      <B p={[1.74, 0.55, -4.45]} s={[0.2, 0.55, 0.44]} c="#f4f5f6" rough={0.35} />
      <B p={[2.08, 0.26, -4.45]} s={[0.52, 0.36, 0.4]} c="#f4f5f6" rough={0.35} />
      <Cy p={[2.15, 0.46, -4.45]} s={[0.46, 0.05, 0.4]} c="#fafbfc" rough={0.3} />

      {/* Havlu askısı */}
      <Cy p={[4.4, 1.3, -0.16]} s={[0.025, 0.7, 0.025]} c="#b8bec4" metal={0.8} rough={0.25} r={[0, 0, Math.PI / 2]} />
      <B p={[4.4, 1.05, -0.18]} s={[0.55, 0.45, 0.04]} c="#7ba3b5" shadow={false} />
    </group>
  );
}

/** Üst kat banyosu: duş + lavabo + klozet (y=3 hizasında mutlak koordinatlar) */
export function BathroomUpper() {
  return (
    <group>
      {/* Duş köşesi */}
      <B p={[6.22, 3.05, 0.78]} s={[1.36, 0.1, 1.36]} c="#dfe3e6" rough={0.4} />
      <Gl p={[5.56, 4.08, 0.78]} s={[0.04, 1.95, 1.36]} />
      <Gl p={[6.22, 4.08, 1.44]} s={[1.36, 1.95, 0.04]} />
      <Cy p={[6.75, 5.0, 0.5]} s={[0.035, 0.45, 0.035]} c="#b8bec4" metal={0.8} rough={0.25} r={[0, 0, Math.PI / 2.6]} />
      <Cy p={[6.55, 5.18, 0.5]} s={[0.16, 0.02, 0.16]} c="#cfd4d9" metal={0.8} rough={0.25} shadow={false} />

      {/* Lavabo ünitesi + ayna */}
      <B p={[6.45, 3.42, 2.6]} s={[0.85, 0.84, 1.05]} c="#5b5246" />
      <B p={[6.45, 3.87, 2.6]} s={[0.92, 0.05, 1.12]} c="#e8e4dc" rough={0.4} />
      <Cy p={[6.45, 3.94, 2.6]} s={[0.42, 0.13, 0.42]} c="#f2f3f4" rough={0.25} />
      <B p={[6.86, 4.72, 2.6]} s={[0.04, 0.9, 0.9]} c="#a8c4cc" metal={0.85} rough={0.08} shadow={false} />

      {/* Klozet */}
      <B p={[6.76, 3.55, 3.9]} s={[0.2, 0.55, 0.44]} c="#f4f5f6" rough={0.35} />
      <B p={[6.42, 3.26, 3.9]} s={[0.52, 0.36, 0.4]} c="#f4f5f6" rough={0.35} />
      <Cy p={[6.35, 3.46, 3.9]} s={[0.46, 0.05, 0.4]} c="#fafbfc" rough={0.3} />
    </group>
  );
}
