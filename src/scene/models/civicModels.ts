import type { BufferGeometry } from "three";
import { CIVIC_BUILDINGS } from "../../layout/civicBuildings";
import type { CivicUse } from "../../layout/townPlacements";
import { genericModel } from "./genericModel";
import { administrationModel, courtModel, policeModel } from "./officeModels";
import { specialistStoreModel, storeRepairShopModel } from "./shopModels";
import {
  depotModel,
  repairWorkshopModel,
  warehouseModel,
  warehouseOfficeModel,
} from "./yardModels";

/** The town-wide uses that are buildings, rather than open ground. */
type BuildingUse = Exclude<
  CivicUse,
  "playingField" | "kindergartenYard" | "hospitalForecourt" | "hospiceGarden"
>;

/** The gap between the warehouse and its office, which a covered link bridges. */
const WAREHOUSE_OFFICE_GAP_M = 2.5;

/** Builds the model of each town-wide building, given its roof colour. */
export const CIVIC_MODELS = {
  schoolWing: (roof) => genericModel(CIVIC_BUILDINGS.schoolWing, roof),
  kindergarten: (roof) => genericModel(CIVIC_BUILDINGS.kindergarten, roof),
  hospital: (roof) => genericModel(CIVIC_BUILDINGS.hospital, roof),
  hospice: (roof) => genericModel(CIVIC_BUILDINGS.hospice, roof),
  distributionOffices: (roof) =>
    genericModel(CIVIC_BUILDINGS.distributionOffices, roof),
  administration: (roof) =>
    administrationModel(CIVIC_BUILDINGS.administration, roof),
  court: (roof) => courtModel(CIVIC_BUILDINGS.court, roof),
  police: (roof) => policeModel(CIVIC_BUILDINGS.police, roof),
  specialistStore: (roof) =>
    specialistStoreModel(CIVIC_BUILDINGS.specialistStore, roof),
  storeRepairShop: (roof) =>
    storeRepairShopModel(CIVIC_BUILDINGS.storeRepairShop, roof),
  warehouse: (roof) => warehouseModel(CIVIC_BUILDINGS.warehouse, roof),
  warehouseOffice: (roof) =>
    warehouseOfficeModel(
      CIVIC_BUILDINGS.warehouseOffice,
      roof,
      WAREHOUSE_OFFICE_GAP_M,
    ),
  depot: (roof) => depotModel(CIVIC_BUILDINGS.depot, roof),
  repairWorkshop: (roof) =>
    repairWorkshopModel(CIVIC_BUILDINGS.repairWorkshop, roof),
} satisfies Record<BuildingUse, (roofColour: string) => BufferGeometry>;
