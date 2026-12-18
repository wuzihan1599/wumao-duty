# -*- coding: utf-8 -*-
"""生成我们自己的技能卡面（640×400 出图源 1200×750），全部是本品牌的视觉，不含任何上游插画。

为什么要自己画：上游那批卡面是插画，图里烤着别人的店招字样，改不掉；
技能包本身的 HTML 只是「在哪里打开这个技能」的说明页，截出来也不好看。
所以统一用：深色渐变底 + 胖橘吉祥物 + 技能名 + 一句话卖点 + 技能码。
"""
import glob
import json
import os
import sys

from PIL import Image, ImageDraw, ImageFilter, ImageFont

BASE = r"D:\五猫技能广场"
SITE = os.path.join(BASE, "site")
SHOTS = os.path.join(BASE, "_own", "shots")
MASCOT = os.path.join(SITE, "assets", "mascot.png")
W, H = 1200, 750

FONT_R = r"C:\Windows\Fonts\msyh.ttc"
FONT_B = r"C:\Windows\Fonts\msyhbd.ttc"


def font(path, size):
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.load_default()


def gradient(w, h, top, bottom):
    im = Image.new("RGB", (1, h))
    d = ImageDraw.Draw(im)
    for y in range(h):
        k = y / max(1, h - 1)
        d.point((0, y), tuple(int(top[i] + (bottom[i] - top[i]) * k) for i in range(3)))
    return im.resize((w, h))


def wrap(draw, text, fnt, max_w):
    lines, cur = [], ""
    for ch in text:
        if ch == "\n":
            lines.append(cur)
            cur = ""
            continue
        t = cur + ch
        if draw.textlength(t, font=fnt) > max_w and cur:
            lines.append(cur)
            cur = ch
        else:
            cur = t
    if cur:
        lines.append(cur)
    return lines


def loc(v):
    """registry 里的文案字段可能是 {zh, en} 双语的，取中文优先。"""
    if isinstance(v, dict):
        for k in ("zh", "zh-Hans", "zhCN"):
            if isinstance(v.get(k), str) and v[k].strip():
                return v[k].strip()
        for x in v.values():
            if isinstance(x, str) and x.strip():
                return x.strip()
        return ""
    return (v or "").strip() if isinstance(v, str) else ""


def build_card(entry, out_path):
    im = gradient(W, H, (30, 22, 18), (12, 10, 9))
    d = ImageDraw.Draw(im, "RGBA")

    # 右上角暖光
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse((W - 520, -260, W + 260, 480), fill=(255, 168, 76, 46))
    glow = glow.filter(ImageFilter.GaussianBlur(90))
    im = Image.alpha_composite(im.convert("RGBA"), glow).convert("RGB")
    d = ImageDraw.Draw(im, "RGBA")

    # 底部细网格，做出产品图质感
    for x in range(0, W, 48):
        d.line((x, 0, x, H), fill=(255, 255, 255, 6))
    for y in range(0, H, 48):
        d.line((0, y, W, y), fill=(255, 255, 255, 6))

    # 吉祥物
    if os.path.exists(MASCOT):
        try:
            m = Image.open(MASCOT).convert("RGBA")
            mh = 430
            mw = int(m.width * mh / m.height)
            m = m.resize((mw, mh), Image.LANCZOS)
            im.paste(m, (W - mw - 60, H - mh - 60), m)
            d = ImageDraw.Draw(im, "RGBA")
        except Exception:
            pass

    # 顶部品牌条
    d.rounded_rectangle((56, 46, 340, 96), radius=25, fill=(255, 168, 76, 40),
                        outline=(255, 168, 76, 120), width=2)
    d.text((80, 58), "赵财猫值班 · 技能广场", font=font(FONT_B, 24), fill=(255, 196, 128, 255))

    # 技能名
    name = loc(entry.get("name")) or loc(entry.get("id"))
    fnt_title = font(FONT_B, 62)
    while d.textlength(name, font=fnt_title) > 640 and fnt_title.size > 38:
        fnt_title = font(FONT_B, fnt_title.size - 4)
    d.text((56, 190), name, font=fnt_title, fill=(255, 250, 244, 255))

    # 一句话卖点（最多 3 行）
    tagline = loc(entry.get("tagline")) or loc(entry.get("description"))
    fnt_sub = font(FONT_R, 26)
    lines = wrap(d, tagline, fnt_sub, 620)[:3]
    y = 190 + fnt_title.size + 36
    for ln in lines:
        d.text((58, y), ln, font=fnt_sub, fill=(206, 192, 178, 255))
        y += 40

    # 底部标签：分类 / 离线 / 技能码
    chips = []
    cat = loc(entry.get("category"))
    cat = {"companion": "桌面陪伴", "productivity": "效率工具", "game": "摸鱼小游戏",
           "entertainment": "桌面互动", "lifestyle": "生活方式", "health": "健康生活",
           "fun": "桌面互动"}.get(cat, cat)
    if cat:
        chips.append(cat)
    chips.append("纯本地零联网" if entry.get("offlineOnly") else "桌面技能")
    code = loc(entry.get("code"))
    cx = 56
    for c in chips:
        f = font(FONT_R, 22)
        tw = d.textlength(c, font=f)
        d.rounded_rectangle((cx, H - 116, cx + tw + 40, H - 62), radius=18,
                            fill=(255, 255, 255, 14), outline=(255, 255, 255, 40), width=1)
        d.text((cx + 20, H - 104), c, font=f, fill=(226, 214, 200, 255))
        cx += int(tw) + 62
    if code:
        d.text((56, H - 44), code, font=font(FONT_B, 22), fill=(255, 168, 76, 200))

    im.save(out_path, "PNG")
    return out_path


def main(site=SITE):
    doc = json.load(open(os.path.join(site, "registry.json"), encoding="utf-8"))
    os.makedirs(SHOTS, exist_ok=True)
    n = 0
    for e in doc.get("skills") or []:
        sid = (e.get("id") or "").strip()
        if not sid:
            continue
        build_card(e, os.path.join(SHOTS, sid + ".png"))
        n += 1
    print("生成卡面 %d 张" % n)
    return n


if __name__ == "__main__":
    site = sys.argv[1] if len(sys.argv) > 1 else SITE
    main(site)


