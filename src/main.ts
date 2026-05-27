import * as three from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import Sphere from './Sphere';

const scene = new three.Scene();
const canvas = document.getElementById('canvas') as HTMLCanvasElement;

const backgroundColor = new three.Color('#000000');
scene.background = backgroundColor;

let p = 2;
let q = 3;
const geometry = new three.TorusKnotGeometry(10, 3, 100, 16, p, q);

var matObj = {
    color: '#14b27d',
    reflectivity: 0.4,
    ior: 2.0,
    transmission: 0.6,
    roughness: 0.2,
    metalness: 0.3,
}

const material = new three.MeshPhysicalMaterial(matObj);
const mesh = new three.Mesh(geometry, material);

scene.add(mesh);

const camera = new three.PerspectiveCamera(75,
                                           window.innerWidth /
                                           window.innerHeight,
                                          0.1,
                                          1000);

const renderer = new three.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth, window.innerHeight);

renderer.toneMapping = three.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1;
renderer.outputColorSpace = three.SRGBColorSpace;

const pmremGenerator = new three.PMREMGenerator(renderer);
const envTexture = pmremGenerator.fromScene(new RoomEnvironment()).texture;
pmremGenerator.dispose();

const light = new three.DirectionalLight(0xffffff, 5);
light.position.set(10, 10, 10);
scene.add(light);

scene.environment = envTexture;
material.envMap = envTexture;

camera.position.z = 50;

//Camera controls and movement
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

window.addEventListener('keydown', (e) => {
    switch (e.key) {
        case 'ArrowUp':    p = Math.min(p + 1, 20); break;
        case 'ArrowDown':  p = Math.max(p - 1, 1);  break;
        case 'ArrowRight': q = Math.min(q + 1, 20); break;
        case 'ArrowLeft':  q = Math.max(q - 1, 1);  break;
    }
});

let lastP = p;
let lastQ = q;

//Small spheres around the torus knot
var sphMatObj = matObj;
sphMatObj.color = '#ff0000';

const sphere = new Sphere(sphMatObj, 0.5, 16, 16);
const sphere2 = new Sphere(sphMatObj, 0.5, 22, 22);

var sphArr = [sphere, sphere2];

scene.add(...sphArr);

function animate() {
    requestAnimationFrame(animate);
    if (mesh) {
      if (p !== lastP || q !== lastQ) {
        mesh.geometry.dispose();
        mesh.geometry = new three.TorusKnotGeometry(10, 3, 100, 16, p, q);
        lastP = p;
        lastQ = q;
      }
      //Torus knot animation movement
      mesh.rotation.x += 0.01;
      mesh.rotation.y += 0.01;
      //Position the small sphere on the torus knot
      sphArr.forEach((s, i) => s.updatePosition(p, q, i * Math.PI, 5));
      //Update controls and render the scene
      controls.update();
      //Both inside the render
      renderer.render(scene, camera);
    }
}
animate();

