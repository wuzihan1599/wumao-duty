# -*- coding: utf-8 -*-
"""生成「赵财猫值班」自己的技能包（赵财猫的毛孩子们），并维护站点自有的 registry 条目。

产物：
  D:\\五猫技能广场\\site\\packs\\<id>@<ver>.kcskill.json
  D:\\五猫技能广场\\site\\_own\\own_entries.json   ← build_site.py 每次重建时会把这里的条目合并进 registry.json

改技能文案/界面：编辑下面的 BUNDLE_HTML；改版本号：改 VERSION；
跑一次本脚本 → 包重新生成、sha/字节数自动更新、registry 条目同步。
"""
import hashlib
import json
import os

BASE = r"D:\五猫技能广场"
SITE = os.path.join(BASE, "site")
PACKS = os.path.join(SITE, "packs")
OWN = os.path.join(SITE, "_own")

SKILL_ID = "zhaocaimao-kids"
SKILL_CODE = "WMS-ZHAOCAIMAO"
VERSION = "1.0.0"

BUNDLE_HTML = r"""<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>赵财猫的毛孩子们</title>
<style>
:root{
  color-scheme: dark;
  --bg:#17110c; --card:#22180f; --line:rgba(245,206,128,.22);
  --ink:#fff4e2; --muted:#c9b191; --gold:#f5b96c; --hot:#ff8a3d;
}
*{box-sizing:border-box;margin:0;padding:0}
body{
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  background:radial-gradient(circle at 30% -10%, #33220f 0%, var(--bg) 68%);
  color:var(--ink); min-height:100vh; padding:14px;
}
.wrap{max-width:460px;margin:0 auto;display:flex;flex-direction:column;gap:12px}

.head{display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid var(--line);
  border-radius:16px;background:linear-gradient(160deg,rgba(245,185,108,.14),rgba(255,255,255,.02))}
.avatar{width:58px;height:58px;border-radius:14px;flex:0 0 auto;display:flex;align-items:center;
  justify-content:center;overflow:hidden;background:rgba(12,10,8,.72);border:1px solid var(--line);font-size:26px}
.avatar img{width:100%;height:100%;object-fit:contain}
.head h1{font-size:17px;letter-spacing:.4px}
.head .sub{font-size:11.5px;color:var(--muted);margin-top:4px;line-height:1.45}

.duty{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;
  border-radius:14px;border:1px solid rgba(255,138,61,.34);background:rgba(255,138,61,.10)}
.duty .t{font-size:12.5px;color:#ffd9b8}
.duty .v{font-size:14px;font-weight:800;color:#ffb277}

.cats{display:flex;flex-direction:column;gap:9px}
.cat{border:1px solid var(--line);border-radius:14px;padding:11px 13px;background:var(--card);
  display:flex;flex-direction:column;gap:9px;transition:border-color .2s,transform .12s}
.cat.on{border-color:rgba(255,138,61,.55);box-shadow:0 0 0 1px rgba(255,138,61,.16) inset}
.cat:active{transform:scale(.995)}
.cat-top{display:flex;align-items:center;gap:8px}
.cat-emoji{font-size:18px;width:26px;text-align:center}
.cat-name{font-size:13.5px;font-weight:700;background:transparent;border:0;color:var(--ink);
  font-family:inherit;outline:none;border-bottom:1px dashed transparent;min-width:0;flex:1}
.cat-name:hover,.cat-name:focus{border-bottom-color:rgba(245,206,128,.4)}
.badge{font-size:10.5px;padding:2px 8px;border-radius:999px;background:rgba(255,138,61,.18);
  color:#ffc79b;border:1px solid rgba(255,138,61,.3)}
.meters{display:flex;flex-direction:column;gap:5px}
.meter{display:flex;align-items:center;gap:7px;font-size:10.5px;color:var(--muted)}
.meter .bar{flex:1;height:6px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden}
.meter .fill{height:100%;border-radius:99px;transition:width .35s ease}
.f-food{background:linear-gradient(90deg,#ffb347,#ff8a3d)}
.f-mood{background:linear-gradient(90deg,#ffd479,#f5a623)}
.f-energy{background:linear-gradient(90deg,#8fd694,#54b96a)}
.acts{display:flex;gap:7px}
.btn{flex:1;font-family:inherit;font-size:12px;padding:7px 0;border-radius:10px;cursor:pointer;
  border:1px solid var(--line);background:rgba(255,255,255,.05);color:var(--ink);transition:.15s}
.btn:hover{background:rgba(245,185,108,.16);border-color:rgba(245,185,108,.45)}
.btn.primary{background:rgba(255,138,61,.16);border-color:rgba(255,138,61,.4);color:#ffd3b2}

.foot{font-size:11px;color:var(--muted);text-align:center;padding:2px 0 6px;line-height:1.6}
.tip{font-size:11px;color:var(--muted);text-align:center;min-height:14px}
</style>
</head>
<body>
<div class="wrap">
  <header class="head">
    <div class="avatar">
      <img id="snap" alt="" hidden />
      <span id="fb">🐱</span>
    </div>
    <div>
      <h1>赵财猫的毛孩子们</h1>
      <p class="sub" id="sub">五只毛孩子的值班表和身价看板。点名字能改名，喂饭、撸猫、派班都算数。</p>
    </div>
  </header>

  <div class="duty">
    <span class="t">今天值班的是</span>
    <span class="v" id="dutyName">—</span>
  </div>

  <section class="cats" id="cats"></section>

  <p class="tip" id="tip">累计撸猫 0 次</p>
  <div class="foot">数据只存在这台电脑上 · 断网照常玩</div>
</div>

<script>
(function () {
  var DEFAULT_CATS = [
    { name: '大毛', emoji: '🐈', food: 78, mood: 82, energy: 66 },
    { name: '二毛', emoji: '🐈', food: 64, mood: 71, energy: 74 },
    { name: '三毛', emoji: '🐈', food: 85, mood: 60, energy: 58 },
    { name: '四毛', emoji: '🐈', food: 70, mood: 88, energy: 63 },
    { name: '五毛', emoji: '🐈', food: 59, mood: 66, energy: 81 }
  ];
  var KEY = 'state';
  var api = window.KuroSkill || null;

  function clamp(n) { return Math.max(0, Math.min(100, Math.round(n))); }

  function fallbackGet() {
    try { return JSON.parse(localStorage.getItem('zcm:' + KEY) || 'null'); } catch (e) { return null; }
  }
  function fallbackSet(v) {
    try { localStorage.setItem('zcm:' + KEY, JSON.stringify(v)); } catch (e) {}
  }
  function load() {
    if (api && api.storage) {
      return api.storage.get(KEY).catch(function () { return fallbackGet(); });
    }
    return Promise.resolve(fallbackGet());
  }
  function save(v) {
    if (api && api.storage) {
      api.storage.set(KEY, v).catch(function () { fallbackSet(v); });
    } else { fallbackSet(v); }
  }

  // 按真实时间做衰减：每小时饿 5 点、无聊 4 点，回来时猫会"瘪一点"
  function normalize(raw) {
    var st = raw && typeof raw === 'object' ? raw : {};
    var cats = Array.isArray(st.cats) && st.cats.length === DEFAULT_CATS.length
      ? st.cats.map(function (c, i) {
          var d = DEFAULT_CATS[i];
          return {
            name: (typeof c.name === 'string' && c.name.trim()) ? c.name : d.name,
            emoji: d.emoji,
            food: clamp(c.food), mood: clamp(c.mood), energy: clamp(c.energy)
          };
        })
      : DEFAULT_CATS.map(function (d) { return { name: d.name, emoji: d.emoji, food: d.food, mood: d.mood, energy: d.energy }; });

    var now = Date.now();
    var last = typeof st.last === 'number' && st.last > 0 ? st.last : now;
    var hours = Math.min(48, (now - last) / 3600000);
    if (hours > 0.2) {
      cats.forEach(function (c) {
        c.food = clamp(c.food - hours * 5);
        c.mood = clamp(c.mood - hours * 4);
        c.energy = clamp(c.energy + hours * 3);
      });
    }
    var duty = typeof st.duty === 'number' ? st.duty : (new Date().getDate() % cats.length);
    return {
      cats: cats,
      duty: ((duty % cats.length) + cats.length) % cats.length,
      pets: typeof st.pets === 'number' ? st.pets : 0,
      last: now
    };
  }

  var state = null;

  function bar(cls, val) {
    return '<span class="bar"><span class="fill ' + cls + '" style="width:' + val + '%"></span></span>' +
           '<span style="width:22px;text-align:right">' + val + '</span>';
  }

  function render() {
    var box = document.getElementById('cats');
    box.innerHTML = '';
    state.cats.forEach(function (c, i) {
      var el = document.createElement('div');
      el.className = 'cat' + (i === state.duty ? ' on' : '');
      el.innerHTML =
        '<div class="cat-top">' +
          '<span class="cat-emoji">' + c.emoji + '</span>' +
          '<input class="cat-name" data-i="' + i + '" value="' + c.name.replace(/"/g, '&quot;') + '" />' +
          (i === state.duty ? '<span class="badge">值班中</span>' : '') +
        '</div>' +
        '<div class="meters">' +
          '<div class="meter"><span>饱食</span>' + bar('f-food', c.food) + '</div>' +
          '<div class="meter"><span>心情</span>' + bar('f-mood', c.mood) + '</div>' +
          '<div class="meter"><span>精神</span>' + bar('f-energy', c.energy) + '</div>' +
        '</div>' +
        '<div class="acts">' +
          '<button class="btn" data-act="feed" data-i="' + i + '">喂饭</button>' +
          '<button class="btn" data-act="pet" data-i="' + i + '">撸一撸</button>' +
          '<button class="btn primary" data-act="duty" data-i="' + i + '">让它值班</button>' +
        '</div>';
      box.appendChild(el);
    });

    document.getElementById('dutyName').textContent = state.cats[state.duty].name;
    document.getElementById('tip').textContent = '累计撸猫 ' + state.pets + ' 次';
  }

  function touch() { state.last = Date.now(); save(state); render(); }

  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('button[data-act]');
    if (!b) return;
    var i = Number(b.getAttribute('data-i'));
    var c = state.cats[i];
    if (!c) return;
    var act = b.getAttribute('data-act');
    if (act === 'feed') { c.food = clamp(c.food + 18); c.mood = clamp(c.mood + 5); c.energy = clamp(c.energy + 2); }
    if (act === 'pet') { c.mood = clamp(c.mood + 15); c.energy = clamp(c.energy - 4); c.food = clamp(c.food - 2); state.pets += 1; }
    if (act === 'duty') { state.duty = i; c.mood = clamp(c.mood + 6); c.energy = clamp(c.energy - 3); }
    touch();
  });

  document.addEventListener('input', function (ev) {
    var el = ev.target;
    if (!el.classList || !el.classList.contains('cat-name')) return;
    var i = Number(el.getAttribute('data-i'));
    var v = el.value.trim().slice(0, 8);
    if (!v || !state.cats[i]) return;
    state.cats[i].name = v;
    if (i === state.duty) document.getElementById('dutyName').textContent = v;
  });
  document.addEventListener('change', function (ev) {
    if (ev.target.classList && ev.target.classList.contains('cat-name')) { touch(); }
  });

  function initSnapshot() {
    if (!api || !api.pet || typeof api.pet.captureSnapshot !== 'function') return;
    Promise.resolve(api.pet.captureSnapshot({ pose: 'current' })).then(function (snap) {
      if (snap && snap.dataUrl) {
        var img = document.getElementById('snap');
        img.src = snap.dataUrl;
        img.hidden = false;
        document.getElementById('fb').style.display = 'none';
      }
    }).catch(function () {});
  }

  function boot() {
    if (api && typeof api.ready === 'function') { Promise.resolve(api.ready()).catch(function () {}); }
    load().then(function (raw) {
      state = normalize(raw);
      render();
      initSnapshot();
      touch();
    }).catch(function () {
      state = normalize(null);
      render();
      initSnapshot();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else { boot(); }
})();
</script>
</body>
</html>
"""

