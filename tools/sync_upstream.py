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
# 技能包在 CNB 的 dist/ 下（站点的 /packs/ 是 404，包只存在仓库里）
PACK_BASE = "https://cnb.cool/kurocat/KuroCat-Skills/-/git/raw/main/dist/"

REPO_DIR = r"D:\wumao-duty"
DOCS_DIR = os.path.join(REPO_DIR, "docs")
GIT = r"D:\dev\Git\cmd\git.exe"
GIT_NAME = "wuzihan1599"
GIT_EMAIL = "wuzihan1599@users.noreply.github.com"

# 站内不允许出现的上游痕迹（大小写不敏感；KuroSkill 这类客户端 API 不在其中）
FORBIDDEN = ("kurocat", "qianyiai", "cnb.cool", "谦一")
# 唯一豁免：皮肤包（.kcskin）schema 里的 kind 魔术串。它是文件格式标识，不是对外文案，
# 客户端导入时按它校验；改掉会让用户已下载的皮肤包全部导不进来，所以只在扫描时抹掉再查。
INTERNAL_IDS = ("kurocat_skin_package",)
TEXT_EXT = (".html", ".js", ".css", ".json", ".md", ".txt", ".svg", ".webmanifest")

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


def download(url, dest, expect_min=0):
    data = fetch(url)
    if expect_min and len(data) < expect_min:
        raise ValueError("内容过小（%d 字节）" % len(data))
    # 有些新技能还没有专属配图，站上直接回 SPA 的 index.html（200 但其实是网页），
    # 存成 .webp 会变成一张打不开的假图，还会把上游品牌词带进站里
    head = data[:400].lstrip().lower()
    if head.startswith(b"<!doctype html") or head.startswith(b"<html"):
        raise ValueError("返回的是 HTML 页面，不是图片")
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


def sweep(site, limit=12):
    """全站文本扫描：还有没有上游词。返回 [(相对路径, 词, 片段)]。"""
    hits = []
    for root, _dirs, names in os.walk(site):
        for n in names:
            if not n.lower().endswith(TEXT_EXT):
                continue
            p = os.path.join(root, n)
            try:
                if os.path.getsize(p) > 8 * 1024 * 1024:
                    continue
                t = open(p, encoding="utf-8", errors="replace").read().lower()
            except Exception:
                continue
            for _x in INTERNAL_IDS:
                t = t.replace(_x, "")
            for w in FORBIDDEN:
                i = t.find(w.lower())
                if i >= 0:
                    snip = t[max(0, i - 40):i + 60].replace("\n", " ")
                    # console.warn("[kurocat] …") 这类只在开发者控制台出现，用户看不到，放过
                    if "console." in snip.lower():
                        continue
                    hits.append((os.path.relpath(p, site), w, snip))
                    break
            if len(hits) >= limit:
                return hits
    return hits


def git(*args, timeout=300):
    r = subprocess.run([GIT] + list(args), cwd=REPO_DIR, capture_output=True, timeout=timeout)
    return r.returncode, (r.stdout or b"").decode("utf-8", "replace"), (r.stderr or b"").decode("utf-8", "replace")


def _purge_orphan_packs():
    """site/packs 里 registry 已不再引用的旧版本包：robocopy /E 不会删，这里补一刀。"""
    reg = os.path.join(SITE, "registry.json")
    pk = os.path.join(SITE, "packs")
    if not (os.path.exists(reg) and os.path.isdir(pk)):
        return 0
    try:
        doc = json.load(open(reg, encoding="utf-8"))
    except Exception:
        return 0
    ref = {(s.get("packFile") or "").replace("/", os.sep) for s in (doc.get("skills") or [])}
    n = 0
    for name in os.listdir(pk):
        if os.path.join("packs", name) in ref:
            continue
        try:
            os.remove(os.path.join(pk, name))
            n += 1
        except OSError:
            pass
    if n:
        log("清掉 registry 不再引用的旧包 %d 个" % n)
    return n


