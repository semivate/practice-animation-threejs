import { createCamera } from "./components/camera.js";
import { createLights } from "./components/lights.js";
//import { createCube } from './components/cube.js'; -> alternative shape for animation testing.
import { createMeshGroup } from "./components/meshGroup.js";
import { createScene } from "./components/scene.js";

import { createControls } from "./systems/controls.js";
import { createRenderer } from "./systems/renderer.js";
import { Resizer } from "./systems/Resizer.js";
import { Loop } from "./systems/Loop.js";

let camera;
let renderer;
let scene;
let loop;

class World {
  constructor(container) {
    camera = createCamera();
    renderer = createRenderer();
    scene = createScene();
    loop = new Loop(camera, scene, renderer);
    container.append(renderer.domElement);

    const controls = createControls(camera, renderer.domElement);

    //const cube = createCube();
    const meshGroup = createMeshGroup();

    const { ambientLight, mainLight } = createLights();

    loop.updatables.push(/*cube,*/ meshGroup, controls);
    scene.add(/*cube,*/ meshGroup, mainLight, ambientLight);

    const resizer = new Resizer(container, camera, renderer);
  }

  render() {
    renderer.render(scene, camera);
  }

  start() {
    loop.start();
  }

  stop() {
    loop.stop();
  }
}

export { World };
