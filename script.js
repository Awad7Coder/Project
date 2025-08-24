import * as THREE from 'https://cdn.skypack.dev/three@0.150.1';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();

renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Load textures
const textureLoader = new THREE.TextureLoader();
const stoneTexture = textureLoader.load('textures/img1.jpg');
const normalMap = textureLoader.load('textures/img2.png');

// Pyramid geometry
const geometry = new THREE.ConeGeometry(2, 3, 4); // 4 sides = pyramid
const material = new THREE.MeshStandardMaterial({
  map: stoneTexture,
  normalMap: normalMap,
});

const pyramid = new THREE.Mesh(geometry, material);
scene.add(pyramid);

// Light
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(3, 5, 2);
scene.add(light);

// Camera
camera.position.z = 5;

// Animate
function animate() {
  requestAnimationFrame(animate);
  pyramid.rotation.y += 0.01;
  renderer.render(scene, camera);
}
animate();
