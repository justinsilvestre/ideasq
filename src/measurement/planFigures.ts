/**
 * The figures in docs/layout-plan.md and docs/research-findings.md that the layout should meet.
 * Bracketed numbers refer to the research findings' source list.
 */
export const PLAN_FIGURES = {
  population: 10_000,
  builtAreaHa: { min: 67, max: 74 },
  peoplePerHa: { min: 135, max: 150 },
  /** UN-Habitat's shares of land [26]. */
  streetShareMin: 0.3,
  openSpaceShare: { min: 0.15, max: 0.2 },
  houseGroupCount: 104,
  clusterCount: 730,
  peoplePerCluster: { min: 12, max: 14 },
  floorAreaPerPersonM2: { min: 30, max: 35 },
  neighbourhoodSize: { min: 900, max: 1_100 },
  schoolPupils: { primary: 600, secondary: 430 },
  /** Children aged 0–2 and 3–5 [3]. */
  kindergartenChildren: { underThree: 245, threeToFive: 276 },
  /** Indoor play space per child: 3.5–3.7 m² under three, and 2.3 m² aged three to five [32][33]. */
  indoorPlayM2PerChild: { underThree: 3.7, threeToFive: 2.3 },
  /** Outdoor site area per nursery place [21]. */
  outdoorPlayM2PerChild: 6,
  hospitalBeds: 51,
  /** People per m² in a crowd that can still move [37]. */
  crowdDensity: { min: 1, max: 2 },
  meetingHallSeats: 330,
  /** Floor area per seat in a meeting room [35]. */
  meetingRoomM2PerSeat: 1,
  /** Dining space per place, and a kitchen of 30 m² plus 0.08 m² per diner [21]. */
  diningM2PerPlace: 0.9,
  kitchenBaseM2: 30,
  kitchenM2PerDiner: 0.08,
  longestWalkMinutes: 10,
};
