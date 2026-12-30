import { FreeCamera } from '@babylonjs/core/Cameras/freeCamera';
import { Engine } from '@babylonjs/core/Engines/engine';
import { HemisphericLight } from '@babylonjs/core/Lights/hemisphericLight';
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { CreateGround } from '@babylonjs/core/Meshes/Builders/groundBuilder';
import { CreateSphere } from '@babylonjs/core/Meshes/Builders/sphereBuilder';
import { Scene } from '@babylonjs/core/scene';

const initialCameraPosition = new Vector3(0, 5, -10);

const colorLookup = {
  red: Color3.Red(),
  green: Color3.Green(),
  blue: Color3.Blue(),
};

export type ColorPreset = keyof typeof colorLookup;

/** Shows the 3D scene in a canvas and returns the functions that the UI needs. */
export function createBabylonScene(canvas: HTMLCanvasElement) {
  const engine = new Engine(canvas, true);
  const scene = new Scene(engine);

  const camera = new FreeCamera('camera', initialCameraPosition.clone(), scene);
  camera.setTarget(Vector3.Zero());
  camera.attachControl(canvas, true);

  const light = new HemisphericLight('light', new Vector3(0, 1, 0), scene);
  light.intensity = 0.7;

  const sphere = CreateSphere('sphere', { diameter: 2, segments: 32 }, scene);
  sphere.position.y = 1;
  const sphereMaterial = new StandardMaterial('sphereMaterial', scene);
  sphere.material = sphereMaterial;

  CreateGround('ground', { width: 6, height: 6 }, scene);

  engine.runRenderLoop(() => scene.render());

  const resizeObserver = new ResizeObserver(() => {
    engine.resize(true);
    scene.render();
  });
  resizeObserver.observe(canvas);

  return {
    getFps: () => Math.round(engine.getFps()),
    setColor(color: ColorPreset) {
      sphereMaterial.diffuseColor = colorLookup[color];
    },
    resetCamera() {
      camera.position = initialCameraPosition.clone();
      camera.setTarget(Vector3.Zero());
    },
  };
}