ICON_SVG = (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" '
    'stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'
    '<path d="M4 9.5c0-2 1.6-3.5 3.5-3.5h9C18.4 6 20 7.5 20 9.5V15a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9.5z" '
    'fill="rgba(245,184,108,0.22)"/>'
    '<path d="M8 6 7 3.2 10 5"/><path d="M16 6l1-2.8L14 5"/>'
    '<circle cx="9.6" cy="12" r=".9" fill="currentColor"/><circle cx="14.4" cy="12" r=".9" fill="currentColor"/>'
    '<path d="M10.6 15.2c.9.7 1.9.7 2.8 0"/>'
    '</svg>'
)

MANIFEST = {
    "schemaVersion": 1,
    "id": SKILL_ID,
    "code": SKILL_CODE,
    "version": VERSION,
    "apiVersion": 1,
    "minClientVersion": "5.2.3",
    "author": "赵财猫值班",
    "authorUrl": "",
    "license": "Proprietary",
    "official": False,
    "featured": True,
    "category": "companion",
    "platforms": ["windows", "macos", "linux"],
    "offlineOnly": True,
    "permissions": ["pet.meta", "pet.snapshot", "storage.local"],
    "sourceUrl": "",
    "window": {"width": 460, "height": 640, "resizable": True, "minWidth": 400, "minHeight": 560},
    "name": {
        "zh-CN": "赵财猫的毛孩子们",
        "zh-TW": "趙財貓的毛孩子們",
        "en-US": "Zhao Cat's Fur Kids",
        "ja-JP": "趙財猫の毛むくじゃら家族",
        "ko-KR": "자오채묘의 털복숭이들",
        "es-ES": "Los peludos de Zhao Cat",
        "pt-BR": "Os peludos do Zhao Cat",
        "ru-RU": "Пушистики Чжао Кота",
        "de-DE": "Zhao Kätzchens Fellkinder",
    },
    "tagline": {
        "zh-CN": "五只毛孩子的值班表：喂饭、撸猫、派班，饿着回来它们会变瘦",
        "zh-TW": "五隻毛孩子的值班表：餵飯、撸貓、派班，餓著回來牠們會變瘦",
        "en-US": "Duty roster for five fur kids: feed, pet, assign shifts — they thin out while you're away",
    },
    "description": {
        "zh-CN": (
            "五只毛孩子一人一张卡：饱食、心情、精神三条状态条按真实时间衰减，关掉窗口过几小时再打开，"
            "它们会饿瘦一点、精神反而更足。喂饭、撸一撸、点「让它值班」都能立刻看到数值变化，"
            "今天的值班猫会高亮，默认按日期轮换，也可以手动改。猫名点一下就能改成你自己家里的名字，"
            "累计撸猫次数会一直记着。100% 本地运行，不联网、不上传。"
        ),
        "zh-TW": (
            "五隻毛孩子一人一張卡：飽食、心情、精神三條狀態條依真實時間衰减，關掉視窗幾小時再打開，"
            "牠們會餓瘦一點。餵飯、撸一撸、派班都即時生效，今天的值班貓會高亮。貓名點一下就能改成自己家的名字。"
        ),
        "en-US": (
            "Five cats, five cards. Hunger, mood and energy decay in real time while the window is closed. "
            "Feed, pet, or assign the shift — the duty cat is highlighted and rotates by date. Rename any cat inline. "
            "Fully local, no network."
        ),
    },
    "privacyNote": {
        "zh-CN": "100% 纯本地：零网络请求，状态只写在本机技能存储里，不采集任何键盘或屏幕内容。",
        "zh-TW": "100% 純本地：零網路請求，狀態只寫在本機技能儲存裡。",
        "en-US": "100% local: zero network requests, state stored on this device only.",
    },
    "iconSvg": ICON_SVG,
}


