import { POPULATION } from "./townDimensions";

/** The five ships that brought the settlers, now the town's cultural houses and archives. */
export const SPACESHIP_COUNT = 5;

const PASSENGERS_PER_SHIP = POPULATION / SPACESHIP_COUNT;

/**
 * Living space per passenger on the voyage. Our estimate, after the International Space Station's
 * habitable volume of about 388 m³ for a crew of seven, or about 55 m³ each.
 */
const LIVING_M3_PER_PASSENGER = 55;

/** Our estimate: half the hull holds the passengers; the rest holds engines, life support and the settlement's first cargo. */
const LIVING_SHARE_OF_HULL = 0.5;

/** The hull is a low pebble, a little over a third as tall as it is wide. Our choice, for a ship built to land. */
const HEIGHT_TO_DIAMETER = 0.35;

/** How square the hull's outline is: 2 would be an ellipse; higher values flatten the top and fill out the rim. */
const OUTLINE_EXPONENT = 2.5;

/**
 * A round hull whose outline, seen from the side, is a superellipse:
 * |r / radius|^exponent + |y / halfHeight|^exponent = 1.
 */
export type Pebble = { diameter: number; height: number; exponent: number };

/** Returns the hull volume a ship needs, given each passenger's living space and the share of the hull it takes. */
export function spaceshipVolume(
  passengers: number,
  livingM3PerPassenger: number,
  livingShareOfHull: number,
) {
  return (passengers * livingM3PerPassenger) / livingShareOfHull;
}

/** Returns the volume of a pebble-shaped hull. */
export function pebbleVolume({ diameter, height, exponent }: Pebble) {
  return (
    2 * Math.PI * (diameter / 2) ** 2 * (height / 2) * outlineIntegral(exponent)
  );
}

/** Returns the pebble-shaped hull of the given proportions that holds `volume` cubic metres. */
export function pebbleForVolume(
  volume: number,
  heightToDiameter: number,
  exponent: number,
) {
  const radius = Math.cbrt(
    volume / (2 * Math.PI * heightToDiameter * outlineIntegral(exponent)),
  );
  return {
    diameter: 2 * radius,
    height: 2 * radius * heightToDiameter,
    exponent,
  } satisfies Pebble;
}

/** Integrates (1 − tⁿ)^(2/n) from 0 to 1 by Simpson's rule: the share of a cylinder that the hull fills. */
function outlineIntegral(exponent: number) {
  const steps = 400;
  const width = 1 / steps;
  const f = (t: number) => (1 - t ** exponent) ** (2 / exponent);
  let sum = f(0) + f(1);
  for (let index = 1; index < steps; index += 1)
    sum += (index % 2 === 1 ? 4 : 2) * f(index * width);
  return (sum * width) / 3;
}

/** The size of each ship's hull, about 102 m across and 36 m tall. */
export const SPACESHIP_HULL = pebbleForVolume(
  spaceshipVolume(
    PASSENGERS_PER_SHIP,
    LIVING_M3_PER_PASSENGER,
    LIVING_SHARE_OF_HULL,
  ),
  HEIGHT_TO_DIAMETER,
  OUTLINE_EXPONENT,
);

/** The paved plaza around each ship reaches this far beyond the hull's rim. */
export const SPACESHIP_PLAZA_MARGIN_M = 12;

/** How far each ship's plaza reaches from the ship's centre. */
export const SPACESHIP_PLAZA_RADIUS_M =
  SPACESHIP_HULL.diameter / 2 + SPACESHIP_PLAZA_MARGIN_M;
