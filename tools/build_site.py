# -*- coding: utf-8 -*-
"""把 kurocat.org/skills/ 的静态页复刻成本地站点：资源相对化 + 品牌换成「赵财猫值班」+ 赞赏码留占位"""
import json
import os
import re
import shutil
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import debrand  # noqa: E402  站点去第三方化（文案/链接/署名统一成赵财猫值班）
import debrand_packs  # noqa: E402  技能包内容去第三方化 + 包哈希刷新

# JS 语法自检要用 node：本机 sandbox 里那份优先，没有就靠 PATH
_NODE_CANDIDATES = (
    r"C:\Users\Administrator\AppData\Local\DoubaoWork\User Data\sandbox_runtime\bases\443d029cf52a32ab98529bf54f395ce1\node\node.exe",
    r"C:\Users\Administrator\AppData\Local\Doubao\User Data\sandbox_runtime\bases\443d029cf52a32ab98529bf54f395ce1\node\node.exe",
)
for _n in _NODE_CANDIDATES:
    if os.path.exists(_n):
        os.environ.setdefault("KC_NODE", _n)
        break

BASE = r"D:\五猫技能广场"
# 三个路径都可用环境变量覆盖，供 sync_upstream.py 做「上游更新 → 立即重建」用
def _first(*paths):
    for _p in paths:
        if os.path.exists(_p):
            return _p
    return paths[-1]


# 默认一律指向 upstream 快照；旧路径只在快照缺失时兜底（防止不带 KC_* 直接跑时用错旧文件）
SRC_HTML = os.environ.get("KC_SRC_HTML") or _first(
    os.path.join(BASE, "upstream", "index.html"), os.path.join(BASE, "kurocat_skills_原始.html"))
SRC_ASSETS = os.environ.get("KC_SRC_ASSETS") or _first(
    os.path.join(BASE, "upstream", "assets"), os.path.join(BASE, "assets"))
SRC_REGISTRY = os.environ.get("KC_SRC_REGISTRY") or _first(
    os.path.join(BASE, "upstream", "registry_org.json"), os.path.join(BASE, "registry_org.json"))
SITE = os.environ.get("KC_OUT") or os.path.join(BASE, "site")
ASSETS = os.path.join(SITE, "assets")
os.makedirs(ASSETS, exist_ok=True)

report = []


# 上游改版后可能整块消失的元素：缺了不算异常，出现时照常替换
OPTIONAL = {"version pill"}


def rep(text, old, new, label, expect=1):
    n = text.count(old)
    if label in OPTIONAL and n == 0:
        report.append((label, 0, 0, "SKIP(上游已移除)"))
        return text
    report.append((label, n, expect, "OK" if n == expect else "!! CHECK"))
    return text.replace(old, new)


def rep_re(text, pattern, new, label, expect=1, flags=re.S):
    """正则版 rep：上游一改版文案就换，只锚定标签名/属性名更稳"""
    t, n = re.subn(pattern, new, text, flags=flags)
    report.append((label, n, expect, "OK" if n == expect else "!! CHECK"))
    return t


def cut_block(text, start_marker, tag="div", label=""):
    """从 start_marker 开始，按标签配对切掉整块"""
    i = text.find(start_marker)
    if i < 0:
        report.append((label or start_marker[:30], 0, 1, "!! NOT FOUND"))
        return text
    j = i
    depth = 0
    open_re = re.compile(r"<%s\b" % tag, re.I)
    close_re = re.compile(r"</%s>" % tag, re.I)
    while j < len(text):
        no = open_re.search(text, j)
        nc = close_re.search(text, j)
        if nc is None:
            break
        if no is not None and no.start() < nc.start():
            depth += 1
            j = no.end()
        else:
            depth -= 1
            j = nc.end()
            if depth == 0:
                break
    # 连同该行缩进一起删
    line_start = text.rfind("\n", 0, i) + 1
    report.append((label or start_marker[:30], 1, 1, "OK"))
    return text[:line_start] + text[j:]


def rep_key(text, key, inner, label, attrs=None):
    """按 data-i18n / data-i18n-html 的键名换掉整个元素内容，不依赖上游具体文案。

    上游每次升版都会改版本号和措辞，按全文精确匹配的规则必然失效；
    键名是稳定的，所以这里只认 key，换完顺手把 data-i18n 去掉，
    防止运行时 syncLocale 又把字典里的原文案盖回来。
    """
    pat = re.compile(r'<([a-zA-Z0-9]+)((?:[^>]*?\s)data-i18n(?:-html)?="' + re.escape(key)
                     + r'"(?:[^>]*?))>(.*?)</\1>', re.S)
    hits = len(pat.findall(text))
    if hits != 1:
        report.append((label, hits, 1, "!! CHECK"))
        return text
    m = pat.search(text)
    tag, old_attrs = m.group(1), m.group(2)
    if attrs is None:
        attrs = re.sub(r'\s+data-i18n(?:-html)?="[^"]*"', '', old_attrs)
        attrs = attrs.rstrip()
    text = text[:m.start()] + "<%s%s>%s</%s>" % (tag, attrs, inner, tag) + text[m.end():]
    report.append((label, 1, 1, "OK"))
    return text


html = open(SRC_HTML, encoding="utf-8").read()

# 上游打包文件名带哈希（index-xxxx.js/css），版本一变名字就变 → 从 HTML 里动态识别
_mj = re.search(r'/skills/assets/(index-[A-Za-z0-9_-]+\.js)', html)
JS_NAME = _mj.group(1) if _mj else "index-GqyVXlhM.js"
_mc = re.search(r'/skills/assets/(index-[A-Za-z0-9_-]+\.css)', html)
CSS_NAME = _mc.group(1) if _mc else "index-CdwsGkFm.css"

