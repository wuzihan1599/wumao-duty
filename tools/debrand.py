# -*- coding: utf-8 -*-
"""站点去第三方化：把页面上所有指向上游作者/仓库的文案与链接，换成赵财猫值班自己的。

在 build_site.py 末尾调用 run(SITE)。每次同步上游后都会再跑一遍，保证不会被改回去。
"""
import glob
import os
import re
import shutil
import subprocess
import tempfile

REPO = "https://github.com/wuzihan1599/wumao-duty"
SITE_URL = "https://wuzihan1599.github.io/wumao-duty"
BRAND = "赵财猫值班"

# i18n 键 -> (中文, 英文)；值里含中文就用中文版，否则英文版
I18N = {
    "hero.mirrorLabel": ("镜像源", "Mirror"),
    "hero.mirrorVal": ("赵财猫值班 · GitHub", "Zhaocaimao Duty · GitHub"),
    "hero.repoBtn": ("技能投稿（GitHub）→", "Submit Skill (GitHub) →"),
    "hero.sub": ("在赵财猫值班里粘贴技能码即可安装：完全免费、离线沙箱运行、渲染你自己的桌面胖橘。",
                 "Copy a skill code and paste it in Zhaocaimao Duty under Interact → + Add Skill. Free, offline sandboxed, renders your own desktop cat."),
    "banner.desc": ("输密码自动暂停计数 · 绝不记录按键内容 · 主源异常自动切换备用镜像",
                    "Auto-pauses on passwords · Zero keylogging · Automatic fallback to a backup mirror"),
    "empty.text": ("没有找到匹配的技能，欢迎到「技能投稿」通过 GitHub 提交你的技能~",
                   "No matching skills found. Submit your skill via GitHub!"),
    "footer.note": ("本站为赵财猫值班唯一官方站点 · 版权所有", "Official site of Zhaocaimao Duty only"),
    "guide.sub": ("不用手动翻文档——复制指令发给 Cursor / Claude / Codex / DeepSeek / 豆包，AI 会按安全沙箱规范写好源码、跑通自检，并帮你在 GitHub 提 PR 或 Issue 完成投稿。",
                  "No manual boilerplate—paste this prompt into Cursor, Claude, Codex, DeepSeek, or Doubao. Your AI builds a sandboxed offline skill, passes the security audit, and opens a PR/Issue on GitHub."),
    "guide.c3Title": ("4. 投稿自检流程与上架发布", "4. Self-check & publishing"),
    "howto.title": ("如何在赵财猫值班中安装技能", "How to Install Skills in Zhaocaimao Duty"),
    "howto.s1": ("确认桌面上的 <strong>赵财猫值班</strong> 已在运行（右键小猫 → 检查更新，保持最新版）。",
                 "Make sure <strong>Zhaocaimao Duty</strong> is running (right-click the cat → Check Update to stay current)."),
    "howto.dlBtn": ("下载最新版赵财猫值班 ↗", "Download latest Zhaocaimao Duty ↗"),
    "howto.s4": ("粘贴技能码并点击安装，客户端自动校验 SHA-256 后立即启用！",
                 "Paste the skill code and click Install. The client verifies SHA-256 and enables it right away!"),
    "rules.step3": ("在本站 GitHub 仓库提交 PR / Issue，附上功能说明、效果截图及所申请权限的用途说明。",
                    "Submit a PR or Issue on <strong>GitHub</strong> with a short description, screenshots, and why each permission is needed."),
    "rules.step1": ("参考本站已有技能包的 manifest 与目录结构，严格对齐格式规范。",
                    "Follow the manifest format and folder structure of existing skills on this plaza."),
    "badgeOfficial": ("原创技能", "Original"),
    "badgeCommunity": ("用户投稿", "Community"),
    "rules.step4": ("维护者复审合入后自动生成 SHA-256 并上架本站技能广场，一键即可安装。",
                    "Once merged, SHA-256 hashes are generated and the skill goes live on this plaza for 1-click install."),
    "submit.st1Sub": ("GitHub 仓库提 PR 或 Issue 均可", "PR or Issue on GitHub"),
    "submit.st3Sub": ("合入后自动上架技能广场，署名显示你自己", "Goes live on the plaza under your own name"),
    "submit.chCnb": ("🐙 GitHub（提 PR）", "🐙 GitHub (PR)"),
    "submit.chGithub": ("🐙 GitHub（提 Issue）", "🐙 GitHub (Issue)"),
    "submit.linkCnbPr": ("GitHub 提 PR ↗", "GitHub PR ↗"),
    "submit.linkCnbIssue": ("GitHub 提 Issue ↗", "GitHub Issue ↗"),
    "submit.blurbCnb": ("在本站 GitHub 仓库提 PR：AI 按规范生成 6 个静态文件并跑通校验，合并后自动上架技能广场。",
                        "Open a PR on our GitHub repo: AI builds the 6 static files, passes local audit, and it goes live here after merge."),
    "submit.blurbGithub": ("在本站 GitHub 仓库提 Issue：附上技能包与截图，维护者合入后同样自动上架。",
                           "Open an Issue on our GitHub repo with the pack and screenshots; it goes live here after review."),
    "support.pill": ("☕ 请赵财猫值班喝奶茶", "☕ SUPPORT ZHAOCAIMAO"),
    "support.qrSub": ("赵财猫值班的赞赏码", "Zhaocaimao Duty reward code"),
    "support.qrCaption": ("微信扫一扫赞赏", "Scan with WeChat to tip"),
    "support.desc": ("赵财猫值班完全免费。如果这只桌面胖橘陪你写代码、看店、剪视频时带来过好心情，可以微信扫一扫请我喝杯奶茶，帮胖橘续上更新动力！",
                     "Zhaocaimao Duty is free. If this little orange cat brightened your coding, working, or streaming day, buying me a coffee helps fuel new features and late-night updates!"),
}

