// 悬浮胖橘的轻量入口：手机/窄屏连 three.js 都不下载，只有桌面宽度才动态加载 3D 模块。
if (window.innerWidth >= 1000) {
  import('./cat3d.js').catch((e) => console.warn('[赵财猫] 3D 模块加载失败', e));
}
