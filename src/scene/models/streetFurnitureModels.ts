import { box, column, mergeParts } from "./modelParts";

const WOOD_COLOUR = "#a8774c";
const IRON_COLOUR = "#3e4347";
const LAMP_GLASS_COLOUR = "#fff0c2";

/** Builds a wooden bench 2 m long with a backrest, on two iron legs. Its seat faces +z. */
export function benchModel() {
  return mergeParts([
    box([2, 0.1, 0.55], [0, 0.45, 0.05], WOOD_COLOUR),
    box([2, 0.45, 0.08], [0, 0.8, -0.24], WOOD_COLOUR),
    ...[-0.8, 0.8].map((x) => box([0.1, 0.45, 0.6], [x, 0.22, 0], IRON_COLOUR)),
  ]);
}

/** Builds an iron lamp post 5 m tall, with a glass lantern under a small cap. */
export function lampPostModel() {
  return mergeParts([
    column(0.22, 0.5, [0, 0, 0], IRON_COLOUR),
    column(0.1, 4.5, [0, 0.5, 0], IRON_COLOUR),
    box([0.55, 0.6, 0.55], [0, 5.2, 0], LAMP_GLASS_COLOUR),
    box([0.75, 0.12, 0.75], [0, 5.56, 0], IRON_COLOUR),
  ]);
}
