// 赵财猫值班 · 首页悬浮胖橘（three.js 实时渲染我们自己的 GLB）
// 只在 ≥1000px 的桌面宽度加载；模型单位归一，自动取景，不依赖任何上游资源。
import * as THREE from 'three';
import { GLTFLoader } from './GLTFLoader.js';

const BASE_ROT_Y = 0.42;   // 我们这只胖橘的正面朝向（试渲染选出来的）
const IDLE_BOB = 0.018;

function boot() {
  if (window.innerWidth < 1000) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'zcm-orange-cat';
  document.body.appendChild(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);

  scene.add(new THREE.HemisphereLight(0xfff4e6, 0x2a1d14, 2.3));
  const key = new THREE.DirectionalLight(0xfff0da, 2.7);
  key.position.set(2.5, 3.2, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffb066, 1.7);
  rim.position.set(-3, 1.5, -2.5);
  scene.add(rim);

  const pivot = new THREE.Group();
  scene.add(pivot);

  let ready = false;

  new GLTFLoader().load('./assets/cat/wumao.glb', (gltf) => {
    const obj = gltf.scene;
    obj.traverse((n) => { if (n.isMesh) n.frustumCulled = false; });

    // 1) 居中 + 归一：最长边 = 1
    const box = new THREE.Box3().setFromObject(obj);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const s = 1 / Math.max(size.x, size.y, size.z);
    obj.position.set(-center.x * s, -center.y * s, -center.z * s);
    obj.scale.setScalar(s);
    pivot.add(obj);

    // 2) 朝向 + 取景：按包围球算相机距离，保证整只猫都在画布里
    pivot.rotation.y = BASE_ROT_Y;
    pivot.updateMatrixWorld(true);
    const sphere = new THREE.Box3().setFromObject(pivot).getBoundingSphere(new THREE.Sphere());
    const vFov = (camera.fov * Math.PI) / 180;
    const dist = (sphere.radius / Math.sin(vFov / 2)) * 1.12;
    camera.position.set(0, 0.02, dist);
    camera.lookAt(0, 0, 0);

    ready = true;
  }, undefined, (err) => console.warn('[赵财猫] 模型加载失败', err));

  // 鼠标横向位置 → 轻微转头；鼠标移到猫这块区域时自动让路（淡出，方便点下面被挡住的按钮）
  let targetRotY = BASE_ROT_Y;
  let curRotY = BASE_ROT_Y;
  window.addEventListener('pointermove', (e) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    targetRotY = BASE_ROT_Y + nx * 0.34;
    const r = canvas.getBoundingClientRect();
    const over = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    canvas.style.opacity = over ? '0.16' : '0.96';
  }, { passive: true });

  canvas.style.transition = 'opacity .25s ease';

  function resize() {
    const w = canvas.clientWidth || 280;
    const h = canvas.clientHeight || 340;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t0 = performance.now();
  function tick(now) {
    requestAnimationFrame(tick);
    if (!ready || document.hidden) return;
    const t = (now - t0) / 1000;
    curRotY += (targetRotY - curRotY) * 0.05;
    pivot.rotation.y = curRotY;
    pivot.position.y = reduce ? 0 : Math.sin(t * 1.2) * IDLE_BOB;
    pivot.rotation.z = reduce ? 0 : Math.sin(t * 0.75) * 0.009;
    renderer.render(scene, camera);
  }
  resize();
  requestAnimationFrame(tick);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
