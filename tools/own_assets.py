# -*- coding: utf-8 -*-
"""把上游命名的图片资源换成我们自己的：改名 + 换图 + 全站引用同步替换。

上游 bundle 里写死了三个图片路径（品牌图标、默认猫咪、咖啡厅场景图）和一张赞赏区插图，
文件名带上游品牌词，图片内容也是上游的黑猫/截图。每天同步会把这些文件重新拉回来，
所以这一步必须每次构建都跑，保证线上不出现上游文件名、也不出现上游插画。

用法：python own_assets.py [site]
"""
import os
import re
import sys

RENAME = {
    "assets/kurocat-icon.png": "assets/zhaocaimao-icon.png",
    "assets/support-kurocat.webp": "assets/support-zhaocaimao.webp",
    "skills/kurocat-cat-cafe-preview.webp": "skills/zhaocaimao-cat-cafe.webp",
    "skills/kurocat-classic-black.webp": "skills/zhaocaimao-classic-orange.webp",
}

# 除了文件路径，JS 里还有两处引荐来源标识用了上游词
TEXT_EXT = (".js", ".css", ".html", ".json", ".webmanifest", ".md", ".txt")
EXTRA_PAIRS = [
    ("kurocat-skins", "zcm-skins"),
    ("kurocat-home", "zcm-home"),
    # 钢琴皮肤 3D 立面上用 canvas 画的英文招牌字，是能看见的
    ('"KUROCAT"', '"ZHAOCAIMAO"'),
    ("kurocat-client", "zhaocaimao-client"),
]


def _fit(img, size, cover=False):
    from PIL import Image
    w, h = size
    iw, ih = img.size
    if cover:
        scale = max(w / iw, h / ih)
    else:
        scale = min(w / iw, h / ih)
    img = img.resize((max(1, int(iw * scale)), max(1, int(ih * scale))), Image.LANCZOS)
    canvas = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    canvas.paste(img, ((w - img.width) // 2, (h - img.height) // 2), img)
    return canvas


def _art(site):
    from PIL import Image
    base = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    ass = os.path.join(site, "assets")
    shots = os.path.join(base, "_own", "shots")

    def first(*paths):
        for p in paths:
            if os.path.exists(p) and os.path.getsize(p) > 1000:
                return p
        return None

    mascot = first(os.path.join(ass, "mascot.png"),
                   os.path.join(ass, "brand-icon.png"))
    logo = first(os.path.join(ass, "brand-icon.png"), mascot)
    cafe = first(os.path.join(shots, "cat-cafe.png"), mascot)
    out = {}

    if logo:
        out["assets/zhaocaimao-icon.png"] = _fit(Image.open(logo).convert("RGBA"), (256, 256))
    if mascot:
        out["assets/support-zhaocaimao.webp"] = _fit(Image.open(mascot).convert("RGBA"), (480, 480))
        out["skills/zhaocaimao-classic-orange.webp"] = _fit(
            Image.open(mascot).convert("RGBA"), (629, 559))
    if cafe:
        # 咖啡厅卡位是"透明背景 + CSS 场景"的插画位，塞整张卡面会显得糊，这里只放橘猫主体
        out["skills/zhaocaimao-cat-cafe.webp"] = _fit(
            Image.open(mascot or cafe).convert("RGBA"), (436, 459))
    return out


def run(site):
    changed = 0
    art = {}
    try:
        art = _art(site)
    except Exception as e:  # 图片处理失败不影响改名与文本替换
        print("own_assets: 生成图片失败 %s" % e)

    # 新图先落到目标名（PNG 走 PIL 存，webp 用 PIL 存 webp）
    for rel, img in art.items():
        dst = os.path.join(site, rel.replace("/", os.sep))
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        if dst.endswith(".webp"):
            img.save(dst, "WEBP", quality=92, method=6)
        else:
            img.save(dst, "PNG", optimize=True)
        changed += 1

    # 改名：上游文件若还在，直接删掉（避免线上残留），引用会被下面的文本替换改掉
    for old, new in RENAME.items():
        op = os.path.join(site, old.replace("/", os.sep))
        np_ = os.path.join(site, new.replace("/", os.sep))
        if os.path.exists(op):
            if not os.path.exists(np_):
                os.rename(op, np_)
            else:
                try:
                    os.remove(op)
                except OSError:
                    pass
            changed += 1

    # 文本引用同步替换
    pairs = [(os.path.splitext(os.path.basename(o))[0], os.path.splitext(os.path.basename(n))[0])
             for o, n in RENAME.items()]
    pairs += EXTRA_PAIRS
    for root, _dirs, files in os.walk(site):
        if os.sep + "_staging" in root:
            continue
        for fn in files:
            if not fn.lower().endswith(TEXT_EXT):
                continue
            p = os.path.join(root, fn)
            try:
                txt = open(p, encoding="utf-8", errors="ignore").read()
            except OSError:
                continue
            new_txt = txt
            for a, b in pairs:
                new_txt = new_txt.replace(a, b)
            if new_txt != txt:
                open(p, "w", encoding="utf-8", newline="\n").write(new_txt)
                changed += 1
    return changed


if __name__ == "__main__":
    site = sys.argv[1] if len(sys.argv) > 1 else os.path.join(
        os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "site")
    n = run(site)
    print("own assets: %d 处更新" % n)
    left = [f for f in os.listdir(site) if "kurocat" in f.lower()]
    reg = open(os.path.join(site, "registry.json"), encoding="utf-8").read()
    print("残留文件名:", left, " registry 命中:", reg.lower().count("kurocat"))