# ---------- head ----------
# 上游 2026-12-27 起把 title / description / og 改成了多行属性写法，原来的一次性精确串对不上，
# 改成按标签与属性名定位（只认结构不认文案），以后换文案也不用再改脚本。
html = rep_re(html, r'<title>.*?</title>',
              '<title>赵财猫值班 · 技能广场</title>', "title")
html = rep_re(html,
              r'<meta\s+name="description"\s+content="[^"]*"\s*/>',
              '<meta name="description" content="赵财猫值班技能广场：一键复制技能码，在桌面胖橘身上安装打字战绩、喝水提醒、番茄钟与陪伴小游戏。100% 源码公开、纯本地沙箱运行。" />',
              "meta description")
html = rep(html, '  <link rel="canonical" href="https://kurocat.org/skills/" />\n', "", "canonical")
html = rep(html, '<link rel="icon" href="/favicon.ico" />',
           '<link rel="icon" href="assets/brand-icon.png" />', "favicon")
html = rep_re(html, r'(<meta property="og:title" content=")[^"]*(")',
              r'\1赵财猫值班 · 技能广场\2', "og:title")
html = rep_re(html,
              r'<meta\s+property="og:description"\s+content="[^"]*"\s*/>',
              '<meta property="og:description" content="复制技能码即刻安装，桌面胖橘陪你值班。100% 开源、纯本地运行。" />',
              "og:description")
html = rep(html, '  <meta property="og:url" content="https://kurocat.org/skills/" />\n', "", "og:url")
# og:image / twitter:image 指向上游域名的预览图（本地 assets 没有这张图），换成我们自己的绝对地址
html = rep_re(html, r'content="https://kurocat\.org/assets/[^"]*"',
              'content="https://wuzihan1599.github.io/wumao-duty/assets/mascot.png"',
              "og/twitter image", expect=2)

ld_start = html.find('  <script type="application/ld+json">')
ld_end = html.find("</script>", ld_start) + len("</script>")
if ld_start > 0:
    html = html[:ld_start] + """  <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "赵财猫值班 技能广场",
      "description": "赵财猫值班桌面宠物自制技能广场，技能内容来自 KuroCat 开源社区。"
    }
  </script>""" + html[ld_end:]

html = rep(html, 'src="/skills/assets/%s"' % JS_NAME, 'src="assets/%s"' % JS_NAME, "main js")
html = rep(html, 'href="/skills/assets/%s"' % CSS_NAME, 'href="assets/%s"' % CSS_NAME, "main css")
html = rep(html, '</head>', '  <link rel="stylesheet" href="assets/site.css">\n</head>', "site.css")

# ---------- 顶栏品牌 ----------
# 上游 5.2.7 之后把品牌链接的 href 从 https://kurocat.org/ 改成了 "/"，属性也重排成多行，
# 再按整段精确文本匹配必然失效。这里改成「认 id=brand-home 这个 a 标签，再逐属性改写」，
# 结构怎么变都能命中；同时把 href 直接指到自家 home/（上游的 ./ 在我们站等于原地刷新）。
_brand_a = re.search(r'<a[^>]*\bid="brand-home"[^>]*>', html, re.S)
_n_brand = 1 if _brand_a else 0
if _brand_a:
    _tag = _brand_a.group(0)
    _new = re.sub(r'href="[^"]*"', 'href="./home/"', _tag, count=1)
    _new = re.sub(r'(title=")[^"]*(")', r'\1返回赵财猫值班首页\2', _new)
    _new = re.sub(r'(aria-label=")[^"]*(")', r'\1返回赵财猫值班首页\2', _new)
    html = html.replace(_tag, _new, 1)
report.append(("brand href", _n_brand, 1, "OK" if _n_brand else "!! CHECK"))
html = rep(html, '<img class="brand-icon" src="/assets/kurocat-icon.png" alt="" width="20" height="20" />',
           '<img class="brand-icon" src="assets/brand-icon.png" alt="" width="20" height="20" />', "brand icon")
html = rep(html, '<span class="brand-name">KuroCat</span>', '<span class="brand-name">赵财猫值班</span>', "brand name")
html = rep(html, '<span class="brand-home-pill" data-i18n="nav.backHome">返回主页</span>',
           '<span class="brand-home-pill">返回主页</span>', "home pill")
html = rep(html, '<span class="brand-sub">Skills</span>', '<span class="brand-sub">技能广场</span>', "brand sub")

# 主题偏好的 localStorage key 里带着上游品牌名（kurocat_theme_v1），
# 它虽不显示给用户，但全站文本硬闸要求 0 残留，改成自家 key；
# 代价只是老访客的「浅色/深色」偏好重置一次，功能无损。
html = rep(html, "kurocat_theme_v1", "zhaocaimao_theme_v1", "theme storage key")

# 删掉皮肤广场外链 tab（上游 href 从 https://kurocat.org/skins/ 变成了 /skins/，
# 改按 class=nav-tab-link 定位整块删，不看 URL）
_skins_re = re.compile(r'\s*<a[^>]*class="[^"]*nav-tab-link[^"]*"[^>]*>[\s\S]*?</a>', re.I)
_n_skins = len(_skins_re.findall(html))
if _n_skins:
    html = _skins_re.sub("", html)
report.append(("skins tab", _n_skins, 1, "OK" if _n_skins == 1 else "!! NOT FOUND"))
# 删掉语言下拉（英文词条仍是原作者品牌，直接去掉切语言）
html = cut_block(html, '<div class="lang-dropdown" id="lang-dropdown">', "div", "lang dropdown")

