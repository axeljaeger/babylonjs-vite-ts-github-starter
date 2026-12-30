import './style.css';
import { type ColorPreset, createBabylonScene } from './babylon-scene.ts';

/** Finds an element of index.html and fails early if it is missing. */
function getElement<T extends HTMLElement>(id: string, type: new () => T): T {
  const element = document.getElementById(id);
  if (!(element instanceof type)) {
    throw new Error(`index.html has no ${type.name} with the id "${id}"`);
  }
  return element;
}

const canvas = getElement('canvas', HTMLCanvasElement);
const colorForm = getElement('color', HTMLFormElement);
const resetCameraButton = getElement('reset-camera', HTMLButtonElement);
const fpsOutput = getElement('fps', HTMLOutputElement);

const babylon = createBabylonScene(canvas);

function applyColor() {
  babylon.setColor(new FormData(colorForm).get('color') as ColorPreset);
}

// The checked radio button in index.html is the initial color
applyColor();
colorForm.addEventListener('change', applyColor);

resetCameraButton.addEventListener('click', babylon.resetCamera);

setInterval(() => {
  fpsOutput.value = `${babylon.getFps()}`;
}, 1000);
