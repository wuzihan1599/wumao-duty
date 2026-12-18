# -*- coding: utf-8 -*-
"""生成我们自己的技能卡面，全部是本品牌视觉，不含任何上游插画。

两套版式同时出：
  · 横版 1200×750（_own/shots/<id>.png）→ 详情大图 skills/<id>.webp
  · 竖版 800×1215（_own/shots_p/<id>.png）→ 卡片位 skills/previews/<id>.webp
上游广场里"卡片位"是按 286×434 的竖图裁的，只给横图会被裁成一条，所以必须单独出竖版。

用法：python make_cards.py [site]
"""
import json
import os
import sys

from PIL import Image, ImageDraw, ImageFilter, ImageFont

BASE = r"D:\五猫技能广场"
SITE = os.path.join(BASE, "site")
SHOTS = os.path.join(BASE, "_own", "shots")
SHOTS_P = os.path.join(BASE, "_own", "shots_p")
MASCOT = os.path.join(SITE, "assets", "mascot.png")

FONT_R = r"C:\Windows\Fonts\msyh.ttc"
FONT_B = r"C:\Windows\Fonts\msyhbd.ttc"

CAT_ZH = {"companion": "桌面陪伴", "productivity": "效率工具", "game": "摸鱼小游戏",
          "entertainment": "桌面互动", "lifestyle": "生活方式", "health": "健康生活",
          "fun": "桌面互动"}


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
    """registry 里的文案字段可能是多语言字典，中文优先。"""
    if isinstance(v, dict):
        for k in ("zh", "zh-CN", "zh-Hans", "zhCN"):
            if isinstance(v.get(k), str) and v[k].strip():
                return v[k].strip()
        for x in v.values():
            if isinstance(x, str) and x.strip():
                return x.strip()
        return ""
    return (v or "").strip() if isinstance(v, str) else ""


