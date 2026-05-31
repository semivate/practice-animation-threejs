import { Mesh, SphereGeometry, Group, MathUtils, MeshStandardMaterial, Color} from "three";

function createMeshGroup() {

    const group = new Group();
    const geometry = new SphereGeometry(0.15, 16, 16);
    const baseColor = new Color('darkred');
    const material = new MeshStandardMaterial({color: baseColor});

    const protoSphere = new Mesh(geometry, material);
    group.add(protoSphere);

    for(let i=0; i<1; i+=0.05) {
        const sphere = protoSphere.clone();

        sphere.position.x = Math.cos(2 * Math.PI * i);
        sphere.position.y = Math.sin(2 * Math.PI * i);


        sphere.scale.multiplyScalar(1.01 - i);
        sphere.userData.baseScale = sphere.scale.x;

        group.add(sphere);

    }
    
    const radiansPerSecond = MathUtils.degToRad(30);

    const targetColor = new Color('red');
    
    group.tick = (delta) => {
        group.rotation.z -= delta * radiansPerSecond;

        const time = performance.now() * 0.001;
        const flickerIntensity = 0.1;

        const colorFactor = (Math.sin(time * 10) + 1) / 20;
        group.children.forEach((child) => {
            if (child.isMesh) {
                child.material.color.copy(baseColor).lerp(targetColor, colorFactor * 2);
            }
        });

        group.children.forEach((child, index) => {
            if (child.isMesh) {
                const baseScale = child.userData.baseScale;
                const flicker = 1 + (Math.sin (time * 10 + index * 2) * flickerIntensity);
                child.scale.setScalar(baseScale * flicker);
            }
        });

        group.children.forEach((child, index) => {
        if (child.isMesh) {
            
            const wave = Math.sin(time * 3 + index * 100) * 1;
            child.position.z = wave; 
        }
    });

    };

    return group;
}

export { createMeshGroup };