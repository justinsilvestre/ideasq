import { createContext } from "react";

/** Names the scene models shown at full brightness while the rest of the scene is darkened, so that their labels stay bright too. */
export const FeaturedModels = createContext<readonly string[]>([]);

/** The CSS custom property, set on the canvas's container, that says how much the scene is darkened, from 0 for not at all to 1 for black. */
export const SCENE_SHADE_PROPERTY = "--scene-shade";
