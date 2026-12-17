# -*- coding: utf-8 -*-
"""准备站点图片：裁剪主体、缩放、生成赞赏码占位图"""
import os
from PIL import Image, ImageDraw, ImageFont

SRC = r"D:\五猫技能广场\_源图"
OUT = r"D:\五猫技能广场\site\assets"
os.makedirs(OUT, exist_ok=True)


def autocrop_square(im, pad_ratio=0.04):
    bbox = im.getbbox()
    im = im.crop(bbox)
    w, h = im.size
    side = max(w, h)
    pad = int(side * pad_ratio)
    canvas = Image.new("RGBA", (side + 2 * pad, side + 2 * pad), (0, 0, 0, 0))
    canvas.paste(im, ((side - w) // 2 + pad, (side - h) // 2 + pad), im)
    return canvas


# 1. 吉祥物 204x204 显示 -> 出 480
m = Image.open(os.path.join(SRC, "mascot_raw.png")).convert("RGBA")
m = autocrop_square(m, 0.03).resize((480, 480), Image.LANCZOS)
m.save(os.path.join(OUT, "mascot.png"), optimize=True)

# 2. 品牌图标 20x20 显示 -> 出 128
i = Image.open(os.path.join(SRC, "icon_raw.png")).convert("RGBA")
i = autocrop_square(i, 0.02).resize((128, 128), Image.LANCZOS)
i.save(os.path.join(OUT, "brand-icon.png"), optimize=True)

# 3. 赞赏码占位图 140x140 显示 -> 出 320
S = 320
ph = Image.new("RGBA", (S, S), (0, 0, 0, 0))
d = ImageDraw.Draw(ph)
d.rounded_rectangle([2, 2, S - 3, S - 3], radius=22, fill=(255, 250, 242, 255),
                    outline=(224, 160, 78, 255), width=3)
# 虚线内框
for x in range(24, S - 24, 16):
    d.line([(x, 24), (x + 8, 24)], fill=(226, 178, 120, 255), width=2)
    d.line([(x, S - 24), (x + 8, S - 24)], fill=(226, 178, 120, 255), width=2)
for y in range(24, S - 24, 16):
    d.line([(24, y), (24, y + 8)], fill=(226, 178, 120, 255), width=2)
    d.line([(S - 24, y), (S - 24, y + 8)], fill=(226, 178, 120, 255), width=2)

cat = Image.open(os.path.join(OUT, "brand-icon.png")).convert("RGBA").resize((96, 96), Image.LANCZOS)
ph.paste(cat, ((S - 96) // 2, 66), cat)

font_path = r"C:\Windows\Fonts\msyh.ttc"
try:
    f1 = ImageFont.truetype(font_path, 30)
    f2 = ImageFont.truetype(font_path, 20)
except Exception:
    f1 = f2 = ImageFont.load_default()

t1 = "赞赏码待上传"
t2 = "替换本图即可生效"
for text, font, y, color in ((t1, f1, 178, (176, 108, 32, 255)),
                            (t2, f2, 222, (150, 140, 128, 255))):
    bb = d.textbbox((0, 0), text, font=font)
    d.text(((S - (bb[2] - bb[0])) // 2 - bb[0], y), text, font=font, fill=color)

ph.save(os.path.join(OUT, "reward-qr.png"), optimize=True)

for f in ("mascot.png", "brand-icon.png", "reward-qr.png"):
    p = os.path.join(OUT, f)
    print(f, os.path.getsize(p), Image.open(p).size)