def _check_latest():
    """发布前校验版本清单：latest.json 里声明的 size 必须和 install/ 里的实际文件对得上。

    站点源（site）和发布目录（docs）是两份，历史上出现过 site 里留着旧安装包、
    同步时 robocopy /MIR 把 docs 里正确的新包覆盖成旧包的情况；这条守卫拦住它。
    """
    lp = os.path.join(SITE, "latest.json")
    if not os.path.exists(lp):
        log("latest.json 不存在，跳过版本清单校验")
        return True
    try:
        doc = json.load(open(lp, encoding="utf-8"))
    except Exception:
        log("latest.json 不是合法 JSON，跳过版本清单校验")
        return True
    bad = []
    for a in doc.get("assets") or []:
        n = a.get("name") or ""
        p = os.path.join(SITE, "install", n)
        if not n:
            continue
        if not os.path.exists(p):
            bad.append("%s 文件不存在" % n)
        elif a.get("size") and int(a["size"]) != os.path.getsize(p):
            bad.append("%s 清单 size=%s，实际 %s" % (n, a["size"], os.path.getsize(p)))
    if bad:
        log("版本清单校验失败：" + "；".join(bad))
        return False
    log("版本清单校验通过：%s" % ", ".join("%s %s 字节" % (a.get("name"), a.get("size"))
                                          for a in (doc.get("assets") or [])))
    return True


