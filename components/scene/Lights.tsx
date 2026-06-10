'use client';

import { Cy } from './prims';

// İç mekan aydınlatma noktaları: [x, y, z]
const INTERIOR_LIGHTS: Array<[number, number, number]> = [
  [-4.2, 2.55, 0.5], // salon
  [-4.2, 2.55, 3.2], // salon yemek
  [4.2, 2.55, 2.5], // mutfak
  [4.2, 2.55, -2.5], // banyo
  [0, 2.55, 2.0], // hol
  [-4.2, 5.55, 2.5], // yatak
  [-4.2, 5.55, -2.5], // çalışma
  [4.2, 5.55, -2.5], // misafir
  [4.2, 5.55, 2.5], // üst banyo
  [-0.5, 5.55, 0], // üst hol
];

export function Lights() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <hemisphereLight args={['#cfe3f2', '#56503f', 0.55]} />
      <directionalLight
        position={[18, 28, 14]}
        intensity={2.1}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-camera-near={5}
        shadow-camera-far={70}
        shadow-bias={-0.0004}
      />
      {INTERIOR_LIGHTS.map((p, i) => (
        <group key={i}>
          <pointLight position={p} intensity={5} distance={7.5} decay={2} color="#ffe9c4" />
          {/* tavan armatürü görseli */}
          <Cy p={[p[0], p[1] + 0.18, p[2]]} s={[0.34, 0.07, 0.34]} c="#f4ead2" shadow={false} />
        </group>
      ))}
    </>
  );
}
