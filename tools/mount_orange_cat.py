# -*- coding: utf-8 -*-
"""把自研悬浮胖橘挂到站点首页：加 style + importmap + 模块脚本，幂等可重复执行。

注意：importmap 必须出现在页面任何 module 脚本之前，否则浏览器会忽略它，
'three' 解析失败 → 整块 3D 不加载（踩过一次）。

CSS v2：默认不再用媒体查询 display:none（那会在页面窄、屏幕宽时把猫藏掉），
是否加载由 JS 用 screen.width 判断——canvas 存在就说明该显示。

单独跑：  python mount_orange_cat.py [站点目录]
构建调用：mount(site_dir)
"""
import io, os, re, sys

STYLE_ID = "zcm-orange-cat-style"

CSS_BODY = """#zcm-orange-cat{position:fixed;left:-4px;bottom:-6px;width:250px;height:300px;z-index:40;
  pointer-events:none;opacity:.96;transition:opacity .25s ease;will-change:transform;
  filter:drop-shadow(0 14px 24px rgba(0,0,0,.5))}
#zcm-orange-cat.is-img{object-fit:contain;object-position:left bottom}
@media (min-width:1500px){#zcm-orange-cat{width:300px;height:360px}}"""

CSS = '<style id="%s">\n%s\n</style>\n' % (STYLE_ID, CSS_BODY)

IMPORTMAP = """<script type="importmap">{"imports":{"three":"./assets/cat/three.module.min.js"}}</script>
"""

MODULE = """<script type="module" src="./assets/cat/cat.js?v=__VER__"></script>
"""
VER = "20261218c"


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
    else:
        # 已有 style：整块替换，保证 CSS 改版能生效
        m = re.search(r'<style id="%s">.*?</style>\s*' % STYLE_ID, t, re.S)
        if m:
            if m.group(0).strip() != CSS.strip():
                t = t[:m.start()] + CSS + t[m.end():]
                changed = True
        elif 'id="%s"' not in t:
            t = t.replace("</head>", CSS + "</head>", 1)
            changed = True
    # 模块脚本放 body 末尾；已存在则把版本号替换成当前 VER（改脚本后必须能立刻生效）
    mod = MODULE.replace("__VER__", VER)
    m2 = re.search(r'<script type="module" src="\./assets/cat/cat\.js[^"]*"></script>\s*', t)
    if m2:
        if m2.group(0).strip() != mod.strip():
            t = t[:m2.start()] + mod + t[m2.end():]
            changed = True
    elif "assets/cat/cat.js" not in t and "</body>" in t:
        k = t.rindex("</body>")
        t = t[:k] + mod + t[k:]
        changed = True
    if changed:
        io.open(idx, "w", encoding="utf-8", newline="").write(t)
    return changed


if __name__ == "__main__":
    d = sys.argv[1] if len(sys.argv) > 1 else r"D:\五猫技能广场\site"
    ok = mount(d)
    print(("已注入/更新悬浮猫 " if ok else "已是最新，未改动 ") + d)
    print("index.html %.0f KB" % (os.path.getsize(os.path.join(d, "index.html")) / 1024))