def publish(msg):
    """把 site 同步进仓库 docs、修相对路径、提交并推送到 GitHub Pages。"""
    r = subprocess.run(["robocopy", SITE, DOCS_DIR, "/MIR", "/NFL", "/NDL", "/NJH", "/NJS", "/R:1", "/W:1"],
                       capture_output=True)
    if r.returncode > 7:
        log("robocopy 到 docs 失败（码 %d）" % r.returncode)
        return False
    pr = subprocess.run([sys.executable, os.path.join(TOOLS, "patch_docs.py"), DOCS_DIR],
                        capture_output=True)
    if pr.returncode != 0:
        log("docs 相对路径修补异常：%s" % (pr.stderr or b"").decode("utf-8", "replace")[:300])
        return False
    log("docs 相对路径修补完成")
    # 工具脚本也一起入库，保证下次同步用的是同一套规则
    for f in ("build_site.py", "debrand.py", "debrand_packs.py", "sync_upstream.py", "patch_docs.py",
              "render_previews.py", "make_cards.py", "mount_orange_cat.py", "fix_internal_ids.py"):
        src = os.path.join(TOOLS, f)
        if os.path.exists(src):
            shutil.copyfile(src, os.path.join(REPO_DIR, "tools", f))
    git("add", "-A")
    git("add", "-f", "docs/packs", "docs/skills", "docs/install")
    code, out, err = git("-c", "user.name=" + GIT_NAME, "-c", "user.email=" + GIT_EMAIL,
                         "commit", "-m", msg)
    if code != 0 and "nothing to commit" not in (out + err):
        log("git commit 失败：%s" % (out + err).strip()[:400])
        return False
    code, out, err = git("push", timeout=600)
    if code != 0:
        log("git push 失败：%s" % (out + err).strip()[:400])
        return False
    log("已推送到 GitHub，Pages 约 1 分钟内更新")
    return True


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
        # JS 里动态拼的模板路径（如 /skills/${encodeURIComponent(n.id)}.webp）不是真实文件，
        # 抓下来会得到一张"兜底图"，之前就是它把 52 张卡面全盖成了同一张
        if "${" in p or "encodeURIComponent" in p or "%24%7B" in p.lower():
            continue
        is_skill_img = p.startswith("/skills/") and "/assets/" not in p
        if p.startswith("/skills/assets/"):
            # 页面里 3D 悬浮猫的眼睛分层贴图，必须落到 skills/assets/ 下才有人用
            dest = os.path.join(UP_ASSETS, name)
            key = "skills/assets/" + name
        else:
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

    # ---------- 4b) 技能小预览图 skills/previews/<id>.webp（卡面用这张，比大图轻） ----------
    pv_ok = pv_fail = 0
    UP_PV = os.path.join(UP, 'previews')
    os.makedirs(UP_PV, exist_ok=True)
    for _it in (reg_obj.get('skills') or []):
        _sid = (_it.get('id') or '').strip()
        if not _sid:
            continue
        # unlisted 是上游的隐藏测试条目，build 会整条剔除，图片不用抓（省一半以上的抓取时间）
        if _it.get('unlisted'):
            continue
        try:
            _h, _size = download(ORIGIN + '/skills/previews/%s.webp' % _sid,
                                 os.path.join(UP_PV, '%s.webp' % _sid), expect_min=1000)
            files['skills/previews/%s.webp' % _sid] = {'sha': _h, 'size': _size}
            pv_ok += 1
            continue
        except Exception:
            pass
        # 联机系列的新技能只有 /skills/kurocat-<id>-preview.webp，拿来当小图用
        _hard = os.path.join(UP_SKILLS, 'kurocat-%s-preview.webp' % _sid)
        if not os.path.exists(_hard) or os.path.getsize(_hard) < 1000:
            try:
                download(ORIGIN + '/skills/kurocat-%s-preview.webp' % _sid, _hard, expect_min=1000)
            except Exception:
                pass
        if os.path.exists(_hard) and os.path.getsize(_hard) > 1000:
            shutil.copyfile(_hard, os.path.join(UP_PV, '%s.webp' % _sid))
            _b = open(os.path.join(UP_PV, '%s.webp' % _sid), 'rb').read()
            files['skills/previews/%s.webp' % _sid] = {'sha': sha(_b), 'size': len(_b)}
            pv_ok += 1
        else:
            pv_fail += 1
    log('技能小预览图：就绪 %d 张，缺失 %d 张' % (pv_ok, pv_fail))

    # ---------- 4c) 技能大图（详情弹窗用） ----------
    # 上游这一版把 /skills/<id>.webp 撤了，只留 /skills/previews/<id>.webp，
    # 所以大图直接拿预览图顶：先按老路径试一次，失败就从 previews 目录复制一份。
    img_ok = 0
    img_fail = []
    for _it in (reg_obj.get('skills') or []):
        _sid = (_it.get('id') or '').strip()
        if not _sid:
            continue
        if _it.get('unlisted'):
            continue
        _key = 'skills/%s.webp' % _sid
        _dst = os.path.join(UP_SKILLS, '%s.webp' % _sid)
        # 上游部分技能（联机系列）只给 /skills/kurocat-<id>-preview.webp 这种硬编码名
        _hard = os.path.join(UP_SKILLS, 'kurocat-%s-preview.webp' % _sid)
        if not os.path.exists(_hard) or os.path.getsize(_hard) < 1000:
            try:
                download(ORIGIN + '/skills/kurocat-%s-preview.webp' % _sid, _hard, expect_min=1000)
            except Exception:
                pass
        if os.path.exists(_hard) and os.path.getsize(_hard) > 1000:
            shutil.copyfile(_hard, _dst)
            files[_key] = {'sha': sha(open(_dst, 'rb').read()), 'size': os.path.getsize(_dst)}
            img_ok += 1
            continue
        try:
            _h, _size = download(ORIGIN + '/skills/%s.webp' % _sid, _dst)
            files[_key] = {'sha': _h, 'size': _size}
            img_ok += 1
            continue
        except Exception:
            pass
        _pv = os.path.join(UP_PV, '%s.webp' % _sid)
        if os.path.exists(_pv) and os.path.getsize(_pv) > 1000:
            shutil.copyfile(_pv, _dst)
            files[_key] = {'sha': sha(open(_dst, 'rb').read()), 'size': os.path.getsize(_dst)}
            img_ok += 1
        else:
            img_fail.append(_sid)
    log('技能大图：就绪 %d 张，缺失 %d 张%s' % (
        img_ok, len(img_fail), ('（' + ','.join(img_fail[:5]) + '…）') if img_fail else ''))

    # ---------- 4d) 技能包（客户端安装用，站点必须自己托管） ----------
    UP_PACKS = os.path.join(UP, "packs")
    os.makedirs(UP_PACKS, exist_ok=True)
    pk_ok = pk_new = pk_fail = 0
    fail_ids = []
    for _it in (reg_obj.get("skills") or []):
        _pf = (_it.get("packFile") or "").strip()
        if not _pf:
            continue
        if _it.get("unlisted"):
            continue
        _want = _it.get("packSha256")
        _dest = os.path.join(UP, _pf.replace("/", os.sep))
        _need = True
        if os.path.exists(_dest):
            if not _want or sha(open(_dest, "rb").read()) == _want:
                _need = False
        if _need:
            try:
                _h, _size = download(PACK_BASE + _pf, _dest)
                if _want and _h != _want:
                    log("技能包哈希不符，跳过 %s" % _pf)
                    pk_fail += 1
                    fail_ids.append(_it.get("id"))
                    # 下下来的字节和 registry 声明的 sha 不一致：不能留着，否则会被拷进站点当可用包
                    os.remove(_dest)
                    continue
                pk_new += 1
            except Exception as e:
                pk_fail += 1
                fail_ids.append(_it.get("id"))
                log("技能包下载失败 %s：%s" % (_pf, e))
                continue
        _h = sha(open(_dest, "rb").read())
        files[_pf] = {"sha": _h, "size": os.path.getsize(_dest)}
        pk_ok += 1
    log("技能包：就绪 %d（本次新下 %d），失败 %d%s" % (
        pk_ok, pk_new, pk_fail, ("（" + ",".join(str(x) for x in fail_ids[:5]) + "…）") if fail_ids else ""))

    # ---------- 5) 指纹对比 ----------
    old = load_state()
    old_files = old.get("files", {})
    added = [k for k in files if k not in old_files]
    removed = [k for k in old_files if k not in files]
    modified = [k for k in files if k in old_files and old_files[k]["sha"] != files[k]["sha"]]
    if not added and not removed and not modified:
        log("上游无更新（%d 个文件指纹一致）" % len(files))
        # 上游没动，但我们自己的改写规则可能变了（比如新增了要删的合作推广条），
        # KC_FORCE_REBUILD=1 时照常重建并按同一套闸门发布
        if os.environ.get("KC_FORCE_REBUILD") != "1":
            return 0
        log("KC_FORCE_REBUILD=1：上游无变化，仍按当前规则重建并发布")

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
    # ---------- 6b) 把新的小预览图、技能包放进 staging（build 只处理页面，不管这两类） ----------
    st_sk = os.path.join(STAGING, "skills")
    os.makedirs(st_sk, exist_ok=True)
    _cp = 0
    _reg_ids = {s.get("id") for s in (reg_obj.get("skills") or [])}
    for k in files:
        if k.startswith("skills/") and k.count("/") == 1:  # skills/<id>.webp 大图
            _sid = os.path.splitext(os.path.basename(k))[0]
            # 上游 unlisted 测试条目（不在 registry 里）不进站
            if _sid not in _reg_ids:
                continue
            # 我们自己的卡面已经由 build 生成好了，别让上游图把它盖回去
            if os.path.exists(os.path.join(BASE, "_own", "shots", _sid + ".png")):
                continue
            src = os.path.join(UP_SKILLS, k.split("/", 1)[1])
            if os.path.exists(src):
                shutil.copyfile(src, os.path.join(st_sk, os.path.basename(src)))
                _cp += 1
        elif k.startswith("skills/assets/"):
            # 上游新版会把主 bundle 也镜像一份到 skills/assets/：那是 JS/CSS，
            # 里面带原始品牌词，而我们页面用的是 assets/ 下已改写的那份，别把这个原样拷进来
            _base = os.path.basename(k)
            if _base.endswith((".js", ".css", ".map")):
                continue
            src = os.path.join(UP_ASSETS, _base)
            if os.path.exists(src):
                dst = os.path.join(st_sk, "assets", os.path.basename(k))
                os.makedirs(os.path.dirname(dst), exist_ok=True)
                shutil.copyfile(src, dst)
                _cp += 1
        elif k.startswith("skills/previews/"):
            _sid = os.path.splitext(os.path.basename(k))[0]
            if _sid not in _reg_ids:
                continue
            # 卡片位是我们的竖版卡面，同样不覆盖
            if os.path.exists(os.path.join(BASE, "_own", "shots_p", _sid + ".png")):
                continue
            src = os.path.join(UP, "previews", os.path.basename(k))
            if os.path.exists(src):
                dst = os.path.join(st_sk, "previews", os.path.basename(k))
                os.makedirs(os.path.dirname(dst), exist_ok=True)
                shutil.copyfile(src, dst)
                _cp += 1
    st_pk = os.path.join(STAGING, "packs")
    os.makedirs(st_pk, exist_ok=True)
    for _it in (reg_obj.get("skills") or []):
        _pf = (_it.get("packFile") or "").strip()
        if not _pf or _pf not in files:  # 只有校验通过的包才进站点
            continue
        src = os.path.join(UP, _pf.replace("/", os.sep))
        if os.path.exists(src):
            dst = os.path.join(STAGING, _pf.replace("/", os.sep))
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            shutil.copyfile(src, dst)
    log("已把 %d 个图片资源与技能包放进 staging" % _cp)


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

    # ---------- 6c) 技能包去品牌化 + 重算哈希（包里的字样也要换成我们的） ----------
    dp = subprocess.run([sys.executable, os.path.join(TOOLS, "debrand_packs.py"), STAGING],
                        capture_output=True)
    dpo = (dp.stdout or b"").decode("utf-8", "replace").strip()
    log("技能包去品牌：" + " | ".join(dpo.splitlines()[-3:]))

    # ---------- 6c2) 上游命名的图片换成我们的（同步会把 kurocat-* 图重新拉回来） ----------
    oa = subprocess.run([sys.executable, os.path.join(TOOLS, "own_assets.py"), STAGING],
                        capture_output=True)
    log("自有图片资源：" + " | ".join((oa.stdout or b"").decode("utf-8", "replace").strip().splitlines()))

    # ---------- 6c1) 内部标识改名（皮肤子站的 localStorage 键不经过 build_site，这里补齐） ----------
    ii = subprocess.run([sys.executable, os.path.join(TOOLS, "fix_internal_ids.py"), STAGING],
                        capture_output=True)
    log("内部标识：" + (ii.stdout or b"").decode("utf-8", "replace").strip())

    # ---------- 6d) 硬闸：全站文本不许再有上游词 ----------
    left = sweep(STAGING)
    if left:
        log("仍有上游词残留 %d 处（前几处）：%s" % (len(left), left[:3]))
        with open(REVIEW, "w", encoding="utf-8") as f:
            f.write("时间：%s\n上游更新已重建，但站点里还查到上游词，未上线。\n\n" %
                    datetime.now().strftime("%Y-%m-%d %H:%M:%S"))
            for rel, w, snip in left:
                f.write("- %s :: %s :: %s\n" % (rel, w, snip))
        return 2
    log("残留体检：0 处上游词")

    # 通过 → 回写 site（用 /MIR：上游换 hash 文件名后，旧 bundle / 旧包必须一起删掉，
    #   /E 只合并不删除，会让带原品牌词的旧 bundle 一直留在站上被人直接访问）
    subprocess.run(["robocopy", STAGING, SITE, "/MIR", "/NFL", "/NDL", "/NJH", "/NJS", "/R:1", "/W:1"],
                   capture_output=True)
    # robocopy /MIR 之后理论上和 staging 一模一样，这里再对线上那份体检一次，防漏
    left_site = sweep(SITE)
    if left_site:
        log("site 合并后仍有上游词 %d 处（前几处）：%s" % (len(left_site), left_site[:3]))
        with open(REVIEW, "w", encoding="utf-8") as f:
            f.write("时间：%s\nsite 合并后残留上游词，未推送 GitHub。\n\n" %
                    datetime.now().strftime("%Y-%m-%d %H:%M:%S"))
            for rel, w, snip in left_site:
                f.write("- %s :: %s :: %s\n" % (rel, w, snip))
        return 2
    # robocopy /E 只合并不删除，所以 site 里比 staging 多出来的旧包要单独清（registry 已不再引用的）
    _purge_orphan_packs()

    if os.path.exists(REVIEW):
        os.remove(REVIEW)
    new_state = {"checkedAt": datetime.now().strftime("%Y-%m-%d %H:%M:%S"), "files": files}
    with open(STATE, "w", encoding="utf-8") as f:
        json.dump(new_state, f, ensure_ascii=False, indent=1)
    log("站点已更新（技能数 %d）" % n_skills)

    # ---------- 7) 推到 GitHub Pages（线上才是别人点开的那份） ----------
    if not _check_latest():
        with open(REVIEW, "w", encoding="utf-8") as f:
            f.write("时间：%s\n站点已更新，但版本清单 latest.json 与 install/ 实际文件不一致，未推送。\n"
                    "请把 install/ 与 latest.json 对齐后重跑。\n" %
                    datetime.now().strftime("%Y-%m-%d %H:%M:%S"))
        return 2
    if os.environ.get("KC_NO_PUBLISH") == "1":
        log("KC_NO_PUBLISH=1，跳过推送")
        return 0
    ok = publish("每日同步 %s：上游技能 %d 条，品牌已全量替换"
                 % (datetime.now().strftime("%Y-%m-%d"), n_skills))
    if not ok:
        with open(REVIEW, "w", encoding="utf-8") as f:
            f.write("时间：%s\n站点已更新，但推送到 GitHub 失败，请检查 git/SSH。\n" %
                    datetime.now().strftime("%Y-%m-%d %H:%M:%S"))
        return 1
    return 0