def _base_canvas(w, h):
    im = gradient(w, h, (30, 22, 18), (12, 10, 9))
    glow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse((w - int(w * 0.43), -int(h * 0.22), w + int(w * 0.22), int(h * 0.4)),
               fill=(255, 168, 76, 46))
    glow = glow.filter(ImageFilter.GaussianBlur(90))
    im = Image.alpha_composite(im.convert("RGBA"), glow).convert("RGB")
    d = ImageDraw.Draw(im, "RGBA")
    step = max(32, w // 25)
    for x in range(0, w, step):
        d.line((x, 0, x, h), fill=(255, 255, 255, 6))
    for y in range(0, h, step):
        d.line((0, y, w, y), fill=(255, 255, 255, 6))
    return im, d


def _paste_mascot(im, d, w, h, mh, right_margin, bottom_margin, centered=False):
    if not os.path.exists(MASCOT):
        return im, d
    try:
        m = Image.open(MASCOT).convert("RGBA")
        mw = int(m.width * mh / m.height)
        m = m.resize((mw, mh), Image.LANCZOS)
        x = (w - mw) // 2 if centered else w - mw - right_margin
        im.paste(m, (x, h - mh - bottom_margin), m)
        d = ImageDraw.Draw(im, "RGBA")
    except Exception:
        pass
    return im, d


def _brand_pill(d, x, y, fs):
    d.rounded_rectangle((x, y, x + fs * 12, y + fs * 2.1), radius=int(fs * 1.05),
                        fill=(255, 168, 76, 40), outline=(255, 168, 76, 120), width=2)
    d.text((x + fs * 0.95, y + fs * 0.5), "赵财猫值班 · 技能广场",
           font=font(FONT_B, fs), fill=(255, 196, 128, 255))


def _chips(d, entry, x, y, fs, h):
    chips = []
    cat = loc(entry.get("category"))
    cat = CAT_ZH.get(cat, cat)
    if cat:
        chips.append(cat)
    chips.append("纯本地零联网" if entry.get("offlineOnly") else "桌面技能")
    cx = x
    for c in chips:
        f = font(FONT_R, fs)
        tw = d.textlength(c, font=f)
        d.rounded_rectangle((cx, y, cx + tw + fs * 1.9, y + fs * 2.4), radius=int(fs * 0.85),
                            fill=(255, 255, 255, 14), outline=(255, 255, 255, 40), width=1)
        d.text((cx + fs * 0.95, y + fs * 0.5), c, font=f, fill=(226, 214, 200, 255))
        cx += int(tw) + fs * 2.9
    return h


def build_wide(entry, out_path):
    w, h = 1200, 750
    im, d = _base_canvas(w, h)
    im, d = _paste_mascot(im, d, w, h, 430, 60, 60)
    _brand_pill(d, 56, 46, 24)
    name = loc(entry.get("name")) or (entry.get("id") or "")
    fnt_title = font(FONT_B, 62)
    while d.textlength(name, font=fnt_title) > 640 and fnt_title.size > 38:
        fnt_title = font(FONT_B, fnt_title.size - 4)
    d.text((56, 190), name, font=fnt_title, fill=(255, 250, 244, 255))
    tagline = loc(entry.get("tagline")) or loc(entry.get("description"))
    fnt_sub = font(FONT_R, 26)
    y = 190 + fnt_title.size + 36
    for ln in wrap(d, tagline, fnt_sub, 620)[:3]:
        d.text((58, y), ln, font=fnt_sub, fill=(206, 192, 178, 255))
        y += 40
    _chips(d, entry, 56, h - 116, 22, h)
    code = loc(entry.get("code"))
    if code:
        d.text((56, h - 44), code, font=font(FONT_B, 22), fill=(255, 168, 76, 200))
    im.save(out_path, "PNG")
    return out_path


def build_tall(entry, out_path):
    """竖版：上品牌条、中间技能名与卖点、下半身大橘猫，底部标签与技能码。"""
    w, h = 800, 1215
    im, d = _base_canvas(w, h)
    im, d = _paste_mascot(im, d, w, h, 620, 0, 90, centered=True)
    _brand_pill(d, 48, 44, 20)

    name = loc(entry.get("name")) or (entry.get("id") or "")
    fnt_title = font(FONT_B, 64)
    while d.textlength(name, font=fnt_title) > w - 96 and fnt_title.size > 34:
        fnt_title = font(FONT_B, fnt_title.size - 4)
    title_lines = wrap(d, name, fnt_title, w - 96)[:2]
    y = 150
    for ln in title_lines:
        d.text((48, y), ln, font=fnt_title, fill=(255, 250, 244, 255))
        y += fnt_title.size + 12

    tagline = loc(entry.get("tagline")) or loc(entry.get("description"))
    fnt_sub = font(FONT_R, 27)
    y += 10
    for ln in wrap(d, tagline, fnt_sub, w - 110)[:3]:
        d.text((50, y), ln, font=fnt_sub, fill=(206, 192, 178, 255))
        y += 40

    _chips(d, entry, 48, h - 132, 21, h)
    code = loc(entry.get("code"))
    if code:
        d.text((48, h - 52), code, font=font(FONT_B, 22), fill=(255, 168, 76, 210))
    im.save(out_path, "PNG")
    return out_path


def main(site=SITE):
    doc = json.load(open(os.path.join(site, "registry.json"), encoding="utf-8"))
    os.makedirs(SHOTS, exist_ok=True)
    os.makedirs(SHOTS_P, exist_ok=True)
    n = 0
    for e in doc.get("skills") or []:
        sid = (e.get("id") or "").strip()
        if not sid:
            continue
        build_wide(e, os.path.join(SHOTS, sid + ".png"))
        build_tall(e, os.path.join(SHOTS_P, sid + ".png"))
        n += 1
    print("生成卡面 %d 张（横版 + 竖版）" % n)
    return n


if __name__ == "__main__":
    site = sys.argv[1] if len(sys.argv) > 1 else SITE
    main(site)