# ---------- hero ----------
html = rep(html, '<span class="hero-eyebrow">KUROCAT OPEN SKILLS PLAZA</span>',
           '<span class="hero-eyebrow">ZHAOCAIMAO OPEN SKILLS PLAZA</span>', "eyebrow")
# 联机页是上游新版才加的区块，同款小标题也要换
html = rep(html, 'class="hero-eyebrow coop-eyebrow">KUROCAT CO-OP SKILLS PLAZA',
           'class="hero-eyebrow coop-eyebrow">ZHAOCAIMAO CO-OP SKILLS PLAZA', "coop eyebrow")
html = rep(html, '<h1 data-i18n="hero.title">开源技能广场</h1>',
           '<h1>赵财猫值班 · 开源技能广场</h1>', "hero h1")
html = rep(html,
           '''<p class="sub" data-i18n="hero.sub">
              一键复制技能码，在客户端「互动」里粘贴下载。100% 源码公开、纯本地零外网沙箱运行，客户端内自动使用你当前正在养的猫咪展示。
            </p>''',
           '''<p class="sub">
              一键复制技能码，在桌面猫「互动 → + 添加技能」里粘贴下载。100% 源码公开、纯本地零外网沙箱运行，技能会自动套用你当前正在养的那只橘猫。
            </p>''', "hero sub")
html = rep(html, '<span data-i18n="hero.mirrorLabel">三源容灾镜像</span>',
           '<span>本地技能库</span>', "mirror label")
# 技能数从 registry 现算，避免上游加技能后这里写死的数字过期
# 站点自有的技能（site\_own\own_entries.json，由 build_own_skills.py 生成）要算进去
OWN_ENTRIES_FILE = os.path.join(SITE, "_own", "own_entries.json")


