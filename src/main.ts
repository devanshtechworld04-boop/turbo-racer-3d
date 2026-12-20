import { createBaseScene } from './engine/boot';

const canvas = document.getElementById('renderCanvas');

if (!(canvas instanceof HTMLCanvasElement)) {
  throw new Error('Missing #renderCanvas element');
}

const session = createBaseScene(canvas);

window.addEventListener('beforeunload', () => {
  session.dispose();
});