def main():
    os.makedirs(PACKS, exist_ok=True)
    os.makedirs(OWN, exist_ok=True)

    pack_name = "%s@%s.kcskill.json" % (SKILL_ID, VERSION)
    pack = {
        "schemaVersion": 1,
        "id": SKILL_ID,
        "code": SKILL_CODE,
        "version": VERSION,
        "apiVersion": 1,
        "minClientVersion": MANIFEST["minClientVersion"],
        "manifest": MANIFEST,
        "bundleHtml": BUNDLE_HTML,
    }
    raw = json.dumps(pack, ensure_ascii=False, separators=(",", ":"))
    data = raw.encode("utf-8")
    sha = hashlib.sha256(data).hexdigest()

    pack_path = os.path.join(PACKS, pack_name)
    with open(pack_path, "wb") as f:
        f.write(data)

    entry = dict(MANIFEST)
    entry["sourcePath"] = ""
    entry["packFile"] = "packs/" + pack_name
    entry["packSha256"] = sha
    entry["packBytes"] = len(data)

    own_path = os.path.join(OWN, "own_entries.json")
    entries = []
    if os.path.exists(own_path):
        try:
            entries = json.load(open(own_path, encoding="utf-8"))
        except Exception:
            entries = []
    entries = [e for e in entries if e.get("id") != SKILL_ID]
    entries.insert(0, entry)
    with open(own_path, "w", encoding="utf-8") as f:
        json.dump(entries, f, ensure_ascii=False, indent=1)

    print("技能包：", pack_path)
    print("大小：%d 字节   SHA256：%s" % (len(data), sha))
    print("技能码：", SKILL_CODE)
    print("自有条目：%d 个（%s）" % (len(entries), own_path))


if __name__ == "__main__":
    main()
