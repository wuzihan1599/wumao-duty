# -*- coding: utf-8 -*-
"""把 registry.json 压成首屏可直接用的内嵌数据，直接写进 index.html 的一个 <script>。

为什么要做：国内访问 github.io 时，index.html 只要几百毫秒，但页面里 fetch('registry.json')
（519KB）会长时间挂着，15 秒被掐断后备用源也不一定在，结果首屏一个技能都渲染不出来。
再叠一层：额外发一个 192KB 的外部脚本请求同样会卡住 parser，整页白屏。所以数据直接内联进 HTML。

缩小策略：多语言字段只留 zh-CN / en-US，去掉 iconSvg（卡面用 webp 图），其余字段原样保留，
所以详情弹窗里的说明、权限、包哈希、下载源都还在。
"""
import json
import os
import re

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
    # 直接内联进 index.html：不再额外发一个 192KB 的脚本请求。
    # 之前踩过的坑：那一发请求在弱网下会一直挂着，parser 卡在 head，整页白屏。
    payload = payload.replace("</", "<\\/")
    inline = ('<script>/* zcm-inline-registry */window.__ZCM_REG__='
              + payload + ";</script>")
    idx = os.path.join(site, "index.html")
    html = open(idx, encoding="utf-8").read()
    html = re.sub(r'<script[^>]*registry-inline\.js[^>]*></script>', "", html)
    if "zcm-inline-registry" in html:
        html = re.sub(r'<script>/\* zcm-inline-registry \*/.*?</script>', inline, html, count=1, flags=re.S)
    elif "</head>" in html:
        html = html.replace("</head>", inline + "</head>", 1)
    open(idx, "w", encoding="utf-8", newline="\n").write(html)
    stale = os.path.join(site, "assets", "registry-inline.js")
    if os.path.exists(stale):
        os.remove(stale)
    return len(payload), len(skills_of(slim))


def skills_of(doc):
    return doc.get("skills") or []


if __name__ == "__main__":
    import sys
    site = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site")
    size, n = run(site)
    print("inline registry: %d skills, %d bytes" % (n, size))

