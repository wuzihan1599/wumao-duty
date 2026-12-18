# -*- coding: utf-8 -*-
"""把 registry.json 压成首屏可直接用的内嵌数据（assets/registry-inline.js）。

为什么要做：国内访问 github.io 时，index.html 只要几百毫秒，但页面里 fetch('registry.json')
（519KB）会长时间挂着，15 秒被掐断后备用源也不一定在，结果首屏一个技能都渲染不出来。
把列表数据缩小后随 HTML 一起用 <script> 加载（脚本请求在国内是可用的路径），首屏就永远有内容。

缩小策略：多语言字段只留 zh-CN / en-US，去掉 iconSvg（卡面用 webp 图），其余字段原样保留，
所以详情弹窗里的说明、权限、包哈希、下载源都还在。
"""
import json
import os

KEEP_LANGS = ("zh-CN", "en-US", "zh-TW")
LOC_KEYS = ("name", "tagline", "description", "privacyNote", "features", "usage", "changelog")
DROP_KEYS = ("iconSvg",)


def _slim_loc(v):
    if not isinstance(v, dict):
        return v
    out = {}
    for lang in KEEP_LANGS:
        if lang in v and isinstance(v[lang], str):
            out[lang] = v[lang]
    if not out:
        for k, val in v.items():
            if isinstance(val, str):
                out[k] = val
                break
    return out


def build(doc):
    out = {k: v for k, v in doc.items() if k != "skills"}
    skills = []
    for s in doc.get("skills") or []:
        e = {}
        for k, v in s.items():
            if k in DROP_KEYS:
                continue
            if k in LOC_KEYS:
                e[k] = _slim_loc(v)
            elif isinstance(v, dict) and v and all(isinstance(x, str) for x in v.values()) and set(v) & {"zh-CN", "en-US"}:
                e[k] = _slim_loc(v)
            else:
                e[k] = v
        skills.append(e)
    out["skills"] = skills
    out["inlineSnapshot"] = True
    return out


def run(site):
    reg_path = os.path.join(site, "registry.json")
    with open(reg_path, encoding="utf-8") as f:
        doc = json.load(f)
    slim = build(doc)
    payload = json.dumps(slim, ensure_ascii=False, separators=(",", ":"))
    assets = os.path.join(site, "assets")
    os.makedirs(assets, exist_ok=True)
    target = os.path.join(assets, "registry-inline.js")
    with open(target, "w", encoding="utf-8", newline="\n") as f:
        f.write("/* 赵财猫值班 首屏内嵌技能清单（自动生成，勿手改） */\n")
        f.write("window.__ZCM_REG__=" + payload + ";\n")
    # index.html 里挂上（相对路径，Pages 子目录也能用）
    idx = os.path.join(site, "index.html")
    html = open(idx, encoding="utf-8").read()
    tag = '<script src="assets/registry-inline.js"></script>'
    if tag in html:
        html = html.replace(tag, tag, 1)
    elif "</head>" in html:
        html = html.replace("</head>", tag + "</head>", 1)
    open(idx, "w", encoding="utf-8", newline="\n").write(html)
    return os.path.getsize(target), len(skills_of(slim))


def skills_of(doc):
    return doc.get("skills") or []


if __name__ == "__main__":
    import sys
    site = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site")
    size, n = run(site)
    print("inline registry: %d skills, %d bytes" % (n, size))