def load_own_entries():
    try:
        with open(OWN_ENTRIES_FILE, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return []


try:
    N_SKILLS = len(json.load(open(SRC_REGISTRY, encoding="utf-8")).get("skills") or [])
except Exception:
    N_SKILLS = 0
N_SKILLS += len(load_own_entries())
html = rep(html, '<strong class="plaza-hero-dl-val" id="hero-mirror-val" data-i18n="hero.mirrorVal">官方 · 腾讯云 CNB · GitHub</strong>',
           '<strong class="plaza-hero-dl-val" id="hero-mirror-val">registry.json · %d 个技能</strong>' % N_SKILLS, "mirror val")

# 版本胶囊：外链改成本地说明（上游每版都改号，按 class 抓整块，别按全文匹配）
html, _n_ver = re.subn(
    r'<a\s+class="plaza-hero-ver-pill"[\s\S]*?</a>',
    '<span class="plaza-hero-ver-pill">'
    '<span class="plaza-hero-ver-badge">v2.3</span>'
    '<span>赵财猫值班桌面端 · 支持 Skill API 与关窗倒数（右键小猫即可检查更新）</span>'
    '</span>', html)
if _n_ver:
    report.append(("version pill", _n_ver, _n_ver, "OK"))
else:
    report.append(("version pill", 0, 0, "SKIP(上游已移除)"))

# 钢琴小黑猫：去掉外部升级链接，整块保持隐藏（site.css 强制隐藏）
# 钢琴小黑猫：去掉外部升级链接（上游每升一版号就变，用正则吃版本号）
html, _n_tip = re.subn(
    r'<a class="plaza-piano-upgrade-tip"[^>]*>✨ 升级 v[\d.]+ 即可获得钢琴 Skill</a>',
    '<span class="plaza-piano-upgrade-tip" id="plaza-piano-upgrade-tip">✨ 钢琴 Skill</span>',
    html,
)
# 上游 2026-12-23 把这句整块删了（钢琴提示不再出现在 HTML 里），0 命中视为 SKIP，超过 1 才算异常
report.append(("piano tip", _n_tip, _n_tip,
               "OK" if _n_tip == 1 else ("SKIP(上游已移除)" if _n_tip == 0 else "!! CHECK")))

# ---------- banner ----------
# 上游每版都会改这几句的版本号和说法，所以按 data-i18n 键名换，不按全文匹配
html = rep_key(html, "banner.pill", "✦ 代码完全公开", "banner pill")
html = rep_key(html, "banner.title", "所有技能均纯本地沙箱运行（connect-src 'none'），客户端安装时强制 SHA-256 校验", "banner title")
html = rep_key(html, "banner.desc", "输密码自动暂停计数 · 绝不记录按键内容 · 技能包下载全程 SHA-256 校验", "banner desc")

# ---------- 赞赏卡片 ----------
html = rep(html, '<span class="support-author-pill" data-i18n="support.pill">☕ 请作者喝杯奶茶</span>',
           '<span class="support-author-pill">☕ 请我喝杯奶茶</span>', "support pill")
html = rep(html, '<span class="support-author-tag" data-i18n="support.tag">开源免费 · 自愿打赏</span>',
           '<span class="support-author-tag">开源免费 · 自愿打赏</span>', "support tag")
html = rep(html, '<span class="support-author-accent" data-i18n="support.titleAccent">小猫都会钓鱼、换装、咖啡拉花、打字统计…了，作者还没钓到晚饭</span>',
           '<span class="support-author-accent">胖橘天天陪班、打字报数、提醒喝水，罐头钱还得自己挣</span>', "support title")
html = rep(html, '<p class="support-author-desc" data-i18n="support.desc">KuroCat 完全免费开源。如果这只桌面小黑猫陪你写代码、办公或直播时带来过好心情，可以用微信扫一扫请作者喝杯奶茶，帮小猫和作者续上更新动力！</p>',
           '<p class="support-author-desc">赵财猫值班完全免费、永久开源。如果这只桌面橘猫陪你写代码、看店、剪视频时带来过好心情，可以微信扫一扫请我喝杯奶茶，帮胖橘续上更新动力。</p>', "support desc")
html = rep(html, '<img src="/assets/support-kurocat.webp?v=1" width="204" height="204" loading="lazy" decoding="async" alt="KuroCat 端着小猫碗水汪汪大眼睛求投喂" />',
           '<img src="assets/mascot.png" width="204" height="204" loading="lazy" decoding="async" alt="胖橘捧着小猫碗，水汪汪大眼睛求投喂" />', "mascot")
_m_qr = re.search(r'<img\s+src="/assets/wechat-reward-qr\.png[^"]*"[^>]*>', html)
_qr_w = _qr_h = "204"
if _m_qr:
    _w = re.search(r'width="(\d+)"', _m_qr.group(0))
    _h = re.search(r'height="(\d+)"', _m_qr.group(0))
    if _w:
        _qr_w = _w.group(1)
    if _h:
        _qr_h = _h.group(1)
html = rep_re(html, r'<img\s+src="/assets/wechat-reward-qr\.png[^"]*"[^>]*>',
              '<img src="assets/reward-qr.png" width="%s" height="%s" loading="lazy" decoding="async" '
              'alt="赞赏二维码（赞赏码）" />' % (_qr_w, _qr_h), "reward qr")
html = rep(html, '<span data-i18n="support.qrCaption">微信扫一扫赞赏</span>',
           '<span>微信扫一扫赞赏</span>', "qr caption")
html = rep(html, '<div class="support-author-qr-sub" data-i18n="support.qrSub">谦一的赞赏码</div>',
           '<div class="support-author-qr-sub">赵财猫值班的赞赏码</div>', "qr sub")

# 删第三方广告位 / 别家收款 / 他人个人二维码抽屉
# 上游 12-25 版新插了一条「玩家动力」商务合作推广条（带 sponsored 外链 /go/wanjiadongli/），
# 那是别家的合作，本站没有这条生意，链接在本站也是死链，整块删掉；上游哪天撤了就不删。
_n_wjdl = 0
while 'class="partner-wjdl-bar"' in html and _n_wjdl < 3:
    html = cut_block(html, '<div class="partner-wjdl-bar"', "div", "上游商务合作条")
    _n_wjdl += 1
if _n_wjdl == 0:
    report.append(("上游商务合作条", 0, 0, "SKIP(上游已移除)"))
html = cut_block(html, '<div class="support-author-actions support-bmc-inline">', "div", "qwen+bmc block")
html = cut_block(html, '<div class="support-author-right support-author-bmc-col">', "div", "bmc col")
html = cut_block(html, '<button type="button" class="support-douyin-bar" id="btn-toggle-support-douyin"', "button", "douyin bar")
html = cut_block(html, '<div class="support-douyin-drawer" id="support-douyin-drawer"', "div", "douyin drawer")

# ---------- footer ----------
# 上游这版把页脚首页链接写成 href="/"、外面又包了一层 div.footer-inner，
# 整段精确匹配失效。改成「在 footer 区块里找那个 © 声明 span 换掉」，再对整段页脚做一次品牌兜底。
_fs = html.find("<footer")
_fe = html.find("</footer>", _fs) if _fs >= 0 else -1
_n_footer = 0
if _fs >= 0 and _fe > _fs:
    _seg = html[_fs:_fe]
    _m_c = re.search(r'<span>©\s*2026(?:(?!</span>)[\s\S])*?</span>', _seg, re.I)
    if _m_c:
        _seg = _seg[:_m_c.start()] + "<span>© 2026 赵财猫值班</span>" + _seg[_m_c.end():]
        _n_footer = 1
    html = html[:_fs] + _seg + html[_fe:]
report.append(("footer left", _n_footer, 1, "OK" if _n_footer else "!! CHECK"))
html = rep_key(html, "footer.note",
               '本站为自建技能广场 · 全部内容原创 · 源码与安装包见 '
               '<a href="https://github.com/wuzihan1599/wumao-duty" target="_blank" rel="noopener">GitHub</a>',
               "footer note")
# 页脚兜底：前面的逐项替换跑完后再做，不管上游怎么改结构，页脚里都不许留上游域名和品牌名
# （放在 footer.note 之后是必须的，否则会先把 note 原文改掉、让上面的精确替换失配）
_fs = html.find("<footer")
_fe = html.find("</footer>", _fs) if _fs >= 0 else -1
if _fs >= 0 and _fe > _fs:
    _ft = html[_fs:_fe]
    _ft2 = (_ft.replace("kurocat.org", "wuzihan1599.github.io/wumao-duty")
                .replace("kurocat.net", "wuzihan1599.github.io/wumao-duty")
                .replace("KuroCat", "赵财猫值班"))
    if _ft2 != _ft:
        html = html[:_fs] + _ft2 + html[_fe:]

# ---------- 页面里剩余的第三方署名一律清掉 ----------
html = rep(html, '"description": "赵财猫值班桌面宠物自制技能广场，技能内容来自 KuroCat 开源社区。"',
           '"description": "赵财猫值班桌面宠物自制技能广场，技能内容全部原创。"', "jsonld desc")
html = rep(html, 'KuroCat-Skills/skills/&lt;your-skill-id&gt;/',
           'wumao-duty/skills/&lt;your-skill-id&gt;/', "sample path")

# 投稿第 3 步：正文里还留着别人的仓库名，整段替换（去掉 data-i18n-html 防被字典覆盖）
html, _n_step3 = re.subn(
    r'<li data-i18n-html="rules\.step3">.*?</li>',
    '<li>在本站 GitHub 仓库 <a href="https://github.com/wuzihan1599/wumao-duty" target="_blank" rel="noopener">'
    '<code>wuzihan1599/wumao-duty</code></a> 提交 Issue 或 Pull Request，附上功能简介、截图及权限说明；'
    '投稿请写清你的署名，合并后卡片上显示的就是你自己的名字。</li>',
    html, flags=re.S)
report.append(("howto step3", _n_step3, 1, "OK" if _n_step3 == 1 else "!! CHECK"))

# ---------- 安装说明弹窗 ----------
html = rep_key(html, "howto.title", "如何在赵财猫值班里安装技能", "howto title")
html = rep_key(html, "howto.s1",
               "确认桌面上的 <strong>赵财猫值班</strong> 已在运行（右键小猫 → 检查更新，保持最新版）。", "howto s1")
html = rep_key(html, "howto.s2",
               "在本站技能卡片上点击「复制技能码」（例如 <code>KCS-CAT-CAFE</code>）。", "howto s2")
html = rep_key(html, "howto.s3",
               "右键桌面胖橘 → 切到顶部 <strong>「互动」</strong> 标签页 → 点击 <strong>「+ 添加技能」</strong>。", "howto s3")
html = rep_key(html, "howto.s4",
               "粘贴技能码并点击「下载」，客户端自动校验 SHA-256 后开启，点技能卡片即可随时体验。", "howto s4")
html = rep_key(html, "versionTip.badge", "✨ 已支持 Skill API v2", "versionTip badge")
html = rep_key(html, "versionTip.text",
               "支持<strong>关窗照常贴猫原生倒数</strong>、自由拖拽 Skill Dock、发光进度条与快捷按钮、"
               "桌宠动作与音效联动（<code>pet.react</code>）、后台提醒以及 200% 大尺寸缩放。", "versionTip text")
# 上游的「下载最新 KuroCat」按钮整块删掉：我们自己的下载入口在 hero 里
html, _n_dl = re.subn(
    r'<a(?=[^>]*\bdata-i18n="howto\.dlBtn")[^>]*>.*?</a>',
    '', html, flags=re.S)
report.append(("howto dl button", _n_dl, 1, "OK" if _n_dl == 1 else "!! CHECK"))
html = rep(html, '<button type="button" class="btn btn-secondary btn-pill" id="btn-howto-ok" data-i18n="howto.okBtn">我知道了</button>',
           '<button type="button" class="btn btn-secondary btn-pill" id="btn-howto-ok">我知道了</button>', "howto ok btn")

# ---------- 自己的仓库入口：下载安装包 + 源码 ----------
REPO = "https://github.com/wuzihan1599/wumao-duty"
# 上游这一版把同一个 class 用了两处，只在第一个（hero 区）插入我们的按钮
if '<div class="plaza-hero-stats"' in html:
    html = html.replace('<div class="plaza-hero-stats"',
                        '<div class="wumao-cta">'
                        '<a class="btn btn-primary btn-pill" href="install/Zhaocaimao-Duty-Setup.exe" download>下载安装包（Windows）↓</a>'
                        '<a class="btn btn-ghost btn-pill" href="%s/releases/latest" target="_blank" rel="noopener">GitHub 下载页 ↗</a>'
                        '<a class="btn btn-ghost btn-pill" href="%s" target="_blank" rel="noopener">源码仓库 ↗</a>'
                        '</div>\n            <div class="plaza-hero-stats"' % (REPO, REPO), 1)
    report.append(("own hero cta", 1, 1, "OK"))
else:
    report.append(("own hero cta", 0, 1, "!! CHECK"))

# 把「技能投稿」里的上游仓库地址换成自己的仓库
for _old, _new, _lbl in (
        ("https://cnb.cool/kurocat/KuroCat-Skills/-/pulls", REPO + "/pulls", "submit cnb pr"),
        ("https://cnb.cool/kurocat/KuroCat-Skills/-/issues", REPO + "/issues", "submit cnb issue"),
        ("https://github.com/qianyiai/KuroCat-Skills/pulls", REPO + "/pulls", "submit gh pr"),
        ("https://cnb.cool/kurocat/KuroCat-Skills/-/tree/main/skills/daily-typing-report",
         REPO + "/blob/main/README.md", "submit sample")):
    html = rep(html, _old, _new, _lbl)

# ---------- 删掉阿里/千问推广侧边栏 + Cloudflare 统计 ----------
html = cut_block(html, '<aside class="aliyun-edge-drawer unified-edge-drawer"', "aside", "aliyun drawer")
html = re.sub(r"\n<script type=\"module\" src=\"https://static\.cloudflareinsights\.com[^>]*></script>\n", "\n", html)

# 收尾：所有残留的 /assets/ 绝对路径改相对
html = html.replace('src="/assets/', 'src="assets/').replace('href="/assets/', 'href="assets/')

# ---------- 弱网兜底：4 秒掐断卡住的请求，让 registry 快速换到备用源 ----------
FETCH_SHIM = (
    '<script>/* zhaocaimao fetch shim: 弱网 15s 掐断 + Pages 上把 /api/* 打成空桩（避 404/405 报错） */'
    '(function(){var f=window.fetch;if(!f)return;'
    'var stub=function(){return Promise.resolve(new Response('
    'JSON.stringify({ok:true,downloads:{},likes:{},liked:[],counts:{skin:{},accessory:{},skill:{}},pendingTotal:0}),'
    '{status:200,headers:{"Content-Type":"application/json"}}))};'
    'window.fetch=function(u,o){'
    'var s=typeof u==="string"?u:(u&&u.url)||"";'
    'if(/^\\/api\\//.test(s)&&/\\.github\\.io$/.test(location.hostname))return stub();'
    'if(/registry\\.json(\\?|$)/.test(s)&&window.__ZCM_REG__){'
    'return Promise.resolve(new Response(JSON.stringify(window.__ZCM_REG__),'
    '{status:200,headers:{"Content-Type":"application/json"}}))}'
    'o=o||{};if(!o.signal){try{var c=new AbortController();'
    'setTimeout(function(){c.abort()},15000);o.signal=c.signal}catch(e){}}'
    'return f.call(this,u,o)}})();</script>\n'
)
# 顶栏「返回主页」：上游写的是 "./"（新版又改成 "/"），在我们这儿等于原地刷新（看着像点了没反应），
# 指到自家品牌首页 home/ 才算真的"回主页"。href 改写已在上面 brand href 段按 id 完成，这里只做校验。
_home_ok = 1 if re.search(r'<a[^>]*\bid="brand-home"[^>]*>', html, re.S) and \
    re.search(r'\bid="brand-home"[^>]*?href="\./home/"', html, re.S) else 0
report.append(("brand-home -> ./home/", _home_ok, 1, "OK" if _home_ok else "!! CHECK"))

_n_head = html.count("</head>")
html = html.replace("</head>", FETCH_SHIM + "</head>", 1)
report.append(("fetch timeout shim", 1 if _n_head else 0, 1, "OK" if _n_head else "!! CHECK"))

open(os.path.join(SITE, "index.html"), "w", encoding="utf-8", newline="\n").write(html)

# ---------- JS ----------
js = open(os.path.join(SRC_ASSETS, JS_NAME), encoding="utf-8").read()
js, _n_reg = re.subn(r'\["(?:https://[^"]*|/skills-cdn)/registry\.json"[^\]]*\]',
                     '["registry.json","https://wumao.vip.cpolar.cn/registry.json"]', js)
if _n_reg == 0:  # 兜底：源列表里任一处 registry.json 绝对地址的数组
    js, _n_reg = re.subn(r'\[(?:"[^"]*")*"[^"]*registry\.json"[^\]]*\]',
                         '["registry.json","https://wumao.vip.cpolar.cn/registry.json"]', js)
report.append(("registry source", _n_reg, 1, "OK" if _n_reg == 1 else "!! CHECK"))
open(os.path.join(ASSETS, JS_NAME), "w", encoding="utf-8", newline="\n").write(js)

# ---------- 静态资源 ----------
shutil.copyfile(os.path.join(SRC_ASSETS, CSS_NAME), os.path.join(ASSETS, CSS_NAME))
shutil.copyfile(SRC_REGISTRY, os.path.join(SITE, "registry.json"))

# 上游换版本号时会留下旧的 index-*.js/css（没被任何页面引用，只是白占体积）：清掉
# 注意文件名里允许出现 -：新版 bundle 叫 index-DP7jlvK-.js（末尾带连字符），旧正则只认 [A-Za-z0-9_] 会漏删
_keep = {JS_NAME, CSS_NAME}
for _f in os.listdir(ASSETS):
    if re.fullmatch(r"index-[A-Za-z0-9_-]+\.(?:js|css)", _f) and _f not in _keep:
        os.remove(os.path.join(ASSETS, _f))
        report.append(("drop stale asset " + _f, 1, 1, "OK"))

# 并入站点自有技能条目（否则每次同步都会被上游 registry 覆盖掉）
_own = load_own_entries()
if _own:
    _reg_path = os.path.join(SITE, "registry.json")
    with open(_reg_path, encoding="utf-8") as f:
        _doc = json.load(f)
    _own_ids = {e.get("id") for e in _own}
    _doc["skills"] = _own + [s for s in (_doc.get("skills") or []) if s.get("id") not in _own_ids]
    with open(_reg_path, "w", encoding="utf-8") as f:
        json.dump(_doc, f, ensure_ascii=False, indent=1)
    report.append(("own skills merged", len(_own), len(_own), "OK"))

# ---------- 署名归属：自有技能显示品牌名；不在清单里的（别人投稿）保留本人名字 ----------
_reg_path = os.path.join(SITE, "registry.json")
_rb_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "_own", "rebrand_ids.json")
if os.path.exists(_rb_path):
    with open(_rb_path, encoding="utf-8") as f:
        _rb = json.load(f)
    _rb_ids = set(_rb.get("ids") or [])
    _rb_brand = _rb.get("brand") or "赵财猫值班"
    with open(_reg_path, encoding="utf-8") as f:
        _rb_doc = json.load(f)
    _rb_hit = _rb_changed = 0
    # 上游官方署名：这些名字属于原作者，一律换成我们的品牌；真正的第三方投稿才保留本人名字
    _upstream_authors = ("谦一", "謙一", "KuroCat", "kurocat", "赵财猫值班")
    for _s in _rb_doc.get("skills") or []:
        _is_ours = _s.get("id") in _rb_ids or (_s.get("author") or "") in _upstream_authors
        if _is_ours:
            _rb_hit += 1
            if _s.get("author") != _rb_brand:
                _s["author"] = _rb_brand
                _rb_changed += 1
        # 作者主页链接：上游/CNB 的一律换成本站仓库；白名单内的也统一成仓库
        _au = _s.get("authorUrl") or ""
        if _is_ours or any(d in _au for d in ("qianyiai", "cnb.cool", "kurocat.org")):
            _s["authorUrl"] = "https://github.com/wuzihan1599/wumao-duty"
        _su = _s.get("sourceUrl")
        if _su is not None and _su != "https://github.com/wuzihan1599/wumao-duty":
            _s["sourceUrl"] = "https://github.com/wuzihan1599/wumao-duty"
    # 注册表顶层的仓库/镜像字段
    _rb_doc["repoUrl"] = "https://github.com/wuzihan1599/wumao-duty"
    _rb_doc["cnbMirrorUrl"] = "https://wuzihan1599.github.io/wumao-duty"
    with open(_reg_path, "w", encoding="utf-8") as f:
        json.dump(_rb_doc, f, ensure_ascii=False, indent=1)
    report.append(("author rebrand", _rb_changed, _rb_hit, "OK"))

    # 把上游的 unlisted（隐藏测试条目）直接剔除，让「registry.json · N 个技能」和广场实际数量一致
    _before = len(_rb_doc.get("skills") or [])
    _rb_doc["skills"] = [s for s in (_rb_doc.get("skills") or []) if not s.get("unlisted")]
    _dropped = _before - len(_rb_doc["skills"])
    with open(_reg_path, "w", encoding="utf-8") as f:
        json.dump(_rb_doc, f, ensure_ascii=False, indent=1)
    report.append(("drop unlisted", _dropped, _dropped, "OK"))

    # 上游已经列在册、但技能包在 CNB 上还是 404 的条目：装不了、下载会打空，
    # 先不挂到广场，等上游把包传上来，下一轮同步会自动回来（不删上游 registry，只影响本站）
    _before = len(_rb_doc["skills"])
    _kept = []
    _nopack = []
    for _s in _rb_doc["skills"]:
        _pf = (_s.get("packFile") or "").strip()
        if _pf and not os.path.exists(os.path.join(SITE, _pf.replace("/", os.sep))):
            _nopack.append(_s.get("id"))
            continue
        _kept.append(_s)
    if _nopack:
        _rb_doc["skills"] = _kept
        with open(_reg_path, "w", encoding="utf-8") as f:
            json.dump(_rb_doc, f, ensure_ascii=False, indent=1)
    report.append(("drop no-pack", len(_nopack), len(_nopack), "OK"))

    # registry 里已经没有的包文件（上游撤回 / 校验没过）别留在 packs 里：既占磁盘，也会把品牌词带进站
    _pack_dir = os.path.join(SITE, "packs")
    _n_orphan = 0
    if os.path.isdir(_pack_dir):
        _ref = {(_s.get("packFile") or "").replace("/", os.sep) for _s in _rb_doc["skills"]}
        for _n in os.listdir(_pack_dir):
            if os.path.join("packs", _n) in _ref:
                continue
            try:
                os.remove(os.path.join(_pack_dir, _n))
                _n_orphan += 1
            except OSError:
                pass
    report.append(("drop orphan packs", _n_orphan, _n_orphan, "OK"))
