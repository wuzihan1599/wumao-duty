# -*- coding: utf-8 -*-
"""把站点 JS 里的绝对路径改成相对路径，供 GitHub Pages 子路径部署用。

site/ 是给根域名（cpolar）用的，路径本来就以 / 开头；
推到 GitHub Pages 的 /wumao-duty/ 子路径下，绝对路径会全部 404，所以在 docs/ 里改成 ./。
"""
import glob
import os
import sys

DOCS = sys.argv[1] if len(sys.argv) > 1 else r"D:\wumao-duty\docs"


def main():
    total = 0
    for path in glob.glob(os.path.join(DOCS, "assets", "index-*.js")):
        with open(path, encoding="utf-8") as f:
            js = f.read()
        n = 0
        for old, new in (('"/assets/', '"./assets/'), ('"/skills/', '"./skills/')):
            n += js.count(old)
            js = js.replace(old, new)
        if n:
            with open(path, "w", encoding="utf-8", newline="\n") as f:
                f.write(js)
        total += n
        print("%s patched %d" % (os.path.basename(path), n))
    print("total %d" % total)
    return 0 if total else 1


if __name__ == "__main__":
    sys.exit(main())
