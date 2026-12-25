# -*- coding: utf-8 -*-
"""把站点里仍带着上游品牌名的「内部标识」改成自家命名。

build_site.py 只改写自己产出的主站页面；skins 皮肤子站（/skins/index.html 及其 bundle）
是整份镜像过来的，里面的 localStorage 键、全局变量、下载文件名、提示文案还都带上游名字，
主站那套规则管不到，所以在这里统一补一刀。

替换边界（按第一性原理定）：
- 对外可见的：下载文件名 .kurocat.json、按钮/提示文案、存储键、全局变量 → 全部换掉
- 皮肤包 schema 的 kind:"kurocat_skin_package" → **不动**。它是 .kcskin/.kurocat.json 文件
  的格式标识，客户端 wardrobe.rs 导入时按它校验（kind != "kurocat_skin_package" 直接拒收），
  改了用户已下载的皮肤包就全导不进去。它在扫描时单独抹掉再做残留检查。

用法：python fix_internal_ids.py <站点目录>
"""
import os
import re
import sys

SITE_DOMAIN = "wuzihan1599.github.io/wumao-duty"
HOUSE_BRAND = "赵财猫值班"

# 用哨兵保护协议标识，最后还原
KEEP = [("kurocat_skin_package", "\x00KC_SKIN_KIND\x00")]

# 顺序很关键：先换域名（否则 kurocat.org 会被下面的 kurocat 换坏），再换品牌词
RULES = [
    # 皮肤页的启动标记：html 内联脚本历史上已经写成 __ZCM_，JS 里还是 __KUROCAT_，
    # 两边对不上会让页面误报「启动失败」，这里统一成 html 那套 __ZCM_
    ("__KUROCAT_", "__ZCM_"),
    ("__ZHAOCAIMAO_", "__ZCM_"),
    ("https://www.kurocat.org", "https://" + SITE_DOMAIN),
    ("https://kurocat.org", "https://" + SITE_DOMAIN),
    ("www.kurocat.org", SITE_DOMAIN),
    ("kurocat.org", SITE_DOMAIN),
    ("https://cnb.cool", "https://" + SITE_DOMAIN),
    ("cnb.cool", SITE_DOMAIN),
    ("qianyiai", "zhaocaimao"),
    ("qianyi.one", SITE_DOMAIN),
    ("qianyi", "zhaocaimao"),
    ("KuroCat", HOUSE_BRAND),
    ("KUROCAT", "ZHAOCAIMAO"),
    ("kurocat", "zhaocaimao"),
    ("谦一", HOUSE_BRAND),
]

TEXT_EXT = (".html", ".htm", ".js", ".css", ".json", ".txt", ".xml", ".webmanifest")


def main(site):
    changed = []
    total = 0
    for root, _dirs, names in os.walk(site):
        for n in names:
            if not n.lower().endswith(TEXT_EXT):
                continue
            p = os.path.join(root, n)
            try:
                if os.path.getsize(p) > 8 * 1024 * 1024:
                    continue
                with open(p, encoding="utf-8", newline="") as f:
                    t = f.read()
            except Exception:
                continue
            orig = t
            hits = 0
            for old, new in KEEP:
                hits += t.count(old)
                t = t.replace(old, new)
            for old, new in RULES:
                c = t.count(old)
                if c:
                    hits += c
                    t = t.replace(old, new)
            for old, new in KEEP:
                t = t.replace(new, old)
            if t != orig:
                with open(p, "w", encoding="utf-8", newline="") as f:
                    f.write(t)
                changed.append((os.path.relpath(p, site), hits))
                total += hits
    print("internal ids: %d 处替换 | %s"
          % (total, ", ".join("%s(%d)" % c for c in changed) or "无"))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else r"D:\五猫技能广场\site"))