# JS 里的长文案：正则 -> 替换
JS_PATTERNS = [
    # 中文投稿 prompt 开头
    (r"请帮我为开源桌宠 KuroCat 开发并投稿一个桌面技能（[^）]*）。",
     "请帮我为桌宠「赵财猫值班」开发并投稿一个桌面技能（100% 纯本地离线沙箱运行，合并后自动生成技能码上架技能广场）。"),
    # 英文投稿 prompt 开头
    (r"You are an expert desktop-pet skill developer for KuroCat[^\n]*?\.\s*Submission channel:",
     "You are an expert desktop-pet skill developer for Zhaocaimao Duty. Submission channel:"),
    # 渠道三元表达式
    (r'\$\{[A-Za-z]\?"腾讯云 CNB[^}]*\}',
     "GitHub 仓库：%s（PR：%s/pulls 或 Issue：%s/issues）" % (REPO, REPO, REPO)),
    (r'\$\{[A-Za-z]\?"Tencent CNB[^}]*\}',
     "GitHub repo: %s (PRs: %s/pulls or Issues: %s/issues)" % (REPO, REPO, REPO)),
    # 英文投稿 prompt 首句（只动句内字面量，绝不跨过模板字符串的反引号）
    # 注意：这里不能用 [^\n]{0,80} 这种宽匹配，会把模板字符串的开头反引号一起吃掉，整包 JS 直接语法报错。
    # 英文投稿 prompt 中重复的许可字样
    (r"\(MIT license, 100% offline sandbox\)", "(100% offline sandbox)"),
    # 三步里的示例与打包脚本
    (r"先查看仓库里的官方示例[^；]*；", "先看本站已上架技能的 manifest 格式与文件结构，严格对齐协议；"),
    (r"Inspect the official sample skill under[^;]*;", "Inspect the manifest format of existing skills on this plaza;"),
    (r"在仓库根目录运行[^，]*，然后帮我整理", "自检：页面不得发起任何网络请求、不得用 eval/new Function，然后帮我整理"),
    (r"run `node scripts/build-skills\.mjs --check`[^,]*,",
     "make sure the page never issues any network request and never uses eval/new Function,"),
    # 技能详情里的三源地址清单
    (r'<ul class="perm-list">\s*<li><strong>1\. Official CDN</strong>[\s\S]*?</ul>',
     '<ul class="perm-list"><li><strong>下载源</strong>: <code>%s/docs/%s</code></li></ul>' % (REPO, "${z0(n.packFile)}")),
    # 兜底 registry 的仓库字段
    (r'repoUrl:"https://github\.com/qianyiai/KuroCat-Skills"', 'repoUrl:"%s"' % REPO),
    (r'cnbMirrorUrl:"https://cnb\.cool/kurocat/KuroCat-Skills"', 'cnbMirrorUrl:"%s"' % REPO),
    (r'https://github\.com/qianyiai/KuroCat-Skills/tree/main/skills/', REPO + "/tree/main/skills/"),
    # 参考站点判定（原站域名 -> 自己域名）
    (r'"www\.kurocat\.org"', '"www.wuzihan1599.github.io"'),
    (r'"kurocat\.org"', '"wuzihan1599.github.io"'),
    (r'"www\.qianyi\.one"', '"www.wumao.vip.cpolar.cn"'),
    (r'"qianyi\.one"', '"wumao.vip.cpolar.cn"'),
    # 新版 bundle 里写死的插图名（站上没有这些文件，换成我们实际有的）
    (r"/skills/kurocat-classic-black\.webp", "/assets/mascot.png"),
    (r"/assets/kurocat-icon\.png", "assets/brand-icon.png"),
    # registry 三源里的镜像仓（第 3 个源指向上游镜像，换成我们站内的 registry.json）
    (r"https://cnb\.cool/kurocat/KuroCat/-/git/raw/skills-mirror/dist/registry\.json",
     "./registry.json"),
    # 残留的裸域名（新版 bundle 把投稿 prompt 里的 dev 调试地址写成了不带引号的长串）
    (r'https://kurocat\.org/skills/dev/?', REPO + "/"),
    (r'kurocat\.org/skills/dev/?', "wuzihan1599.github.io/wumao-duty/"),
    (r'kurocat\.org', "wuzihan1599.github.io"),
    # 英文 prompt 第 3 步
    (r"Run `node scripts/build-skills\.mjs --check`[^,]*,",
     "make sure the page issues no network requests and never uses eval/new Function,"),
]