def probe_cpolar():
    """公网体检：本地 8080 + cpolar 固定域名。任何情况都只写日志，不影响同步退出码。"""
    pub = "https://wumao.vip.cpolar.cn"
    local_ok = False
    try:
        OPENER.open("http://127.0.0.1:8080/", timeout=8).read(1024)
        local_ok = True
    except Exception:
        local_ok = False
    if not local_ok:
        log("cpolar 体检：本地 8080 没在监听 → 公网站必定 502。要恢复请跑 D:\\五猫技能广场\\启动技能广场.ps1"
            "（这里不自动起，免得和你手上的活抢端口）")
        return
    code = 0
    try:
        r = OPENER.open("%s/?v=%d" % (pub, int(datetime.now().timestamp())), timeout=20)
        code = r.getcode()
        r.read(2048)
    except urllib.error.HTTPError as e:
        code = e.code
    except Exception as e:
        log("cpolar 体检：公网站连不上（%s）→ 服务端或隧道故障，通常稍后自愈；本次同步结果不受影响" % e)
        return
    if code == 200:
        try:
            with open(os.path.join(BASE, "公网地址.txt"), "w", encoding="utf-8") as f:
                f.write(pub)
        except Exception:
            pass
        log("cpolar 体检：公网站 200，可用")
    else:
        log("cpolar 体检：公网站 HTTP %s（多为 cpolar 服务端故障，等它自愈；本次同步结果不受影响）" % code)


if __name__ == "__main__":
    try:
        code = main()
    except Exception as e:
        import traceback
        log("异常退出：%s" % e)
        log(traceback.format_exc())
        code = 1
    try:
        probe_cpolar()
    except Exception:
        pass
    sys.exit(code)
