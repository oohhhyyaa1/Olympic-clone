"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";
import * as THREE from "three";

const COUNT = 16000;
const SIZE = 600;
const COLORS = ["#c5c9d1", "#d8ad4e", "#f4efe4", "#b4764a", "#f0cf7a"];

type Shape = { position: Float32Array; color: Float32Array };

/** Draws a shape on a hidden canvas and turns its opaque pixels into particle targets. */
function sample(draw: (ctx: CanvasRenderingContext2D) => void): Shape {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  draw(ctx);
  const data = ctx.getImageData(0, 0, SIZE, SIZE).data;
  const hits: number[] = [];
  for (let i = 0; i < SIZE * SIZE; i++) if (data[i * 4 + 3] > 128) hits.push(i);
  const position = new Float32Array(COUNT * 3);
  const color = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    const p = hits[Math.floor(Math.random() * hits.length)];
    position.set([(p % SIZE) - SIZE / 2 + Math.random(), SIZE / 2 - Math.floor(p / SIZE) + Math.random(), (Math.random() - 0.5) * 30], i * 3);
    color.set([data[p * 4] / 255, data[p * 4 + 1] / 255, data[p * 4 + 2] / 255], i * 3);
  }
  return { position, color };
}

const rings = () => sample((ctx) => {
  ctx.lineWidth = 16;
  [[120, 260, 0], [200, 340, 1], [300, 260, 2], [400, 340, 3], [480, 260, 4]].forEach(([x, y, c]) => {
    ctx.strokeStyle = COLORS[c];
    ctx.beginPath();
    ctx.arc(x, y, 80, 0, Math.PI * 2);
    ctx.stroke();
  });
});

const flame = () => sample((ctx) => {
  const g = ctx.createLinearGradient(0, 60, 0, 560);
  g.addColorStop(0, "#b4764a");
  g.addColorStop(0.55, "#d8ad4e");
  g.addColorStop(0.8, "#f0cf7a");
  g.addColorStop(1, "#ffffff");
  ctx.fillStyle = g;
  ctx.fill(new Path2D("M300 40 C330 150 460 210 440 340 C430 440 370 480 300 480 C220 480 160 420 165 335 C170 270 215 240 225 180 C260 220 262 260 270 285 C320 230 320 130 300 40 Z"));
  ctx.fillStyle = "#c5c9d1";
  ctx.fill(new Path2D("M235 500 L365 500 L325 590 L275 590 Z"));
});

const la = () => sample((ctx) => {
  const g = ctx.createLinearGradient(0, 0, SIZE, SIZE);
  g.addColorStop(0.2, "#f0cf7a");
  g.addColorStop(0.55, "#d8ad4e");
  g.addColorStop(0.85, "#f4efe4");
  ctx.fillStyle = g;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "900 250px Impact, 'Arial Black', sans-serif";
  ctx.fillText("LA", SIZE / 2, 185);
  ctx.fillText("2028", SIZE / 2, 430);
});

function globe(): Shape {
  const position = new Float32Array(COUNT * 3);
  const color = new Float32Array(COUNT * 3);
  const c = new THREE.Color();
  for (let i = 0; i < COUNT; i++) {
    const band = i % 5;
    const y = 1 - (i / (COUNT - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996;
    const R = 250 + (band === 0 ? 24 : 0);
    position.set([Math.cos(a) * r * R, y * R, Math.sin(a) * r * R], i * 3);
    c.set(COLORS[Math.floor(((Math.atan2(Math.sin(a), Math.cos(a)) + Math.PI) / (Math.PI * 2)) * 5) % 5]);
    color.set([c.r, c.g, c.b], i * 3);
  }
  return { position, color };
}

const vertexShader = `
  uniform float uStage, uTime, uScale;
  uniform vec2 uMouse;
  attribute vec3 p1, p2, p3, c0, c1, c2, c3;
  attribute float seed;
  varying vec3 vColor;
  void main() {
    float s = clamp(uStage, 0.0, 3.0);
    float a = smoothstep(0.0, 1.0, clamp(s * 1.5 - seed * 0.5, 0.0, 1.0));
    float b = smoothstep(0.0, 1.0, clamp((s - 1.0) * 1.5 - seed * 0.5, 0.0, 1.0));
    float c = smoothstep(0.0, 1.0, clamp((s - 2.0) * 1.5 - seed * 0.5, 0.0, 1.0));
    vec3 pos = mix(mix(mix(position, p1, a), p2, b), p3, c);
    vColor = mix(mix(mix(c0, c1, a), c2, b), c3, c);
    float burst = sin(fract(s) * 3.14159) * (0.4 + seed);
    pos += vec3(sin(seed * 90.0), cos(seed * 70.0), sin(seed * 50.0)) * burst * 90.0;
    pos.x += sin(uTime * 1.4 + seed * 40.0) * 3.0;
    pos.y += cos(uTime * 1.1 + seed * 60.0) * 3.0;
    vec4 world = modelMatrix * vec4(pos, 1.0);
    vec2 away = world.xy - uMouse;
    float push = smoothstep(90.0, 0.0, length(away));
    world.xy += normalize(away + 0.001) * push * 60.0;
    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (2.2 + seed * 3.2) * uScale * (900.0 / -mv.z);
  }
`;

const fragmentShader = `
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(vColor, smoothstep(0.5, 0.15, d));
  }
`;

export default function ParticleField({ stage }: { stage: MotionValue<number> }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 1, 4000);
    const shapes = [rings(), flame(), globe(), la()];
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(shapes[0].position, 3));
    shapes.forEach((shape, i) => {
      if (i) geometry.setAttribute("p" + i, new THREE.BufferAttribute(shape.position, 3));
      geometry.setAttribute("c" + i, new THREE.BufferAttribute(shape.color, 3));
    });
    geometry.setAttribute("seed", new THREE.BufferAttribute(Float32Array.from({ length: COUNT }, Math.random), 1));

    const uniforms = { uStage: { value: 0 }, uTime: { value: 0 }, uScale: { value: 1 }, uMouse: { value: new THREE.Vector2(9999, 9999) } };
    const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false });
    const points = new THREE.Points(geometry, material);
    points.frustumCulled = false;
    scene.add(points);

    let width = 0;
    let height = 0;
    const resize = () => {
      width = el.clientWidth;
      height = el.clientHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.position.z = height / 2 / Math.tan(THREE.MathUtils.degToRad(20));
      camera.updateProjectionMatrix();
      const wide = width > 1024;
      const scale = Math.min((wide ? width * 0.55 : width * 0.95) / SIZE, (height * (wide ? 0.85 : 0.5)) / SIZE);
      points.scale.setScalar(scale);
      points.position.set(wide ? width * 0.2 : 0, wide ? 0 : height * 0.17, 0);
      uniforms.uScale.value = Math.max(0.6, Math.min(scale, 1.1)) * renderer.getPixelRatio() * (camera.position.z / 900);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      uniforms.uMouse.value.set(event.clientX - rect.left - width / 2, height / 2 - (event.clientY - rect.top));
    };
    window.addEventListener("pointermove", onMove);

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = stage.get();
    renderer.setAnimationLoop((time) => {
      current += (stage.get() - current) * 0.09;
      uniforms.uStage.value = current;
      uniforms.uTime.value = still ? 0 : time / 1000;
      const sphere = Math.max(0, 1 - Math.abs(current - 2));
      points.rotation.y = still ? 0 : Math.sin(time / 2600) * 0.3 + sphere * Math.sin(time / 1700) * 1.1;
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [stage]);

  return <div ref={host} aria-hidden className="absolute inset-0" />;
}