# 不可见的技术标识，保留原样（控制台日志前缀、着色器注释）
INVISIBLE = ("[KuroCat", "KuroCat-3D]", "KuroCat Piano]", "KuroCat body+head",
             "KuroCat app icon", "KuroCat's subtle")


HTML_LITERALS = [
    ("KUROCAT SKILLS · AI 一键开发投稿", "ZHAOCAIMAO SKILLS · AI 一键开发投稿"),
    ("(Mirrors kurocat.org/skins/ AI prompt glass UI)", "(Mirrors our own AI prompt glass UI)"),
    ("(Mirrored from kurocat.org & /skins/)", "(Mirrored from our own plaza)"),
    ("Matches kurocat.org/skins/ design language", "Matches our own plaza design language"),
    ("合入后自动 SHA-256 签名上架三源镜像", "合入后自动上架技能广场，署名显示你自己"),
    ("通过 GitHub 或腾讯云 CNB 提交你的开源技能~", "通过 GitHub 提交你的开源技能~"),
    ("技能投稿（GitHub / 腾讯云）→", "技能投稿（GitHub）→"),
    ("腾讯云 CNB 提 PR", "GitHub 提 PR"),
    ("CNB 提 Issue", "GitHub 提 Issue"),
    ("腾讯云 CNB（国内直连）", "GitHub（提 PR）"),
    ("GitHub（国际主仓）", "GitHub（提 Issue）"),
    ("腾讯云 CNB", "GitHub"),
]

# 可见文案里的品牌词，先长后短（避免拆坏专有名）
BRAND_WORDS = [
    # 整条仓库 URL 必须先换，否则会被下面的 KuroCat-Skills 规则拆成 qianyiai/wumao-duty 这种半截
    ("https://cnb.cool/kurocat/KuroCat-Skills", REPO),
    ("https://github.com/qianyiai/KuroCat-Skills", REPO),
    ("cnb.cool/kurocat/KuroCat-Skills", "github.com/wuzihan1599/wumao-duty"),
    ("github.com/qianyiai/KuroCat-Skills", "github.com/wuzihan1599/wumao-duty"),
    # <code> 里只写了 owner/repo，没有域名前缀，也要在拆 KuroCat-Skills 之前换掉
    ("qianyiai/KuroCat-Skills", "wuzihan1599/wumao-duty"),
    ("kurocat/KuroCat-Skills", "wuzihan1599/wumao-duty"),
    ("cnb.cool/kurocat/wumao-duty", "github.com/wuzihan1599/wumao-duty"),
    ("github.com/qianyiai/wumao-duty", "github.com/wuzihan1599/wumao-duty"),
    ("kurocat/wumao-duty", "wuzihan1599/wumao-duty"),
    ("qianyiai/wumao-duty", "wuzihan1599/wumao-duty"),
    ("腾讯云 CNB（国内免梯子直连）", "GitHub（免登录可直连）"),
    ("腾讯云 CNB（国内直连）", "GitHub"),
    ("腾讯云 CNB", "GitHub"),
    ("Tencent CNB", "GitHub"),
    ("KuroCat Café", "赵财猫值班咖啡"),
    ("KuroCat 3D Cat Café Barista", "赵财猫值班 3D 咖啡师"),
    ("Classic 3D KuroCat", "经典 3D 胖橘"),
    ("KuroCat v", "本客户端 v"),
    ("KuroCat-Skills", "wumao-duty"),
    ("KuroCat", BRAND),
    ("（@谦一.赵财猫值班）", ""),
    ("@谦一.赵财猫值班", ""),
    ("已复制官方抖音号", "已复制抖音号"),
]