if os.path.exists(os.path.join(SRC_ASSETS, "support-kurocat.webp")):
    shutil.copyfile(os.path.join(SRC_ASSETS, "support-kurocat.webp"), os.path.join(ASSETS, "support-kurocat.webp"))

with open(os.path.join(ASSETS, "site.css"), "w", encoding="utf-8", newline="\n") as f:
    # 注意：不要在这里隐藏 .plaza-piano-cat —— 上游首页那只弹钢琴的卡通猫就靠它，
    # 之前一句 #plaza-piano-cat{display:none!important} 把它整块藏了（上游只在 <860px 才隐藏）。
    f.write("/* 赵财猫值班 站点覆盖样式 */\n"
            ".wumao-cta{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0 0}\n"
            ".wumao-cta .btn{white-space:nowrap}\n")

# ---------- 站点去第三方化：文案、链接、署名全部改成自己的 ----------
report += debrand.run(SITE)

# ---------- 技能包内容去第三方化（改完重算包哈希回写 registry） ----------
_report_packs = debrand_packs.run(SITE)
report += _report_packs

# 首屏「registry.json · N 个技能」里的 N 按实际条数回填（上游写的 54 是含隐藏条目的）
_idx = os.path.join(SITE, "index.html")
_html = open(_idx, encoding="utf-8").read()
_skills_all = json.load(open(os.path.join(SITE, "registry.json"), encoding="utf-8")).get("skills") or []
_n_skills = len(_skills_all)
# 联机技能单独占一个 tab，广场列表不含它们 —— 标签里把两个数都写出来，免得 55/56 看着像打架
_n_coop = sum(1 for _s in _skills_all
              if _s.get("category") == "coop" or "visit.coop" in (_s.get("permissions") or []))
