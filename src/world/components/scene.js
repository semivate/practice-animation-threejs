import { Color, Scene } from "three";

function createScene() {
    const scene = new Scene();
    scene.background = new Color('Maroon');

    return scene;
};

export { createScene };
