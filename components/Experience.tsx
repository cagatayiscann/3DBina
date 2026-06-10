'use client';

import { Canvas } from '@react-three/fiber';
import { Sky } from '@react-three/drei';
import { EYE, SPAWN } from '@/lib/constants';
import { useTour } from './TourContext';
import { Lights } from './scene/Lights';
import { Ground } from './scene/Ground';
import { Building } from './scene/Building';
import { Hotspots } from './scene/Hotspots';
import { PlayerControls } from './controls/PlayerControls';

export function Experience() {
  const tour = useTour();

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ fov: 72, near: 0.1, far: 150, position: [SPAWN.x, EYE, SPAWN.z] }}
      onCreated={() => tour.setReady(true)}
      className="!fixed !inset-0"
    >
      <Sky distance={4000} sunPosition={[40, 35, -25]} turbidity={6} rayleigh={1.2} />
      <fog attach="fog" args={['#cdd6dd', 38, 110]} />
      <Lights />
      <Ground />
      <Building />
      <Hotspots />
      <PlayerControls />
    </Canvas>
  );
}
