'use client';

import { Structure } from './Structure';
import { DoorPanels } from './DoorPanels';
import { RoomFloors } from './RoomFloors';
import { LivingRoom } from './furniture/LivingRoom';
import { Kitchen } from './furniture/Kitchen';
import { BathroomGround, BathroomUpper } from './furniture/Bathrooms';
import { Bedroom, GuestRoom, Study, Halls } from './furniture/Bedrooms';

export function Building() {
  return (
    <group>
      <Structure />
      <DoorPanels />
      <RoomFloors />
      <LivingRoom />
      <Kitchen />
      <BathroomGround />
      <BathroomUpper />
      <Bedroom />
      <GuestRoom />
      <Study />
      <Halls />
    </group>
  );
}
