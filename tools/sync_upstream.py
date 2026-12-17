# -*- coding: utf-8 -*-
"""每天比对 kurocat.org/skills/ 上游，有更新就重建本地「五猫值班·技能广场」站点。

流程：
  1) 抓上游 index.html（绕过 7890 代理直连）
  2) 从 HTML + JS 里发现所有 /skills/assets/* 与 /skills/* 静态资源，下载到 upstream\\
  3) registry.json 三源容灾，取第一个成功的
  4) 与 _tools/upstream_state.json 里的 sha256 指纹对比；没变就退出（退出码 0）
  5) 有变化 → 复制当前 site 到 _staging → 用 build_site.py 在 staging 里重建
     → 解析"异常项"，为 0 才把 staging 合并回 site（线上立即生效）
     异常项 > 0 表示上游改了页面结构、改写规则没命中，此时不动线上站点，
     写 NEEDS_REVIEW.txt 由人（或小吴哥叫我来）看。

退出码：0=无更新或同步成功  1=抓取/执行报错  2=有更新但模板不匹配，需人工
"""
import os
import re
import sys
import json
import hashlib
import shutil
import subprocess
import urllib.request
import urllib.error
from datetime import datetime

BASE = r"D:\五猫技能广场"
UP = os.path.join(BASE, "upstream")
UP_ASSETS = os.path.join(UP, "assets")
UP_SKILLS = os.path.join(UP, "skills")
SITE = os.path.join(BASE, "site")
TOOLS = os.path.join(BASE, "_tools")
STAGING = os.path.join(TOOLS, "_staging")
STATE = os.path.join(TOOLS, "upstream_state.json")
LOG = os.path.join(TOOLS, "sync.log")
REVIEW = os.path.join(TOOLS, "NEEDS_REVIEW.txt")

PAGE_URL = "https://kurocat.org/skills/"
REGISTRY_URLS = [
    "https://kurocat.org/skills-cdn/registry.json",
    "https://cnb.cool/kurocat/KuroCat-Skills/-/git/raw/main/dist/registry.json",
    "https://cnb.cool/kurocat/KuroCat/-/git/raw/skills-mirror/dist/registry.json",
]
ORIGIN = "https://kurocat.org"

