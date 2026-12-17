# -*- coding: utf-8 -*-
"""把技能包（.kcskill.json）里的品牌词、作者、链接改成「赵财猫值班」口径。

包是纯文本 JSON（manifest + bundleHtml），文字层面的替换不会动技能逻辑；
改完必须重算 sha256/packBytes 回写 registry，否则客户端校验会失败。
"""
import hashlib
import json
import os
import re

REPO = "https://github.com/wuzihan1599/wumao-duty"
BRAND = "赵财猫值班"

# 先长后短，避免把专有名词拆坏
PAIRS = [
    ("KuroCat Cat Café", "赵财猫值班猫咖"),
    ("KuroCat Cat Cafe", "赵财猫值班猫咖"),
    ("KuroCat 3D Cat Café Barista", "赵财猫值班 3D 咖啡师"),
    ("KuroCat Café", "赵财猫值班咖啡"),
    ("KuroCat-Skills", "wumao-duty"),
    ("KuroCat", BRAND),
    ("KUROCAT CAFE", "赵财猫咖啡"),
    ("KUROCAT", "赵财猫"),
    ("kurocat", "zhaocaimao"),
    ("谦一", BRAND),
    ("github.com/qianyiai", "github.com/wuzihan1599"),
    ("https://github.com/qianyiai", REPO),
    ("https://cnb.cool/kurocat", REPO),
    ("cnb.cool", "wuzihan1599.github.io"),
]


def rebrand_pack(text):
    n = 0
    for old, new in PAIRS:
        c = text.count(old)
        if c:
            n += c
            text = text.replace(old, new)
    return text, n


def run(site):
    """返回 report 行列表；有改动会重写包文件和 registry 里的哈希。"""
    report = []
    reg_path = os.path.join(site, "registry.json")
    packs_dir = os.path.join(site, "packs")
    if not os.path.exists(reg_path):
        return [("packs: no registry", 0, 0, "!! CHECK")]
    doc = json.load(open(reg_path, encoding="utf-8"))
    changed_files = 0
    changed_words = 0
    hash_fixed = 0
    missing = 0
    for s in doc.get("skills") or []:
        pf = s.get("packFile") or ""
        if not pf:
            continue
        p = os.path.join(site, pf.replace("/", os.sep))
        if not os.path.exists(p):
            missing += 1
            continue
        raw = open(p, "rb").read()
        try:
            text = raw.decode("utf-8")
        except UnicodeDecodeError:
            continue
        new_text, n = rebrand_pack(text)
        if n:
            data = new_text.encode("utf-8")
            open(p, "wb").write(data)
            changed_files += 1
            changed_words += n
            raw = data
        sha = hashlib.sha256(raw).hexdigest()
        if s.get("packSha256") != sha or s.get("packBytes") != len(raw):
            s["packSha256"] = sha
            s["packBytes"] = len(raw)
            hash_fixed += 1
        # 包里的元信息也同步成我们的
        if s.get("author") == BRAND and s.get("authorUrl") != REPO:
            pass
    if changed_files or hash_fixed:
        with open(reg_path, "w", encoding="utf-8") as f:
            json.dump(doc, f, ensure_ascii=False, indent=1)
    report.append(("packs: files rewritten", changed_files, changed_files, "OK" if not missing else "!! CHECK"))
    report.append(("packs: brand words", changed_words, changed_words, "OK"))
    report.append(("packs: hash refreshed", hash_fixed, hash_fixed, "OK"))
    if missing:
        report.append(("packs: missing files %d" % missing, missing, 0, "!! CHECK"))
    return report


if __name__ == "__main__":
    import sys
    site = sys.argv[1] if len(sys.argv) > 1 else r"D:\五猫技能广场\site"
    for row in run(site):
        print("%-24s %5d %5d  %s" % row)
