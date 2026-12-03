import { BuffaloPasture } from "./BuffaloPasture";
import { IrrigationChannels } from "./IrrigationChannels";
import { Lake } from "./Lake";
import { Mountains } from "./Mountains";
import { River } from "./River";
import { PLAIN_COLOUR } from "./terrainColour";

const GROUND_SIZE_M = 12_000;

/** Draws the land around the town: the plain, the mountains to the north, the lake to the south, and the river between them. */
export function Landscape() {
  return (
    <>
      <Ground />
      <Mountains />
      <Lake />
      <River />
      <IrrigationChannels />
      <BuffaloPasture />
    </>
  );
}

function Ground() {
  return (
    <mesh rotation-x={-Math.PI / 2} receiveShadow>
      <planeGeometry args={[GROUND_SIZE_M, GROUND_SIZE_M]} />
      {/* The offset draws the plain behind anything else lying flat at ground level. */}
      <meshStandardMaterial
        color={PLAIN_COLOUR}
        polygonOffset
        polygonOffsetFactor={2}
        polygonOffsetUnits={2}
      />
    </mesh>
  );
}