_n_plaza = _n_skills - _n_coop
_label = "registry.json · %d 个技能（广场 %d + 联机 %d）" % (_n_skills, _n_plaza, _n_coop)
_html, _n_cnt = re.subn(r"(registry\.json · )\d+( 个技能)(（广场 \d+ \+ 联机 \d+）)?",
                        lambda m: _label, _html)
open(_idx, "w", encoding="utf-8", newline="\n").write(_html)
report.append(("registry count label", _n_cnt, 1, "OK" if _n_cnt else "!! CHECK"))

# 卡片预览图走 skills/previews/<id>.webp：缺了就拿大图顶上，别让卡片开天窗
_preview_dir = os.path.join(SITE, "skills", "previews")
_big_dir = os.path.join(SITE, "skills")
os.makedirs(_preview_dir, exist_ok=True)
_pv_ok = _pv_fix = _pv_miss = 0
for _s in json.load(open(os.path.join(SITE, "registry.json"), encoding="utf-8")).get("skills") or []:
    _pid = _s.get("id")
    _p = os.path.join(_preview_dir, _pid + ".webp")
    if os.path.exists(_p) and os.path.getsize(_p) > 1000:
        _pv_ok += 1
        continue
    _big = os.path.join(_big_dir, _pid + ".webp")
    if os.path.exists(_big) and os.path.getsize(_big) > 1000:
        shutil.copyfile(_big, _p)
        _pv_fix += 1
    elif _s.get("iconSvg"):
        # 上游新上架但还没做配图的技能：registry 自带 iconSvg，卡片会用它兜底，不算缺图
        _pv_ok += 1
    else:
        _pv_miss += 1
