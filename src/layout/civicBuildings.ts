import { footprintForFloorArea } from "./footprintForFloorArea";

type Shape = {
  width: number;
  depth: number;
  storeys: number;
  heightM?: number;
};

/**
 * Sizes of the town-wide buildings, from the figures in docs/layout-plan.md.
 * Where the plan gives no floor area, the rate per person below is our own estimate and is marked as such.
 */

/** Building area per pupil in English guidance [21]: the middle of 2,810–3,100 m² for 600 primary pupils. */
const PRIMARY_M2_PER_PUPIL = 2955 / 600;

/** The middle of 5,080–5,810 m² for 640 secondary pupils [21]. */
const SECONDARY_M2_PER_PUPIL = 5445 / 640;

/** Pupils aged 6–11 [3], and the rest of the school's 1,030, aged 12–15. */
const PRIMARY_PUPILS = 600;
const SECONDARY_PUPILS = 430;

/** Our estimate: kitchens, offices and toilets add 30% to the kindergarten's 1,500 m² of play space. */
const KINDERGARTEN_FLOOR_M2 = 1500 * 1.3;

/** Hospital beds at the EU rate [8]. */
const HOSPITAL_BEDS = 51;

/** Our estimate of a whole hospital's floor area per bed. */
const HOSPITAL_M2_PER_BED = 100;

/** The acquisition staff in planning, IT, inspection and personnel who run distribution. */
const DISTRIBUTION_OFFICE_STAFF = 128;

/** Our estimate of office floor area per worker. */
const OFFICE_M2_PER_WORKER = 12;

const POLICE_OFFICERS = 48;

/** Our estimate of a police station's floor area per officer. */
const POLICE_M2_PER_OFFICER = 25;

/** Returns the school's building area, at English guidance rates, for its primary and older pupils. */
export function schoolFloorArea(
  primaryPupils: number,
  secondaryPupils: number,
) {
  return (
    primaryPupils * PRIMARY_M2_PER_PUPIL +
    secondaryPupils * SECONDARY_M2_PER_PUPIL
  );
}

function building(floorAreaM2: number, storeys: number, aspect: number): Shape {
  return { ...footprintForFloorArea(floorAreaM2, storeys, aspect), storeys };
}

export const CIVIC_BUILDINGS = {
  schoolWing: building(
    schoolFloorArea(PRIMARY_PUPILS, SECONDARY_PUPILS) / 2,
    3,
    2,
  ),
  /**
   * A football pitch behind the school, which doubles as public open space.
   * It is the smallest size the Laws of the Game allow for a full-size pitch, which is what fits between the avenues.
   */
  playingField: { width: 90, depth: 55, storeys: 0 },
  kindergarten: building(KINDERGARTEN_FLOOR_M2, 2, 2.5),
  kindergartenYard: { width: 63, depth: 50, storeys: 0 },
  /** The hospital's floor area includes a pharmacy for its wards, for patients going home, and for the town at night. */
  hospital: building(HOSPITAL_BEDS * HOSPITAL_M2_PER_BED, 3, 2.5),
  /** A paved court where ambulances draw up. Our estimate. */
  hospitalForecourt: { width: 40, depth: 34, storeys: 0 },
  distributionOffices: building(
    DISTRIBUTION_OFFICE_STAFF * OFFICE_M2_PER_WORKER,
    3,
    2,
  ),
  /** A large office building; the plan gives no staff numbers yet, so this size is our estimate. */
  administration: building(3000, 3, 2.5),
  /** "Standard" in the plan; this size is our estimate. */
  court: building(1200, 2, 1.5),
  police: building(POLICE_OFFICERS * POLICE_M2_PER_OFFICER, 2, 2),
  /** A store for furniture, hardware and tool renting, and the repair workshop attached to it. Our estimates. */
  specialistStore: { width: 30, depth: 20, storeys: 1 },
  storeRepairShop: { width: 20, depth: 10, storeys: 1 },
  /** A single-storey hall for about 20,000 tonnes of goods a year. Its size is our estimate; the plan has no figure. */
  warehouse: { width: 90, depth: 45, storeys: 1, heightM: 10 },
  warehouseOffice: { width: 15, depth: 10, storeys: 2 },
  /** A garage hall for the delivery vans. Our estimate. */
  depot: { width: 60, depth: 30, storeys: 1, heightM: 7 },
  /** A hall long enough for a bus. Our estimate. */
  repairWorkshop: { width: 50, depth: 25, storeys: 1, heightM: 9 },
  /** Our estimate. */
  /** Beside the hospital, so that it shares staff and families can visit easily. Our estimate. */
  hospice: { width: 30, depth: 14, storeys: 1 },
  /** The hospice's own garden, on the quiet greenway side. Our estimate. */
  hospiceGarden: { width: 34, depth: 30, storeys: 0 },
} satisfies Record<string, Shape>;
