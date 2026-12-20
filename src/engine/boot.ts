import {
  Engine,
  Scene,
  ArcRotateCamera,
  Vector3,
  HemisphericLight,
  MeshBuilder,
  Color3,
  StandardMaterial
} from '@babylonjs/core';

export interface BootResult {
  engine: Engine;
  scene: Scene;
  dispose: () => void;
}

export function createBaseScene(canvas: HTMLCanvasElement): BootResult {
  const engine = new Engine(canvas, true, {
    preserveDrawingBuffer: false,
    stencil: true,
    adaptToDeviceRatio: true
  });

  const scene = new Scene(engine);
  scene.clearColor = new Color3(0.06, 0.08, 0.13).toColor4(1);

  const camera = new ArcRotateCamera(
    'chaseCamera',
    -Math.PI / 2,
    Math.PI / 3,
    12,
    new Vector3(0, 1, 0),
    scene
  );
  camera.attachControl(canvas, true);

  const light = new HemisphericLight('hemiLight', new Vector3(0, 1, 0), scene);
  light.intensity = 1.1;

  const ground = MeshBuilder.CreateGround('ground', { width: 80, height: 80 }, scene);
  const groundMat = new StandardMaterial('groundMat', scene);
  groundMat.diffuseColor = new Color3(0.16, 0.18, 0.22);
  ground.material = groundMat;

  const car = MeshBuilder.CreateBox('testCar', { width: 2, height: 1, depth: 4 }, scene);
  car.position.y = 0.5;
  const carMat = new StandardMaterial('carMat', scene);
  carMat.diffuseColor = new Color3(0.95, 0.25, 0.15);
  car.material = carMat;

  const onResize = () => engine.resize();
  window.addEventListener('resize', onResize);

  engine.runRenderLoop(() => {
    scene.render();
  });

  return {
    engine,
    scene,
    dispose: () => {
      window.removeEventListener('resize', onResize);
      engine.stopRenderLoop();
      scene.dispose();
      engine.dispose();
    }
  };
}
