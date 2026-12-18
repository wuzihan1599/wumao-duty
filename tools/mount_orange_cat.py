# -*- coding: utf-8 -*-
"""把自研悬浮胖橘挂到站点首页：加 style + importmap + 模块脚本，幂等可重复执行。

注意：importmap 必须出现在页面任何 module 脚本之前，否则浏览器会忽略它，
'three' 解析失败 → 整块 3D 不加载（踩过一次）。

单独跑：  python mount_orange_cat.py [站点目录]
构建调用：mount(site_dir)
"""
import io, os, sys

CSS = """<style id="zcm-orange-cat-style">
#zcm-orange-cat{position:fixed;left:-6px;bottom:-8px;width:230px;height:280px;z-index:40;
  pointer-events:none;display:none;opacity:.96;transition:opacity .25s ease;
  filter:drop-shadow(0 14px 24px rgba(0,0,0,.5))}
@media (min-width:1000px){#zcm-orange-cat{display:block}}
</style>
"""

IMPORTMAP = """<script type="importmap">{"imports":{"three":"./assets/cat/three.module.min.js"}}</script>
"""

MODULE = """<script type="module" src="./assets/cat/cat.js"></script>
"""


def mount(site_dir):
    idx = os.path.join(site_dir, "index.html")
    t = io.open(idx, encoding="utf-8").read()
    changed = False
    # importmap + style 一起塞到 <head> 最前面，保证早于 SPA 的 module 脚本
    if 'type="importmap"' not in t:
        i = t.find("<head>")
        if i >= 0:
            j = i + len("<head>")
            t = t[:j] + "\n" + IMPORTMAP + CSS + t[j:]
            changed = True
    elif 'id="zcm-orange-cat-style"' not in t:
        t = t.replace("</head>", CSS + "</head>", 1)
        changed = True
    # 模块脚本放 body 末尾
    if "assets/cat/cat.js" not in t and "</body>" in t:
        k = t.rindex("</body>")
        t = t[:k] + MODULE + t[k:]
        changed = True
    if changed:
        io.open(idx, "w", encoding="utf-8", newline="").write(t)
    return changed


if __name__ == "__main__":
    d = sys.argv[1] if len(sys.argv) > 1 else r"D:\五猫技能广场\site"
    ok = mount(d)
    print(("已注入悬浮猫 " if ok else "已存在，未重复注入 ") + d)
    print("index.html %.0f KB" % (os.path.getsize(os.path.join(d, "index.html")) / 1024))
