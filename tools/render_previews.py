# -*- coding: utf-8 -*-
"""用自己的技能包渲染卡面截图，替换掉上游那批「图里印着别人招牌」的预览图。

流程：
  1) 从 site/packs/*.kcskill.json 里取出 bundleHtml，落成临时 HTML（注入宿主 API 桩）
  2) Chrome 无头截图 → _own/shots/<id>.png
  3) 裁成两种尺寸的 webp：skills/previews/<id>.webp（卡面 640×400）、skills/<id>.webp（详情 1120×700）
  4) 同时写进 site/，以后每天同步由 build_site 用 _own/shots 覆盖，不会被上游图盖回去

用法：python render_previews.py [site_dir] [--only id1,id2]
"""
import glob
import io
import json
import os
import subprocess
import sys

BASE = r"D:\五猫技能广场"
SITE = os.path.join(BASE, "site")
SHOTS = os.path.join(BASE, "_own", "shots")
HTML_TMP = os.path.join(BASE, "_work", "html")
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

STUB = ('<script>window.KuroSkill=window.KuroSkill||new Proxy(function(){},'
        '{get:function(t,p){return p==="then"?undefined:function(){return Promise.resolve()}},'
        'apply:function(){return Promise.resolve()}});</script>')


def inject(html):
    low = html.lower()
    i = low.find("<head")
    if i >= 0:
        j = html.find(">", i)
        if j > 0:
            return html[:j + 1] + STUB + html[j + 1:]
    return STUB + html


def render(only=None):
    from PIL import Image  # noqa: F401  仅用于下面尺寸处理，这里先确认可用
    os.makedirs(SHOTS, exist_ok=True)
    os.makedirs(HTML_TMP, exist_ok=True)
    packs = sorted(glob.glob(os.path.join(SITE, "packs", "*.kcskill.json")))
    done = 0
    for p in packs:
        try:
            obj = json.load(open(p, encoding="utf-8"))
        except Exception as e:
            print("skip(损坏包)", os.path.basename(p), e)
            continue
        sid = obj.get("id") or ""
        html = obj.get("bundleHtml") or ""
        if not sid or not html:
            continue
        if only and sid not in only:
            continue
        shot = os.path.join(SHOTS, sid + ".png")
        if os.path.exists(shot) and os.path.getsize(shot) > 5000 and not only:
            done += 1
            continue
        hp = os.path.join(HTML_TMP, sid + ".html")
        with open(hp, "w", encoding="utf-8") as f:
            f.write(inject(html))
        try:
            subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars",
                            "--no-first-run", "--no-default-browser-check",
                            "--force-device-scale-factor=1",
                            "--window-size=1200,750", "--virtual-time-budget=6000",
                            "--screenshot=" + shot, "file:///" + hp.replace("\\", "/")],
                           capture_output=True, timeout=60)
        except Exception as e:
            print("shot failed", sid, e)
            continue
        if os.path.exists(shot) and os.path.getsize(shot) > 5000:
            done += 1
            print("shot ok", sid, os.path.getsize(shot))
        else:
            print("shot empty", sid)
    print("截图完成：%d 张" % done)
    return done


def derive(site=SITE, only=None):
    from PIL import Image
    os.makedirs(os.path.join(site, "skills", "previews"), exist_ok=True)
    tall_dir = os.path.join(BASE, "_own", "shots_p")
    n = 0
    for png in sorted(glob.glob(os.path.join(SHOTS, "*.png"))):
        sid = os.path.splitext(os.path.basename(png))[0]
        if only and sid not in only:
            continue
        try:
            im = Image.open(png).convert("RGB")
        except Exception:
            continue

        def crop_to(im, w, h):
            tw, th = w / h, im.width / im.height
            if th > tw:  # 太宽 → 左右裁
                nw = int(im.height * tw)
                x = (im.width - nw) // 2
                return im.crop((x, 0, x + nw, im.height))
            nh = int(im.width / tw)
            y = max(0, (im.height - nh) // 2)
            return im.crop((0, y, im.width, y + nh))

        # 卡片位是竖图（286×434），有竖版素材就优先用竖版，避免把横图裁成一条
        src_small = im
        tp = os.path.join(tall_dir, sid + ".png")
        if os.path.exists(tp) and os.path.getsize(tp) > 5000:
            try:
                src_small = Image.open(tp).convert("RGB")
            except Exception:
                src_small = im
        small = crop_to(src_small, 420, 636).resize((420, 636), Image.LANCZOS)
        big = crop_to(im, 1120, 700).resize((1120, 700), Image.LANCZOS)
        small.save(os.path.join(site, "skills", "previews", sid + ".webp"), "WEBP", quality=84, method=6)
        big.save(os.path.join(site, "skills", sid + ".webp"), "WEBP", quality=82, method=6)
        n += 1
    print("生成预览 webp：%d 组" % n)
    return n


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    only = None
    for a in sys.argv[1:]:
        if a.startswith("--only"):
            only = {x.strip() for x in a.split("=", 1)[1].split(",") if x.strip()} if "=" in a else None
    site = args[0] if args else SITE
    if "--derive-only" in sys.argv:
        derive(site, only)
    else:
        render(only)
        derive(site, only)