def _rebrand_text(s):
    """替换可见品牌词，同时保护控制台日志前缀等不可见标识。"""
    saved = {}
    for i, pat in enumerate(INVISIBLE):
        if pat in s:
            key = "\x01%d\x02" % i
            saved[key] = pat
            s = s.replace(pat, key)
    n = 0
    for old, new in BRAND_WORDS:
        n += s.count(old)
        s = s.replace(old, new)
    for key, pat in saved.items():
        s = s.replace(key, pat)
    return s, n



def _cjk(s):
    return any("\u4e00" <= ch <= "\u9fff" for ch in s)


def run(site):
    report = []
    js_files = glob.glob(os.path.join(site, "assets", "*.js"))
    js_hit = 0
    for path in js_files:
        js = open(path, encoding="utf-8").read()

        # 1) i18n 值替换（按是否含中文选语种）
        def fix(m):
            nonlocal js_hit
            key, val = m.group(1), m.group(2)
            if key not in I18N:
                return m.group(0)
            zh, en = I18N[key]
            new = zh if _cjk(val) else en
            js_hit += 1
            return '"%s":"%s"' % (key, new)

        js = re.sub(r'"([\w.]+)":"((?:[^"\\]|\\.)*)"', fix, js)
        # 压缩后的对象字面量里键名可能不加引号
        for key, (zh, en) in I18N.items():
            pat = r'(?<![\w"])%s:"((?:[^"\\]|\\.)*)"' % re.escape(key)

            def fix2(m, zh=zh, en=en, key=key):
                nonlocal js_hit
                new = zh if _cjk(m.group(1)) else en
                if m.group(1) == new:
                    return m.group(0)
                js_hit += 1
                return '%s:"%s"' % (key, new)

            js = re.sub(pat, fix2, js)

        # 2) 长文案正则替换
        for pat, new in JS_PATTERNS:
            js, n = re.subn(pat, lambda _m, s=new: s, js)
            report.append(("js:" + pat[:22], n, n, "OK" if n else "SKIP"))

        # 2b) 联机技能图：上游写死 /skills/kurocat-<id>-preview.webp，站内是 /skills/previews/<id>.webp
        js, n_pv = re.subn(r"/skills/kurocat-([a-z0-9]+(?:-[a-z0-9]+)*)-preview\.webp",
                           lambda m: "/skills/previews/%s.webp" % m.group(1), js)
        report.append(("js: coop previews", n_pv, n_pv, "OK" if n_pv else "SKIP"))

        # 3) 兜底 registry 里的作者署名
        js, n_author = re.subn(r'author:"[^"]*",license:"MIT"', 'author:"%s",license:"MIT"' % BRAND, js)
        report.append(("js: fallback author", n_author, n_author, "OK"))

        # 4) 可见文案里的品牌词整体替换（控制台日志/着色器注释这些不可见标识保持原样）
        js, n_brand = _rebrand_text(js)
        report.append(("js: brand words", n_brand, n_brand, "OK"))

        # 4a) 品牌词换完后，再把剩下的小写标识统一掉（localStorage 键 kurocat_*、来源标签 kurocat-skins/home/client）。
        #     必须放在品牌词之后：先让上面的整条 URL 规则命中，否则 https://cnb.cool/kurocat/... 会被拆坏成半截。
        js, n_low = re.subn(r"kurocat", "zhaocaimao", js)
        report.append(("js: lowercase brand", n_low, n_low, "OK" if n_low else "SKIP"))

        # 4b) 卡片上的「源码」链接：上游仓库并不存在对应的 skills 目录，统一指到我们自己的仓库
        js, n_src = re.subn(r'sourceUrl:"https?://(?:github\.com|cnb\.cool)/[^"]*"',
                            'sourceUrl:"%s"' % REPO, js)
        report.append(("js: sourceUrl", n_src, n_src, "OK" if n_src else "SKIP"))

        # 4c) 技能包下载地址：github.com/<repo>/docs/... 不是可下载的原始文件，换成自己的站点
        js, n_pack = re.subn(r'https://github\.com/wuzihan1599/wumao-duty/docs/',
                             SITE_URL + '/', js)
        report.append(("js: pack url", n_pack, n_pack, "OK" if n_pack else "SKIP"))

        open(path, "w", encoding="utf-8", newline="\n").write(js)
    report.append(("js: i18n values", js_hit, js_hit, "OK" if js_hit else "!! CHECK"))

    # 4) HTML 里的静态文案
    index = os.path.join(site, "index.html")
    html = open(index, encoding="utf-8").read()
    for old, new in HTML_LITERALS:
        n = html.count(old)
        if n:
            html = html.replace(old, new)
            report.append(("html:" + old[:14], n, n, "OK"))
    html, n_html_brand = _rebrand_text(html)
    report.append(("html: brand words", n_html_brand, n_html_brand, "OK" if n_html_brand else "SKIP"))
    # 投稿规范第 1 步：去掉 data-i18n-html 后整段换成自己的说法
    html, _n_s1 = re.subn(
        r'<li data-i18n-html="rules\.step1">.*?</li>',
        "<li>参考本站已有技能包的 manifest 与目录结构，严格对齐格式规范。</li>",
        html, flags=re.S)
    report.append(("html: rules.step1", _n_s1, _n_s1, "OK" if _n_s1 else "SKIP"))
    open(index, "w", encoding="utf-8", newline="\n").write(html)

    # 5) 技能数据（registry）里的介绍文案同样清一遍
    reg = os.path.join(site, "registry.json")
    if os.path.exists(reg):
        txt = open(reg, encoding="utf-8").read()
        txt, n_reg = _rebrand_text(txt)
        txt, n_src_reg = re.subn(r'"sourceUrl"\s*:\s*"https?://github\.com/[^"]*"',
                                 '"sourceUrl": "%s"' % REPO, txt)
        txt, n_cnb_reg = re.subn(r'"sourceUrl"\s*:\s*"https?://cnb\.cool/[^"]*"',
                                 '"sourceUrl": "%s"' % REPO, txt)
        txt, n_empty_src = re.subn(r'"sourceUrl"\s*:\s*""',
                                   '"sourceUrl": "%s"' % REPO, txt)
        n_src_reg += n_cnb_reg + n_empty_src
        report.append(("registry: sourceUrl", n_src_reg, n_src_reg, "OK" if n_src_reg else "SKIP"))
        if n_reg or n_src_reg:
            open(reg, "w", encoding="utf-8", newline="\n").write(txt)
        report.append(("registry: brand words", n_reg, n_reg, "OK" if n_reg else "SKIP"))

    # 6) JS 语法自检：任何替换把打包好的 JS 弄坏，这里立刻报出来（坏一次整站按钮全死）
    node = os.environ.get("KC_NODE") or shutil.which("node")
    if node and js_files:
        tmp = os.path.join(tempfile.gettempdir(), "debrand_check.mjs")
        shutil.copyfile(js_files[0], tmp)
        r = subprocess.run([node, "--check", tmp], capture_output=True, text=True)
        ok = r.returncode == 0
        report.append(("js: syntax check", 0 if ok else 1, 0, "OK" if ok else "!! CHECK"))
        if not ok:
            print(r.stderr[:600])
    else:
        report.append(("js: syntax check", 0, 0, "SKIP(node 未找到)"))

    # 7) 残留体检（忽略控制台日志前缀、着色器注释这些用户看不到的技术标识）
    def visible(s):
        for pat in INVISIBLE:
            s = s.replace(pat, "")
        return s

    leftovers = {}
    js_all = "".join(open(p, encoding="utf-8").read() for p in js_files)
    for name in ["腾讯云 CNB", "CNB", "cnb.cool", "qianyiai", "kurocat.org", "KuroCat", "三源", "KuroCat-Skills"]:
        c = visible(html).count(name) + visible(js_all).count(name)
        if c:
            leftovers[name] = c
    report.append(("leftover", len(leftovers), 0, "OK" if not leftovers else "!! CHECK"))
    if leftovers:
        print("残留关键词:", leftovers)
        for name in leftovers:
            for p in js_files:
                s = open(p, encoding="utf-8").read()
                i = s.find(name)
                if i >= 0:
                    print("  ", name, "->", s[max(0, i - 70):i + 70].replace("\n", " "))
                    break
            if html.find(name) >= 0:
                i = html.find(name)
                print("  ", name, "-> [html]", html[max(0, i - 70):i + 70].replace("\n", " "))
    return report