OPENER = urllib.request.build_opener(urllib.request.ProxyHandler({}))
OPENER.addheaders = [
    ("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                   "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"),
    ("Accept", "*/*"),
]


def log(msg):
    line = "[%s] %s" % (datetime.now().strftime("%Y-%m-%d %H:%M:%S"), msg)
    print(line)
    with open(LOG, "a", encoding="utf-8") as f:
        f.write(line + "\n")


def fetch(url, timeout=45):
    with OPENER.open(url, timeout=timeout) as r:
        return r.read()


def sha(b):
    return hashlib.sha256(b).hexdigest()


def download(url, dest):
    data = fetch(url)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    tmp = dest + ".tmp"
    with open(tmp, "wb") as f:
        f.write(data)
    os.replace(tmp, dest)
    return sha(data), len(data)


def load_state():
    try:
        with open(STATE, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return {"files": {}}


def main():
    os.makedirs(UP_ASSETS, exist_ok=True)
    os.makedirs(UP_SKILLS, exist_ok=True)
    log("=" * 60)
    log("开始检查上游：%s" % PAGE_URL)

    # ---------- 1) HTML ----------
    try:
        html_bytes = fetch(PAGE_URL)
    except Exception as e:
        log("抓取首页失败：%s" % e)
        return 1
    html = html_bytes.decode("utf-8", "replace")
    with open(os.path.join(UP, "index.html"), "wb") as f:
        f.write(html_bytes)
    files = {"index.html": {"sha": sha(html_bytes), "size": len(html_bytes)}}

    # ---------- 2) 资源发现 ----------
    # HTML 里出现的：/skills/assets/xxx、/assets/xxx、/skills/xxx
    pat = re.compile(r'(?:src|href)="(/(?:skills/)?assets/[^"]+|/skills/[^"]+\.(?:webp|png|jpg|jpeg|svg|gif))"')
    targets = set()
    for p in pat.findall(html):
        targets.add(p)

    # JS 里写死的图片常量（例如 /skills/kurocat-classic-black.webp）
    js_inline = re.findall(r'"(/[^"\s]{0,120}\.(?:webp|png|jpg|jpeg|svg|gif))"', html)
    targets.update(js_inline)

    # 主 JS 下载后再扫一遍里面的资源常量
    m_js = re.search(r'/(?:skills/)?assets/(index-[A-Za-z0-9_-]+\.js)', html)
    if m_js:
        js_url = ORIGIN + m_js.group(0)
        try:
            js_bytes = fetch(js_url, timeout=120)
            js_dest = os.path.join(UP_ASSETS, m_js.group(1))
            with open(js_dest, "wb") as f:
                f.write(js_bytes)
            files[m_js.group(1)] = {"sha": sha(js_bytes), "size": len(js_bytes)}
            js_text = js_bytes.decode("utf-8", "replace")
            for p in re.findall(r'"(/[^"\s]{0,120}\.(?:webp|png|jpg|jpeg|svg|gif))"', js_text):
                targets.add(p)
            # 顺带把 registry 源数组揪出来，确认上游还是那三个源
            src_arr = re.search(r'\["/skills-cdn/registry\.json"[^\]]*\]', js_text)
            if src_arr:
                log("上游 registry 源数组：%s" % src_arr.group(0)[:200])
        except Exception as e:
            log("主 JS 抓取失败：%s（继续，只要没改 JS 名字就不影响）" % e)

    # ---------- 3) 下载资源 ----------
    changed = []
    for p in sorted(targets):
        name = p.rsplit("/", 1)[-1]
        if not name or "?" in name:
            continue
        is_skill_img = p.startswith("/skills/") and "/assets/" not in p
        dest = os.path.join(UP_SKILLS if is_skill_img else UP_ASSETS, name)
        key = ("skills/" if is_skill_img else "") + name
        try:
            h, size = download(ORIGIN + p, dest)
            files[key] = {"sha": h, "size": size}
        except Exception as e:
            log("资源下载失败 %s：%s" % (p, e))

    # ---------- 4) registry 三源 ----------
    reg = None
    for u in REGISTRY_URLS:
        try:
            reg = fetch(u, timeout=90)
            log("registry 取自：%s（%d 字节）" % (u, len(reg)))
            break
        except Exception as e:
            log("registry 源失败 %s：%s" % (u, e))
    if reg is None:
        log("三个 registry 源全失败，本次不判断更新")
        return 1
    # 校验是合法 JSON，避免写入半个文件把站点搞坏
    try:
        reg_obj = json.loads(reg.decode("utf-8"))
        n_skills = len(reg_obj.get("skills") or [])
        log("registry 合法，技能数 %d" % n_skills)
    except Exception as e:
        log("registry 不是合法 JSON：%s" % e)
        return 1
    with open(os.path.join(UP, "registry_org.json"), "wb") as f:
        f.write(reg)
    files["registry_org.json"] = {"sha": sha(reg), "size": len(reg)}

    # ---------- 4b) 按技能 id 补预览图 ----------
    # 页面里的预览图是 skills/<id>.webp 动态拼出来的，HTML/JS 里搜不到字面量，只能按 id 取
    img_ok = 0
    img_fail = []
    for _it in (reg_obj.get("skills") or []):
        _sid = (_it.get("id") or "").strip()
        if not _sid:
            continue
        _key = "skills/%s.webp" % _sid
        try:
            _h, _size = download(ORIGIN + "/skills/%s.webp" % _sid,
                                 os.path.join(UP_SKILLS, "%s.webp" % _sid))
            files[_key] = {"sha": _h, "size": _size}
            img_ok += 1
        except Exception as e:
            img_fail.append(_sid)
    log("技能预览图：就绪 %d 张，缺失 %d 张%s" % (
        img_ok, len(img_fail), ("（" + ",".join(img_fail[:5]) + "…）") if img_fail else ""))

    # ---------- 5) 指纹对比 ----------
    old = load_state()
    old_files = old.get("files", {})
    added = [k for k in files if k not in old_files]
    removed = [k for k in old_files if k not in files]
    modified = [k for k in files if k in old_files and old_files[k]["sha"] != files[k]["sha"]]
    if not added and not removed and not modified:
        log("上游无更新（%d 个文件指纹一致）" % len(files))
        return 0

    log("检测到变化：新增 %d，变更 %d，消失 %d" % (len(added), len(modified), len(removed)))
    for k in added:
        log("   + %s" % k)
    for k in modified:
        log("   * %s" % k)
    for k in removed:
        log("   - %s" % k)

    # ---------- 6) 重建（先 staging，验证通过才上线） ----------
    if os.path.isdir(STAGING):
        shutil.rmtree(STAGING, ignore_errors=True)
    subprocess.run(["robocopy", SITE, STAGING, "/E", "/NFL", "/NDL", "/NJH", "/NJS", "/R:1", "/W:1"],
                   capture_output=True)

    env = dict(os.environ)
    env.update({
        "KC_SRC_HTML": os.path.join(UP, "index.html"),
        "KC_SRC_ASSETS": UP_ASSETS,
        "KC_SRC_REGISTRY": os.path.join(UP, "registry_org.json"),
        "KC_OUT": STAGING,
        "PYTHONIOENCODING": "utf-8",
    })
    r = subprocess.run([sys.executable, os.path.join(TOOLS, "build_site.py")],
                       capture_output=True, env=env)
    out = (r.stdout or b"").decode("utf-8", "replace")
    err = (r.stderr or b"").decode("utf-8", "replace")
    bad = 0
    m = re.search(r"异常项:\s*(\d+)", out)
    if m:
        bad = int(m.group(1))
    else:
        bad = 999
    if r.returncode != 0 or bad:
        log("重建后模板不匹配（异常项 %d），线上站点保持原样" % bad)
        for line in out.strip().splitlines()[-25:]:
            log("   | " + line)
        if err.strip():
            for line in err.strip().splitlines()[-10:]:
                log("   ! " + line)
        with open(REVIEW, "w", encoding="utf-8") as f:
            f.write("时间：%s\n上游有更新，但页面结构变了，改写规则没全部命中。\n\n变化文件：\n"
                    % datetime.now().strftime("%Y-%m-%d %H:%M:%S"))
            for k in added:
                f.write("  + %s\n" % k)
            for k in modified:
                f.write("  * %s\n" % k)
            f.write("\nbuild_site.py 报告：\n" + out + "\n" + err)
        return 2

    # 通过 → 回写 site
    subprocess.run(["robocopy", STAGING, SITE, "/E", "/NFL", "/NDL", "/NJH", "/NJS", "/R:1", "/W:1"],
                   capture_output=True)
    # skills 下的图片（页面里按绝对路径 /skills/xx.webp 取，需要落在 site\skills）
    sk_dst = os.path.join(SITE, "skills")
    os.makedirs(sk_dst, exist_ok=True)
    for k in [k for k in files if k.startswith("skills/")]:
        src = os.path.join(UP_SKILLS, k.split("/", 1)[1])
        if os.path.exists(src):
            shutil.copyfile(src, os.path.join(sk_dst, os.path.basename(src)))

    if os.path.exists(REVIEW):
        os.remove(REVIEW)
    new_state = {"checkedAt": datetime.now().strftime("%Y-%m-%d %H:%M:%S"), "files": files}
    with open(STATE, "w", encoding="utf-8") as f:
        json.dump(new_state, f, ensure_ascii=False, indent=1)
    log("同步完成，站点已更新（技能数 %d）。指纹已写入 upstream_state.json" % n_skills)
    return 0


if __name__ == "__main__":
    try:
        code = main()
    except Exception as e:
        import traceback
        log("异常退出：%s" % e)
        log(traceback.format_exc())
        code = 1
    sys.exit(code)
