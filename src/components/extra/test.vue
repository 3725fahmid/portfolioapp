<template>
    <div ref="container" class="fixed left-0 top-0 w-screen h-screen -z-10"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import * as THREE from "three";

class ChessboardShaderMaterial extends THREE.ShaderMaterial {
    constructor() {
        super({
            uniforms: {
                time: { value: 0 },
                resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
                colorDark: { value: new THREE.Color("#1B3C53") }, // black
                colorLight: { value: new THREE.Color("#456882") }, // white
                tileSize: { value: 10.0 } // bigger = smaller squares
                // colorDark: { value: new THREE.Color("#1D2B53") },
                // colorLight: { value: new THREE.Color("#FFE600") },
                // tileSize: { value: 10.0 } // bigger = smaller squares
            },

            vertexShader: `
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,

            fragmentShader: `
                uniform float time;
                uniform vec2 resolution;
                uniform vec3 colorDark;
                uniform vec3 colorLight;
                uniform float tileSize;
                varying vec2 vUv;

                void main() {
                    vec2 uv = vUv;

                    // Stretch to screen aspect
                    uv.x *= resolution.x / resolution.y;

                    // animate subtle movement
                    uv += vec2(time * 0.005, time * 0.003);


                    // calculate chessboard
                    float cx = floor(uv.x * tileSize);
                    float cy = floor(uv.y * tileSize);
                    float check = mod(cx + cy, 2.0);

                    // smooth pulse
                    float pulse = sin(time * 2.0 + cx * 0.5) * 0.2;

                    // Final color
                    vec3 col = mix(colorDark, colorLight, check + pulse);

                    gl_FragColor = vec4(col, 1.0);
                }
            `,
        });
    }
}

const container = ref(null);
let scene, camera, renderer, mesh, material, clock;

onMounted(() => {
    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.z = 2;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.value.appendChild(renderer.domElement);

    material = new ChessboardShaderMaterial();

    const planeWidth = 20;
    const planeHeight = planeWidth / (window.innerWidth / window.innerHeight);
    const geometry = new THREE.PlaneGeometry(planeWidth, planeHeight);

    mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    clock = new THREE.Clock();

    window.addEventListener("resize", onResize);
    animate();
});

onUnmounted(() => {
    window.removeEventListener("resize", onResize);
    renderer.dispose();
});

function onResize() {
    const aspect = window.innerWidth / window.innerHeight;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);

    const planeWidth = 20;
    const planeHeight = planeWidth / aspect;

    mesh.geometry.dispose();
    mesh.geometry = new THREE.PlaneGeometry(planeWidth, planeHeight);

    material.uniforms.resolution.value.set(window.innerWidth, window.innerHeight);
}

function animate() {
    requestAnimationFrame(animate);
    material.uniforms.time.value = clock.getElapsedTime();
    renderer.render(scene, camera);
}
</script>
