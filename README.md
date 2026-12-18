# 赵财猫值班 · Wumao Duty

一只住在 Windows 桌面上的真 3D 胖橘，外加一个中文技能广场。

本项目基于开源项目 **KuroCat**（MIT 许可）改造而来，保留原项目的全部版权声明；在此基础上做了本地化、品牌化与功能裁剪，并新增自有技能包「赵财猫的毛孩子们」。

- 桌面端：Tauri 2 + Rust + WebView2，3D 皮肤走 GLB 渲染（当前主猫 `wumao-01model-3d`，胖橘）
- 技能广场：静态站 + `registry.json` + `.kcskill.json` 技能包，纯离线沙箱运行
- 自有技能：`WMS-ZHAOCAIMAO`（五只猫的养成小游戏）

---

## 目录结构

```
client/    桌面端源码（Tauri 2 + Rust + 前端 TypeScript）
docs/      技能广场静态站（GitHub Pages 从这里发布）
tools/     站点构建与上游同步脚本（Python）
```

## 和原版 KuroCat 有什么不同

- 品牌全部换成「赵财猫值班」，窗口标题、托盘、关于页、安装包与快捷方式
- 隐藏上游的皮肤广场与推广位，去掉原作者的赞赏码，换成站长自己的
- 只保留一只真 3D 胖橘作为主猫（删掉照片立牌与 2D 立牌）
- 技能广场指向自己的站点，不再回连上游推广渠道
- 新增自有技能包「赵财猫的毛孩子们」

## 技能广场地址

https://wumao.vip.cpolar.cn （内网穿透预览，随本机运行）

GitHub Pages 地址见仓库 Settings → Pages。

## 安装

两种方式任选：

- 站内直链（快）：https://wuzihan1599.github.io/wumao-duty/install/Zhaocaimao-Duty-Setup.exe
- GitHub Releases：https://github.com/wuzihan1599/wumao-duty/releases/latest

Windows 10/11 x64，需要 WebView2 运行时（Win11 自带，Win10 一般已随 Edge 安装）。

## 构建（开发者）

```powershell
cd client
npm install
npm run build
# Rust 侧
cd ..\..\      # 到 client 上级
.\client\src-tauri\...   # 或用仓库内的构建脚本
```

前端产物接口在 `client/src-tauri/tauri.conf.json` 的 `build.frontendDist`，按你的实际环境改。

## 技能包格式

`.kcskill.json` 单文件自包含，字段参考 `docs/registry.json` 中的条目；`bundleHtml` 内通过注入的 `window.KuroSkill` 桥与客户端通信（`ready / on / pet / storage / bubble / dock / activity / image`）。安全策略为严格离线（`connect-src 'none'`），安装时强制 SHA-256 校验。

## 许可

- 客户端与网站改造部分：MIT（见 `LICENSE`）
- 上游 KuroCat：MIT，版权归原作者
- 自有技能包「赵财猫的毛孩子们」：保留所有权利（未公开授权分发）

详见 `LICENSE` 与 `NOTICE.md`。
