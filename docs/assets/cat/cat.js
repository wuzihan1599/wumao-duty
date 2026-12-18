// 赵财猫值班 · 悬浮胖橘入口（很轻，不含 three.js）
// 逻辑：桌面大屏才加载 3D；不支持 WebGL 或模型挂了就退化成透明底静态图，保证"一定看得到猫"。
const FALLBACK_SRC = './assets/cat/cat-fallback.png?v=20261218c';

const enough = () =>
  (Math.max((window.screen && window.screen.width) || 0, window.innerWidth || 0) >= 1000) &&
  !(navigator.connection && navigator.connection.saveData);

function webglOK() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl'));
  } catch (e) {
    return false;
  }
}

// 静态图兜底：和 3D 用同一个 id / 同一套定位样式
window.__zcmCatFallback = function () {
  const old = document.getElementById('zcm-orange-cat');
  if (old && old.tagName === 'IMG') return;   // 已经是静态图，别重复插
  if (old) old.remove();                      // 3D 失败时把空画布换掉
  const img = new Image();
  img.id = 'zcm-orange-cat';
  img.className = 'is-img';
  img.alt = '赵财猫值班';
  img.decoding = 'async';
  img.src = FALLBACK_SRC;
  document.body.appendChild(img);
};

let started = false;
function start() {
  if (started || !enough()) return;
  started = true;
  if (!webglOK()) {
    window.__zcmCatFallback();
    return;
  }
  import('./cat3d.js?v=20261218c').catch((e) => {
    console.warn('[赵财猫] 3D 模块加载失败，改用静态图', e);
    window.__zcmCatFallback();
  });
}
start();
window.addEventListener('resize', start, { passive: true });
