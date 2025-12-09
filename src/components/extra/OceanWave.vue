<template>
    <div ref="container" class="fixed left-0 w-screen h-screen -z-10"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import * as THREE from "three";

// Custom Shader Material
class CustomShaderMaterial extends THREE.ShaderMaterial {
    constructor() {
        super({
            uniforms: {
                time: { value: 0 },
                resolution: {
                    value: new THREE.Vector2(
                        window.innerWidth,
                        window.innerHeight
                    ),
                },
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
        
                varying vec2 vUv;
        
                // Hash
                float hash(vec2 p) {
                    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
                }

                // Noise
                float noise(vec2 p) {
                    vec2 i = floor(p);
                    vec2 f = fract(p);
                    vec2 u = f * f * (3.0 - 2.0 * f);

                    return mix(
                        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
                        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
                        u.y
                    );
                }

                // FBM
                float fbm(vec2 p) {
                    float value = 0.0;
                    float amplitude = 0.5;
                    float frequency = 1.0;

                    for (int i = 0; i < 5; i++) {
                        value += amplitude * noise(p * frequency);
                        frequency *= 2.0;
                        amplitude *= 0.5;
                    }
                    return value;
                }

                void main() {
                    vec2 uv = vUv;

                    // Scale and distort UV for wave flow
                    vec2 p = uv * 4.0;

                    float wave1 = fbm(p + time * 0.3);
                    float wave2 = fbm(p * 2.0 - time * 0.5);
                    float wave3 = fbm(p * 0.5 + time * 0.15);

                    float height = (wave1 * 0.5) + (wave2 * 0.35) + (wave3 * 0.15);

                    // Colors: deep blue → aqua → bright shimmer
                    vec3 deepWater = vec3(0.0, 0.05, 0.2);
                    vec3 midWater  = vec3(0.0, 0.3, 0.6);
                    vec3 shallowWater = vec3(0.2, 0.8, 1.0);

                    // Base color blend
                    vec3 color = mix(deepWater, midWater, height);

                    // Add light shimmer
                    float shine = smoothstep(0.7, 1.0, height);
                    color = mix(color, shallowWater, shine * 0.8);

                    // Soft fade near edges
                    float vignette = smoothstep(1.2, 0.5, length(uv - 0.5));
                    color *= vignette;

                    gl_FragColor = vec4(color, 1.0);
                }
            `,

            transparent: true,
        });
    }
}

// Vue / Three.js Setup
const container = ref(null);
let scene, camera, renderer, material, mesh, clock;

onMounted(() => {
    scene = new THREE.Scene();

    const aspect = window.innerWidth / window.innerHeight;

    camera = new THREE.PerspectiveCamera(75, aspect, 0.1, 1000);
    camera.position.z = 2;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.value.appendChild(renderer.domElement);

    material = new CustomShaderMaterial();

    const planeWidth = 20;
    const planeHeight = planeWidth / aspect;

    const geometry = new THREE.PlaneGeometry(planeWidth, planeHeight);
    mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    clock = new THREE.Clock();

    window.addEventListener("resize", onWindowResize);

    animate();
});

onUnmounted(() => {
    window.removeEventListener("resize", onWindowResize);
    renderer.dispose();
});

function onWindowResize() {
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

<style scoped>
/* optional: keep the background behind everything */
</style>
