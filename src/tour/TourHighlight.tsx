import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import type { Object3D } from "three";
import {
  Color,
  Group,
  InstancedMesh,
  Mesh,
  MeshBasicMaterial,
  NotEqualStencilFunc,
  PlaneGeometry,
  ReplaceStencilOp,
  ShaderMaterial,
} from "three";
import { SCENE_SHADE_PROPERTY } from "../scene/FeaturedModels";
import { animationSeconds } from "./animationSeconds";
import type { Darkening } from "./darkening";
import { NO_DARKENING, stepDarkening } from "./darkening";

const SHADE_COLOUR = "#0a1420";
const SHADE_OPACITY = 0.6;

/** The stencil value marking pixels where a featured building is seen. */
const FEATURED = 1;

/** Draw order after the opaque and ordinary transparent scene: the featured buildings' mask, then the shade. */
const MASK_ORDER = 1000;
const SHADE_ORDER = 1001;

/**
 * Darkens everything but the featured models, which are named by their names in the scene.
 * Each change of models fades the darkening out and back in. The renderer must have a stencil buffer.
 * `onFeature` hears which models are shown bright, once the scene has lightened enough to switch them,
 * and labels laid over the canvas can follow how dark the scene is through the property `SCENE_SHADE_PROPERTY`.
 */
export function TourHighlight({
  models,
  onFeature,
}: {
  models: readonly string[];
  onFeature: (models: readonly string[]) => void;
}) {
  const resources = useMemo(() => createResources(), []);
  useEffect(() => () => disposeResources(resources), [resources]);
  const getState = useThree((state) => state.get);
  useEffect(() => {
    const { gl, camera, scene } = getState();
    gl.compile(warmUpGroup(resources), camera, scene);
  }, [getState, resources]);

  const masksRef = useRef<Group>(null);
  const shadeRef = useRef<Mesh<PlaneGeometry, ShaderMaterial>>(null);
  const darkening = useRef<Darkening>(NO_DARKENING);
  useFrame(({ scene, gl }, delta) => {
    const masks = masksRef.current;
    const shade = shadeRef.current;
    if (!masks || !shade) return;
    const seconds = prefersReducedMotion() ? Infinity : animationSeconds(delta);
    const previous = darkening.current;
    darkening.current = stepDarkening(previous, models, seconds);
    const { featured, level } = darkening.current;
    if (featured !== previous.featured) {
      replaceMasks(masks, featured, scene, resources.mask);
      onFeature(featured);
    }
    if (level !== previous.level)
      gl.domElement.parentElement?.style.setProperty(
        SCENE_SHADE_PROPERTY,
        String(level * SHADE_OPACITY),
      );
    const opacity = shade.material.uniforms.opacity;
    if (opacity) opacity.value = level * SHADE_OPACITY;
    masks.visible = shade.visible = level > 0;
  });

  return (
    <>
      <group ref={masksRef} visible={false} />
      <mesh
        ref={shadeRef}
        visible={false}
        geometry={resources.screen}
        material={resources.shade}
        renderOrder={SHADE_ORDER}
        frustumCulled={false}
        dispose={null}
      />
    </>
  );
}

/** Fills `masks` with a copy of each of the scene's meshes named in `names`, drawn into the stencil buffer only. */
function replaceMasks(
  masks: Group,
  names: readonly string[],
  scene: Object3D,
  material: MeshBasicMaterial,
) {
  masks.clear();
  const sources = names.flatMap((name) =>
    scene.getObjectsByProperty("name", name),
  );
  for (const source of sources)
    if (source instanceof Mesh) masks.add(maskOf(source, material));
}

/** Returns a mesh drawn exactly where `source` is, so that it passes the depth test only where `source` is seen. */
function maskOf(source: Mesh, material: MeshBasicMaterial) {
  const mask =
    source instanceof InstancedMesh
      ? new InstancedMesh(source.geometry, material, source.count)
      : new Mesh(source.geometry, material);
  if (source instanceof InstancedMesh && mask instanceof InstancedMesh)
    mask.instanceMatrix = source.instanceMatrix;
  source.updateWorldMatrix(true, false);
  mask.matrixAutoUpdate = false;
  mask.matrix.copy(source.matrixWorld);
  mask.renderOrder = MASK_ORDER;
  mask.frustumCulled = false;
  return mask;
}

/**
 * Returns a group drawn with every material the highlight uses, on plain and instanced meshes alike,
 * so that compiling it up front spares the first stop a stall while the graphics card prepares them.
 */
function warmUpGroup({
  screen,
  mask,
  shade,
}: ReturnType<typeof createResources>) {
  return new Group().add(
    new Mesh(screen, mask),
    new InstancedMesh(screen, mask, 1),
    new Mesh(screen, shade),
  );
}

function createResources() {
  return {
    screen: new PlaneGeometry(2, 2),
    mask: new MeshBasicMaterial({
      colorWrite: false,
      depthWrite: false,
      transparent: true,
      stencilWrite: true,
      stencilRef: FEATURED,
      stencilZPass: ReplaceStencilOp,
    }),
    shade: shadeMaterial(),
  };
}

/** Returns a material that shades the whole screen, except where the stencil marks a featured building. */
function shadeMaterial() {
  return new ShaderMaterial({
    uniforms: {
      colour: { value: new Color(SHADE_COLOUR) },
      opacity: { value: 0 },
    },
    vertexShader: /* glsl */ `
      void main() {
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 colour;
      uniform float opacity;
      void main() {
        gl_FragColor = vec4(colour, opacity);
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    stencilWrite: true,
    stencilRef: FEATURED,
    stencilFunc: NotEqualStencilFunc,
  });
}

function disposeResources(resources: ReturnType<typeof createResources>) {
  for (const resource of Object.values(resources)) resource.dispose();
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
