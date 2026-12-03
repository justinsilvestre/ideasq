import { MeshStandardMaterial } from "three";

/** One material for every model, whose colours come from the models' own vertices. */
export const MODEL_MATERIAL = new MeshStandardMaterial({ vertexColors: true });
