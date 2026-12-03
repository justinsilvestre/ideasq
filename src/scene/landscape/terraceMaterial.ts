import { Color, MeshStandardMaterial } from "three";
import {
  TERRACE_STEP_M,
  TERRACE_TOP_M,
  TERRACE_WALL_SHARE,
} from "../../layout/siteGeography";

/** Growing rice, which covers the level top of every terrace. */
const RICE_COLOUR = "#8fb854";

/** The grassy wall that climbs from each terrace to the next. */
const WALL_COLOUR = "#5f7f3c";

/**
 * Returns the material for the land.
 * Below the top terrace on the mountainside, it paints rice terraces along the contours of the slope's unterraced height:
 * each terrace's level top in one green, and its wall in a darker one. Elsewhere it shows the open ground's vertex colour.
 * Over both, it paints the forest wherever the `woodland` attribute is positive, with a sharp, smooth edge where it crosses zero.
 */
export function createTerraceMaterial() {
  const material = new MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.95,
  });
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", VERTEX_DECLARATIONS)
      .replace("#include <begin_vertex>", VERTEX_VARYINGS);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", FRAGMENT_DECLARATIONS)
      .replace("#include <color_fragment>", FRAGMENT_COLOUR);
  };
  return material;
}

const VERTEX_DECLARATIONS = /* glsl */ `
#include <common>
attribute float unterracedHeight;
attribute float woodland;
attribute vec3 forestColour;
varying float vUnterracedHeight;
varying float vWoodland;
varying vec3 vForestColour;
`;

const VERTEX_VARYINGS = /* glsl */ `
#include <begin_vertex>
vUnterracedHeight = unterracedHeight;
vWoodland = woodland;
vForestColour = forestColour;
`;

const WALL_START = (1 - TERRACE_WALL_SHARE).toFixed(2);

const FRAGMENT_DECLARATIONS = /* glsl */ `
#include <common>
varying float vUnterracedHeight;
varying float vWoodland;
varying vec3 vForestColour;

/** Returns 1 on the terraced slopes and 0 elsewhere, with a sharp, smooth edge. */
float terraceShare() {
  float footBlur = max(fwidth(vUnterracedHeight), 0.01);
  return smoothstep(0.0, footBlur, vUnterracedHeight)
    * (1.0 - smoothstep(${TERRACE_TOP_M.toFixed(1)}, ${TERRACE_TOP_M.toFixed(1)} + footBlur, vUnterracedHeight));
}

vec3 paddyColour() {
  float level = vUnterracedHeight / ${TERRACE_STEP_M.toFixed(1)};
  float blur = max(0.03, fwidth(level) * 1.5);
  float acrossTerrace = fract(level);
  float wall = smoothstep(${WALL_START} - blur, ${WALL_START}, acrossTerrace)
    * smoothstep(0.0, blur, 1.0 - acrossTerrace);
  return mix(${glslColour(RICE_COLOUR)}, ${glslColour(WALL_COLOUR)}, wall);
}
`;

const FRAGMENT_COLOUR = /* glsl */ `
vec3 openGround = mix(vColor.rgb, paddyColour(), terraceShare());
float edgeBlur = max(fwidth(vWoodland), 0.001);
float forest = smoothstep(-edgeBlur, edgeBlur, vWoodland);
diffuseColor.rgb *= mix(openGround, vForestColour, forest);
`;

/** Returns a colour as a GLSL vector in the renderer's linear working colour space. */
function glslColour(hex: string) {
  const { r, g, b } = new Color(hex);
  return `vec3(${[r, g, b].map((channel) => channel.toFixed(4)).join(", ")})`;
}