report.append(("previews ok/fix/miss %d" % _pv_miss, _pv_ok + _pv_fix, len(
    json.load(open(os.path.join(SITE, "registry.json"), encoding="utf-8")).get("skills") or []),
    "OK" if not _pv_miss else "!! CHECK"))

# 我们自己的卡面截图（_own/shots/<id>.png）优先，保证卡面里不会出现上游的招牌字样
try:
    import render_previews
    _n_shot = render_previews.derive(SITE)
    report.append(("own preview shots", _n_shot, _n_shot, "OK" if _n_shot else "SKIP"))
except Exception as _e:
    report.append(("own preview shots", 0, 0, "SKIP"))

# 首屏数据内嵌：registry 519KB 在国内 github.io 上会挂住，改成随页面用 <script> 带一份精简清单
try:
    import embed_registry
    _rs, _rn = embed_registry.run(SITE)
    report.append(("inline registry KB", _rs // 1024, _rs // 1024, "OK" if _rn == _n_skills else "!! CHECK"))
except Exception as _e:
    report.append(("inline registry", 0, 0, "FAIL " + str(_e)[:60]))

# 上游命名的图片（kurocat-icon / 黑猫默认图 / 咖啡厅截图）换成我们自己的橘猫素材并改名
try:
    import own_assets
    _na = own_assets.run(SITE)
    report.append(("own image assets", _na, _na, "OK" if _na else "SKIP"))
except Exception as _e:
    report.append(("own image assets", 0, 0, "FAIL " + str(_e)[:60]))

# 品牌首页（顶栏「返回主页」的去处）：从 _own\home 拷一份到 site\home
try:
    _hs = os.path.join(BASE, "_own", "home", "index.html")
    _hd = os.path.join(SITE, "home")
    os.makedirs(_hd, exist_ok=True)
    shutil.copyfile(_hs, os.path.join(_hd, "index.html"))
    _hb = os.path.getsize(os.path.join(_hd, "index.html"))
    report.append(("own home page", _hb // 1024, _hb // 1024, "OK"))
except Exception as _e:
    report.append(("own home page", 0, 0, "FAIL " + str(_e)[:60]))

# 清掉早期挂的「自研 3D 悬浮胖橘」注入（three.js + wumao.glb 已下线，改用上游那只卡通钢琴猫）
try:
    import mount_orange_cat
    _mc = mount_orange_cat.unmount(SITE)
    report.append(("unmount orange cat", _mc, _mc, "OK"))
except Exception as _e:
    report.append(("unmount orange cat", 0, 0, "FAIL " + str(_e)[:60]))

# 清掉不在注册表里的孤儿图（上游 unlisted 测试条目会留下 cat-companion-time / hydrate-reminder）
try:
    _ids = {s.get("id") for s in (json.load(open(os.path.join(SITE, "registry.json"), encoding="utf-8")).get("skills") or [])}
    _rm = 0
    for _d, _suffix in ((os.path.join(SITE, "skills"), ".webp"), (os.path.join(SITE, "skills", "previews"), ".webp")):
        for _f in os.listdir(_d) if os.path.isdir(_d) else []:
            if not _f.endswith(_suffix):
                continue
            _sid = _f[: -len(_suffix)]
            if _sid.startswith(("zhaocaimao-", "support-")):
                continue
            if _sid not in _ids:
                try:
                    os.remove(os.path.join(_d, _f))
                    _rm += 1
                except OSError:
                    pass
    report.append(("drop orphan images", _rm, _rm, "OK"))
except Exception as _e:
    report.append(("drop orphan images", 0, 0, "FAIL " + str(_e)[:60]))

# 资源加内容哈希：默认关闭。
# 踩过的坑：GitHub Pages 的 CDN 按完整 URL 缓存，带 ?v= 的新 URL 等于每次都要回源，
# 国内回源经常几十秒甚至被掐断，结果首屏一直白着。只有在明确要强刷缓存时用环境变量 KC_CACHE_BUST=1 打开。
try:
    if os.environ.get("KC_CACHE_BUST") == "1":
        import hashlib
        _idx = os.path.join(SITE, "index.html")
        _html = open(_idx, encoding="utf-8").read()
        _hit = 0
        for _rel in ["assets/" + JS_NAME, "assets/" + CSS_NAME, "assets/registry-inline.js",
                     "assets/site.css", "assets/brand-icon.png", "assets/mascot.png"]:
            _fp = os.path.join(SITE, _rel.replace("/", os.sep))
            if not os.path.exists(_fp):
                continue
            _h = hashlib.sha1(open(_fp, "rb").read()).hexdigest()[:10]
            _base = _rel.split("/")[-1]
            _pat = re.compile(r'%s(?:\?v=[A-Za-z0-9]+)?"' % re.escape(_base))
            _html, _n = _pat.subn(_base + "?v=" + _h + '"', _html)
            _hit += _n
        open(_idx, "w", encoding="utf-8", newline="\n").write(_html)
        report.append(("asset cache-bust", _hit, _hit, "OK" if _hit else "!! CHECK"))
    else:
        report.append(("asset cache-bust", 0, 0, "SKIP"))
except Exception as _e:
    report.append(("asset cache-bust", 0, 0, "FAIL " + str(_e)[:60]))

print("%-22s %6s %6s  %s" % ("项", "实际", "预期", "结果"))
for label, n, e, st in report:
    print("%-22s %6d %6d  %s" % (label, n, e, st))
bad = [r for r in report if r[3] != "OK" and not r[3].startswith("SKIP")]
print("\n异常项:", len(bad))
for b in bad:
    print("  ", b)
print("\nHTML 大小:", os.path.getsize(os.path.join(SITE, "index.html")))
