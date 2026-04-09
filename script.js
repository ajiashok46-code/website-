const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#canvas3d'),
    alpha: true,
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.z = 5;

// Create the Particle Sphere
const geometry = new THREE.SphereGeometry(2, 32, 32);
const material = new THREE.PointsMaterial({
    size: 0.02,
    color: 0x8844ff // Purple tint like the video
});

const sphere = new THREE.Points(geometry, material);
scene.add(sphere);

// Animation Loop
function animate() {
    requestAnimationFrame(animate);

    // Rotate the sphere slowly
    sphere.rotation.y += 0.002;
    sphere.rotation.x += 0.001;

    renderer.render(scene, camera);
}

// Handle Window Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();