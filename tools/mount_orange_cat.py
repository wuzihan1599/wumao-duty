# -*- coding: utf-8 -*-
"""（已停用）自研 3D 悬浮胖橘的注入清理。

历史：曾在首页挂过 three.js + wumao.glb 的悬浮胖橘，用户嫌丑、也不动，要求全部下线，
改用上游首页那只弹钢琴的卡通猫（.plaza-piano-cat，bundle 自带，不依赖我们任何资源）。

现在这个模块只做两件事：
  unmount(site_dir)  —— 把当年注入的 style / importmap / module 脚本删干净（幂等）
  mount(site_dir)    —— 保留函数名兼容老脚本，实际已停用，直接返回 False

单独跑清理： python mount_orange_cat.py [站点目录]
"""
import io
import os
import re
import sys

STYLE_ID = "zcm-orange-cat-style"


def unmount(site_dir):
    """删掉悬浮猫注入块，返回是否有改动。"""
    idx = os.path.join(site_dir, "index.html")
    if not os.path.exists(idx):
        return False
    t = io.open(idx, encoding="utf-8").read()
    orig = t
    t = re.sub(r'<style id="%s">.*?</style>\s*' % STYLE_ID, "", t, flags=re.S)
    t = re.sub(r'<script type="importmap">\{"imports":\{"three":\./assets/cat/[^<]*</script>\s*', "", t)
    t = re.sub(r'<script type="module" src="\./assets/cat/cat\.js[^"]*"></script>\s*', "", t)
    changed = t != orig
    if changed:
        io.open(idx, "w", encoding="utf-8", newline="").write(t)
    return changed


def mount(site_dir):
    """已停用：不再往首页挂 3D 悬浮猫。"""
    return False


if __name__ == "__main__":
    d = sys.argv[1] if len(sys.argv) > 1 else r"D:\五猫技能广场\site"
    ok = unmount(d)
    print(("已清除悬浮猫注入 " if ok else "没有悬浮猫注入，无需处理 ") + d)
