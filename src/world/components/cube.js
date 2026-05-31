/* import { BoxGeometry, Mesh, MeshStandardMaterial, MathUtils, TextureLoader, SRGBColorSpace } from "three";
function createMaterial() {
    const textureUV = new TextureLoader().load("/public/assets/uv.png");
    const material = new MeshStandardMaterial({map: textureUV});
    textureUV.colorSpace = SRGBColorSpace;

    return material;
}

function createCube() {
    const geometry = new BoxGeometry(2,2,2);
    const material = createMaterial();
    const cube = new Mesh( geometry, material);


    cube.rotation.set(-60 * (Math.PI / 180), -45 * (Math.PI /180), 60 *(Math.PI /180));

    const radiansPerSecond = (2 * Math.PI) / 30;

    cube.tick = (delta) => {
        
        const rotationAmount = radiansPerSecond * delta; // rotation

        cube.rotation.z += rotationAmount;
        cube.rotation.x += rotationAmount;
        cube.rotation.y += rotationAmount;
  };
    
    return cube;
}

export { createCube }; */
