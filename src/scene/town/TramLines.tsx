import { useMemo } from "react";
import { BoxGeometry } from "three";
import { ribbonOutline } from "../../layout/ribbonOutline";
import { TRAM_RING_RADII } from "../../layout/ringBoulevard";
import { riverXAt } from "../../layout/siteGeography";
import { CROSS_LINE_PATH, WORKSHOP_SIDING } from "../../layout/tramLines";
import { flatRibbonGeometry } from "../flatRibbonGeometry";
import {
  PLATFORM_COLOUR,
  RAIL_COLOUR,
  TRACK_BED_COLOUR,
} from "./groundColours";
import { InstancedBuildings, Instances } from "./InstancedBuildings";
import { RingSector } from "./RingSector";
import { PLATFORM_SITES, TRAM_SITES } from "./tramStopSites";

const TRACK_BED_WIDTH_M = 2.6;
const TRACK_GAUGE_M = 1.435;
const RAIL_WIDTH_M = 0.3;
const BED_Y = 0.78;
const RAIL_Y = 0.84;

const PLATFORM = { length: 18, height: 0.35, width: 2.4 };
const SHELTER = { width: 9, depth: 2, storeys: 1, heightM: 2.7 };
const TRAM = { length: 16, height: 2.9, width: 2.3 };

/** The deck that carries the cross line over the river, which lies a metre above the plain. */
const BRIDGE = { length: 56, width: 5, y: 1.5 };

/** Draws the tram: the circle line around the ring boulevard, the cross line, platforms and shelters at the stops, and a few trams. */
export function TramLines() {
  const geometries = useMemo(
    () => ({
      platform: new BoxGeometry(
        PLATFORM.length,
        PLATFORM.height,
        PLATFORM.width,
      ),
      tram: new BoxGeometry(TRAM.length, TRAM.height, TRAM.width),
    }),
    [],
  );
  return (
    <group>
      {TRAM_RING_RADII.map((radius) => (
        <CircleTrack key={radius} radius={radius} />
      ))}
      <Track points={CROSS_LINE_PATH} />
      <Track points={WORKSHOP_SIDING} />
      <RiverBridge />
      <Instances geometry={geometries.platform} sites={PLATFORM_SITES} y={0.9}>
        <meshStandardMaterial color={PLATFORM_COLOUR} />
      </Instances>
      <InstancedBuildings
        shape={SHELTER}
        sites={PLATFORM_SITES}
        wallColor="#f1ead9"
        roofColor="#3f7f86"
      />
      <Instances geometry={geometries.tram} sites={TRAM_SITES} y={2.4}>
        <meshStandardMaterial color="#f4c542" />
      </Instances>
    </group>
  );
}

/** Draws one track along a line through `points`: a bed of ballast and two rails. */
function Track({ points, y = 0 }: { points: [number, number][]; y?: number }) {
  const geometries = useMemo(() => {
    const rails = ribbonOutline(points, TRACK_GAUGE_M);
    return {
      bed: flatRibbonGeometry(points, TRACK_BED_WIDTH_M, y + BED_Y),
      rails: [
        rails.map(({ left }) => left),
        rails.map(({ right }) => right),
      ].map((line) => flatRibbonGeometry(line, RAIL_WIDTH_M, y + RAIL_Y)),
    };
  }, [points, y]);
  return (
    <>
      <mesh geometry={geometries.bed} receiveShadow>
        <meshStandardMaterial color={TRACK_BED_COLOUR} />
      </mesh>
      {geometries.rails.map((geometry, index) => (
        <mesh key={index} geometry={geometry}>
          <meshStandardMaterial color={RAIL_COLOUR} />
        </mesh>
      ))}
    </>
  );
}

/** Draws one of the circle line's tracks as rings around the town centre. */
function CircleTrack({ radius }: { radius: number }) {
  return (
    <>
      <RingSector
        innerRadius={radius - TRACK_BED_WIDTH_M / 2}
        outerRadius={radius + TRACK_BED_WIDTH_M / 2}
        y={BED_Y}
        color={TRACK_BED_COLOUR}
      />
      {[-1, 1].map((side) => (
        <RingSector
          key={side}
          innerRadius={radius + (side * TRACK_GAUGE_M - RAIL_WIDTH_M) / 2}
          outerRadius={radius + (side * TRACK_GAUGE_M + RAIL_WIDTH_M) / 2}
          y={RAIL_Y}
          color={RAIL_COLOUR}
        />
      ))}
    </>
  );
}

function RiverBridge() {
  const z = CROSS_LINE_PATH.at(-1)?.[1] ?? 0;
  const x = riverXAt(z);
  const span = useMemo(
    () =>
      [-BRIDGE.length / 2, BRIDGE.length / 2].map(
        (offset): [number, number] => [x + offset, z],
      ),
    [x, z],
  );
  return (
    <>
      <mesh position={[x, BRIDGE.y - 0.3, z]}>
        <boxGeometry args={[BRIDGE.length, 0.6, BRIDGE.width]} />
        <meshStandardMaterial color="#b9b2a2" />
      </mesh>
      <Track points={span} y={BRIDGE.y - BED_Y + 0.02} />
    </>
  );
}
