(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const r of n.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function a(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(s){if(s.ep)return;s.ep=!0;const n=a(s);fetch(s.href,n)}})();const Qt=45e3,Be=1500;function ea(e,t){const a=e==="guide"?"skills/guide":e==="coop"?"skills/coop":"skills";return t==="zh"?`/${a}/`:`/${t}/${a}/`}function ta(e){try{const t=document.referrer||"";if(t){const a=new URL(t),o=a.hostname.toLowerCase();if(o==="wuzihan1599.github.io"||o==="www.wuzihan1599.github.io"||o==="wumao.vip.cpolar.cn"||o==="www.wumao.vip.cpolar.cn"){const s=(a.pathname||"/").toLowerCase();return s==="/skills"||s.startsWith("./skills/")?"":s==="/skins"||s.startsWith("/skins/")||s==="/skin"||s==="/skin/"?"zhaocaimao-skins":"zhaocaimao-home"}if(o)return o.slice(0,32)}}catch{}try{const t=new URLSearchParams(e),a=(t.get("from")||t.get("src")||"").trim().toLowerCase();if(a==="client"||a==="app"||a==="desktop")return"zhaocaimao-client"}catch{}return""}function aa(e){try{const t=new URLSearchParams(e),a=(t.get("utm_source")||t.get("from")||"").trim();if(!a)return"";const o=(t.get("utm_campaign")||"").trim();return(o?`${a}/${o}`:a).replace(/[^A-Za-z0-9._:/-]/g,"").slice(0,36)}catch{return""}}function oa(e,t){const a={notifyContextChanged:()=>{}},o=window.location.hostname.toLowerCase();if(o!=="wuzihan1599.github.io"&&o!=="www.wuzihan1599.github.io")return a;const s=window.location.search||"",n=ta(s),r=aa(s),l=new Uint8Array(12);try{window.crypto.getRandomValues(l)}catch{for(let I=0;I<l.length;I+=1)l[I]=Math.floor(Math.random()*256)}const p=Array.from(l,I=>I.toString(16).padStart(2,"0")).join("");let h=e(),c=t(),d=0,m="",g=!1,u=!1,v=null;const f=()=>ea(h,t()||c),C=(I,D)=>{const B=D||f(),b={s:p,p:B};I==="leave"?b.a="leave":u||(u=!0,n&&(b.r=n),r&&(b.u=r));const x=JSON.stringify(b);try{if(I==="leave"&&navigator.sendBeacon){navigator.sendBeacon("/api/online",new Blob([x],{type:"text/plain;charset=UTF-8"}));return}fetch("/api/online",{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:x,keepalive:!0,credentials:"omit"}).catch(()=>{})}catch{}},w=(I=!1)=>{if(document.hidden)return;const D=f(),B=Date.now(),x=!!(m&&D!==m)?Be:15e3;!I&&B-d<x||(d=B,m=D,g=!1,C("ping",D))},k=I=>{v!==null&&window.clearTimeout(v),v=window.setTimeout(()=>{v=null,w(!0)},I)};return k(900),window.setInterval(()=>{document.hidden||w(!0)},Qt),document.addEventListener("visibilitychange",()=>{document.hidden||w(!1)}),window.addEventListener("pagehide",()=>{g||(g=!0,C("leave",m||f()))}),{notifyContextChanged(I,D){if(h=I,D&&(c=D),f()===m||!m)return;const b=Date.now();b-d>=Be?w(!0):k(Be-(b-d)+50)}}}const sa=[{id:"cat-doudizhu",code:"",version:"5.2.8",comingSoonVersion:"5.2.8",apiVersion:3,minClientVersion:"5.2.8",author:"赵财猫值班",license:"MIT",official:!0,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"三猫斗地主","zh-TW":"三貓鬥地主","en-US":"3-Cat Dou Dizhu","ja-JP":"三猫闘地主","ko-KR":"세 고양이 두디주","es-ES":"Dou Dizhu de 3 Gatos","pt-BR":"Dou Dizhu dos 3 Gatos","ru-RU":"Доу Дичжу 3 Котов","de-DE":"3-Katzen-Dou-Dizhu"},tagline:{"zh-CN":"官方出品：经典3猫联机斗地主，支持1人练牌、2猫补AI、3猫全真人同桌与4猫房观战，含叫分翻倍、炸弹王炸春天与单播防偷看","zh-TW":"官方出品：經典3貓連線鬥地主，支援1人練牌、2貓補AI、3貓全真人同桌與4貓房觀戰，含叫分翻倍、炸彈王炸春天與單播防偷看","en-US":"Official 3-Cat Dou Dizhu: classic 54-card landlord vs peasants with 1/2/3-point bidding, bombs, rockets, Spring bonus, smart peasant-teamwork AI, and 2–3 cat Visit co-op (4th cat spectates) via host-unicast hands","ja-JP":"公式：定番54枚の3猫闘地主。1〜3点ビッド、爆弾・ロケット・春天2倍、賢い農民連携AIを搭載。1人練習から2〜3猫のリアルタイム対戦（4匹目は観戦）に対応","ko-KR":"공식 3고양이 두디주: 정통 54장 지주 대 농민 대결, 1~3점 베팅, 폭탄·로켓·춘천 배수, 협동 AI, 2~3고양이 실시간 방문 멀티(4번째 고양이 관전) 지원","es-ES":"Dou Dizhu oficial de 3 gatos: 54 cartas con subasta 1–3, bombas, cohete, bono Primavera, IA cooperativa y multijugador de 2–3 gatos (4.º espectador)","pt-BR":"Dou Dizhu oficial dos 3 gatos: baralho de 54 cartas com lances 1–3, bombas, foguete, bônus Primavera, IA cooperativa e online para 2–3 gatos (4.º assiste)","ru-RU":"Официальный Доу Дичжу 3 Котов: 54 карты, торги 1–3, бомбы, ракета, бонус «Весна», командный ИИ и онлайн на 2–3 котов (4-й наблюдает)","de-DE":"Offizielles 3-Katzen-Dou-Dizhu: 54 Karten, 1–3-Punkte-Reizen, Bomben, Rakete, Frühlingsbonus, Team-KI und 2–3-Katzen-Online-Koop (4. Katze schaut zu)"},description:{"zh-CN":"赵财猫值班 官方出品的经典三猫斗地主牌馆！完整还原标准 54 张牌规则：17 张起手 + 3 张明暗底牌、1/2/3 分叫地主（全员不叫自动重发）、全部 14 种正宗牌型（单张、对子、三不带、三带一/二、顺子、连对、飞机及带单/对翅膀、四带二单/两对、炸弹、王炸）与春天/反春天翻倍机制。内置懂配合的智能猫 AI（绝不炸队友、报单送小牌、敌方报单卡死），支持零门槛单猫随时开局；进入 2–4 猫串门房间后一键邀请上桌，2 猫自动补 1 只 AI、3 猫全真人巅峰对决、4 猫房第 4 只猫自动进入观战席随时加油，房主权威单播发牌防偷看，断线自动 AI 托管不卡局。","zh-TW":"赵财猫值班 官方出品的經典三貓鬥地主牌館！完整還原標準 54 張牌規則：17 張起手 + 3 張明暗底牌、1/2/3 分叫地主（全員不叫自動重發）、全部 14 種正宗牌型與春天/反春天翻倍機制。內建懂配合的智慧貓 AI，支援單貓隨時開局；進入 2–4 貓串門房間後一鍵邀請上桌，2 貓自動補 1 隻 AI、3 貓全真人巔峰對決、4 貓房第 4 隻貓自動進入觀戰席，房主權威單播發牌防偷看。","en-US":"Official 赵财猫值班 3-Cat Dou Dizhu Parlor! Authentic 54-card rules: 17-card hands + 3 kitty cards, 1/2/3-point Landlord bidding with auto-redeal on triple pass, all 14 official combo types (Single, Pair, Triple, Triple+1/+2, Straight, Double Straight, Airplane + wings, Four+2, Bomb ×2, Rocket ×2), and Spring / Anti-Spring ×2 bonuses. Includes peasant-teamwork AI, instant solo practice, and live 2–3 cat Visit multiplayer (with AI fill for 2 cats and spectator mode for a 4th cat in 4-cat rooms) backed by host-authoritative unicast private hands.","ja-JP":"赵财猫值班公式の三猫闘地主パーラー。54枚・17枚配牌＋底札3枚、1〜3点ビッド、全14種の役、爆弾・王炸・春天2倍まで本格再現。農民連携AIを搭載し、ソロ練習はもちろん2猫＋AI1匹、3猫フル対戦、4猫ルームの観戦席までシームレスに対応。ホスト単播配牌で覗き見防止。","ko-KR":"赵财猫值班 공식 세 고양이 두디주! 54장 정통 규칙(17장+바닥패 3장, 1~3점 지주 경매, 14종 족보, 폭탄·로켓·춘천 2배)을 완벽 구현. 농민 협동 AI로 솔로 연습은 물론 2고양이+AI, 3고양이 실시간 대결, 4고양이 방 관전까지 지원하며 방장 유니캐스트 배패로 엿보기를 차단합니다.","es-ES":"Salón oficial de Dou Dizhu de 3 Gatos de 赵财猫值班 con las 54 cartas, 14 combinaciones oficiales, subasta 1–3, bombas, cohete y bono Primavera. IA cooperativa de campesinos, práctica en solitario y multijugador en vivo de 2–3 gatos (4.º en modo espectador) con reparto unicast seguro.","pt-BR":"Salão oficial de Dou Dizhu dos 3 Gatos da 赵财猫值班 com baralho de 54 cartas, 14 combinações oficiais, lances 1–3, bombas, foguete e bônus Primavera. IA cooperativa, modo solo e multiplayer de 2–3 gatos (4.º espectador) com distribuição unicast segura.","ru-RU":"Официальный клуб Доу Дичжу 3 Котов от 赵财猫值班: все 14 комбинаций, торги 1–3, бомбы, ракета и бонус «Весна». Командный ИИ крестьян, тренировка соло и онлайн-игра на 2–3 котов (4-й в режиме зрителя) с защищённой юникаст-раздачей.","de-DE":"Offizieller 赵财猫值班-3-Katzen-Dou-Dizhu-Salon mit allen 14 Kombinationen, 1–3-Reizen, Bomben, Rakete und Frühlingsbonus. Mit Team-KI, Solo-Modus und 2–3-Katzen-Online-Multiplayer (4. Katze als Zuschauer) samt sicherer Unicast-Verteilung."},privacyNote:{"zh-CN":"沙箱内完全离线，零外网直连，不读取按键内容或本地文件。联机采用房主点对点单播发牌（toUid）防偷看，仅通过宿主安全中继传输纯 ASCII 牌面编码、叫分/出牌枚举与预设短表情 ID，陌生人房全程零自由文本；战绩与静音偏好仅存于本地隔离存储。","zh-TW":"沙箱內完全離線，零外網直連，不讀取按鍵內容或本機檔案。連線採用房主點對點單播發牌防偷看，僅透過宿主安全中繼傳輸純 ASCII 牌面編碼、叫分/出牌列舉與預設短表情 ID，陌生人房全程零自由文字；戰績僅存於本機隔離儲存。","en-US":"Fully offline inside the sandbox with zero direct network access and no keystroke/disk reads. Multiplayer uses host-unicast private hands (toUid) with pure ASCII card codes, action enums, and preset emote IDs (zero free text in stranger rooms). Match stats stay in isolated local storage.","ja-JP":"サンドボックス内は完全オフライン。ホスト単播（toUid）で手札を個別配信し、短いASCIIカードIDと定型スタンプのみ安全リレーで送受信。戦績はローカル隔離ストレージのみに保存されます。","ko-KR":"샌드박스 내 완전 오프라인. 방장 유니캐스트(toUid) 배패와 짧은 ASCII 카드 코드·프리셋 이모트만 안전 중계로 전달하며 전적은 로컬 격리 저장소에만 보관됩니다.","es-ES":"Totalmente sin conexión en el sandbox. Reparto unicast por anfitrión (toUid) con códigos ASCII cortos de cartas y gestos predefinidos. Estadísticas solo en almacenamiento local.","pt-BR":"Totalmente offline no sandbox. Distribuição unicast pelo anfitrião (toUid) com códigos ASCII curtos e emotes predefinidos. Estatísticas apenas no armazenamento local.","ru-RU":"Полностью офлайн в песочнице. Юникаст-раздача хостом (toUid) с короткими ASCII-кодами карт и предустановленными эмоциями. Статистика хранится локально.","de-DE":"Vollständig offline in der Sandbox. Host-Unicast-Verteilung (toUid) mit kurzen ASCII-Kartencodes und Preset-Emotes. Statistiken bleiben im lokalen Speicher."},sourceUrl:"",packFile:"",packSha256:"",packBytes:0},{id:"cat-mahjong",code:"",version:"5.2.8",comingSoonVersion:"5.2.8",apiVersion:3,minClientVersion:"5.2.8",author:"赵财猫值班",license:"MIT",official:!0,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"四猫麻将","zh-TW":"四貓麻將","en-US":"4-Cat Mahjong","ja-JP":"四猫マージャン","ko-KR":"네 고양이 마작","es-ES":"Mahjong de 4 Gatos","pt-BR":"Mahjong dos 4 Gatos","ru-RU":"Маджонг 4 котов","de-DE":"Vier-Katzen-Mahjong"},tagline:{"zh-CN":"官方出品：6大主流玩法任选（国标/四川血战/血流成河/红中赖子/广东推倒胡/日本立直），单猫AI练牌与2–4猫串门联机","zh-TW":"官方出品：6大主流玩法任選（國標/四川血戰/血流成河/紅中賴子/廣東推倒胡/日本立直），單貓AI練牌與2–4貓串門聯機","en-US":"Official: 6 mainstream Mahjong modes (Classic, Sichuan Blood-Battle & Blood-River, Red-Dragon Wildcard, Cantonese, Japanese Riichi), solo AI & 2–4 cat co-op","ja-JP":"公式：6大主流ルール対応（国標・四川血戦・血流成河・紅中オールマイティ・広東・日本リーチ麻雀）、ソロAI練習＆2〜4猫対戦","ko-KR":"공식: 6대 인기 마작 모드(국표·쓰촨 혈전·혈류성하·홍중 라이즈·광둥·일본 리치 마작), 솔로 AI 연습 및 2~4인 방문 멀티","es-ES":"Oficial: 6 modos de Mahjong (Clásico, Sichuan Sangriento y Río de Sangre, Comodín Dragón Rojo, Cantonés y Riichi japonés), IA y coop 2–4 gatos","pt-BR":"Oficial: 6 modos de Mahjong (Clássico, Sichuan Batalha e Rio de Sangue, Curinga Dragão Vermelho, Cantonês e Riichi japonês), IA e coop 2–4 gatos","ru-RU":"Официально: 6 режимов маджонга (Классика, Сычуаньская битва и река, Хунчжун-джокер, Кантонский и японский Риичи), ИИ и кооп на 2–4 котов","de-DE":"Offiziell: 6 Mahjong-Modi (Klassik, Sichuan Blutkampf & Blutfluss, Roter-Drache-Joker, Kantonesisch & Japanisches Riichi), KI & 2–4-Katzen-Koop"},description:{"zh-CN":"奶油布丁猫猫麻将馆开张！一站内置全部 6 大主流麻将模式，顶部一键自由切换：国标大众（136张吃碰杠七对十三幺）、四川血战到底（108张定缺刮风下雨先胡离场继续血战）、四川血流成河（108张胡牌不停摸到牌墙空、连续进账爽翻天）、红中赖子麻将（112张红中万能替牌+胡牌抓鸟翻倍）、广东推倒胡（136张无吃快节奏+胡牌买马奖码）以及日本立直麻将（136张宝牌/立直宣言/一发/振听判定/常用役种）。支持自定义角色真头像上桌、单猫1+3智能AI练牌与2–4猫串门联机自动补AI，自带实时听牌余张提示、番型明细与清脆摸打音效。","zh-TW":"奶油布丁貓貓麻將館開張！一站內建全部 6 大主流麻將模式，頂部一鍵自由切換：國標大眾（136張）、四川血戰到底（108張定缺血戰）、四川血流成河（108張胡牌不停連胡到底）、紅中賴子麻將（112張紅中萬能牌+抓鳥翻倍）、廣東推倒胡（136張快節奏+買馬獎碼）與日本立直麻將（136張寶牌/立直/一發/振聽/常用役種）。支援自訂角色真實頭像上桌、單貓AI練牌與2–4貓串門連線自動補AI，附帶即時聽牌提示與清脆摸打音效。","en-US":"Welcome to the Cream-Pudding Cat Mahjong Parlor! Switch freely among all 6 mainstream Mahjong modes from the top bar: Classic 136-tile (Chi/Peng/Kong/7 Pairs/13 Orphans), Sichuan Blood-Battle 108-tile (Dingque void suit & 3-winner battle), Sichuan Blood-River 108-tile (keep winning repeatedly until wall exhaustion), Red-Dragon Wildcard 112-tile (universal Red Dragon wildcards + Catch-Bird bonus), Cantonese Tui-Dao-Hu 136-tile (fast no-Chi play + Buy-Horse horse-tile bonus), and Japanese Riichi 136-tile (Dora indicator, Riichi declaration, Ippatsu, Furiten check, and classic Yaku). Shows your custom character's real avatar at the table, with solo AI practice, 2–4 cat Visit co-op, live Ting hints, and crisp tile clack SFX.","ja-JP":"クリームプリン風のかわいい猫マージャン館が開店！定番6大ルールをワンクリック切替：国標136枚、四川血戦到底108枚（定缺・刮風下雨）、四川血流成河108枚（上がり後も流局まで連続和了）、紅中オールマイティ112枚（紅中万能牌＋鳥つかみボーナス）、広東推倒胡136枚（高速チーなし＋買馬）、日本リーチ麻雀136枚（ドラ表示・リーチ宣言・一発・フリテン判定・主要役）。カスタムキャラのアバター表示、ソロAI練習＆2〜4猫オンライン対戦、聴牌ヒント＆牌音付き。","ko-KR":"크림 푸딩 고양이 마작방 오픈! 6대 인기 마작 모드를 상단에서 자유롭게 전환하세요: 국표 136패, 쓰촨 혈전 108패(정결·과풍하우), 쓰촨 혈류성하 108패(화료 후에도 유국까지 연속 화료), 홍중 라이즈 112패(홍중 만능패+잡조 보너스), 광둥 투이다오후 136패(빠른 진행+매마 보너스), 일본 리치 마작 136패(도라·리치·일발·후리텐·주요 역). 커스텀 캐릭터 아바타 지원, 솔로 AI 및 2~4인 방문 멀티, 실시간 텐파이 힌트를 제공합니다.","es-ES":"¡Bienvenido al salón de Mahjong gatuno estilo pudín crema! Elige entre 6 modos completos: Clásico (136 fichas), Sichuan Batalla Sangrienta (108), Sichuan Río de Sangre (victorias continuas hasta vaciar el muro), Dragón Rojo Comodín (112 con bono de aves), Cantonés Tui-Dao-Hu (136 rápido con compra de caballos) y Riichi japonés (136 con Dora, Riichi, Furiten y Yaku). Con avatar de tu personaje personalizado, práctica contra IA, cooperativo 2–4 gatos y pistas de Ting en vivo.","pt-BR":"Bem-vindo ao salão de Mahjong felino estilo pudim de creme! Alterne entre 6 modos completos: Clássico (136 peças), Sichuan Batalha Sangrenta (108), Sichuan Rio de Sangue (vitórias contínuas), Dragão Vermelho Curinga (112 com bônus de pássaros), Cantonês Tui-Dao-Hu (136 com compra de cavalos) e Riichi japonês (136 com Dora, Riichi, Furiten e Yaku). Exibe o avatar real do seu personagem customizado, com treino solo, coop 2–4 gatos e dicas de Ting ao vivo.","ru-RU":"Добро пожаловать в уютный кошачий зал маджонга в стиле крем-пудинга! 6 популярных режимов на выбор: Классика (136 костей), Сычуаньская кровавая битва (108), Кровавая река (серия побед до конца стены), Хунчжун-джокер (112 с бонусом птиц), Кантонский Туй-Дао-Ху (136 с покупкой лошадей) и японский Риичи (136 с Дора, Риичи, Фуритэн и Яку). Поддержка аватара вашего персонажа, соло-ИИ, онлайн на 2–4 котов и подсказки тэмпая.","de-DE":"Willkommen im süßen Creme-Pudding-Katzen-Mahjong-Salon! Wähle frei aus 6 beliebten Modi: Klassik (136 Steine), Sichuan-Blutkampf (108), Sichuan-Blutfluss (weitergewinnen bis Mauerende), Roter-Drache-Joker (112 mit Vogel-Bonus), Kantonesisch Tui-Dao-Hu (136 mit Pferde-Bonus) und Japanisches Riichi (136 mit Dora, Riichi, Furiten & Yaku). Zeigt den echten Avatar deines eigenen Charakters, mit Solo-KI, 2–4-Katzen-Koop und Live-Ting-Hinweisen."},privacyNote:{"zh-CN":"沙箱内完全离线，零外网连接，不读取任何按键内容或磁盘文件。权限说明：visit.coop 仅通过宿主安全中继传输短 ASCII 牌面代号、动作枚举与预设表情 ID（房主单播发牌防偷看，陌生人房零自由文本）；pet.meta 仅读取猫咪昵称、品种与头像数据用于牌桌展示；pet.react 仅在胡牌/杠牌时触发桌宠反应；storage.local 仅保存本地战绩、规则偏好与静音设置。","zh-TW":"沙箱內完全離線，零外網連線，不讀取任何按鍵內容或磁碟檔案。權限說明：visit.coop 僅透過宿主安全中繼傳輸短 ASCII 牌面代號、動作枚舉與預設表情 ID（房主單播發牌防偷看，陌生人房零自由文字）；pet.meta 僅讀取貓咪暱稱、品種與頭像資料用於牌桌展示；pet.react 僅在胡牌／槓牌時觸發桌寵反應；storage.local 僅儲存本機戰績、規則偏好與靜音設定。","en-US":"Fully offline inside the sandbox with zero external network access, never reading keystrokes or disk paths. Permissions: visit.coop only transmits short ASCII tile tokens, action enums, and preset emote IDs via the host relay (host unicasts private hands to prevent peeking; zero free text in stranger rooms); pet.meta only reads cat name, breed, and avatar data for table seats; pet.react only triggers pet animations on Hu/Kong; storage.local only stores local match stats, mode preference, and mute state.","ja-JP":"サンドボックス内は完全オフラインで外部通信は一切なく、キー入力やディスクパスを読み取りません。権限：visit.coop は短いASCII牌コード・行動種別・定型スタンプIDのみをホスト経由で送受信（ホストのユニキャスト配牌で覗き見防止、見知らぬルームは自由文字ゼロ）。pet.meta は猫の名前・品種・アバターを座席表示に使用。pet.react は上がり／カン時の反応演出のみ。storage.local は戦績・ルール設定・ミュート状態のみを保存。","ko-KR":"샌드박스 내 완전 오프라인으로 외부 접속이 없으며 키 입력이나 디스크 경로를 읽지 않습니다. 권한: visit.coop은 짧은 ASCII 패 토큰·동작 코드·프리셋 이모트 ID만 호스트 중계로 전송(방장 유니캐스트 배패로 엿보기 차단, 낯선 방 자유 텍스트 0). pet.meta는 좌석 표시용 이름·품종·아바타만 읽습니다. pet.react는 화료/깡 시 반응만 실행합니다. storage.local은 전적·모드·음소거 설정만 저장합니다.","es-ES":"Totalmente sin conexión dentro del sandbox y sin leer nunca teclas ni rutas de disco. Permisos: visit.coop solo envía códigos ASCII cortos de fichas, acciones y gestos predefinidos por el relé del host (reparto unicast anti-espionaje, cero texto libre en salas con desconocidos); pet.meta solo lee nombre, raza y avatar para los asientos; pet.react solo activa animaciones al ganar o hacer Kong; storage.local solo guarda estadísticas locales, modo y silencio.","pt-BR":"Totalmente offline no sandbox, sem acesso externo e sem ler teclas ou caminhos do disco. Permissões: visit.coop transmite apenas códigos ASCII curtos de peças, ações e emotes predefinidos pelo relé do host (distribuição unicast anti-espionagem; zero texto livre com desconhecidos); pet.meta lê apenas nome, raça e avatar para a mesa; pet.react dispara reações ao vencer/fazer Kong; storage.local salva apenas estatísticas, modo e mudo.","ru-RU":"Полностью офлайн в песочнице, без выхода в сеть и чтения клавиш или диска. Разрешения: visit.coop передаёт только короткие ASCII-токены костей, коды действий и ID эмоций через ретранслятор хоста (юникаст-раздача от хоста, без свободного текста в комнатах с незнакомцами); pet.meta читает имя, породу и аватар для стола; pet.react запускает реакции при Ху/Конге; storage.local хранит только статистику, режим и звук.","de-DE":"Vollständig offline in der Sandbox ohne externen Netzwerkzugriff und ohne Lesen von Tasten oder Dateipfaden. Berechtigungen: visit.coop überträgt nur kurze ASCII-Stein-Tokens, Aktionscodes und Preset-Emote-IDs über das Host-Relay (Unicast-Verteilung gegen Spicken, kein Freitext in Fremden-Räumen); pet.meta liest nur Name, Rasse und Avatar für den Tisch; pet.react löst Reaktionen bei Hu/Kong aus; storage.local speichert nur Statistik, Modus und Stummschaltung."},sourceUrl:"",packFile:"",packSha256:"",packBytes:0},{id:"cat-guandan",code:"",version:"5.2.8",comingSoonVersion:"5.2.8",apiVersion:3,minClientVersion:"5.2.8",author:"赵财猫值班",license:"MIT",official:!0,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"四猫掼蛋","zh-TW":"四貓摜蛋","en-US":"4-Cat Guandan","ja-JP":"四猫グアンダン","ko-KR":"네 고양이 관단","es-ES":"Guandan de 4 Gatos","pt-BR":"Guandan dos 4 Gatos","ru-RU":"Гуаньдань 4 Котов","de-DE":"4-Katzen-Guandan"},tagline:{"zh-CN":"正宗两副牌108张2v2掼蛋：红桃逢人配、同花顺压五炸、接风进贡抗贡、竖列理牌与2-4猫实时联机","zh-TW":"正宗兩副牌108張2v2摜蛋：紅桃逢人配、同花順壓五炸、接風進貢抗貢、豎列理牌與2-4貓即時連線","en-US":"Authentic 108-card 2v2 Guandan: Heart wildcards, Straight Flush over 5-Bomb, Catch-the-Wind, Tribute/Anti-Tribute, column hand & 2-4 cat online co-op","ja-JP":"本格108枚2v2グアンダン：ハート万能札、同花順＞5爆弾、接風・進貢/抗貢、縦列手札整理＆2〜4猫オンライン対戦","ko-KR":"정통 108장 2v2 관단: 하트 와일드카드, 스트레이트 플러시>5폭탄, 접풍·진공/항공, 세로 패 정리 및 2~4고양이 온라인 협동","es-ES":"Guandan 2v2 auténtico de 108 cartas: comodín de corazones, escalera de color sobre bomba de 5, tributos, mano en columnas y cooperativo 2-4 gatos","pt-BR":"Guandan 2v2 autêntico de 108 cartas: curinga de copas, straight flush sobre bomba de 5, tributo/antitributo, mão em colunas e coop 2-4 gatos","ru-RU":"Аутентичный Гуаньдань 2 на 2 (108 карт): червовый джокер-подмена, стрит-флеш сильнее 5-бомбы, дань/отпор и онлайн для 2–4 котов","de-DE":"Authentisches 108-Karten-2v2-Guandan: Herz-Joker, Straight Flush schlägt 5er-Bombe, Tribut/Anti-Tribut, Spaltenhand & 2-4-Katzen-Koop"},description:{"zh-CN":"赵财猫值班 官方出品的奶油布丁猫猫掼蛋馆！完整还原正宗两副牌 108 张 2v2 团队升级规则：支持 2→A 逐级晋升、红桃级牌逢人配（可配同花顺与多炸）、官方炸弹阶梯（4炸＜5炸＜同花顺＜6炸＜7炸＜8炸＜天王炸）、头游断牌队友接风、单下/双下进贡还贡与双大王抗贡。专为 27 张手牌设计的专业竖列理牌与一键炸弹置左，支持自定义角色真头像上桌，搭配懂配合顺队友的 2v2 智能猫 AI、实时牌型识别、程序化音效，以及 2–4 猫串门联机自动补齐 AI 与点对点加密发牌。","zh-TW":"赵财猫值班 官方出品的奶油布丁貓貓摜蛋館！完整還原正宗兩副牌 108 張 2v2 團隊升級規則：支援 2→A 逐級晉升、紅桃級牌逢人配（可配同花順與多炸）、官方炸彈階梯（4炸＜5炸＜同花順＜6炸＜7炸＜8炸＜天王炸）、頭游斷牌隊友接風、單下/雙下進貢還貢與雙大王抗貢。專為 27 張手牌設計的專業豎列理牌與一鍵炸彈置左，支援自訂角色真實頭像上桌，搭配懂配合順隊友的 2v2 智慧貓 AI 與 2–4 貓即時連線。","en-US":"Official 赵财猫值班 Cream-Pudding Cat Guandan Club featuring complete 108-card 2v2 rules: level progression from 2 to A, Heart Level Wildcards (forming Straight Flushes and Bombs), exact bomb hierarchy (4-Bomb < 5-Bomb < Straight Flush < 6-Bomb+ < Four-Joker Bomb), teammate Catch-the-Wind, single/double Tribute & Return with double Red-Joker Anti-Tribute. Built with an ergonomic vertical-column 27-card hand layout, one-click Bomb/SF sorting, real custom character avatar display, smart cooperative 2v2 cat AI, procedural Web Audio SFX, and 2-4 cat online co-op with host-unicast private hands.","ja-JP":"赵财猫值班公式の4猫グアンダン。2組108枚の本格2v2ルール（2→A昇級、ハート級札の万能ワイルドカード、4爆弾＜5爆弾＜同花順＜6爆弾以上＜天王爆弾、接風、進貢・還貢・双大王抗貢）を完全実装。27枚の手札が見やすい縦列整理と爆弾左寄せ、味方連携AI、効果音、2〜4猫オンライン対戦＋AI自動補完に対応。","ko-KR":"赵财猫值班 공식 4고양이 관단 클럽. 2벌 108장 정통 2v2 규칙(2→A 승급, 하트 급패 만능 와일드카드, 4폭탄<5폭탄<스트레이트 플러시<6폭탄+<천왕폭탄, 접풍, 진공/환공 및 쌍대왕 항공)을 완벽 구현했습니다. 27장 세로 정렬·폭탄 자동 좌측 배치, 팀워크 AI, 효과음, 2~4고양이 온라인 협동을 지원합니다.","es-ES":"Club oficial de Guandan 2v2 de 赵财猫值班 con las 108 cartas y reglas auténticas: ascenso del 2 al As, comodines de corazones, jerarquía oficial de bombas (4 < 5 < Escalera de Color < 6+ < 4 Comodines), pase de viento al compañero, tributo/devolución y antitributo con doble comodín rojo. Incluye mano en columnas para 27 cartas, orden por bombas, IA cooperativa y multijugador 2-4 gatos.","pt-BR":"Clube oficial de Guandan 2v2 do 赵财猫值班 com 108 cartas e regras autênticas: progressão de nível do 2 ao Ás, curingas de copas, hierarquia oficial de bombas (4 < 5 < Straight Flush < 6+ < 4 Curingas), passe de vento ao parceiro, tributo/devolução e antitributo com dois curingas vermelhos. Traz mão em colunas para 27 cartas, ordenação de bombas, IA cooperativa e online 2-4 gatos.","ru-RU":"Официальный клуб Гуаньдань 2 на 2 от 赵财猫值班 на 108 карт: повышение уровня от 2 до Туза, червовые козыри-подмены, официальная иерархия бомб (4 < 5 < стрит-флеш < 6+ < 4 джокера), перехват хода партнёром, дань/возврат и анти-дань двумя красными джокерами. Удобная колоночная раскладка 27 карт, умный кооперативный ИИ и онлайн на 2–4 котов.","de-DE":"Offizieller 赵财猫值班-Guandan-Club mit authentischen 108-Karten-2v2-Regeln: Stufenaufstieg von 2 bis Ass, Herz-Level-Joker, offizielle Bomben-Hierarchie (4er < 5er < Straight Flush < 6er+ < 4-Joker-Bombe), Partner-Windfang, Tribut/Rückgabe und Anti-Tribut bei zwei roten Jokern. Mit vertikaler 27-Karten-Spaltenansicht, Bomben-Sortierung, Team-KI und 2-4-Katzen-Online-Koop."},privacyNote:{"zh-CN":"沙箱内零直连外网；联机发牌采用房主点对点定向发送，仅经宿主安全中继传输纯 ASCII 牌面编码与预设短表情标识，陌生人房间全程零自由文本，战绩仅存于本地隔离存储。","zh-TW":"沙箱內零直連外網；連線發牌採用房主點對點定向發送，僅經宿主安全中繼傳輸純 ASCII 牌面編碼與預設短表情標識，陌生人房間全程零自由文字，戰績僅存於本機隔離儲存。","en-US":"Zero direct network access in sandbox. Private hands are unicast by the host via 赵财猫值班's secure relay using compact ASCII card codes and preset emote IDs with zero free text in stranger rooms. Stats stay in local isolated storage.","ja-JP":"サンドボックス内からの直接通信なし。手札はホストから個別送信され、短いASCIIカードIDと定型スタンプIDのみ安全リレーで送受信。戦績はローカル隔離ストレージのみに保存されます。","ko-KR":"샌드박스 내 직접 네트워크 통신 없음. 비공개 손패는 호스트가 개별 전송하며 짧은 ASCII 카드 코드와 프리셋 이모트 ID만 안전 중계로 전달됩니다. 전적은 로컬 격리 저장소에만 보관됩니다.","es-ES":"Sin acceso directo a red en el sandbox. Las manos privadas se envían por unicast del anfitrión usando códigos ASCII cortos de cartas y gestos predefinidos. Las estadísticas se guardan localmente.","pt-BR":"Sem acesso direto à rede no sandbox. As mãos privadas são enviadas por unicast do anfitrião usando códigos ASCII curtos de cartas e gestos predefinidos. O histórico fica no armazenamento local.","ru-RU":"Прямой доступ в сеть отключён. Закрытые карты рассылаются хостом адресно через безопасный ретранслятор в виде коротких ASCII-кодов без свободного текста. Статистика хранится локально.","de-DE":"Kein direkter Netzwerkzugriff in der Sandbox. Private Karten werden per Host-Unicast als kurze ASCII-Codes über das sichere Host-Relay übertragen, ohne Freitext. Statistiken bleiben lokal."},sourceUrl:"",packFile:"",packSha256:"",packBytes:0},{id:"cat-box-gp",code:"",version:"5.2.8",comingSoonVersion:"5.2.8",apiVersion:3,minClientVersion:"5.2.8",author:"赵财猫值班",license:"MIT",official:!0,category:"game",platforms:["windows","macos","linux"],permissions:["activity.daily_stats","pet.snapshot","pet.meta","pet.react","storage.local"],offlineOnly:!0,name:{"zh-CN":"四猫飞车","zh-TW":"四貓飛車","en-US":"4-Cat Speed GP 3D","ja-JP":"4匹にゃんこスピードGP 3D","ko-KR":"네 고양이 스피드 GP 3D","es-ES":"GP Velocidad 4 Gatos 3D","pt-BR":"GP Velocidade 4 Gatos 3D","ru-RU":"Кото-Спид GP 3D","de-DE":"4-Katzen Speed GP 3D"},tagline:{"zh-CN":"单机畅玩 1 人 vs 3 位 AI 车神！5 大经典喵化赛道 + Blender 3D 三阶战车库 + 道具赛 + 5 首原创人声车载电台 & 本地歌单","zh-TW":"單機暢玩 1 人 vs 3 位 AI 車神！5 大經典喵化賽道 + Blender 3D 三階戰車庫 + 道具賽 + 5 首原創人聲車載電台與本機歌單","en-US":"True WebGL 3D kart drift racer! 5 classic cat-themed tracks, Blender 3D 3-tier garage, Item Mode, 460 km/h CWW & 5-track vocal car radio + local playlist!","ja-JP":"本格WebGL 3Dドリフトレース！5大クラシックにゃんこコース・Blender 3D三段階ガレージ・アイテム戦・460km/h CWW＆5曲オリジナルボーカルラジオ搭載！","ko-KR":"리얼 WebGL 3D 드리프트 레이싱! 5대 클래식 고양이 트랙·Blender 3D 3단계 차고·아이템전·460km/h CWW & 5곡 오리지널 보컬 라디오!","es-ES":"Carreras 3D WebGL: 5 circuitos felinos clásicos, garaje 3D Blender de 3 niveles, modo objetos, CWW a 460 km/h y radio vocal con 5 temas originales.","pt-BR":"Corrida 3D WebGL: 5 pistas felinas clássicas, garagem 3D Blender de 3 níveis, modo itens, CWW a 460 km/h e rádio vocal com 5 faixas originais.","ru-RU":"3D WebGL дрифт-гонки: 5 классических трасс, 3D-гараж Blender (3 класса), режим предметов, CWW 460 км/ч и авто-радио с 5 оригинальными треками!","de-DE":"Echter WebGL-3D-Drift-Racer: 5 klassische Katzen-Strecken, Blender-3D-Garage, Item-Modus, 460 km/h CWW & Autoradio mit 5 Original-Songs!"},description:{"zh-CN":"赵财猫值班 官方真 3D WebGL 竞速漂移大作！零外链硬件加速 3D 引擎 1:1 复刻《老街喵工地》经典实景：阳光老街精品商铺与绿黄猫耳拱门、黄色波纹工地围挡与真 3D 工地飞跃坡（飞跃腾空+落地小喷直冲橙红安全喵厂房门！）、尘光工地大 U 弯漂移广场与摩天轮天际线、猫爪集装箱与三弯管工业高墙直道，以及横跨碧绿河面的双弧黄钢猫耳大桥。驾驶 3D 超级战车与猫猫车手，Shift 贴弯漂移留下真实 3D 双黑胎印，串联 N2O 与落地/双喷引爆 460 km/h CWW 四喷狂飙！支持 1+3 智能漂移 AI 车神与 2–4 猫串门同房飙车。","zh-TW":"赵财猫值班 官方真 3D WebGL 競速甩尾大作！1:1 復刻《老街喵工地》：老街商鋪與綠黃貓耳拱門、黃色工地圍擋與真 3D 飛躍坡（騰空+落地小噴直衝安全喵廠房門）、工地大 U 彎漂移廣場、貓爪貨櫃三彎管直道與雙弧黃鋼貓耳大橋，支援 3D 胎印、460 km/h CWW 四噴與 2–4 貓連線飆車。","en-US":"Official 赵财猫值班 true WebGL 3D kart drift racer! Tear through the 1:1 Old Street Construction circuit featuring sunlit boutique alleys and the curved green-yellow cat-ear archway, yellow corrugated construction hoarding with a true 3D jump ramp & landing mini-boost soaring into the orange-red Safety Cat factory gate, a wide dusty concrete U-turn drift plaza under the Ferris wheel skyline, a high-speed shipping-container & 3-pipe industrial straight, and an elevated twin-arch yellow steel cat-ear bridge over sparkling turquoise water. Chain drifts, jump boosts, and N2O into 460 km/h CWW quad boosts solo against 3 AI or online with 2–4 cats!","ja-JP":"赵财猫值班公式・本格WebGL 3Dドリフトレース！「老街にゃん工事現場」を1:1再現：老街ショップ街と緑黄猫耳アーチ、黄色工事フェンスと本格3D大ジャンプ坂（着地ミニブースト対応！）＆安全にゃん工場オーバーパス、広いUターン工事広場と観覧車、猫肉球コンテナ＆3連パイプ壁の高速ストレート、そして川に架かる双弧黄色猫耳スチール橋。460km/h CWW4連ブーストをソロまたは2〜4匹オンラインで体感！","ko-KR":"赵财猫值班 공식 리얼 WebGL 3D 드리프트 레이싱! 올드스트리트 고양이 공사장 1:1 재현: 상점가와 연두-노랑 고양이 귀 아치, 노란 공사장 펜스와 리얼 3D 점프대(착지 부스트 지원!) 및 안전냥 공장 게이트, 대관람차가 보이는 넓은 U턴 드리프트 광장, 컨테이너·3연 파이프 벽 직선로, 에메랄드 강 위 쌍아치 노란 고양이 다리까지! 460km/h CWW 쿼드 부스트를 싱글 또는 2~4인 온라인으로 즐기세요.","es-ES":"Juego oficial de carreras 3D WebGL de 赵财猫值班 en el circuito 1:1 Old Street Construction: callejón clásico con arco de orejas de gato, rampa de salto 3D con impulso al aterrizar hacia la fábrica, plaza de derrape en U, recta de contenedores y puente amarillo de doble arco con CWW a 460 km/h.","pt-BR":"Jogo oficial de corrida 3D WebGL do 赵财猫值班 no circuito 1:1 Old Street Construction: rua clássica com arco de orelhas de gato, rampa de salto 3D com mini-turbo no pouso rumo à fábrica, curva em U na obra, reta dos contêineres e ponte amarela de arco duplo com CWW a 460 km/h.","ru-RU":"Официальные 3D WebGL гонки 赵财猫值班 на трассе Old Street Construction (1:1): старинная улица с кошачьей аркой, 3D-трамплин с ускорением при приземлении к воротам завода, широкая строительная шпилька, прямая с контейнерами и жёлтый двухарочный мост с CWW-нитро 460 км/ч.","de-DE":"Offizieller WebGL-3D-Kart-Racer von 赵财猫值班 auf dem 1:1-Kurs Old Street Construction: Altstadt-Gasse mit Katzenohr-Bogen, echte 3D-Sprungschanze mit Lande-Boost vor dem Fabriktor, weiter Baustellen-U-Turn, Container-Gerade und gelbe Doppelbogen-Brücke mit 460 km/h CWW-Nitro."},privacyNote:{"zh-CN":"沙箱内零直连外网；可选「打字助燃」仅读取宿主聚合的数字手速（CPM），绝不记录任何按键内容；联机仅经 赵财猫值班 安全中继发送极简 ASCII 赛道坐标与快捷短码，陌生人房零自由文本；赛道最快纪录仅存本地隔离存储。","zh-TW":"沙箱內零直連外網；可選「打字助燃」僅讀取宿主聚合的數字手速（CPM），絕不記錄按鍵內容；連線僅經宿主中繼傳送極簡 ASCII 賽道座標與短碼；最快紀錄僅存本機隔離儲存。","en-US":"Zero direct network access. Optional typing N2O trickle reads only aggregated host CPM numbers—never keystrokes. Online co-op relays compact ASCII track tokens via the 赵财猫值班 host with zero free text. Track records stay in local isolated storage.","ja-JP":"外部通信なし。任意のタイピング集気補助はホスト集計のCPM数値のみ参照し入力内容は一切取得しません。オンライン同期は短いASCIIトークンのみ、最速記録はローカル保存。","ko-KR":"외부 네트워크 통신 없음. 선택적 타이핑 집기 보조는 호스트 집계 CPM 숫자만 읽으며 키 입력은 절대 접근하지 않습니다. 기록은 로컬 격리 저장소에만 보관됩니다.","es-ES":"Sin acceso directo a red. El apoyo opcional de tecleo solo lee el CPM numérico del host, nunca teclas. El online usa tokens ASCII cortos y los récords se guardan localmente.","pt-BR":"Sem acesso direto à rede. O apoio opcional de digitação lê apenas o CPM numérico do host. O modo online usa tokens ASCII curtos e recordes ficam no armazenamento local.","ru-RU":"Без прямого выхода в сеть. Опциональная зарядка печатью читает только числовой CPM хоста. Онлайн передаёт короткие ASCII-токены, рекорды хранятся локально.","de-DE":"Kein direkter Netzwerkzugriff. Optionaler Tipp-Bonus liest nur aggregierte CPM-Zahlen. Online werden nur kurze ASCII-Tokens gesendet; Bestzeiten bleiben lokal."},sourceUrl:"",packFile:"",packSha256:"",packBytes:0}],at={zh:{badgeSoon:"即将上线",codePill:"v5.2.8 预告",actionSupport:"v5.2.8 会支持",statsLabel:"下个版本支持",previewBtn:"玩法预览",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ 3D 竞速",modalBannerTitle:"⏳ 将在 本客户端 v5.2.8 正式支持",modalBannerBody:"该官方技能正在随 本客户端 v5.2.8 同步打磨，暂不放出技能码。待 v5.2.8 正式发布后，将第一时间在本页开放一键复制技能码与完整开源代码，敬请期待！",modalIntroTitle:"玩法亮点预览",skillTags:{"cat-doudizhu":["3猫联机/AI","叫分炸弹春天","v5.2.8 会支持"],"cat-mahjong":["6大主流玩法","2-4猫自动补AI","v5.2.8 会支持"],"cat-guandan":["108张2v2掼蛋","逢人配 & 进贡","v5.2.8 会支持"],"cat-box-gp":["真3D漂移竞速","5赛道 & 道具赛","v5.2.8 会支持"]}},"zh-tw":{badgeSoon:"即將上線",codePill:"v5.2.8 預告",actionSupport:"v5.2.8 會支援",statsLabel:"下個版本支援",previewBtn:"玩法預覽",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ 3D 競速",modalBannerTitle:"⏳ 將在 本客户端 v5.2.8 正式支援",modalBannerBody:"此官方技能正隨 本客户端 v5.2.8 同步打磨中，暫不提供技能碼。待 v5.2.8 正式發佈後，將第一時間開放一鍵複製技能碼與完整開源程式碼，敬請期待！",modalIntroTitle:"玩法亮點預覽",skillTags:{"cat-doudizhu":["3貓連線/AI","叫分炸彈春天","v5.2.8 會支援"],"cat-mahjong":["6大主流玩法","2-4貓自動補AI","v5.2.8 會支援"],"cat-guandan":["108張2v2摜蛋","逢人配 & 進貢","v5.2.8 會支援"],"cat-box-gp":["真3D甩尾競速","5賽道 & 道具賽","v5.2.8 會支援"]}},en:{badgeSoon:"Coming Soon",codePill:"v5.2.8 Preview",actionSupport:"Supported in v5.2.8",statsLabel:"Coming in v5.2.8",previewBtn:"Preview",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ 3D Racing",modalBannerTitle:"⏳ Supported in 本客户端 v5.2.8",modalBannerBody:"This official skill is being polished for 本客户端 v5.2.8, so the install code is not released yet. Both the skill code and full open-source code will go live here as soon as v5.2.8 ships!",modalIntroTitle:"Feature Preview",skillTags:{"cat-doudizhu":["3-Cat Co-op / AI","Bids & Rockets","v5.2.8"],"cat-mahjong":["6 Mahjong Modes","2–4 Cat AI Fill","v5.2.8"],"cat-guandan":["108-Card 2v2","Wildcards & Bombs","v5.2.8"],"cat-box-gp":["3D WebGL Drift","5 Tracks & Items","v5.2.8"]}},ja:{badgeSoon:"近日公開",codePill:"v5.2.8 予告",actionSupport:"v5.2.8 で対応予定",statsLabel:"次期バージョン対応",previewBtn:"プレビュー",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ 3Dレース",modalBannerTitle:"⏳ 本客户端 v5.2.8 で正式対応予定",modalBannerBody:"この公式スキルは 本客户端 v5.2.8 に向けて仕上げ中のため、スキルコードはまだ公開されていません。v5.2.8 のリリースと同時にコードとソースを公開予定です。",modalIntroTitle:"遊び方プレビュー",skillTags:{"cat-doudizhu":["3猫対戦 / AI","爆弾・ロケット","v5.2.8対応"],"cat-mahjong":["6大主流ルール","2〜4猫AI補完","v5.2.8対応"],"cat-guandan":["108枚2v2摜蛋","ワイルド & 爆弾","v5.2.8対応"],"cat-box-gp":["3Dドリフト","5コース & アイテム","v5.2.8対応"]}},ko:{badgeSoon:"출시 예정",codePill:"v5.2.8 예고",actionSupport:"v5.2.8 지원 예정",statsLabel:"다음 버전 지원",previewBtn:"미리보기",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ 3D 레이싱",modalBannerTitle:"⏳ 本客户端 v5.2.8 정식 지원 예정",modalBannerBody:"이 공식 스킬은 本客户端 v5.2.8과 함께 준비 중이라 스킬 코드가 아직 공개되지 않았습니다. v5.2.8 출시와 동시에 코드와 소스가 열립니다.",modalIntroTitle:"게임플레이 미리보기",skillTags:{"cat-doudizhu":["3냥 협동 / AI","배팅 & 폭탄","v5.2.8 지원"],"cat-mahjong":["6대 마작 모드","2~4냥 AI 채움","v5.2.8 지원"],"cat-guandan":["108장 2v2 관단","와일드 & 폭탄","v5.2.8 지원"],"cat-box-gp":["3D 드리프트","5트랙 & 아이템전","v5.2.8 지원"]}},es:{badgeSoon:"Próximamente",codePill:"Avance v5.2.8",actionSupport:"Llegará en v5.2.8",statsLabel:"Próxima versión",previewBtn:"Vista previa",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ Carreras 3D",modalBannerTitle:"⏳ Compatible en 本客户端 v5.2.8",modalBannerBody:"Esta habilidad oficial se está puliendo para 本客户端 v5.2.8; su código aún no está publicado y se abrirá junto con el lanzamiento de v5.2.8.",modalIntroTitle:"Vista previa",skillTags:{"cat-doudizhu":["3 gatos / IA","Bombas y cohetes","v5.2.8"],"cat-mahjong":["6 modos Mahjong","2–4 gatos + IA","v5.2.8"],"cat-guandan":["108 cartas 2v2","Comodines y bombas","v5.2.8"],"cat-box-gp":["Drift WebGL 3D","5 pistas y objetos","v5.2.8"]}},pt:{badgeSoon:"Em breve",codePill:"Prévia v5.2.8",actionSupport:"Suportado na v5.2.8",statsLabel:"Próxima versão",previewBtn:"Prévia",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ Corrida 3D",modalBannerTitle:"⏳ Suportado no 本客户端 v5.2.8",modalBannerBody:"Esta skill oficial está sendo finalizada para o 本客户端 v5.2.8; o código de instalação ainda não foi liberado e abrirá no lançamento da v5.2.8.",modalIntroTitle:"Prévia do jogo",skillTags:{"cat-doudizhu":["3 gatos / IA","Bombas e foguetes","v5.2.8"],"cat-mahjong":["6 modos Mahjong","2–4 gatos + IA","v5.2.8"],"cat-guandan":["108 cartas 2v2","Curingas e bombas","v5.2.8"],"cat-box-gp":["Drift WebGL 3D","5 pistas e itens","v5.2.8"]}},ru:{badgeSoon:"Скоро",codePill:"Анонс v5.2.8",actionSupport:"Выйдет в v5.2.8",statsLabel:"В следующей версии",previewBtn:"Обзор",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ 3D-гонки",modalBannerTitle:"⏳ Поддержка в 本客户端 v5.2.8",modalBannerBody:"Этот официальный навык готовится к релизу 本客户端 v5.2.8. Код установки пока закрыт и откроется сразу после выхода v5.2.8.",modalIntroTitle:"Обзор режима",skillTags:{"cat-doudizhu":["3 кота / ИИ","Бомбы и ракеты","v5.2.8"],"cat-mahjong":["6 режимов","2–4 кота + ИИ","v5.2.8"],"cat-guandan":["108 карт 2v2","Джокеры и бомбы","v5.2.8"],"cat-box-gp":["3D WebGL дрифт","5 трасс и бонусы","v5.2.8"]}},de:{badgeSoon:"Demnächst",codePill:"v5.2.8 Vorschau",actionSupport:"Ab v5.2.8 unterstützt",statsLabel:"Nächste Version",previewBtn:"Vorschau",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ 3D-Rennen",modalBannerTitle:"⏳ Unterstützt ab 本客户端 v5.2.8",modalBannerBody:"Dieser offizielle Skill wird für 本客户端 v5.2.8 fertiggestellt. Der Installationscode ist noch nicht freigegeben und erscheint mit dem Release von v5.2.8.",modalIntroTitle:"Funktionsvorschau",skillTags:{"cat-doudizhu":["3-Katzen-Koop / KI","Bomben & Raketen","v5.2.8"],"cat-mahjong":["6 Mahjong-Modi","2–4 Katzen + KI","v5.2.8"],"cat-guandan":["108 Karten 2v2","Joker & Bomben","v5.2.8"],"cat-box-gp":["3D WebGL Drift","5 Strecken & Items","v5.2.8"]}},vi:{badgeSoon:"Sắp ra mắt",codePill:"Xem trước v5.2.8",actionSupport:"Sẽ hỗ trợ ở v5.2.8",statsLabel:"Hỗ trợ bản tới",previewBtn:"Xem trước",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ Đua xe 3D",modalBannerTitle:"⏳ Sẽ hỗ trợ chính thức ở 本客户端 v5.2.8",modalBannerBody:"Kỹ năng chính thức này đang được hoàn thiện cho 本客户端 v5.2.8 nên chưa mở mã cài đặt. Mã kỹ năng và mã nguồn sẽ mở ngay khi v5.2.8 phát hành!",modalIntroTitle:"Xem trước lối chơi",skillTags:{"cat-doudizhu":["3 mèo / AI","Bom & Tên lửa","v5.2.8"],"cat-mahjong":["6 chế độ Mạt chược","2–4 mèo + AI","v5.2.8"],"cat-guandan":["108 lá 2v2","Wildcard & Bom","v5.2.8"],"cat-box-gp":["Đua Drift 3D","5 đường đua & đạo cụ","v5.2.8"]}},id:{badgeSoon:"Segera hadir",codePill:"Pratinjau v5.2.8",actionSupport:"Didukung di v5.2.8",statsLabel:"Versi berikutnya",previewBtn:"Pratinjau",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ Balap 3D",modalBannerTitle:"⏳ Akan Didukung Resmi di 本客户端 v5.2.8",modalBannerBody:"Skill resmi ini sedang disempurnakan untuk 本客户端 v5.2.8, sehingga kode instalasi belum dibuka. Kode dan sumber terbuka akan dirilis bersamaan dengan v5.2.8!",modalIntroTitle:"Pratinjau Fitur",skillTags:{"cat-doudizhu":["3 Kucing / AI","Bom & Roket","v5.2.8"],"cat-mahjong":["6 Mode Mahjong","2–4 Kucing + AI","v5.2.8"],"cat-guandan":["108 Kartu 2v2","Wildcard & Bom","v5.2.8"],"cat-box-gp":["Drift WebGL 3D","5 Trek & Item","v5.2.8"]}},th:{badgeSoon:"เร็วๆ นี้",codePill:"ตัวอย่าง v5.2.8",actionSupport:"รองรับใน v5.2.8",statsLabel:"รองรับเวอร์ชันหน้า",previewBtn:"ดูตัวอย่าง",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ แข่งรถ 3D",modalBannerTitle:"⏳ จะรองรับอย่างเป็นทางการใน 本客户端 v5.2.8",modalBannerBody:"สกิลทางการนี้กำลังขัดเกลาเพื่อปล่อยพร้อม 本客户端 v5.2.8 จึงยังไม่เปิดรหัสติดตั้ง โดยจะเปิดรหัสและซอร์สโค้ดทันทีเมื่อ v5.2.8 ออกเวอร์ชันจริง!",modalIntroTitle:"ตัวอย่างฟีเจอร์",skillTags:{"cat-doudizhu":["3 แมว / AI","ระเบิด & จรวด","v5.2.8"],"cat-mahjong":["6 โหมดไพ่นกกระจอก","2–4 แมว + AI","v5.2.8"],"cat-guandan":["108 ใบ 2v2","ไพ่ไวลด์ & ระเบิด","v5.2.8"],"cat-box-gp":["ดริฟต์ 3D WebGL","5 สนาม & ไอเทม","v5.2.8"]}}};function Ge(e){return at[e]||at.en}const ot="zhaocaimao_plaza_voter_v1",st="zhaocaimao_comment_author_nick",ce={skin:{},accessory:{},skill:{}};let St=0;function T(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Te={zh:{chipTitle:"查看或发表评论",title:"💬 玩家评论",countFmt:"{n} 条",policy:"文明交流 · 禁外链与广告",nickPlaceholder:"昵称（选填，默认匿名铲屎官）",contentPlaceholder:"聊聊使用体验或搭配灵感…",postBtn:"发送",loading:"正在加载评论…",empty:"还没有评论，来留下一句体验吧~",pendingBadge:"⏳ 待复核 · 仅自己可见",report:"⚑ 举报",reported:"⚑ 已举报",reportTitle:"举报不当评论",reportReasonLabel:"选择举报原因：",reasonPorn:"色情低俗",reasonPolitics:"涉政敏感",reasonViolence:"暴力辱骂",reasonSpam:"广告引流",cancel:"取消",reportFail:"举报提交失败",netErr:"网络请求失败，请稍后重试",loadFail:"评论加载失败，请稍后重试",emptyErr:"请输入评论内容",postFail:"发送失败",justNow:"刚刚",minsAgo:"{n} 分钟前",hoursAgo:"{n} 小时前",daysAgo:"{n} 天前",defaultAvatarChar:"猫"},en:{chipTitle:"View or post comments",title:"💬 Comments",countFmt:"{n}",policy:"Be respectful · No external links or spam",nickPlaceholder:"Nickname (optional)",contentPlaceholder:"Share your thoughts or styling ideas…",postBtn:"Post",loading:"Loading comments…",empty:"No comments yet. Be the first to share!",pendingBadge:"⏳ Pending review · Visible only to you",report:"⚑ Report",reported:"⚑ Reported",reportTitle:"Report comment",reportReasonLabel:"Report reason:",reasonPorn:"NSFW",reasonPolitics:"Politics",reasonViolence:"Abuse",reasonSpam:"Spam",cancel:"Cancel",reportFail:"Failed to submit report",netErr:"Network error, please try again later",loadFail:"Failed to load comments",emptyErr:"Please enter a comment",postFail:"Failed to post",justNow:"just now",minsAgo:"{n}m ago",hoursAgo:"{n}h ago",daysAgo:"{n}d ago",defaultAvatarChar:"C"},"zh-tw":{chipTitle:"查看或發表留言",title:"💬 玩家留言",countFmt:"{n} 則",policy:"友善交流 · 禁止外連與廣告",nickPlaceholder:"暱稱（選填，預設匿名鏟屎官）",contentPlaceholder:"聊聊使用心得或搭配靈感…",postBtn:"發送",loading:"正在載入留言…",empty:"還沒有留言，快來搶頭香吧～",pendingBadge:"⏳ 待審核 · 僅自己可見",report:"⚑ 檢舉",reported:"⚑ 已檢舉",reportTitle:"檢舉不當留言",reportReasonLabel:"選擇檢舉原因：",reasonPorn:"色情低俗",reasonPolitics:"涉政敏感",reasonViolence:"暴力辱罵",reasonSpam:"廣告引流",cancel:"取消",reportFail:"檢舉送出失敗",netErr:"網路異常，請稍後再試",loadFail:"留言載入失敗，請稍後再試",emptyErr:"請輸入留言內容",postFail:"發送失敗",justNow:"剛剛",minsAgo:"{n} 分鐘前",hoursAgo:"{n} 小時前",daysAgo:"{n} 天前",defaultAvatarChar:"貓"},ja:{chipTitle:"コメントを見る・投稿する",title:"💬 ユーザーコメント",countFmt:"{n} 件",policy:"マナーを守って交流 · 外部リンク・宣伝禁止",nickPlaceholder:"ニックネーム（任意）",contentPlaceholder:"使った感想やコーデのアイデアをシェア…",postBtn:"投稿",loading:"コメントを読み込み中…",empty:"まだコメントがありません。最初の感想を投稿してみよう！",pendingBadge:"⏳ 審査待ち · 本人のみ表示",report:"⚑ 通報",reported:"⚑ 通報済み",reportTitle:"不適切なコメントを通報",reportReasonLabel:"通報理由：",reasonPorn:"性的・不適切",reasonPolitics:"政治的・敏感",reasonViolence:"暴言・誹謗中傷",reasonSpam:"スパム・宣伝",cancel:"キャンセル",reportFail:"通報の送信に失敗しました",netErr:"通信エラーが発生しました。再試行してください",loadFail:"コメントの読み込みに失敗しました",emptyErr:"コメントを入力してください",postFail:"投稿に失敗しました",justNow:"たった今",minsAgo:"{n}分前",hoursAgo:"{n}時間前",daysAgo:"{n}日前",defaultAvatarChar:"猫"},ko:{chipTitle:"댓글 보기 또는 작성",title:"💬 유저 댓글",countFmt:"{n}개",policy:"서로 존중해요 · 외부 링크 및 광고 금지",nickPlaceholder:"닉네임 (선택)",contentPlaceholder:"사용 후기나 코디 아이디어를 나눠보세요…",postBtn:"등록",loading:"댓글 불러오는 중…",empty:"아직 댓글이 없습니다. 첫 댓글을 남겨보세요!",pendingBadge:"⏳ 검토 대기 · 본인만 표시",report:"⚑ 신고",reported:"⚑ 신고됨",reportTitle:"부적절한 댓글 신고",reportReasonLabel:"신고 사유:",reasonPorn:"음란/선정",reasonPolitics:"정치/민감",reasonViolence:"욕설/비방",reasonSpam:"광고/스팸",cancel:"취소",reportFail:"신고 접수에 실패했습니다",netErr:"네트워크 오류입니다. 다시 시도해 주세요",loadFail:"댓글을 불러오지 못했습니다",emptyErr:"댓글 내용을 입력해 주세요",postFail:"등록에 실패했습니다",justNow:"방금 전",minsAgo:"{n}분 전",hoursAgo:"{n}시간 전",daysAgo:"{n}일 전",defaultAvatarChar:"냥"},es:{chipTitle:"Ver o publicar comentarios",title:"💬 Comentarios",countFmt:"{n}",policy:"Sé respetuoso · Sin enlaces externos ni spam",nickPlaceholder:"Apodo (opcional)",contentPlaceholder:"Comparte tu opinión o ideas de estilo…",postBtn:"Publicar",loading:"Cargando comentarios…",empty:"Aún no hay comentarios. ¡Sé el primero en opinar!",pendingBadge:"⏳ En revisión · Solo visible para ti",report:"⚑ Reportar",reported:"⚑ Reportado",reportTitle:"Reportar comentario",reportReasonLabel:"Motivo del reporte:",reasonPorn:"Contenido +18",reasonPolitics:"Política",reasonViolence:"Abuso",reasonSpam:"Spam",cancel:"Cancelar",reportFail:"No se pudo enviar el reporte",netErr:"Error de red, inténtalo más tarde",loadFail:"No se pudieron cargar los comentarios",emptyErr:"Por favor escribe un comentario",postFail:"No se pudo publicar",justNow:"ahora mismo",minsAgo:"hace {n} min",hoursAgo:"hace {n} h",daysAgo:"hace {n} d",defaultAvatarChar:"G"},pt:{chipTitle:"Ver ou enviar comentários",title:"💬 Comentários",countFmt:"{n}",policy:"Seja respeitoso · Sem links externos ou spam",nickPlaceholder:"Apelido (opcional)",contentPlaceholder:"Compartilhe sua opinião ou ideias de visual…",postBtn:"Enviar",loading:"Carregando comentários…",empty:"Ainda não há comentários. Seja o primeiro!",pendingBadge:"⏳ Em análise · Visível só para você",report:"⚑ Denunciar",reported:"⚑ Denunciado",reportTitle:"Denunciar comentário",reportReasonLabel:"Motivo da denúncia:",reasonPorn:"NSFW",reasonPolitics:"Política",reasonViolence:"Abuso",reasonSpam:"Spam",cancel:"Cancelar",reportFail:"Falha ao enviar denúncia",netErr:"Erro de rede, tente novamente",loadFail:"Falha ao carregar comentários",emptyErr:"Digite um comentário",postFail:"Falha ao enviar",justNow:"agora",minsAgo:"há {n} min",hoursAgo:"há {n} h",daysAgo:"há {n} d",defaultAvatarChar:"G"},ru:{chipTitle:"Смотреть или оставить комментарий",title:"💬 Комментарии",countFmt:"{n}",policy:"Будьте вежливы · Без ссылок и спама",nickPlaceholder:"Никнейм (необязательно)",contentPlaceholder:"Поделитесь впечатлениями или идеей образа…",postBtn:"Отправить",loading:"Загрузка комментариев…",empty:"Комментариев пока нет. Станьте первым!",pendingBadge:"⏳ На проверке · Видно только вам",report:"⚑ Жалоба",reported:"⚑ Отправлено",reportTitle:"Пожаловаться на комментарий",reportReasonLabel:"Причина жалобы:",reasonPorn:"18+ / NSFW",reasonPolitics:"Политика",reasonViolence:"Оскорбления",reasonSpam:"Спам",cancel:"Отмена",reportFail:"Не удалось отправить жалобу",netErr:"Ошибка сети, повторите позже",loadFail:"Не удалось загрузить комментарии",emptyErr:"Введите текст комментария",postFail:"Не удалось отправить",justNow:"только что",minsAgo:"{n} мин назад",hoursAgo:"{n} ч назад",daysAgo:"{n} дн назад",defaultAvatarChar:"К"},de:{chipTitle:"Kommentare ansehen oder schreiben",title:"💬 Kommentare",countFmt:"{n}",policy:"Bleib respektvoll · Keine externen Links oder Spam",nickPlaceholder:"Spitzname (optional)",contentPlaceholder:"Teile deine Eindrücke oder Styling-Ideen…",postBtn:"Senden",loading:"Kommentare werden geladen…",empty:"Noch keine Kommentare. Schreib den ersten!",pendingBadge:"⏳ Wird geprüft · Nur für dich sichtbar",report:"⚑ Melden",reported:"⚑ Gemeldet",reportTitle:"Kommentar melden",reportReasonLabel:"Meldegrund:",reasonPorn:"NSFW",reasonPolitics:"Politik",reasonViolence:"Beleidigung",reasonSpam:"Spam",cancel:"Abbrechen",reportFail:"Meldung konnte nicht gesendet werden",netErr:"Netzwerkfehler, bitte später erneut versuchen",loadFail:"Kommentare konnten nicht geladen werden",emptyErr:"Bitte gib einen Kommentar ein",postFail:"Senden fehlgeschlagen",justNow:"gerade eben",minsAgo:"vor {n} Min.",hoursAgo:"vor {n} Std.",daysAgo:"vor {n} T.",defaultAvatarChar:"K"},vi:{chipTitle:"Xem hoặc viết bình luận",title:"💬 Bình luận",countFmt:"{n}",policy:"Giao lưu văn minh · Không liên kết ngoài hoặc spam",nickPlaceholder:"Biệt danh (không bắt buộc)",contentPlaceholder:"Chia sẻ cảm nhận hoặc ý tưởng phối đồ…",postBtn:"Gửi",loading:"Đang tải bình luận…",empty:"Chưa có bình luận nào. Hãy là người đầu tiên chia sẻ nhé!",pendingBadge:"⏳ Đang chờ duyệt · Chỉ mình bạn thấy",report:"⚑ Báo cáo",reported:"⚑ Đã báo cáo",reportTitle:"Báo cáo bình luận",reportReasonLabel:"Lý do báo cáo:",reasonPorn:"Nội dung 18+",reasonPolitics:"Chính trị",reasonViolence:"Lăng mạ",reasonSpam:"Spam / Quảng cáo",cancel:"Hủy",reportFail:"Không thể gửi báo cáo",netErr:"Lỗi mạng, vui lòng thử lại sau",loadFail:"Không thể tải bình luận",emptyErr:"Vui lòng nhập nội dung bình luận",postFail:"Gửi thất bại",justNow:"vừa xong",minsAgo:"{n} phút trước",hoursAgo:"{n} giờ trước",daysAgo:"{n} ngày trước",defaultAvatarChar:"M"},id:{chipTitle:"Lihat atau tulis komentar",title:"💬 Komentar",countFmt:"{n}",policy:"Tetap sopan · Tanpa tautan luar atau spam",nickPlaceholder:"Nama panggilan (opsional)",contentPlaceholder:"Bagikan pengalaman atau ide gaya kamu…",postBtn:"Kirim",loading:"Memuat komentar…",empty:"Belum ada komentar. Jadilah yang pertama berbagi!",pendingBadge:"⏳ Menunggu tinjauan · Hanya terlihat olehmu",report:"⚑ Laporkan",reported:"⚑ Dilaporkan",reportTitle:"Laporkan komentar",reportReasonLabel:"Alasan laporan:",reasonPorn:"NSFW / 18+",reasonPolitics:"Politik",reasonViolence:"Pelecehan",reasonSpam:"Spam / Iklan",cancel:"Batal",reportFail:"Gagal mengirim laporan",netErr:"Kesalahan jaringan, silakan coba lagi nanti",loadFail:"Gagal memuat komentar",emptyErr:"Silakan tulis komentar",postFail:"Gagal mengirim",justNow:"baru saja",minsAgo:"{n} mnt lalu",hoursAgo:"{n} jam lalu",daysAgo:"{n} hari lalu",defaultAvatarChar:"K"},th:{chipTitle:"ดูหรือเขียนความคิดเห็น",title:"💬 ความคิดเห็น",countFmt:"{n}",policy:"สุภาพต่อกัน · ห้ามลิงก์ภายนอกและสแปม",nickPlaceholder:"ชื่อเล่น (ไม่บังคับ)",contentPlaceholder:"แชร์ประสบการณ์ใช้งานหรือไอเดียแต่งน้องแมว…",postBtn:"ส่ง",loading:"กำลังโหลดความคิดเห็น…",empty:"ยังไม่มีความคิดเห็น มาเป็นคนแรกที่แชร์เลย!",pendingBadge:"⏳ รอตรวจสอบ · เห็นเฉพาะคุณเท่านั้น",report:"⚑ รายงาน",reported:"⚑ รายงานแล้ว",reportTitle:"รายงานความคิดเห็น",reportReasonLabel:"เหตุผลในการรายงาน:",reasonPorn:"18+ / ไม่เหมาะสม",reasonPolitics:"การเมือง",reasonViolence:"หยาบคาย / รุนแรง",reasonSpam:"สแปม / โฆษณา",cancel:"ยกเลิก",reportFail:"ส่งรายงานไม่สำเร็จ",netErr:"เครือข่ายขัดข้อง กรุณาลองใหม่ภายหลัง",loadFail:"โหลดความคิดเห็นไม่สำเร็จ",emptyErr:"กรุณากรอกความคิดเห็น",postFail:"ส่งไม่สำเร็จ",justNow:"เมื่อสักครู่",minsAgo:"{n} นาทีที่แล้ว",hoursAgo:"{n} ชม. ที่แล้ว",daysAgo:"{n} วันที่แล้ว",defaultAvatarChar:"ม"}};function ia(){const e=(document.documentElement.lang||"zh-CN").trim().toLowerCase().replace(/_/g,"-");return e==="zh-tw"||e==="zh-hk"||e==="zh-mo"||e.startsWith("zh-hant")?"zh-tw":e==="zh"||e.startsWith("zh-")?"zh":e==="ja"||e.startsWith("ja-")?"ja":e==="ko"||e.startsWith("ko-")?"ko":e==="es"||e.startsWith("es-")?"es":e==="pt"||e.startsWith("pt-")?"pt":e==="ru"||e.startsWith("ru-")?"ru":e==="de"||e.startsWith("de-")?"de":e==="vi"||e==="vn"||e.startsWith("vi-")?"vi":e==="id"||e==="in"||e.startsWith("id-")?"id":e==="th"||e.startsWith("th-")?"th":"en"}function Ct(){return Te[ia()]||Te.en}function ke(){try{const e=window.localStorage.getItem(ot)||"";if(/^[a-zA-Z0-9_-]{8,64}$/.test(e))return e;const t=new Uint8Array(12);window.crypto.getRandomValues(t);const o=`kcv_${Array.from(t,s=>s.toString(16).padStart(2,"0")).join("")}`;return window.localStorage.setItem(ot,o),o}catch{return"kcv_anon_fallback"}}function we(){return{"Content-Type":"application/json","X-Voter-Id":ke()}}function na(e,t){const a=typeof t=="boolean"?t?Te.zh:Te.en:t;if(!e)return a.justNow;const o=Math.max(0,Math.floor(Date.now()/1e3)-e);return o<45?a.justNow:o<3600?a.minsAgo.replace("{n}",String(Math.floor(o/60))):o<86400?a.hoursAgo.replace("{n}",String(Math.floor(o/3600))):a.daysAgo.replace("{n}",String(Math.floor(o/86400)))}function It(e,t){var a,o;return(o=(a=ce[e])==null?void 0:a[t])!=null?o:0}function ra(e,t){const a=It(e,t),o=T(t),s=Ct().chipTitle;return`<button type="button" class="kc-card-cmt-btn" data-open-comments="${o}" data-comment-count-key="${e}:${o}" title="${s}"><svg class="kc-card-cmt-ico" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><circle cx="8.5" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="10" r="1.2" fill="currentColor" stroke="none"/></svg><span data-cmt-num>${a}</span></button>`}function At(){document.querySelectorAll("[data-comment-count-key]").forEach(t=>{const a=t.dataset.commentCountKey||"",o=a.indexOf(":");if(o<=0)return;const s=a.slice(0,o),n=a.slice(o+1),r=t.querySelector("[data-cmt-num]");r&&(r.textContent=String(It(s,n)))});const e=document.getElementById("admin-comments-pending-num");e&&(e.textContent=String(St))}async function _e(){try{const e=await fetch("/api/v1/comments/counts",{headers:we(),credentials:"same-origin",cache:"no-store"});if(!e.ok)return;const t=await e.json();t&&t.ok&&t.counts&&(ce.skin=t.counts.skin||{},ce.accessory=t.counts.accessory||{},ce.skill=t.counts.skill||{},typeof t.pendingTotal=="number"&&(St=Number(t.pendingTotal||0)),At())}catch{}}function la(e,t){let a=!1,o=null;const s=Ct(),n=(()=>{try{return window.localStorage.getItem(st)||""}catch{return""}})();e.innerHTML=`
    <section class="kc-cmt-box" id="kc-comments-section">
      <div class="kc-cmt-head">
        <div class="kc-cmt-head-left">
          <h4 class="kc-cmt-title">${T(s.title)}</h4>
          <span class="kc-cmt-count-pill" data-kc-approved-cnt>0</span>
        </div>
        <span class="kc-cmt-policy-tag">${T(s.policy)}</span>
      </div>

      <form class="kc-cmt-form" data-kc-form>
        <div class="kc-cmt-form-top">
          <input
            type="text"
            class="kc-cmt-author-input"
            data-kc-author
            maxlength="20"
            placeholder="${T(s.nickPlaceholder)}"
            value="${T(n)}"
          />
          <span class="kc-cmt-char-hint" data-kc-char-hint>0 / 280</span>
        </div>
        <div class="kc-cmt-input-row">
          <textarea
            class="kc-cmt-textarea"
            data-kc-content
            rows="2"
            maxlength="280"
            placeholder="${T(s.contentPlaceholder)}"
          ></textarea>
          <button type="submit" class="kc-cmt-submit-btn" data-kc-submit>${T(s.postBtn)}</button>
        </div>
      </form>

      <div class="kc-cmt-feedback" data-kc-feedback hidden></div>
      <div class="kc-cmt-list" data-kc-list>
        <div class="kc-cmt-empty">${T(s.loading)}</div>
      </div>
    </section>
  `;const r=e.querySelector("#kc-comments-section"),l=e.querySelector("[data-kc-approved-cnt]"),p=e.querySelector("[data-kc-form]"),h=e.querySelector("[data-kc-author]"),c=e.querySelector("[data-kc-content]"),d=e.querySelector("[data-kc-char-hint]"),m=e.querySelector("[data-kc-submit]"),g=e.querySelector("[data-kc-feedback]"),u=e.querySelector("[data-kc-list]");c.addEventListener("input",()=>{d.textContent=`${c.value.length} / 280`});const v=(C,w)=>{g.className=`kc-cmt-feedback is-${C}`,g.textContent=w,g.hidden=!1},f=async()=>{try{const C=ke(),w=new URLSearchParams({targetType:t.targetType,targetId:t.targetId,voterId:C}),I=await(await fetch(`/api/v1/comments?${w.toString()}`,{headers:we(),credentials:"same-origin",cache:"no-store"})).json();if(a||!I||!I.ok)return;const D=Number(I.approvedCount||0);ce[t.targetType][t.targetId]=D,At(),l.textContent=s.countFmt.replace("{n}",String(D));const B=I.comments||[];if(B.length===0){u.innerHTML=`<div class="kc-cmt-empty">${T(s.empty)}</div>`;return}u.innerHTML=B.map(b=>{const x=(b.author||s.defaultAvatarChar).trim().slice(0,1).toUpperCase(),X=o===b.id,se=b.reportedByMe?s.reported:s.report;return`
            <article class="kc-cmt-item ${b.isMinePending?"is-mine-pending":""}" data-cid="${b.id}">
              <div class="kc-cmt-item-top">
                <div class="kc-cmt-user">
                  <span class="kc-cmt-avatar">${T(x)}</span>
                  <span class="kc-cmt-author">${T(b.author)}</span>
                  <span class="kc-cmt-time">${T(na(b.createdTs,s))}</span>
                  ${b.isMinePending?`<span class="kc-cmt-pending-badge">${T(s.pendingBadge)}</span>`:""}
                </div>
                ${b.status==="approved"?`<button type="button" class="kc-cmt-report-btn ${b.reportedByMe?"is-reported":""}" data-toggle-report="${b.id}" title="${T(s.reportTitle)}">${T(se)}</button>`:""}
              </div>
              <p class="kc-cmt-body">${T(b.content)}</p>
              ${b.status==="approved"?`<div class="kc-cmt-report-drawer" data-report-drawer="${b.id}" ${X?"":"hidden"}>
                      <div class="kc-cmt-report-reasons">
                        <span>${T(s.reportReasonLabel)}</span>
                        <button type="button" class="kc-cmt-reason-chip" data-do-report="${b.id}" data-reason="porn">${T(s.reasonPorn)}</button>
                        <button type="button" class="kc-cmt-reason-chip" data-do-report="${b.id}" data-reason="politics">${T(s.reasonPolitics)}</button>
                        <button type="button" class="kc-cmt-reason-chip" data-do-report="${b.id}" data-reason="violence">${T(s.reasonViolence)}</button>
                        <button type="button" class="kc-cmt-reason-chip" data-do-report="${b.id}" data-reason="spam">${T(s.reasonSpam)}</button>
                      </div>
                      <button type="button" class="kc-cmt-reason-chip" data-cancel-report="${b.id}">${T(s.cancel)}</button>
                    </div>`:""}
            </article>
          `}).join(""),u.querySelectorAll("[data-toggle-report]").forEach(b=>{b.addEventListener("click",()=>{const x=Number(b.dataset.toggleReport);o=o===x?null:x,f()})}),u.querySelectorAll("[data-cancel-report]").forEach(b=>{b.addEventListener("click",()=>{o=null,f()})}),u.querySelectorAll("[data-do-report]").forEach(b=>{b.addEventListener("click",async()=>{const x=Number(b.dataset.doReport),X=b.dataset.reason||"other";try{const F=await(await fetch("/api/v1/comments/report",{method:"POST",headers:we(),credentials:"same-origin",body:JSON.stringify({commentId:x,reason:X,voterId:ke()})})).json();if(o=null,!F||!F.ok){v("error",(F==null?void 0:F.error)||s.reportFail);return}v(F.autoHidden?"pending":"ok",F.message),await _e(),await f()}catch{v("error",s.netErr)}})})}catch{a||(u.innerHTML=`<div class="kc-cmt-empty">${T(s.loadFail)}</div>`)}};return p.addEventListener("submit",async C=>{var I;C.preventDefault();const w=h.value.trim(),k=c.value.trim();if(!k){v("error",s.emptyErr),c.focus();return}try{w&&window.localStorage.setItem(st,w)}catch{}m.disabled=!0;try{const D=ke(),B=await fetch("/api/v1/comments",{method:"POST",headers:we(),credentials:"same-origin",body:JSON.stringify({targetType:t.targetType,targetId:t.targetId,targetTitle:t.targetTitle,author:w,content:k,voterId:D})}),b=await B.json();if(!B.ok||!(b!=null&&b.ok)){v("error",(b==null?void 0:b.error)||s.postFail);return}c.value="",d.textContent="0 / 280",((I=b.comment)==null?void 0:I.status)==="pending"?v("pending",b.message):v("ok",b.message),await _e(),await f()}catch{v("error",s.netErr)}finally{m.disabled=!1}}),f(),t.autoScroll&&window.setTimeout(()=>{r.scrollIntoView({behavior:"smooth",block:"nearest"}),c.focus()},120),()=>{a=!0}}const Tt=272,Lt=16,it=446,ca=48;function xe(e,t=Tt,a=Lt){return!Number.isFinite(e)||e<=0?4:Math.max(1,Math.floor((e+a)/(t+a)))}function da(e,t=Tt,a=Lt){var r;if(typeof window=="undefined")return 4;if(e&&e.isConnected&&e.clientWidth>0){const l=window.getComputedStyle(e),p=(l.gridTemplateColumns||"").trim();if(p&&p!=="none"){const u=p.split(/\s+/).filter(Boolean);if(u.length>0&&u.every(v=>/^\d+(?:\.\d+)?px$/.test(v)))return u.length}const h=Number.parseFloat(l.paddingLeft||"0")||0,c=Number.parseFloat(l.paddingRight||"0")||0,d=Math.max(0,e.clientWidth-h-c),m=Number.parseFloat(l.columnGap||""),g=Number.isFinite(m)&&m>=0?m:a;return xe(d,t,g)}const o=typeof document!="undefined"?document.querySelector(".main-wrap"):null;if(o&&o.clientWidth>0){const l=window.getComputedStyle(o),p=Number.parseFloat(l.paddingLeft||"0")||0,h=Number.parseFloat(l.paddingRight||"0")||0,c=Math.max(0,o.clientWidth-p-h);if(c>0)return xe(c,t,a)}const s=typeof document!="undefined"&&((r=document.documentElement)==null?void 0:r.clientWidth)||window.innerWidth||1440,n=Math.min(32,Math.max(16,s*.02));return xe(Math.max(0,s-n*2),t,a)}function pa(e,t,a=it,o=ca){const s=Math.max(1,Math.floor(Number.isFinite(e)?e:4)),n=Math.max(320,Number.isFinite(t)&&t>0?t:900),r=Math.max(220,Number.isFinite(a)&&a>0?a:it),p=Math.ceil((s===1?12:20)/s),h=Math.ceil(Math.max(r,n-96)/r),c=s>=5?3:2,d=Math.max(2,Math.floor(o/s)),m=Math.min(d,Math.max(c,p,h));return{cols:s,rows:m,slots:s*m}}function Me(e){const t=da(e),a=typeof window!="undefined"&&window.innerHeight||900;return pa(t,a)}function ua(e,t,a){const o=Math.max(1,Math.floor(Number.isFinite(e)?e:1));if(o===1||t===a||t<=0||a<=0)return o;const s=(o-1)*t;return 1+Math.floor(s/a)}const ma="modulepreload",ga=function(e){return"./skills/"+e},nt={},L=function(t,a,o){let s=Promise.resolve();if(a&&a.length>0){let r=function(h){return Promise.all(h.map(c=>Promise.resolve(c).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),p=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=r(a.map(h=>{if(h=ga(h),h in nt)return;nt[h]=!0;const c=h.endsWith(".css"),d=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${d}`))return;const m=document.createElement("link");if(m.rel=c?"stylesheet":ma,c||(m.as="script"),m.crossOrigin="",m.href=h,p&&m.setAttribute("nonce",p),document.head.appendChild(m),c)return new Promise((g,u)=>{m.addEventListener("load",g),m.addEventListener("error",()=>u(new Error(`Unable to preload CSS for ${h}`)))})}))}function n(r){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=r,window.dispatchEvent(l),!l.defaultPrevented)throw r}return s.then(r=>{for(const l of r||[])l.status==="rejected"&&n(l.reason);return t().catch(n)})},He={"nav.backHome":"返回主页","nav.skills":"技能广场","nav.coop":"联机技能","nav.guide":"技能投稿","nav.skins":"皮肤广场 ↗","nav.howto":"怎么安装","nav.themeLight":"浅色","nav.themeDark":"深色","hero.title":"开源技能广场","hero.sub":"在赵财猫值班里粘贴技能码即可安装：完全免费、离线沙箱运行、渲染你自己的桌面胖橘。","hero.totalDownloadsLabel":"技能累计下载","hero.mirrorLabel":"镜像源","hero.mirrorVal":"赵财猫值班 · GitHub","hero.verHint":"升级至 赵财猫值班 5.2.7+ 畅玩桌面互动与双猫联机","hero.verCta":"去更新 ↗","hero.repoBtn":"技能投稿（GitHub）→","banner.pill":"🚀 v5.2.7 能力全开放","banner.title":"本地技能全面放开 3D/2D 动作驱动、桌面透明叠加窗、自定义光标道具与实时交互权限","banner.desc":"输密码自动暂停计数 · 绝不记录按键内容 · 主源异常自动切换备用镜像","banner.guide":"✨ 去 AI 写一个新技能 →","banner.sandbox":"在线沙盒试跑 ↗","versionTip.badge":"🚀 v5.2.7 已升级 Skill API v3.1","versionTip.text":"全新开放 <strong>3D/2D 动作驱动（<code>pet.pose</code>）、桌面透明叠加窗（<code>stage-overlay</code>）、自定义光标道具（<code>pet.overlay</code>）与双猫联机共玩（<code>visit.coop</code>）</strong>，并完整保留关窗原生倒数、贴猫 Skill Dock、后台提醒与 200% 缩放；建议前往下载页或<strong>右键小猫检查更新</strong>至 v5.2.7+。","filter.all":"全部","cat.all":"全部技能","cat.stageV3":"🎮 桌面互动 (v3)","cat.productivity":"效率统计","cat.companion":"趣味陪伴","cat.games":"摸鱼小游戏","cat.lifestyle":"健康生活","coop.heroTitle":"联机技能广场","coop.heroSub":"装一个就能和好友或盲盒猫友同桌共玩——对方没装也能点邀请一键安全安装直入。自动同步双方真实 2D/3D 角色头像与手臂动作。","coop.statRelay":"盲盒定向匹配 · 对方未装一键代装直入","coop.verHint":"需 赵财猫值班 5.2.7+ 体验社区双猫联机与盲盒直匹","coop.heroSubmitBtn":"✨ 用 AI 写一个联机技能 →","coop.heroHowtoBtn":"怎么在盲盒里匹配？","coop.s1Title":"复制联机技能码","coop.s1Sub":"桌面右键「联机 → +导入」粘贴即可安装","coop.s2Title":"钉到盲盒或邀请好友","coop.s2Sub":"勾选「📌 显示在盲盒」或串门直接发邀请","coop.s3Title":"对方未装一键代装直入","coop.s3Sub":"对方点接受自动 SHA-256 校验安装，双方真猫共演","coop.listTitle":"已上架联机技能","coop.listPill":"支持盲盒匹配 · 陌生人防私聊","coop.emptyText":"没有找到匹配的联机技能，欢迎到「技能投稿」通过 GitHub 或GitHub 提交你的双猫联机玩法~","empty.text":"没有找到匹配的技能，欢迎到「技能投稿」通过 GitHub 提交你的技能~","guide.title":"任何桌宠技能，一句话让 AI 写完投稿。","guide.sub":"不用手动翻文档——复制指令发给 Cursor / Claude / Codex / DeepSeek / 豆包，AI 会按安全沙箱规范写好源码、跑通自检，并帮你在 GitHub 提 PR 或 Issue 完成投稿。","submit.tabStart":"三步投稿","submit.tabRules":"投稿规范","submit.st1Title":"选渠道复制指令","submit.st1Sub":"GitHub 仓库提 PR 或 Issue 均可","submit.st2Title":"发给任意 AI 开发","submit.st2Sub":"Cursor · Claude · Codex · DeepSeek · 豆包","submit.st3Title":"自检通过提 PR / Issue","submit.st3Sub":"合入后自动上架技能广场，署名显示你自己","submit.cardTitle":"复制给你的 AI","submit.compatTag":"Cursor · Claude · DeepSeek · 豆包等","submit.chCnb":"🐙 GitHub（提 PR）","submit.chGithub":"🐙 GitHub（提 Issue）","submit.tplLabel":"玩法模板","submit.tplAll":"📋 完整版（16 权限）","submit.tplCoop":"👥 双猫联机游戏","submit.tplStage":"✨ 桌面透明道具 / 动作玩法","submit.tplPanel":"🧩 效率统计 / 桌面面板","submit.promptBarLabel":"PROMPT · 粘贴给 AI 并补全末尾技能想法","submit.miniCopy":"复制","submit.miniCopied":"已复制 ✓","submit.linkCnbPr":"GitHub 提 PR ↗","submit.linkCnbIssue":"GitHub 提 Issue ↗","submit.linkGhPr":"GitHub 提 PR ↗","submit.linkApiV3":"API v3.1 完整文档 ↗","submit.linkSandbox":"在线沙盒试跑 ↗","submit.linkSample":"参考示例源码 ↗","submit.gotoRules":"投稿规范 →","submit.mainCopyBtn":"一键复制 AI 技能投稿指令","submit.mainCopiedBtn":"已复制 AI 投稿指令 ✓","submit.blurbCnb":"在本站 GitHub 仓库提 PR：AI 按规范生成 6 个静态文件并跑通校验，合并后自动上架技能广场。","submit.blurbGithub":"在本站 GitHub 仓库提 Issue：附上技能包与截图，维护者合入后同样自动上架。","submit.toastPromptCopied":"已复制 AI 技能投稿指令！粘贴给 Cursor / Claude / DeepSeek / 豆包并补全你的想法即可~","rules.redlineBadge":"一票否决","rules.structBadge":"格式与窗口","rules.permBadge":"API v3.1 · 16 项权限","rules.flowBadge":"3 层本地自测 · 4 步上架","rules.apiV3Link":"查看完整 API-V3.md 文档 ↗","rules.permGroupBase":"基础与 API v2 权限（10 项）","rules.permGroupV3":"API v3.1 桌面互动与双猫联机权限（6 项 · 需 v5.2.7+）","guide.c2Title":"1. 安全沙箱与隐私红线","guide.s1":"<strong>100% 开源可读</strong>：采用 MIT 等开源协议，禁止提交混淆、加密或压缩后的不可读代码，须包含清晰 <code>README.md</code> 隐私说明。","guide.s2":`<strong>严格零外网沙箱</strong>：运行于 <code>&lt;iframe sandbox="allow-scripts"&gt;</code>（无 <code>allow-same-origin</code>）及 <code>connect-src 'none'</code> CSP；自动拦截 <code>fetch</code> / <code>XMLHttpRequest</code> / <code>WebSocket</code> / <code>EventSource</code> / <code>sendBeacon</code> / 外链脚本样式。联机仅允许经宿主 <code>visit.coop</code> 安全中继（≤4 KB / ≤20 Hz，陌生人房拦截自由文本）。`,"guide.s3":"<strong>禁止高危 API</strong>：严禁使用 <code>eval</code>、<code>new Function</code>、<code>__TAURI__</code>、<code>document.cookie</code>、<code>localStorage</code> / <code>sessionStorage</code>；<code>icon.svg</code> 禁止包含 <code>&lt;script&gt;</code> 或 <code>on*</code> 内联事件。","guide.s4":"<strong>内容与合规底线</strong>：严禁记录按键内容、收集用户隐私、夹带广告推广、诱导打赏/付费或任何违规内容；密码框自动停发按键与轨道事件。","guide.c1Title":"2. 目录结构、3 种窗口模式与体积限制","rules.f1":"<strong>ID 与目录一致</strong>：目录 <code>skills/&lt;id&gt;/</code> 与 <code>manifest.id</code> 须完全一致，匹配 <code>^[a-z0-9][a-z0-9-]{2,48}$</code>。","rules.f2":"<strong>语义技能码唯一</strong>：<code>code</code> 须符合 <code>^KCS-[A-Z0-9-]{3,32}$</code>（如 <code>KCS-DUAL-GOMOKU</code>），不得与已有技能冲突。","rules.f3":'<strong>协议与体积上限</strong>：<code>schemaVersion: 1</code>、<code>apiVersion: 1 / 2 / 3</code>（v3 能力须配 <code>minClientVersion: "5.2.7"</code>）；单包上限 <strong>10 MB</strong>，本地隔离存储上限 <strong>512 KB</strong>，支持 <code>media-src data: blob:</code> 离线音效与同目录 <code>./*.js</code> / <code>./*.css</code> 内联。',"rules.f4":"<strong>3 种窗口模式（<code>window.mode</code>）</strong>：<code>panel</code>（标准面板，最低 <code>240×110</code>）、<code>interactive</code>（v3 置顶透明悬浮胶囊 + 宿主 <code>Esc 退出</code>）、<code>stage-overlay</code>（v3 透明桌面叠加窗，支持 <code>setOverlayBounds</code> 与 <code>setClickThrough</code> 鼠标穿透）。","rules.permTitle":"3. 白名单权限清单（16 项）与桥接 API","rules.permDesc":"仅可按需声明以下 16 项白名单权限（客户端详情页与安装确认将完整公示）；猫头顶气泡（KuroSkill.bubble）与贴猫挂件（KuroSkill.dock）免额外权限：","rules.p1":"<code>activity.daily_stats</code> — 脱敏每小时键鼠计数、实时手速/专注状态与打卡配置（<code>KuroSkill.activity.*</code>）","rules.p2":"<code>pet.snapshot</code> — 实拍用户当前 3D/2D 猫咪透明 PNG（<code>KuroSkill.pet.captureSnapshot()</code>）","rules.p3":"<code>pet.meta</code> — 当前猫咪名称、品种、渲染模式、语言及头像/猫爪图（<code>KuroSkill.pet.getMeta()</code>）","rules.p4":"<code>pet.memory</code> — 只读陪伴里程碑与成长档案（<code>KuroSkill.pet.getMemory()</code>）","rules.p5":"<code>storage.local</code> — 技能独立隔离存储，上限 <strong>512 KB</strong>（<code>KuroSkill.storage.get/set/remove/listKeys</code>）","rules.p6":"<code>image.export</code> — 复制或保存生成的 PNG 图片（<code>KuroSkill.image.copyPng/savePng</code>）","rules.p7":"<code>pet.reminder</code> — 宿主托管定时/间隔/久坐/发呆提醒（关窗照常运行，每技能最多 8 条，<code>KuroSkill.reminder.*</code>）","rules.p8":'<code>pet.react</code> <span class="perm-ver-tag">v2</span> — 14 种互动反应与 8 种内置轻音效（<code>KuroSkill.pet.react / playSfx</code>）',"rules.p9":'<code>system.status</code> <span class="perm-ver-tag">v2</span> — 脱敏系统状态：游戏/手柄/数位板、发呆秒数、电量与本地时间（<code>KuroSkill.system.getStatus()</code>）',"rules.p10":'<code>file.local</code> <span class="perm-ver-tag">v2</span> — 用户亲手选文件的纯文本导入/导出（<code>txt/md/json/csv</code> 等 ≤2 MB，<code>KuroSkill.file.*</code>）',"rules.p11":'<code>pet.stage</code> <span class="perm-ver-tag is-v3">v3</span> — 独占桌面舞台、查鼠标/窗口/屏幕坐标、平滑移动小猫与 <code>stage-overlay</code> 叠层边界/穿透控制（<code>Esc</code>/输密码秒退归位）',"rules.p12":'<code>pet.pose</code> <span class="perm-ver-tag is-v3">v3</span> — 驱动 2D + 3D（含社区皮肤）猫咪视线、朝向、10 种预设动作与连续程序化姿态（500ms 看门狗自动淡出）',"rules.p13":'<code>pet.overlay</code> <span class="perm-ver-tag is-v3">v3</span> — 透明安全层光标道具（5 款预设 <code>laser/feather/butterfly/yarn/fish</code> + <code>custom</code> PNG/WebP/SVG 与 Verlet 软绳/杆物理）与 8 种漫画特效，绝不隐藏系统光标',"rules.p14":'<code>pet.events</code> <span class="perm-ver-tag is-v3">v3</span> — 订阅脱敏敲键脉冲（仅左右手分区，零字符）、摸猫/喂零食事件与密码框隐私状态变化',"rules.p15":'<code>pet.rhythm</code> <span class="perm-ver-tag is-v3">v3.1</span> — 隐私安全 4K/6K 失焦轨道键位（<code>dfjk/arrows/sdfjkl</code>，仅发轨道编号 <code>0..3/0..5</code>，零字符、输密码自动停发，<code>KuroSkill.rhythm.*</code>）',"rules.p16":'<code>visit.coop</code> <span class="perm-ver-tag is-coop">联机</span> — 宿主串门通道双猫联机（20 Hz / 4 KB 中继、盲盒匹配、对方未装一键安全安装、对手姿态同步 <code>setPeerPose/playPeerMotion</code>、局内气泡 <code>sendBubble</code> 与好友申请 <code>requestFriend</code>）',"guide.c3Title":"4. 投稿自检流程与上架发布","rules.step1":"参考本站已有技能包的 manifest 与目录结构，严格对齐格式规范。","rules.step2":'<strong>三层免服务器本地调试工具链</strong>：① <code>npm run dev -- &lt;skill&gt;</code>（浏览器 Host/Guest 双开模拟器 + 虚拟桌面画布，或直达 <a href="./skills/dev/" target="_blank" rel="noopener">在线沙盒 ↗</a>）；② <code>赵财猫值班.exe --dev-skill &lt;dir&gt;</code>（客户端本地热重载 + 同进程「双开测试」回环）；③ 互加好友双方加载同名目录（自动分配 <code>dev:*</code> 前缀）跨机真实中继联调。',"rules.step3":'向 <strong>GitHub</strong>（<code>wuzihan1599/wumao-duty</code> PR / Issues）或 <strong>GitHub</strong>（<code>wuzihan1599/wumao-duty</code> PR / Issues）提交，附上功能简介、截图及权限说明；完整接口规范见 <a href="https://github.com/wuzihan1599/wumao-duty/blob/main/docs/API-V3.md" target="_blank" rel="noopener noreferrer">docs/API-V3.md ↗</a>。',"rules.step4":"维护者复审合入后自动生成 SHA-256 并上架本站技能广场，一键即可安装。","footer.note":"本站为赵财猫值班唯一官方站点 · 版权所有","support.pill":"☕ 请赵财猫值班喝奶茶","support.tag":"开源免费 · 自愿打赏","support.titleAccent":"小猫都会钓鱼、换装、咖啡拉花、打字统计…了，作者还没钓到晚饭","support.desc":"赵财猫值班完全免费。如果这只桌面胖橘陪你写代码、看店、剪视频时带来过好心情，可以微信扫一扫请我喝杯奶茶，帮胖橘续上更新动力！","support.bmcInline":"海外用户也可通过 Buy Me a Coffee 支持 ↗","support.qrCaption":"微信扫一扫赞赏","support.qrSub":"赵财猫值班的赞赏码","howto.title":"如何在赵财猫值班中安装技能","howto.s1":"确认桌面上的 <strong>赵财猫值班</strong> 已在运行（右键小猫 → 检查更新，保持最新版）。","howto.s2":"在技能广场或联机技能页点击「复制技能码」（例如 <code>KCS-DAILY-STATS</code> 或 <code>KCS-DUAL-GOMOKU</code>）。","howto.s3":"右键桌面小猫 → 切换到顶部 <strong>「互动」</strong>（或 <strong>「联机」</strong>）标签页 → 点击 <strong>「+ 添加技能」</strong>。","howto.s4":"粘贴技能码并点击安装，客户端自动校验 SHA-256 后立即启用！","howto.dlBtn":"下载最新版赵财猫值班 ↗","howto.okBtn":"我知道了",searchPh:"搜索技能名、作者或技能码 (KCS-)",coopSearchPh:"搜索联机技能名、作者或技能码 (KCS-)",badgeOfficial:"原创技能",badgeCommunity:"用户投稿",badgeOffline:"纯本地零联网",badgeFresh:"新上架",badgeCoop:"👥 联机",badgeCoopLive:"{n} 房热玩",coopHeroLiveRooms:"当前 {n} 房热玩中",badgeBlindbox:"🎲 盲盒直匹",badgeStageV3:"🎮 桌面互动",gomokuTags:["15路五子棋","真猫头像/手臂","盲盒直匹","一键代装"],sketchTags:["180词12选1","好友自由画","真猫爪握笔","3回合双模式"],billiardsTags:["完整黑八规则","悬停瞄准拉杆","实录撞球音","真猫爪握杆"],xiangqiTags:["9×10中国象棋","真猫爪落子","悔棋求和重开","单人AI陪练"],chessTags:["完整FIDE规则","5选3猫咪技能","Elo五段位","真猫爪落子"],pagePrev:"← 上一页",pageNext:"下一页 →",pageMeta:"第 {page} / {totalPages} 页 · 共 {total} 款技能",stageUserCatNote:"✨ 客户端生成时自动使用你正在养的猫",cafeScaleNote:"✨ 支持内置猫咪 & 3D 奶娃 · 任意尺寸适配",cafeScaleModalTitle:"支持角色与版本说明",cafeScaleModalNote:"支持全部内置猫咪与 3D 奶娃（2D 模式下点击会自动切入 3D 吧台；暂不支持纯 2D 大肥鱼及皮肤广场开放角色）。建议升级至 本客户端 v5.2.4+（前往下载页或右键小猫检查更新）：已彻底修复小尺寸桌宠放大拉花裁切、钓鱼防摸鱼模式点击无响应等问题，并新增 3D 奶娃咖啡师支持；如仍停留在 v5.2.3，请保持 100%+ 尺寸并关闭钓鱼防摸鱼模式。",copyBtn:"复制技能码",copiedBtn:"已复制 ✓",detailBtn:"详情 / 审计",sourceBtn:"源码 ↗",downloadsLabel:"下载",downloadsTip:"客户端安装 / 技能码复制次数",likeLabel:"喜欢",likeRateLimit:"操作太频繁，请稍后再试",likeFail:"点赞同步失败，请稍后重试",toastCopied:"已复制 {code}！打开 本客户端 v{ver}+ 右键「互动」→「+ 添加技能」粘贴下载",tags:["实拍你的专属猫咪","24h 效率曲线","个人历史榜","下班打卡 & 定时提醒","1080×1440 高清导出"],cafeTags:["3D 透明吧台","12 款挂机特调","5 款招牌拉花","放大亲手画拉花","右侧 3 杯点哪杯喝哪杯"],salaryTags:["按秒跳动工资","实拍你的猫咪","心愿单进度","午休 / 加班倍率","3 套主题配色"],waterTags:["实拍猫咪 + 水位杯","整杯 / 半杯 / 撤销","6 组随机催水文案","深夜自动静音","1080×1350 海报导出"],countdownTags:["三态秒级倒数","工作日进度条","24h 活跃柱状图","提前 30 分钟收工","到点小猫提醒"],badgeTags:["五档 32 枚徽章","90 天打卡日历","贴猫 Dock 进度","银金传说气泡","1080×1440 海报"],tomatoTags:["关窗原生倒数","自动 5m 休息","桌宠动作 + 音效","发光进度条","720×900 战绩图"],slackTags:["下班秒级倒数","日薪按秒精确到分","0–100 摸鱼指数","到点收工轻提醒","摸鱼战报 PNG"],hydrate20Tags:["20 种矢量饮品图标","喝水 + 久坐双提醒","按体重估算目标","深浅色 + 6 款强调色","1080×1440 分享图"],pinballTags:["伴随 / 手动双模式","4 套星轨盘面","8 件肉鸽遗物","实拍猫咪星环进化","960×640 战绩卡"],travelTags:["31 省会明信片","打字加速回家","24 节气彩蛋","老朋友成长线","关窗原生倒数"],vitalsTags:["饱食 / 心情 / 精力","喂小鱼干 & 摸头","24h 三色状态曲线","停手自动回血","720×900 状态卡"],modalPerms:"声明的最小权限清单",modalSha:"包体 SHA-256 完整性指纹（客户端强校验）",modalMirrors:"多源容灾下载链路",modalPrivacy:"隐私与离线说明",permDesc:{"activity.daily_stats":"读取本地脱敏的每小时按键/点击数字总数与实时手速/专注时长（不含按键内容、输密码自动暂停）","pet.snapshot":"抓取当前桌面猫咪（含捏脸、饰品与键盘）的透明 PNG 图像","pet.meta":"读取当前猫咪名称、品种、渲染模式、语言与头像/猫爪图","pet.memory":"只读获取陪伴天数、连续活跃与里程碑快照","pet.react":"触发桌面 2D/3D 猫咪互动动作（欢呼/眨眼/伸懒腰等）与内置提示音（遵守静音与隐私避让）","pet.stage":"（API v3）申请独占桌面舞台、读取鼠标/窗口/屏幕坐标、平滑移动桌宠及控制 stage-overlay 透明叠层（按 Esc 或输密码秒退归位）","pet.pose":"（API v3）连续驱动 2D/3D 及皮肤广场任意角色的眼神、朝向、10 种预设动作与程序化姿态（500ms 无心跳自动归零）","pet.overlay":"（API v3）在宿主透明安全层投射光标道具（5 款预设 + 自定义 PNG/WebP/SVG 与软绳/杆物理）与 8 种漫画特效（绝不隐藏系统光标）","pet.events":"（API v3）订阅脱敏敲键节奏脉冲（仅左右手分区，绝不含字符）、摸猫/喂零食与密码隐私状态变化","pet.rhythm":"（API v3.1）监听隐私安全的 4K/6K 失焦轨道键位（仅发轨道编号 0..3/0..5，绝不泄露字符，输密码自动停发）","visit.coop":"（API v3）通过宿主安全中继与串门好友或盲盒猫友双人联机互动（≤4 KB/20 Hz，陌生人房禁用自由文本，支持对方一键安装加入）","storage.local":"保存本技能独立的进度与偏好设置（隔离存储，上限 512 KB）","image.export":"将生成的战绩海报或明信片复制到剪贴板或保存为本地 PNG","pet.reminder":"宿主托管后台定时/专注/空闲提醒或到点轻提醒（每技能最多 8 条，关窗照常运行）","system.status":"读取脱敏系统状态（是否打游戏、电量/充电状态、发呆秒数与本地时分）","file.local":"通过系统原生文件框由用户亲选导入或导出纯文本文件（≤ 2 MB，不暴露路径）"},docTitle:"赵财猫值班 技能广场 · Open Skills Plaza（开源零外网桌宠技能）","nav.ariaMain":"主导航","nav.homeTitle":"返回 赵财猫值班 官网","nav.themeAria":"切换页面主题","nav.themeLightTitle":"浅色主题","nav.themeDarkTitle":"深色主题","banner.dismissTitle":"收起提示","modal.detailTitle":"技能详情","modal.closeAria":"关闭","modal.mirror1":"1. 官方 CDN","modal.mirror2":"2. GitHub","modal.mirror3":"3. GitHub Raw","support.closeTitle":"关闭赞赏卡片","sort.aria":"排序方式","sort.featured":"精选热门（新品轮播）","sort.newest":"最新发布","sort.downloads":"最多下载","sort.likes":"最多喜欢","catPill.all":"全部技能","catPill.stage_v3":"🎮 桌面互动 (v3)","catPill.productivity":"效率统计","catPill.companion":"趣味陪伴","catPill.games":"摸鱼小游戏","catPill.lifestyle":"健康生活","comTag.coop":"🤝 支持联机","comTag.stageToy":"🎮 桌面互动","comTag.apiV3":"API v3 生态","comTag.apiV2":"API v2 联动","comTag.productivity":"效率工具","comTag.miniGame":"桌面小游戏","comTag.companion":"桌面互动","comTag.petReact":"桌宠动作","comTag.reminders":"关窗提醒","comTag.typingSync":"打字联动","comTag.liveCat":"实拍当前猫","comTag.offline":"纯本地离线","comTag.pngCard":"海报导出","comTag.localFiles":"本地导入","comTag.mitOpen":"MIT 开源","comBadge.coop":"API v3 · 联机共玩","comBadge.toy":"API v3 · 桌面互动","comBadge.offline":"MIT · 纯离线","mp.daily.title":"今日打字战绩","mp.daily.rank":"第 1 名","mp.daily.off":"已下班 18:00","mp.daily.keys":"按键次数","mp.daily.clicks":"鼠标点击","mp.daily.curve":"效率曲线 · 每小时","mp.daily.quote":"键盘还撑得住，猫咪先累瘫了。","mp.cafe.sub":"3D 透明吧台","mp.cafe.title":"猫猫咖啡厅","mp.cafe.p1":"🎨 5 款交互拉花","mp.cafe.p2":"😋 3 杯点喝","mp.cafe.foot":"不介入自动拉花 · 点击可放大亲手画","mp.sal.title":"今日工资","mp.sal.badge":"上班中 · 03:42","mp.sal.now":"当前","mp.sal.happy":"开心","mp.sal.tired":"累瘫","mp.sal.hourly":"时薪","mp.sal.month":"本月累计","mp.sal.wish":"再过 1 分钟，一个煎饼果子就赚回来了。","mp.wat.title":"今日补水战绩","mp.wat.streak":"💧 连喝 6 天","mp.wat.cup":"💧 干了一杯 250 ml","mp.wat.sip":"只抿一口","mp.wat.quote":"“杯子从早上坐到现在，比猫还稳。”","mp.cd.title":"下班倒计时","mp.cd.badge":"工作中 · 18:00 收工","mp.cd.label":"距下班还有","mp.cd.done":"已完成今天的 82%","mp.cd.hourly":"每小时活跃","mp.cd.keys":"今日 14,280 键","mp.cd.foot":"⚡ 提前 30 分钟收工 · 🔔 到点小猫提醒","mp.bdg.title":"敲键成就徽章墙","mp.bdg.pill":"🏅 已解锁 6/8","mp.bdg.b1":"百键起步","mp.bdg.b2":"千键手速","mp.bdg.b3":"五千耐力","mp.bdg.b4":"万键之王","mp.bdg.b5":"鼠标狂人","mp.bdg.b6":"七日连击","mp.bdg.foot":"今天的每一次敲击，都算一枚勋章。","mp.tom.title":"猫咪番茄钟","mp.tom.pill":"🍅 专注中 · 25m","mp.tom.rounds":"今日完成","mp.tom.mins":"专注分钟","mp.tom.streak":"连续天数","mp.tom.foot":"专注一轮它陪一轮 · 结束自动切 5 分钟休息","mp.slk.title":"摸鱼倒计时","mp.slk.badge":"摸鱼指数 76 · 稳中带摸","mp.slk.off":"距离下班","mp.slk.earned":"今天已挣","mp.slk.prog":"今日工时进度 80%","mp.slk.cap":"日薪 ¥300 · 到点封顶","mp.slk.foot":"“它还在这陪你，你就再摸十分钟。”","mp.hy2.title":"喝水久坐提醒","mp.hy2.badge":"🌙 深浅色 · 20 种饮品","mp.hy2.today":"今日饮水 1,750 / 2,000 ml","mp.hy2.d1":"💧白水","mp.hy2.d2":"🍋柠檬","mp.hy2.d3":"☕咖啡","mp.hy2.d4":"🧋奶茶","mp.hy2.d5":"🥥椰水","mp.hy2.nextSip":"💧 下次喝水","mp.hy2.standUp":"🚶 下次起身","mp.pin.title":"星轨弹珠台 2.0","mp.pin.badge":"⚡ 连击 ×24 · 狂热","mp.pin.score":"本局星辉","mp.pin.scoreVal":"128.6万","mp.pin.board":"星轨盘面","mp.pin.boardVal":"皇冠金库 ×2","mp.pin.charge":"⌨️ 键鼠伴随充能 · 黄金珠已就绪","mp.trv.title":"猫猫旅行记","mp.trv.stamp":"★ 稀有 · 杭州","mp.trv.city":"西湖十景 · 第 3 张","mp.trv.cap":"“面馆老板还记得它，多给了一勺浇头”","mp.trv.pal":"🤝 白鹭·老朋友","mp.trv.album":"省会相册","mp.trv.ret":"返程倒数","mp.trv.boost":"打字加速","mp.vit.title":"猫猫数值面板","mp.vit.pill":"状态很满足","mp.vit.hunger":"饱食","mp.vit.mood":"心情","mp.vit.energy":"精力","mp.vit.curve":"24h 三色状态曲线","mp.vit.hourly":"每小时采样","mp.vit.fish":"🐟 小鱼干","mp.vit.can":"🥫 罐头","mp.vit.pudding":"🍮 布丁","mp.vit.pet":"🐾 摸摸头","mp.gomoku.title":"双猫五子棋","mp.gomoku.live":"● 联机对战","mp.gomoku.p1":"👥 盲盒/好友直匹","mp.gomoku.p2":"🐾 2D/3D 真手落子","mp.gomoku.foot":"15×15 禁手 · 真实自定义皮肤头像 · 单人 AI 陪练","mp.sketch.title":"双猫你画我猜","mp.sketch.live":"● 联机共玩","mp.sketch.p1":"🎲 180词 12选1","mp.sketch.p2":"✏️ 好友自由画","mp.sketch.foot":"3 回合轮流执笔 · 真猫爪握笔 · 24 幅单人简笔画","mp.billiards.title":"双猫黑八","mp.billiards.live":"● 联机对战","mp.billiards.p1":"🎯 悬停瞄准拉杆","mp.billiards.p2":"🔊 实录真撞球音","mp.billiards.foot":"完整黑八规则 · 真实猫爪握杆 · 单人 AI 陪练","mp.xiangqi.title":"双猫象棋","mp.xiangqi.live":"● 联机对弈","mp.xiangqi.p1":"♟️ 9×10 楚河汉界","mp.xiangqi.p2":"🐾 镜像真爪落子","mp.xiangqi.foot":"将帅对脸 · 悔棋求和换先 · 单人 AI 陪练","mp.chess.title":"双猫国际象棋","mp.chess.live":"● 联机对弈","mp.chess.p1":"♔ 完整 FIDE 棋规","mp.chess.p2":"✨ 5 选 3 猫咪技能","mp.chess.foot":"10m+3s 计时 · Elo 五段位 · 单人 AI 陪练","mp.snowman.short":"雪人保卫战","mp.snowman.title":"雪境双猫·雪人保卫战","mp.snowman.live":"● 联机对战","mp.snowman.p1":"❄️ 蓄力抛雪球","mp.snowman.p2":"🐾 真猫爪投掷","mp.snowman.foot":"3只雪人耐久裂痕 · 三局两胜 · 雪境 AI 陪练","mp.jungle.short":"双猫斗兽棋","mp.jungle.title":"双猫斗兽棋","mp.jungle.live":"● 联机对弈","mp.jungle.p1":"🦁 7×9 河流斗兽","mp.jungle.p2":"🐾 鼠克象狮跳河","mp.jungle.foot":"陷阱兽穴 · 真猫爪落子 · 单人 AI 练爪"},Ue="zhaocaimao_lang",ha={zh:"中文","zh-tw":"繁體",en:"EN",ja:"日本語",ko:"한국어",es:"ES",pt:"PT",ru:"RU",de:"DE",vi:"VI",id:"ID",th:"TH"},va={zh:"zh-CN","zh-tw":"zh-TW",en:"en",ja:"ja",ko:"ko",es:"es",pt:"pt-BR",ru:"ru",de:"de",vi:"vi",id:"id",th:"th"},fa={zh:"zh-CN","zh-tw":"zh-TW",en:"en-US",ja:"ja-JP",ko:"ko-KR",es:"es-ES",pt:"pt-BR",ru:"ru-RU",de:"de-DE",vi:"vi-VN",id:"id-ID",th:"th-TH"};function ge(e){if(!e)return null;const t=e.trim().toLowerCase().replace(/_/g,"-");return t==="zh-tw"||t==="zh-hk"||t==="zh-mo"||t==="zh-hant"||t.startsWith("zh-hant-")||t==="tw"||t==="hant"?"zh-tw":t==="zh"||t.startsWith("zh-")?"zh":t==="en"||t.startsWith("en-")?"en":t==="ja"||t==="jp"||t.startsWith("ja-")?"ja":t==="ko"||t==="kr"||t.startsWith("ko-")?"ko":t==="es"||t.startsWith("es-")?"es":t==="pt"||t==="br"||t.startsWith("pt-")?"pt":t==="ru"||t.startsWith("ru-")?"ru":t==="de"||t.startsWith("de-")?"de":t==="vi"||t==="vn"||t.startsWith("vi-")?"vi":t==="id"||t==="in"||t.startsWith("id-")?"id":t==="th"||t.startsWith("th-")?"th":null}function ba(e){return e==="zh"?"/":`/${e}/`}function ya(e){return e==="zh"?"/skins/":`/skins/?lang=${e}`}function ka(e){return e==="zh"?"/download/":`/${e}/download/`}function wa(e){const t=(e||"/").toLowerCase();return t==="/zh-tw"||t.startsWith("/zh-tw/")?"zh-tw":t==="/en"||t.startsWith("/en/")?"en":t==="/ja"||t.startsWith("/ja/")?"ja":t==="/ko"||t.startsWith("/ko/")?"ko":t==="/es"||t.startsWith("/es/")?"es":t==="/pt"||t.startsWith("/pt/")?"pt":t==="/ru"||t.startsWith("/ru/")?"ru":t==="/de"||t.startsWith("/de/")?"de":t==="/vi"||t.startsWith("/vi/")?"vi":t==="/id"||t.startsWith("/id/")?"id":t==="/th"||t.startsWith("/th/")?"th":null}function $t(){try{const e=[];if(Array.isArray(navigator.languages))for(const t of navigator.languages)typeof t=="string"&&t.trim()&&e.push(t);typeof navigator.language=="string"&&navigator.language.trim()&&e.push(navigator.language);for(const t of e){const a=ge(t);if(a)return a}if(e.length>0)return"en"}catch{}return"zh"}function Sa(){try{const e=new URLSearchParams(window.location.search).get("lang"),t=ge(e);if(t){try{window.localStorage.setItem(Ue,t)}catch{}return t}const a=ge(window.localStorage.getItem(Ue));if(a)return a;if(document.referrer)try{const o=new URL(document.referrer);if(o.hostname===window.location.hostname||o.hostname.endsWith("wuzihan1599.github.io")){const s=wa(o.pathname);if(s)return s}}catch{}}catch{}return $t()}const rt=new Map([["zh",He]]),lt=new Map([["zh",{}],["en",{}]]);let ee="zh",Et=He,Pt={},ct=0;function dt(){return ee}function Ca(){return Et}async function Ia(e){const t=rt.get(e);if(t)return t;let a;switch(e){case"zh-tw":a=await L(()=>import("./zh-tw-1spNibb3.js"),[]);break;case"en":a=await L(()=>import("./en-C6EVZDWz.js"),[]);break;case"ja":a=await L(()=>import("./ja-BZ1PpGoK.js"),[]);break;case"ko":a=await L(()=>import("./ko-X-BwMN-6.js"),[]);break;case"es":a=await L(()=>import("./es-BUjqDvXU.js"),[]);break;case"pt":a=await L(()=>import("./pt-CcLCCQEa.js"),[]);break;case"ru":a=await L(()=>import("./ru-DvOFvn6k.js"),[]);break;case"de":a=await L(()=>import("./de-CdFeoqDM.js"),[]);break;case"vi":a=await L(()=>import("./vi-Djqc7PLP.js"),[]);break;case"id":a=await L(()=>import("./id-DFQBMS_S.js"),[]);break;case"th":a=await L(()=>import("./th-D2aSawiu.js"),[]);break;default:return He}return rt.set(e,a.default),a.default}async function Aa(e){const t=lt.get(e);if(t)return t;let a;switch(e){case"zh-tw":a=await L(()=>import("./zh-tw-j6f9aCM9.js"),[]);break;case"ja":a=await L(()=>import("./ja-lGqhSoCf.js"),[]);break;case"ko":a=await L(()=>import("./ko-7UWdlhVX.js"),[]);break;case"es":a=await L(()=>import("./es-C4r62pff.js"),[]);break;case"pt":a=await L(()=>import("./pt-CcWatZpY.js"),[]);break;case"ru":a=await L(()=>import("./ru-CEWTxe4h.js"),[]);break;case"de":a=await L(()=>import("./de-BQAxradI.js"),[]);break;case"vi":a=await L(()=>import("./vi-CQ80dHDi.js"),[]);break;case"id":a=await L(()=>import("./id-BovfxKy6.js"),[]);break;case"th":a=await L(()=>import("./th-yN1HZB5i.js"),[]);break;default:return{}}return lt.set(e,a.default),a.default}async function pt(e,t=!0){const a=++ct,[o,s]=await Promise.all([Ia(e),Aa(e)]);if(a!==ct)return!1;if(ee=e,Et=o,Pt=s,t)try{window.localStorage.setItem(Ue,e);const n=new URL(window.location.href);n.searchParams.has("lang")&&(n.searchParams.set("lang",e),window.history.replaceState(null,"",`${n.pathname}${n.search}${n.hash}`))}catch{}return!0}function Ta(e,t,a,o){var r,l,p,h,c,d,m,g,u,v;const s=fa[ee];if(a){const f=(r=a[s])==null?void 0:r.trim();if(f)return f;const C=(l=a[ee])==null?void 0:l.trim();if(C)return C}const n=(h=(p=Pt[e])==null?void 0:p[t])==null?void 0:h.trim();return n||(a?ee==="zh-tw"?((c=a["zh-CN"])==null?void 0:c.trim())||((d=a["en-US"])==null?void 0:d.trim())||o:ee==="zh"?((m=a["zh-CN"])==null?void 0:m.trim())||((g=a["en-US"])==null?void 0:g.trim())||o:((u=a["en-US"])==null?void 0:u.trim())||((v=a["zh-CN"])==null?void 0:v.trim())||o:o)}let N=null;const U="./assets/mascot.png",La="./skills/previews/cat-cafe.webp",$a="./skills/previews/dual-gomoku.webp",Ea="./skills/previews/dual-sketch.webp",Pa="./skills/previews/dual-billiards.webp",Da="./skills/previews/dual-xiangqi.webp",Ba="./skills/previews/dual-chess.webp",xa="./skills/previews/snowman-guard.webp",Ka="./skills/previews/dual-jungle-chess.webp",_="assets/brand-icon.png",ut="zhaocaimao_skills_v527_notice_dismissed",za={schemaVersion:1,repoUrl:"https://github.com/wuzihan1599/wumao-duty",cnbMirrorUrl:"https://github.com/wuzihan1599/wumao-duty",skills:[{id:"cat-cafe",code:"KCS-CAT-CAFE",version:"1.0.1",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!0,category:"companion",platforms:["windows","macos","linux"],permissions:["pet.meta","pet.snapshot","storage.local"],offlineOnly:!0,name:{"zh-CN":"猫猫咖啡厅","en-US":"Cat Café Barista"},tagline:{"zh-CN":"无缝切入 3D 透明木质吧台挂机手冲，5 款招牌拉花可放大亲手画，右侧 3 杯点哪杯喝哪杯","en-US":"Seamless 3D desktop café counter: idle pour-over, 5 interactive zoomed latte arts & 3 clickable cups to sip"},description:{"zh-CN":"点击即可收起桌面键盘，让你当前正在养的 3D 猫咪戴上贝雷帽与猫爪围裙，站在透明木质吧台后自动慢享磨豆、手冲与拉花。包含 12 款特调与 5 款高辨识度招牌拉花，拉花期间点击可放大杯面亲手倒奶泡/雕花并直接印到 3D 杯子上；做好的咖啡自动摆到右侧木托盘（最多 3 杯），点哪一杯小猫就双爪端起来喝哪一杯，喝完继续做！","en-US":"Replaces your desktop keyboard with a transparent 3D wooden café counter where your active cat wears a beret & paw apron to autonomously grind, pour, and create latte art. Features 12 specialty drinks, 5 signature latte arts with an optional zoomed-in interactive studio, a right-side 3-cup tray (click any cup to sip!), and offline ambience."},privacyNote:{"zh-CN":"100% 纯本地离线运行：零网络请求，所有饮品图鉴与托盘进度仅保存在本地，输密码时自动隐藏保护隐私，绝不记录任何按键内容。","en-US":"100% local & offline: zero network requests, all drink counts & tray slots stay locally on your device, auto-pauses in password fields."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/cat-cafe@1.0.1.kcskill.json",packSha256:"5764c5814bcb4bda33f98ddab0a90975304015270e0ffe356ec28d5cd94786e7",packBytes:18207},{id:"daily-typing-report",code:"KCS-DAILY-STATS",version:"1.0.6",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!0,category:"productivity",platforms:["windows","macos","linux"],permissions:["activity.daily_stats","pet.snapshot","pet.meta","storage.local","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"今日打字战绩","en-US":"Daily Typing Report"},tagline:{"zh-CN":"24 小时效率曲线 + 你的专属猫咪战绩图，支持个人榜与下班打卡","en-US":"24h typing & click curve with your own cat poster, personal rank & clock-out"},description:{"zh-CN":"开启后持续在本地按小时统计按键与鼠标点击次数（跨天自动归档，无需每天重开）。随时打开查看今日效率曲线与个人历史排名，支持自定义下班时间自动提醒或一键手动下班打卡，并用你此刻正在养的猫咪（含捏脸、饰品与键盘）生成 1080×1440 高清战绩分享图。","en-US":"Once enabled, continuously tracks hourly keystroke and mouse click totals locally across days. View your live efficiency curve and personal history rank anytime, set an automatic clock-out reminder or punch out manually, and export a crisp 1080×1440 card featuring your exact active cat."},privacyNote:{"zh-CN":"100% 纯本地离线运行：仅统计每小时数字总次数，输密码自动暂停计数，绝不记录任何按键内容，零网络请求。","en-US":"100% local & offline: stores hourly numeric counts only, auto-pauses in password fields, never logs key contents, zero network access."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/daily-typing-report@1.0.6.kcskill.json",packSha256:"134dd84dcdbdaf202122f7264ae656e03c435c91c4cc0cc5e0dd0e9133f13cc8",packBytes:110721},{id:"salary-report",code:"KCS-SALARY",version:"2.6.0",apiVersion:2,minClientVersion:"5.2.5",author:"赵财猫值班",license:"MIT",official:!1,category:"productivity",platforms:["windows","macos","linux"],permissions:["pet.snapshot","pet.reminder","storage.local"],offlineOnly:!0,name:{"zh-CN":"今日工资","en-US":"Salary Meter"},tagline:{"zh-CN":"金额按秒滚动，顺手看看今天赚到了什么","en-US":"Watch today's pay tick up by the second, plus what you've already earned"},description:{"zh-CN":"在本地按秒计算今天已经赚到的工资：支持日薪/月薪、自定义上下班与午休、加班倍率、发薪日、心愿单进度与毒鸡汤。v2.6.0 支持关窗后宿主托管实时跳动金额、自动推进进度条、午休/下班/加班自动切态（dock.liveRate）与后台心愿/整点提醒（pet.reminder），顶部实时展示你正在养的猫。","en-US":"Counts your pay per second locally with custom hours, unpaid lunch, overtime multiplier, payday, and wishlist milestones. v2.6.0 adds host-managed closed-window live Dock ticking & stage transitions (dock.liveRate) plus background hourly/wishlist reminders (pet.reminder)."},privacyNote:{"zh-CN":"100% 本地离线：工资参数只写入技能自身的隔离存储，猫的截图只在面板内显示、不落盘也不上传。不联网、不读取任何按键或窗口信息。","en-US":"100% local and offline: salary settings live only in sandboxed storage, cat snapshots are never saved or uploaded, zero network access."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/salary-report@2.6.0.kcskill.json",packSha256:"961e26592a9ce2f6f4b1b6f95e13df901bbd7a2c58f473c374827f7f0c0bc777",packBytes:72001},{id:"water-reminder",code:"KCS-WATER-REMIND",version:"1.2.0",apiVersion:2,minClientVersion:"5.2.5",author:"赵财猫值班",license:"MIT",official:!1,category:"productivity",platforms:["windows","macos","linux"],permissions:["pet.snapshot","storage.local","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"猫猫催水","en-US":"Sip & Purr"},tagline:{"zh-CN":"猫咪守着你今天的水杯：记进度、算杯数，喝不够就隔一会儿来催一口","en-US":"Your cat keeps an eye on today’s cup: logs, cup counts, and a nudge when you fall behind"},description:{"zh-CN":"一张浅色补水卡：左边是你此刻正在养的猫，右边是今日饮水进度环、8 格水杯刻度与连续达标天数。v1.2.0 适配 本客户端 v5.2.5 Skill API v2，接入关窗后宿主托管续催（pet.reminder）、达标自动静默、贴猫 Dock 进度条、7/30/90 天趋势、12 枚猫猫徽章与 1080×1440 补水战绩卡导出。","en-US":"Light hydration card pairing your active cat with a live progress ring, 8-cup gauge, 7/30/90-day trend, 12 cat badges, weekend backfill, and 1080×1440 PNG export. v1.2.0 adds 本客户端 v5.2.5 host-managed reminders (even after closing the window), goal-reached quiet mode, and Skill Dock progress bar."},privacyNote:{"zh-CN":"100% 纯本地离线运行：不申请键鼠统计权限、不接触任何按键内容或窗口标题；饮水记录只存在技能隔离存储，零网络请求。","en-US":"100% local & offline: zero keystroke permissions, records stay in sandboxed storage with zero network requests."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/water-reminder@1.2.0.kcskill.json",packSha256:"8dd33422a544be3fd95856dc3310bf0fea3906626402b8e427412cf61add8c15",packBytes:161867},{id:"work-countdown",code:"KCS-WORK-COUNTDOWN",version:"1.1.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"productivity",platforms:["windows","macos","linux"],permissions:["activity.daily_stats","pet.reminder","storage.local","pet.meta"],offlineOnly:!0,name:{"zh-CN":"下班倒计时","en-US":"Off-Work Countdown"},tagline:{"zh-CN":"距离下班还有多久，一眼看清，关窗照常贴猫倒数并到点提醒你","en-US":"Live window-closed off-work countdown on your cat's dock, workday progress bar & clock-out bubble"},description:{"zh-CN":"自设上班与下班时间，v1.1.0 全面适配 本客户端 v5.2.5 底部 Skill Dock：关窗照常原生秒级倒数、显示工作日发光进度条并到点弹出「下班啦」气泡与绿标已下班（待上班→工作中自动衔接），保留 24 小时活跃柱状图与提前 30 分钟收工。","en-US":"Set your work hours for a live 3-state countdown. v1.1.0 adds 本客户端 v5.2.5 native window-closed Skill Dock countdowns, glowing workday progress bar, automatic clock-out bubble & Off-Work handoff, plus 24h anonymized activity bars."},privacyNote:{"zh-CN":"100% 本地离线：上下班时间与提醒开关只写入隔离存储；活跃数据仅读取内核脱敏后的每小时次数聚合，不接触按键字符或窗口标题。","en-US":"100% local & offline: settings stay in isolated storage; reads anonymized hourly totals only with zero network access."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/work-countdown@1.1.0.kcskill.json",packSha256:"e0c807fc96e85417723de49faa2c24f6a42d2e2474afbfda7e0d2d4ef3d786ef",packBytes:35971},{id:"key-badges",code:"KCS-KEY-BADGES",version:"2.1.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"productivity",platforms:["windows","macos","linux"],permissions:["activity.daily_stats","pet.snapshot","pet.meta","storage.local","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"敲键成就徽章墙","en-US":"Typing Badge Wall"},tagline:{"zh-CN":"铁铜银金传说五档 32 枚徽章，把每天的键鼠与连击挂满一整面墙","en-US":"32 tiered badges across Iron to Legend, plus 90-day streak calendar and live Dock progress"},description:{"zh-CN":"把本地统计的键鼠次数换成五档金属边框徽章墙：4 大系列 20 枚公开徽章 + 12 枚隐藏成就、90 天打卡日历与 1080×1440 海报导出。v2.1.0 接入贴猫 Skill Dock 进度条与银/金/传说解锁分色气泡。","en-US":"Turns local key/click totals into a 5-tier metallic badge wall: 20 public + 12 hidden achievements, 90-day calendar, and 1080×1440 PNG export. v2.1.0 adds cat-side Skill Dock progress & tiered unlock bubbles."},privacyNote:{"zh-CN":"100% 本地离线：只读取宿主统计的键鼠总次数，绝不记录按键内容，零网络请求。","en-US":"100% local & offline: reads aggregate counts only, zero keylogging, zero network requests."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/key-badges@2.1.0.kcskill.json",packSha256:"ca7213cb64c078b0a0a61cfe52d084f440eb7b0088b39be4da0728ee6b8be6d5",packBytes:86759},{id:"tomato-clock",code:"KCS-TOMATO-CLOCK",version:"1.2.0",apiVersion:2,minClientVersion:"5.2.5",author:"赵财猫值班",license:"MIT",official:!1,category:"productivity",platforms:["windows","macos","linux"],permissions:["pet.snapshot","pet.meta","pet.react","storage.local","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"猫咪番茄钟","en-US":"Cat Pomodoro"},tagline:{"zh-CN":"专注 25 分钟，关窗照常贴猫倒数；一轮结束猫猫欢呼冒泡，自动衔接 5 分钟休息","en-US":"25-minute focus that keeps ticking on your cat's dock even after closing the window, with live pet cheers & auto 5-min breaks"},description:{"zh-CN":"15 / 25 / 45 分钟三档番茄专注时长，全面适配 本客户端 v5.2.5 Skill API v2：关窗照常贴猫原生倒数并显示发光进度条与快捷暂停/继续按钮，一轮结束自动弹头顶气泡并衔接 5 分钟休息，同步触发 2D/3D 猫猫欢呼、伸懒腰与内置音效，可导出 720×900 战绩图。","en-US":"15 / 25 / 45 min Pomodoro upgraded for 本客户端 v5.2.5 Skill API v2: keeps counting down natively on your cat's Skill Dock after closing the window, adds a glowing progress bar & quick pause/resume controls, auto 5-min break handoff, live pet reactions + chimes, and 720×900 PNG export."},privacyNote:{"zh-CN":"100% 本地离线：不联网、不记录按键内容，只在隔离存储里保存专注计时与完成轮数。","en-US":"100% local & offline: stores Pomodoro timer state & round counts locally with zero network access."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/tomato-clock@1.2.0.kcskill.json",packSha256:"7b06e70032e9bcf6205d9dfd82aedab13167ed68c9f89aea4e6e1409bc23707f",packBytes:57259},{id:"slack-countdown",code:"KCS-SLACK-COUNTDOWN",version:"1.2.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"productivity",platforms:["windows","macos","linux"],permissions:["pet.snapshot","pet.meta","storage.local","activity.daily_stats","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"摸鱼倒计时","en-US":"Slack Countdown"},tagline:{"zh-CN":"距离下班还有多久？顺手算出今天已挣多少钱，关窗照常贴猫倒数","en-US":"Live window-closed off-work countdown with accrued daily pay & a 0–100 slack index"},description:{"zh-CN":"自定义上下班时间与日薪，秒级倒数下班并按秒累加今日已挣工资、计算 0–100 摸鱼指数与导出战报 PNG。v1.2.0 适配 本客户端 v5.2.5 底部 Skill Dock：关窗原生下班倒数、工时发光进度条、已挣金额徽章与到点收工气泡。","en-US":"Off-work timer, real-time daily pay ticker, 0–100 slack index & PNG export. v1.2.0 adds 本客户端 v5.2.5 native window-closed dock countdowns, glowing workday progress bar, accrued pay badge & clock-out bubble."},privacyNote:{"zh-CN":"100% 本地离线：只读键鼠汇总次数，日薪仅写在本机隔离存储，绝不上传。","en-US":"100% local & offline: salary settings stay strictly in isolated local storage."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/slack-countdown@1.2.0.kcskill.json",packSha256:"672a39475305f7a50820e0da3237b4e747e21049cd0061ab5b3d579d8a01106c",packBytes:56957},{id:"hydration-reminder",code:"KCS-HYDRATE",version:"1.1.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"companion",platforms:["windows","macos","linux"],permissions:["pet.snapshot","pet.meta","storage.local","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"喝水久坐提醒","en-US":"Hydrate & Sit-Stand"},tagline:{"zh-CN":"20 种饮品 + 喝水量记录 + 关窗免开窗 +1 记杯与后台喝水久坐双提醒","en-US":"20 drink types, window-closed +1 dock logging, background water & stretch reminders, dark/light themes"},description:{"zh-CN":"内置 20 种饮品与自定义容量、按体重估算饮水目标、深浅色与 6 款强调色及高清分享图导出。v1.1.0 适配 本客户端 v5.2.5 底部 Skill Dock 与后台托管提醒：猫旁发光进度条与免开窗 +1 记杯，关窗照常在工作时段内触发喝水与连续专注久坐起身双提醒。","en-US":"20 drink types, weight-based daily goals, dark/light themes & 1080×1440 share cards. v1.1.0 adds 本客户端 v5.2.5 Dock progress bar, window-closed +1 quick logging, and host-managed water & focus-streak stand-up reminders."},privacyNote:{"zh-CN":"100% 纯本地离线：仅保存提醒间隔、主题与今日饮水/起身数字，不联网、不读取任何按键或窗口信息。","en-US":"100% local & offline: zero network access, stores hydration and stand counts locally only."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/hydration-reminder@1.1.0.kcskill.json",packSha256:"7ba17fdad12c1aaedbefad96fd5b067acbe9a679c9276540f15244ed982d75d0",packBytes:93029},{id:"starlight-pinball",code:"KCS-STARLIGHT-PINBALL",version:"1.1.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"companion",platforms:["windows","macos","linux"],permissions:["activity.daily_stats","pet.meta","pet.snapshot","storage.local","image.export"],offlineOnly:!0,name:{"zh-CN":"星轨弹珠台 2.0","en-US":"Starlight Typing Pinball 2.0"},tagline:{"zh-CN":"键鼠活跃实时充能起珠 · 4大星盘 × 8件肉鸽遗物 × 实拍桌宠星环进化与战绩卡导出","en-US":"Typing & click powered pinball · 4 boards × 8 roguelike relics × live pet halo & trophy card export"},description:{"zh-CN":"将日常打字与鼠标点击化作璀璨星轨弹珠！支持「伴随挂机」与「手动瞄准」双玩法、「休闲」与「专注」双规则，内置 4 张特色星盘、8 件可升级肉鸽遗物、自动抓拍当前桌宠同色主题与星环进化、贴猫 Skill Dock 实时战绩与头顶里程碑气泡及 960×640 战绩卡 PNG 导出。","en-US":"Turn everyday typing and mouse clicks into a roguelike starlight pinball arena! Companion & Manual modes, 4 signature boards, 8 upgradeable relics, live pet halo & palette sync, cat-side Skill Dock & milestone bubbles, and 960×640 PNG trophy export."},privacyNote:{"zh-CN":"100% 纯本地离线运行：仅读取内核脱敏后的今日击键/点击汇总次数用于充能起珠，绝不记录任何按键字符、密码框或窗口标题。","en-US":"100% local & offline: reads only desensitized daily keystroke/click count aggregates, zero network access."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/starlight-pinball@1.1.0.kcskill.json",packSha256:"c0148371794560a87aa2be5c98e13b4a66861497bf449125465934b5cbc598ce",packBytes:199230},{id:"travel-cat",code:"KCS-TRAVEL-CAT",version:"1.4.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"lifestyle",platforms:["windows","macos","linux"],permissions:["pet.snapshot","pet.meta","storage.local","activity.daily_stats","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"猫猫旅行记","en-US":"Cat Travel Notes"},tagline:{"zh-CN":"放它出去走一趟，目的地保密，回来时带回一张省会城市明信片，还能用打字能量加速回家","en-US":"Send your cat out—destination kept secret—and it comes back with a postcard from a Chinese provincial capital; type to boost it home"},description:{"zh-CN":"把《旅行青蛙》搬到桌面猫身上：送它去全国 31 个省会与直辖市游历，进度按真实时间推进，支持打字能量长按加速、四档稀有度拍立得明信片、31 城熟客台词、24 节气与农历节日彩蛋、小动物同伴升级「老朋友」及 v5.2.5 关窗原生倒数与回家冒泡提醒。","en-US":"Travel Frog for your desktop cat: send it across 31 Chinese provincial capitals on real timestamps, hold typing-energy boost, collect 4-rarity Polaroid canvas postcards, 24 solar term & festival easter eggs, companions that grow into old pals, and native v5.2.5 Dock countdown & arrival bubbles."},privacyNote:{"zh-CN":"100% 本地离线：明信片全部由 Canvas 现场绘制，零外链、零网络请求；只读今日汇总次数换加速额度，绝不记录按键内容。","en-US":"100% local & offline: every postcard is drawn locally on canvas with zero network access; only aggregate daily counts fund boosts."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/travel-cat@1.4.0.kcskill.json",packSha256:"ddec75e3d7f8d45cc27c5607ac4c6b7361334649357a5aeb6c9b28f7c26e62b3",packBytes:174576},{id:"cat-vitals",code:"KCS-CAT-VITALS",version:"1.0.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"companion",platforms:["windows","macos","linux"],permissions:["activity.daily_stats","pet.snapshot","pet.meta","storage.local","image.export"],offlineOnly:!0,name:{"zh-CN":"猫猫数值面板","en-US":"Cat Vitals"},tagline:{"zh-CN":"饱食、心情、精力三条命，打字会饿，歇一会就回血","en-US":"Hunger, mood and energy: typing makes it hungry, a short break restores stamina"},description:{"zh-CN":"给猫猫装上三条会呼吸的命：饱食、心情、精力。打字会消耗饱食、停手三分钟精力回升；可随时喂小鱼干、罐头、布丁或摸摸头即时反馈，每小时采样绘制三色状态曲线并导出 720×900 状态卡。","en-US":"Tracks live hunger, mood, and energy from local typing activity and rest breaks, with snack feeding, head petting, a 24h tri-color vitals curve, and 720×900 PNG status card export."},privacyNote:{"zh-CN":"100% 本地离线：只读取宿主统计的键鼠总次数，绝不记录按键内容，零网络请求。","en-US":"100% local & offline: reads aggregate counts only, zero keylogging, zero network requests."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/cat-vitals@1.0.0.kcskill.json",packSha256:"65a2ac59d538c1352d8b3a5957f9bf4836900c7acc89b5a728e90dad4b7d15f5",packBytes:43755},{id:"dual-gomoku",code:"KCS-DUAL-GOMOKU",version:"1.0.5",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.react","pet.meta","storage.local"],offlineOnly:!1,name:{"zh-CN":"双猫五子棋","en-US":"Dual-Cat Gomoku"},tagline:{"zh-CN":"社区 @YuanXia119 共创：15 路温润木纹棋盘、双方真实 2D/3D 猫头像与真实手臂 1:1 落子、支持盲盒直匹与对方一键代装","en-US":"Community craft by @YuanXia119: Kaya wood 15x15 board, live 2D/3D pet portraits & 1:1 real arm stone placement, blindbox match & 1-click peer install"},description:{"zh-CN":"由社区开发者 @YuanXia119（PR #323）贡献并深度适配 赵财猫值班 Skills API v3.1 的双猫实时对弈五子棋。内置温润木纹 15×15 棋盘、坐标/手数切换、可选黑方连珠禁手校验；自动抓取双方真实 2D/3D 猫咪与自定义皮肤头照和手臂贴图 1:1 伸手落子；支持 90ms 实时对手瞄准环、4 种合规猫语气泡、无死锁悔棋重开与单人 AI 陪练，钉到盲盒直匹或串门邀请对方一键安全代装直入。","en-US":"Real-time dual-cat Gomoku contributed by @YuanXia119 (PR #323) on 赵财猫值班 Skills API v3.1 (visit.coop). Warm Kaya wood 15x15 board, optional Renju forbidden-move rules, live 2D/3D portraits & 1:1 real arm stone placement, 90ms peer aim ring, 4 safe cat-speech bubbles, deadlock-free undo/rematch, solo AI sparring, blindbox matching & 1-click peer install."},privacyNote:{"zh-CN":"联机仅通过 赵财猫值班 宿主串门安全中继同步落子坐标与快捷气泡编号（≤4 KB / 20 Hz），陌生人/盲盒房严禁自由文本，绝不直连外部网络或记录按键内容。","en-US":"Multiplayer runs strictly over the host Visit relay (<=4 KB / 20 Hz) syncing coordinates and preset bubble IDs only; stranger rooms block free text; zero direct network access or keylogging."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/dual-gomoku@1.0.5.kcskill.json",packSha256:"e7b4978e9d40bd57c96cacdc02a73994e46703a86762658d675506944df229fc",packBytes:188777},{id:"dual-sketch",code:"KCS-DUAL-SKETCH",version:"2.0.2",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux","android"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"双猫你画我猜","en-US":"Dual-Cat Sketch & Guess"},tagline:{"zh-CN":"词库 12 选 1 + 好友自由画，3 回合双猫默契画册","en-US":"3-round co-op sketchbook with 180-word 12-choice quiz & friend free-draw."},description:{"zh-CN":"双猫你画我猜 3 回合联机画册（lvboy & 阿洋社区共创）。支持大厅一键切换「词库模式」与「自由模式」：词库模式内置 180 个精选具象词（6 大主题含猫猫桌面梗与脑洞成语），画手 3 选 1 挑词、猜词同类别 12 选 1（3 次机会）；互加好友可解锁自由模式，任意作画自填答案、打字猜词与画家判定。真实猫爪紧握彩色画笔同步跟手，支持快捷猫语气泡、单人 24 幅逐笔简笔画猜图与自由画板。","en-US":"A 3-round co-op drawing & guessing sketchbook (co-created by lvboy & 阿洋). Switch between Wordbank Mode (180 curated words across 6 themes, 3-pick artist prompt, same-category 12-choice guessing with 3 tries) and Friend Free-Draw Mode (draw anything, seal your own answer, judge typed guesses). Real cat paws hold a live color-matched pencil with reliable stroke sync, preset cat bubbles, 24 animated solo sketches, and a free drawing pad."},privacyNote:{"zh-CN":"纯本地零外网运行。visit.coop 仅经宿主安全中继同步邀请、数字笔迹与回合状态；陌生人房全程仅传纯数字（零自由文本），仅互加好友开启自由模式时发送主动提交的猜词与放弃后揭晓的答案。","en-US":"100% offline with zero direct network access. Stranger rooms transmit numbers only; friend free-draw mode only sends submitted guesses and revealed answers on surrender."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/dual-sketch@2.0.2.kcskill.json",packSha256:"a3df9a6740140deae6c6d899b7daf02cdbf376fbe9367ac84915d7671913f4af",packBytes:106323},{id:"dual-billiards",code:"KCS-DUAL-BILLIARDS",version:"1.0.2",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"双猫黑八","en-US":"Dual-Cat 8-Ball"},tagline:{"zh-CN":"又一冬出品：3D 动漫风球房，鼠标悬停瞄准、真猫爪握杆与实录台球撞击音效，支持盲盒直匹与单人 AI","en-US":"By 又一冬: 3D anime 8-ball room with hover-to-aim, real cat paw grip, authentic pool SFX, blindbox match & solo AI"},description:{"zh-CN":"由 又一冬 制作的 3D 可爱动漫风双猫联机黑八台球。温润木质球台、绒布猫爪暗纹、带高光的立体球与软阴影，双方真实 2D/3D 猫头像与猫爪/手臂贴图直接握杆出球；支持鼠标悬停实时瞄准 + 拉杆蓄力、实录台球碰撞/击球/碰库/落袋音效与完整黑八规则，内置单人 AI 陪练，全程零直连外网、陌生人房零自由文本。","en-US":"A 3D cute-anime dual-cat 8-ball pool table by 又一冬. Features hover-to-aim guides, real 2D/3D pet portraits & paw cue grip, authentic recorded pool ball/cue/cushion/pocket SFX, full 8-ball rules, blindbox matching & solo AI sparring. Zero direct network access or free text in stranger rooms."},privacyNote:{"zh-CN":"沙箱内零直连外网。仅经宿主安全中继同步击球参数、球位快照与预设气泡，陌生人房零自由文本；战绩仅存本机隔离存储。","en-US":"Zero direct network access in sandbox. Relays shot parameters, ball snapshots and preset bubble IDs strictly via the host with zero free text in stranger rooms."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/dual-billiards@1.0.2.kcskill.json",packSha256:"e2d23e60bc91d2706e655f584497f019bde53c93a3c481d42b31341442be15cd",packBytes:164262},{id:"dual-xiangqi",code:"KCS-DUAL-XIANGQI",version:"1.0.5",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"双猫象棋","en-US":"Dual-Cat Xiangqi"},tagline:{"zh-CN":"鹿台阁出品：标准 9×10 中国象棋，双方真实猫爪贴图在交叉点落子，串门一键邀请、悔棋求和与换先重开","en-US":"By Lutai Pavilion: full 9x10 Chinese chess where both cats drop pieces with real paw sprites, plus blindbox match, undo, draw & solo AI"},description:{"zh-CN":"由 鹿台阁 贡献的标准 9×10 中国象棋双猫联机技能。双方各坐一侧，用自己的真实 2D/3D 头像与猫爪手臂贴图自动镜像伸手落子；完整支持将帅对脸、将军/绝杀/困毙校验、悔棋求和与换先重开协商，内置单人 AI 陪练，陌生人房零自由文本。","en-US":"Standard 9x10 Chinese Chess (Xiangqi) co-op skill by Lutai Pavilion. Features mirrored real 2D/3D pet portraits & paw sprites dropping pieces, full rules (flying general, checkmate, stalemate), undo/draw/rematch negotiation, solo AI sparring & zero free text in stranger rooms."},privacyNote:{"zh-CN":"沙箱内零直连外网。联机仅经宿主安全中继同步走子坐标与短 ASCII 指令，陌生人房零自由文本；战绩仅存本机隔离存储。","en-US":"Zero direct network access. Only relays move coordinates and short ASCII actions via the host with zero free text in stranger rooms."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/dual-xiangqi@1.0.5.kcskill.json",packSha256:"bb0675f8cb55ce0c210ef64c53bbc27bbb71221ded38ecf7d61e75f21180d6f0",packBytes:126626},{id:"dual-chess",code:"KCS-DUAL-CHESS",version:"1.0.1",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"双猫国际象棋","en-US":"Dual-Cat Chess"},tagline:{"zh-CN":"正统 FIDE 国际象棋 × 猫咪技能：双方真实猫头像落座、真实猫爪按子、10 分钟 + 3 秒联机对弈","en-US":"Full FIDE chess with cat skills: real pet portraits at both seats, real paw placements, 10 min + 3 s online clocks"},description:{"zh-CN":"严格复刻 FIDE 国际象棋全部正统规则的 1V1 联机桌宠小游戏：王车易位、吃过路兵、兵升变、将死、逼和、三次重复、五十步、子力不足判和一律按官方标准执行，走法生成经过 perft 校验。在此之上叠加 5 选 3 的猫咪专属技能——隐身、毛球干扰、小鱼提速、罐头护盾、猫目透视，只做战术干扰、不篡改棋规、不影响将军判定；每方 10 分钟局时 + 每步 3 秒，超时判负；内置菜鸟幼猫到棋艺猫王的五级段位与 Elo 积分。通过 visit.coop 取双方真实 2D/3D 头像与手臂贴图，落子时对手的真实猫爪会按在格子上；邀请好友一键入座（未安装自动安全代装），也支持本地 AI 陪练。","en-US":"A 1v1 desktop-pet chess game that follows every FIDE rule exactly: castling, en passant, promotion, checkmate, stalemate, threefold repetition, the fifty-move rule and insufficient material all behave to the official standard, with move generation verified by perft. On top sit five cat skills drafted three at a time — Stealth, Yarn Tangle, Fish Rush, Can Shield and Cat Sight — which only distract and defend without bending rules or bypassing check. Each side gets 10 minutes plus 3 seconds per move with 5 Elo tiers, real 2D/3D pet portraits & paw placements, blindbox / 1-click peer install & solo AI sparring."},privacyNote:{"zh-CN":"沙箱内不发起任何网络请求。联机仅通过 赵财猫值班 宿主中继发送短 ASCII 走子坐标、技能编号与整数时钟；陌生人房间零自由文本，也不记录按键与聊天。段位与战绩只写入本地隔离存储，容量远低于 512KB。","en-US":"No network requests are made from the sandbox. Online play relays only short ASCII move coordinates, skill indices and integer clocks through the 赵财猫值班 host; stranger rooms carry zero free text and no keystrokes or chat are recorded. Rank and record live in local isolated storage, far below 512 KB."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/dual-chess@1.0.1.kcskill.json",packSha256:"5fa8b21383f0474f0ad78c8fac10cd3be285266d96018f4cdc8203392c28b2a5",packBytes:191637},{id:"snowman-guard",code:"KCS-SNOWMAN-GUARD",version:"1.0.0",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"雪境双猫·雪人保卫战","en-US":"Snowfield Snowman Guard"},tagline:{"zh-CN":"雪境双猫雪仗：双方阵地各站三个雪人，蓄力一球砸掉 14%–30% 耐久，把对面三个雪人全砸塌才赢下这一局","en-US":"Snowfield duel: three snowmen guard each camp — charge a snowball for 14–30% durability a hit and flatten all three to take the round"},description:{"zh-CN":"一款完全跑在 赵财猫值班 本地沙箱里的双猫联机雪仗小游戏：极光雪原上双方阵地各站三只雪人（100% 耐久），按住蓄力松开抛雪球，每次命中砸掉 14%–30% 耐久并触发裂痕与缩水塌陷，三局两胜；贴有双方真实 2D/3D 猫咪头像与真实猫爪投掷手，支持串门房一键邀请（对方未装自动安全代装）与雪境 AI 陪练。","en-US":"A local sandbox co-op snowball duel for 赵财猫值班: three snowmen (100% durability each) guard each camp under an aurora sky. Hold to charge and release to throw snowballs dealing 14–30% damage with cracks and collapse, best of 3 rounds, featuring real 2D/3D pet portraits, real paw throws, 1-click visit room invite and solo Snowfield AI."},privacyNote:{"zh-CN":"100% 纯本地离线渲染，零外网请求、零外链素材。联机仅通过 赵财猫值班 宿主中继传输抛球角度/力度与预设猫语编号，陌生人房间零自由文本，绝不记录按键内容。","en-US":"100% local offline rendering with zero network requests or external assets. Online play relays only throw power/angle and preset emote codes via 赵财猫值班 host; zero free text in stranger rooms and never logs keystrokes."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/snowman-guard@1.0.0.kcskill.json",packSha256:"f88c7c1e859a0089c1a0092013dad34184165d21214789872b389eb14877e305",packBytes:116973},{id:"dual-jungle-chess",code:"KCS-DUAL-JUNGLE",version:"1.0.0",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!0,name:{"zh-CN":"双猫斗兽棋","en-US":"Dual-Cat Jungle Chess"},tagline:{"zh-CN":"经典 7×9 河流斗兽棋：鼠克象、鼠游泳、狮虎跳河、陷阱与兽穴，双方真猫爪落子联机对弈","en-US":"Classic 7x9 Jungle Chess: rat beats elephant & swims, lions & tigers leap rivers, traps & dens, real paw moves online"},description:{"zh-CN":"经典双猫联机斗兽棋：完整还原鼠、猫、狗、狼、豹、虎、狮、象八兽克制与河流、陷阱、兽穴规则——鼠可下水并反克大象，狮虎可纵横飞跃小河，敌方落入己方陷阱即刻失威。双方真实 2D/3D 猫咪头像与真实猫爪实时落子，支持悔棋申请、换先再战、串门一键邀请与单人 AI 练爪。","en-US":"Classic Jungle Chess (Dou Shou Qi) for two cats online: full 7x9 board with rat-beats-elephant, swimming rats, river-leaping lions & tigers, traps and dens. Features real 2D/3D pet portraits and real paw drops, undo requests, side-swap rematch, 1-click visit invites and solo AI."},privacyNote:{"zh-CN":"零外网：不发起任何网络请求，不使用外链脚本与样式。零自由文本：联机只传棋盘坐标与预设表情，不传聊天内容，也绝不记录按键。只读取本机保存的战绩与音效偏好，可随时清空。","en-US":"No internet at all: no network requests, no external scripts or styles. No free text either: online play only sends board coordinates and preset emotes, never chat, and keystrokes are never recorded. Only local win record and sound preference are stored."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/dual-jungle-chess@1.0.0.kcskill.json",packSha256:"3a530ac044caddb181c5bafb8d33ce46e424600f68eb7aa4c9cac28d493c326e",packBytes:131505}]};let $=Sa(),ie=null,he=za,Dt="",Bt="",de="all",Se="featured",z=1,J={cols:6,slots:24},mt=!1,Ke=0,pe="cnb",W="all",ne="skills",O=null,ze=null;const gt="zhaocaimao_plaza_voter_id_v1",xt="zhaocaimao_plaza_liked_skills_v1";function Na(){var e;try{const t=((e=window.localStorage.getItem(gt))==null?void 0:e.trim())||"";if(/^[a-zA-Z0-9_-]{8,64}$/.test(t))return t;const a=new Uint8Array(12);if(typeof crypto!="undefined"&&typeof crypto.getRandomValues=="function")crypto.getRandomValues(a);else for(let s=0;s<a.length;s++)a[s]=Math.floor(Math.random()*256);const o=`v_${Array.from(a,s=>s.toString(16).padStart(2,"0")).join("")}`;return window.localStorage.setItem(gt,o),o}catch{return`v_${Date.now().toString(36)}${Math.random().toString(36).slice(2,10)}`}}function Ra(){const e=new Set;try{const t=window.localStorage.getItem(xt);if(!t)return e;const a=JSON.parse(t);if(Array.isArray(a))for(const o of a)typeof o=="string"&&o.trim()&&e.add(o.trim())}catch{}return e}function re(){try{window.localStorage.setItem(xt,JSON.stringify([...P]))}catch{}}const Le=Na(),P=Ra(),Y=new Map,ve=new Map,ae=new Set,Kt=6e3,ht=[12e3,2e4,3e4],_a=1800;let ue=!1,me=null,Ne=!1,Z=0,zt=0,je=!1,$e=null;const vt=new WeakMap;function i(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Nt(){return`<svg class="heart-svg" viewBox="0 0 24 24" aria-hidden="true">
    <path class="heart-path" d="M12 20.4c-.35 0-.7-.12-.98-.36C7.1 16.65 3.5 13.45 3.5 9.3 3.5 6.45 5.72 4.3 8.5 4.3c1.6 0 3.08.76 3.5 1.98.42-1.22 1.9-1.98 3.5-1.98 2.78 0 5 2.15 5 5 0 4.15-3.6 7.35-7.52 10.74-.28.24-.63.36-.98.36z"/>
  </svg>`}function Ma(e){e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop");const t=e.classList.contains("card-stage-like-btn"),a=t?[-172,-148,-124,-100,-76,-138]:[-150,-110,-70,-30,25,155];for(let o=0;o<a.length;o++){const s=a[o]*Math.PI/180,n=(t?24:20)+o%3*6,r=document.createElement("span");r.className="like-spark",r.style.setProperty("--dx",`${(Math.cos(s)*n).toFixed(1)}px`),r.style.setProperty("--dy",`${(Math.sin(s)*n).toFixed(1)}px`),e.appendChild(r),window.setTimeout(()=>r.remove(),500)}}function V(e){return Math.max(0,Y.get(e)||0)}function R(e){return Math.max(0,ve.get(e)||0)}function Ve(e,t,a){if(!e||t<=0)return;const o=document.createElement("span");o.className=`stat-delta-float stat-delta-${a}`,o.textContent=`+${t}`,o.setAttribute("aria-hidden","true"),e.appendChild(o),window.setTimeout(()=>o.remove(),950)}function te(e,t,a=0){const o=P.has(e),s=V(e).toLocaleString();document.querySelectorAll(`[data-skill-like="${e}"]`).forEach(n=>{n.classList.toggle("liked",o),n.setAttribute("aria-pressed",String(o));const r=n.querySelector("[data-like-num]");r&&(r.textContent=s,a>0&&(r.classList.remove("stat-bump"),r.offsetWidth,r.classList.add("stat-bump"))),o&&n===t?Ma(n):a>0&&(n.classList.remove("live-like-pulse"),n.offsetWidth,n.classList.add("live-like-pulse"),Ve(n,a,"like"))})}function Je(e,t=!1,a=0){const s=R(e).toLocaleString(),n=S().downloadsLabel;document.querySelectorAll(`[data-skill-dl="${e}"]`).forEach(r=>{r.textContent=`${n} ${s}`,t&&(r.classList.remove("stat-bump"),r.offsetWidth,r.classList.add("stat-bump"),a>0&&Ve(r.parentElement,a,"dl"))}),document.querySelectorAll(`[data-skill-dl-num="${e}"]`).forEach(r=>{r.textContent=s,t&&(r.classList.remove("stat-bump"),r.offsetWidth,r.classList.add("stat-bump"),a>0&&Ve(r.parentElement,a,"dl"))})}function Rt(){let e=0;for(const t of ve.values())Number.isFinite(t)&&t>0&&(e+=Math.floor(t));return e}function _t(e,t=!0){if(!Number.isFinite(e)||e<0)return;const a=Math.floor(e),o=$e,s=o!==null&&a>o?a-o:0,n=a.toLocaleString();document.querySelectorAll("[data-skills-total-downloads]").forEach(r=>{r.textContent=n}),t&&s>0&&document.querySelectorAll("[data-skills-dl-pill]").forEach(r=>{r.classList.remove("plaza-dl-bumped"),r.offsetWidth,r.classList.add("plaza-dl-bumped"),r.querySelectorAll(".plaza-delta-bubble").forEach(c=>c.remove());const l=vt.get(r);l&&window.clearTimeout(l);const p=document.createElement("span");p.className="plaza-delta-bubble",p.textContent=`+${s.toLocaleString()}`,r.appendChild(p);const h=window.setTimeout(()=>{p.remove(),r.classList.remove("plaza-dl-bumped")},2250);vt.set(r,h)}),$e=a}const Fe=new Map;let Oe=0;function Mt(e){return Fe.get(e.toLowerCase())||0}function Ut(e){return S().badgeCoopLive.replace("{n}",e.toLocaleString())}function Ye(){const e=document.getElementById("coop-hero-live-rooms");e&&(Oe>0?(e.hidden=!1,e.innerHTML=`<i class="live-room-dot" aria-hidden="true"></i><span>${i(S().coopHeroLiveRooms.replace("{n}",Oe.toLocaleString()))}</span>`):e.hidden=!0),document.querySelectorAll("[data-coop-live-rooms]").forEach(t=>{const a=(t.dataset.coopLiveRooms||"").trim().toLowerCase(),o=a?Mt(a):0;o>0?(t.hidden=!1,t.innerHTML=`<i class="live-room-dot" aria-hidden="true"></i><span>${i(Ut(o))}</span>`):t.hidden=!0})}async function Ua(){const e=typeof AbortController!="undefined"?new AbortController:null,t=e?window.setTimeout(()=>e.abort(),6e3):0;try{const a=await fetch("/api/v1/skills/live-rooms",{cache:"default",signal:e==null?void 0:e.signal});if(!a.ok)return;const o=await a.json().catch(()=>null);if(!(o!=null&&o.ok))return;Fe.clear();let s=0;if(o.by_id&&typeof o.by_id=="object")for(const[n,r]of Object.entries(o.by_id)){const l=Math.max(0,Math.floor(Number(r)||0));n&&l>0&&(Fe.set(n.toLowerCase(),l),s+=l)}Oe=Number.isFinite(Number(o.total_coop_rooms))?Math.max(s,Math.floor(Number(o.total_coop_rooms))):s,Ye()}catch{}finally{t&&window.clearTimeout(t)}}function ja(){for(const e of he.skills)te(e.id),Je(e.id,!1);Ye()}function Ee(){me!==null&&(window.clearTimeout(me),me=null)}function Va(){if(Z<=0)return Kt;const e=Math.min(Z-1,ht.length-1);return ht[e]}function jt(e){if(Ee(),!je||document.hidden)return;const t=Math.max(1e3,e!=null?e:Va());me=window.setTimeout(()=>{me=null,Ce(!1)},t)}async function Ce(e=!1){if(!e&&document.hidden){Ee();return}if(Ne)return;Ne=!0,Ee(),Ua();const t=new AbortController,a=window.setTimeout(()=>t.abort(),7e3);try{const o=await fetch(`/api/v1/skills/stats?voterId=${encodeURIComponent(Le)}`,{credentials:"same-origin",cache:"no-store",headers:{"X-Voter-Id":Le},signal:t.signal});if(!o.ok){Z+=1;return}const s=await o.json().catch(()=>null);if(!(s!=null&&s.ok)){Z+=1;return}Z=0,zt=Date.now();const n=ue,r=[],l=[];if(s.downloads&&typeof s.downloads=="object")for(const[d,m]of Object.entries(s.downloads)){const g=Number(m);if(!Number.isFinite(g)||g<0)continue;const u=ve.get(d);if(u!==g){ve.set(d,g);const v=n&&u!==void 0&&g>u?g-u:0;r.push({id:d,delta:v})}}const p=new Set;if(Array.isArray(s.liked)){const d=new Set;for(const g of s.liked)typeof g=="string"&&g.trim()&&d.add(g.trim());let m=!1;for(const g of[...P])ae.has(g)||d.has(g)||(P.delete(g),p.add(g),m=!0);for(const g of d)ae.has(g)||P.has(g)||(P.add(g),p.add(g),m=!0);m&&re()}if(s.likes&&typeof s.likes=="object")for(const[d,m]of Object.entries(s.likes)){if(ae.has(d))continue;const g=Number(m);if(!Number.isFinite(g)||g<0)continue;const u=Y.get(d);if(u!==g||p.has(d)){Y.set(d,g);const v=n&&u!==void 0&&g>u?g-u:0;l.push({id:d,delta:v}),p.delete(d)}}for(const d of p)l.push({id:d,delta:0});const h=Number(s.totalDownloads),c=Number.isFinite(h)&&h>=0?h:Rt();if(_t(c,n),!ue)ue=!0,M(),ja();else{for(const d of r)Je(d.id,d.delta>0,d.delta);for(const d of l)te(d.id,null,d.delta)}}catch(o){(o==null?void 0:o.name)!=="AbortError"&&(Z+=1)}finally{window.clearTimeout(a),Ne=!1,jt()}}function Fa(){if(je)return;je=!0;const e=()=>{if(document.hidden){Ee();return}const t=Date.now()-zt;t>=_a?Ce(!1):jt(Math.max(1200,Kt-t))};document.addEventListener("visibilitychange",e),window.addEventListener("focus",e),window.addEventListener("online",()=>{Z=0,document.hidden||Ce(!1)}),Ce(!0)}async function Vt(e,t){if(ae.has(e.id))return;ae.add(e.id);const a=P.has(e.id),o=V(e.id),s=!a;s?P.add(e.id):P.delete(e.id),Y.set(e.id,Math.max(0,o+(s?1:-1))),re(),te(e.id,s?t:null);try{const n=async()=>{const p=await fetch("/api/v1/likes",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json","X-Voter-Id":Le},body:JSON.stringify({targetType:"skill",targetId:e.id,action:s?"like":"unlike",voterId:Le})}),h=await p.json().catch(()=>null);return{r:p,d:h}};let{r,d:l}=await n();if(!r.ok&&((l==null?void 0:l.code)==="VOTER_SESSION_REQUIRED"||(l==null?void 0:l.code)==="VOTER_SESSION_WARMUP")&&(await new Promise(p=>window.setTimeout(p,2150)),{r,d:l}=await n()),!r.ok||!(l!=null&&l.ok)){a?P.add(e.id):P.delete(e.id),Y.set(e.id,o),re(),te(e.id),oe(r.status===429?S().likeRateLimit:(l==null?void 0:l.error)||S().likeFail);return}typeof l.liked=="boolean"&&(l.liked?P.add(e.id):P.delete(e.id)),typeof l.likes=="number"&&Number.isFinite(l.likes)&&Y.set(e.id,Math.max(0,l.likes)),re(),te(e.id)}catch{a?P.add(e.id):P.delete(e.id),Y.set(e.id,o),re(),te(e.id),oe(S().likeFail)}finally{ae.delete(e.id)}}function Ft(e){fetch("/api/v1/adopts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({targetType:"skill",id:e.id,shortCode:e.code})}).then(t=>t.ok?t.json():null).then(t=>{var o;if(!(t!=null&&t.ok))return;const a=Number((o=t.downloads)!=null?o:t.adopts);if(Number.isFinite(a)&&a>=0){const s=R(e.id);if(ve.set(e.id,a),Je(e.id,!!t.counted||a>s),ue&&a>s){const n=$e!==null?$e+(a-s):Rt();_t(n,!0)}}}).catch(()=>{})}function Ot(e){const t=e==="cnb",a=$!=="zh"&&$!=="zh-tw";if(W!=="all"){const n=a?t?"GitHub: https://github.com/wuzihan1599/wumao-duty":"GitHub: https://github.com/wuzihan1599/wumao-duty":t?"GitHub：https://github.com/wuzihan1599/wumao-duty":"GitHub 国际主仓：https://github.com/wuzihan1599/wumao-duty",r={coop:{zhName:"双猫联机共玩技能",enName:"2-Cat Co-op Multiplayer Skill",modeZh:'`window.mode: "panel"`（或 `"stage-overlay"`）',modeEn:'`window.mode: "panel"` (or `"stage-overlay"`)',perms:'["visit.coop", "pet.meta", "pet.react", "storage.local"]',sample:"skills/dual-gomoku/",focusZh:"调用 `KuroSkill.visit.getRoom()` 获取双方真实 2D/3D 头像（`avatarDataUrl`）与手臂贴图（`pawDataUrl`），用 `visit.invite()` 发起邀请（对方未装自动一键安全安装），`visit.send()` 同步对局（≤4 KB / ≤20 Hz，陌生人房严禁自由文本），并可按需接入 `visit.setPeerPose()`、`visit.sendBubble()` 与 `visit.requestFriend()`。",focusEn:"Call `KuroSkill.visit.getRoom()` for both cats' real 2D/3D `avatarDataUrl` & `pawDataUrl`, use `visit.invite()` (supports 1-click peer install), `visit.send()` (≤4 KB / ≤20 Hz; strictly no free text when `freeChatUnlocked === false`), plus optional `visit.setPeerPose()`, `visit.sendBubble()`, and `visit.requestFriend()`."},stage:{zhName:"桌面透明道具 / 动作玩法",enName:"Desktop Transparent Overlay / Pet Pose Skill",modeZh:'`window.mode: "stage-overlay"`（透明无边框叠加窗）或 `"interactive"`（置顶透明胶囊）',modeEn:'`window.mode: "stage-overlay"` (transparent borderless desktop overlay) or `"interactive"` (floating capsule)',perms:'["pet.stage", "pet.pose", "pet.overlay", "pet.events", "storage.local"]',sample:"docs/API-V3.md",focusZh:'可打造桌面敲木鱼、透明桌搭小挂件、互动桌宠小玩具或自定义光标道具：通过 `stage.acquire()` / `stage.setOverlayBounds()` / `stage.setClickThrough()` 在桌面贴合小猫绘制透明交互叠层，用 `pet.playMotion()` / `pet.setPose()` / `pet.setLookAt()` 驱动 3D/2D 与社区皮肤动作，用 `overlay.setCursorProp({ style: "custom", ... })` 投射自定义光标道具与漫画特效（绝不隐藏系统光标），结合 `pet.events` 响应敲键脉冲/摸猫，并监听 `stageReleased` 与 `privacyChanged` 自动归位清理。',focusEn:"Build desktop wooden-fish knockers, transparent desk props, interactive pet toys, or custom cursor props: use `stage.acquire()` / `stage.setOverlayBounds()` / `stage.setClickThrough()` for transparent overlays around the pet, drive 3D/2D & community skin poses via `pet.playMotion()` / `pet.setPose()` / `pet.setLookAt()`, project custom cursor props & comic VFX via `overlay.setCursorProp()` (never hides OS cursor), subscribe to redacted `pet.events`, and clean up on `stageReleased` / `privacyChanged`."},panel:{zhName:"效率统计 / 桌面面板技能",enName:"Productivity / Desktop Panel Skill",modeZh:'`window.mode: "panel"`（标准面板，最低 240×110）',modeEn:'`window.mode: "panel"` (standard window, min 240×110)',perms:'["activity.daily_stats", "pet.meta", "storage.local", "image.export"]',sample:"skills/daily-typing-report/",focusZh:"构建高颜值效率统计/工具面板，用 `storage.local`（≤512 KB）本地存数据，免权限直接调用 `KuroSkill.dock.set()` 贴猫实时进度条/关窗原生倒计时与 `KuroSkill.bubble.show()` 头顶气泡，并用 `image.export` 导出分享 PNG 海报。",focusEn:"Build a clean productivity/stats card using `storage.local` (≤512 KB), permission-free `KuroSkill.dock.set()` live pet-side counters & window-closed countdowns, `KuroSkill.bubble.show()` bubbles, plus `image.export` PNG posters."}}[W];if(a){const p=W==="stage"?`- Skill idea: (e.g., Desktop Wooden-Fish Knocker / Transparent Desk Toy / Interactive Pet Prop)
`:`- Skill idea: (describe your ${r.enName} idea)
`;return`Please help me build an open-source 本客户端 v5.2.7+ (Skills API v3.1) [${r.enName}] (MIT license, zero-network offline sandbox).

Repo & Docs:
- ${n}
- Full API v3.1 Docs: https://github.com/wuzihan1599/wumao-duty/blob/main/docs/API-V3.md
- Online Sandbox: https://github.com/wuzihan1599/wumao-duty/
- Reference Sample: \`${r.sample}\`

Focused Specs:
1. Manifest: \`schemaVersion: 1\`, \`apiVersion: 3\`, \`minClientVersion: "5.2.7"\`, ${r.modeEn}, bundle <= 10 MB, storage <= 512 KB;
2. Minimal Permissions: \`${r.perms}\`${W==="coop"?' (set `"category": "coop"`)':""};
3. Implementation Focus: ${r.focusEn}
4. Security Redlines: strictly NO fetch / WebSocket / eval / localStorage / external script or link; zero keylogging; no free text in stranger co-op rooms;
5. Local Verification: test with \`npm run dev -- <skill-id>\` (or https://github.com/wuzihan1599/wumao-duty/ ) & \`赵财猫值班.exe --dev-skill <dir>\`, then run \`node scripts/build-skills.mjs --check\` until 0 errors.

My skill:
`+p+"- Author handle & visual style: (your name + preferred aesthetic)"}const l=W==="stage"?`- 技能名称与玩法：（例如：桌面透明敲木鱼 / 互动桌搭小挂件 / 自定义光标桌宠小玩具）
`:`- 技能名称与玩法：（填写你想做的${r.zhName}点子）
`;return`请帮我为开源桌宠 本客户端 v5.2.7+（Skills API v3.1）开发一个【${r.zhName}】（MIT 开源协议，纯本地零外网沙箱运行）。

仓库与官方文档：
- ${n}
- API v3.1 完整开发文档：https://github.com/wuzihan1599/wumao-duty/blob/main/docs/API-V3.md
- 在线网页沙盒：https://github.com/wuzihan1599/wumao-duty/
- 优先参考范例：\`${r.sample}\`

本场景精简开发规范：
1. 协议与窗口：\`schemaVersion: 1\`、\`apiVersion: 3\`、\`minClientVersion: "5.2.7"\`、${r.modeZh}、单包 ≤ 10 MB、本地存储 ≤ 512 KB；
2. 最小权限声明：\`${r.perms}\`${W==="coop"?'（`manifest.category` 设为 `"coop"` 即可自动进入联机技能广场）':""}；
3. 核心写法：${r.focusZh}
4. 安全红线：严禁 fetch / WebSocket / eval / localStorage / 外链脚本样式；严禁记录按键内容；联机陌生人房严禁发自由文本；
5. 本地自测：用 \`npm run dev -- <skill-id>\`（或 https://github.com/wuzihan1599/wumao-duty/ ）与 \`赵财猫值班.exe --dev-skill <dir>\` 秒测，最后跑 \`node scripts/build-skills.mjs --check\` 与 \`npm run build\` 确保 0 报错。

我想做的技能：
`+l+"- 作者署名与风格：（填你的昵称 + 视觉风格）"}return a?`Please help me build and submit an open-source skill for the 赵财猫值班 desktop pet (MIT license, Skills API v3.1 for 本客户端 v5.2.7+, zero-network sandbox).

Submission channel & official docs:
- GitHub repo: https://github.com/wuzihan1599/wumao-duty (PRs: https://github.com/wuzihan1599/wumao-duty/pulls or Issues: https://github.com/wuzihan1599/wumao-duty/issues)
- Full API v3.1 Docs: https://github.com/wuzihan1599/wumao-duty/blob/main/docs/API-V3.md
- Online Sandbox: https://github.com/wuzihan1599/wumao-duty/

Please complete this in 3 steps:
1. Inspect official samples in the repo (\`skills/daily-typing-report/\` for panel, \`skills/dual-gomoku/\` for API v3 co-op multiplayer with real cat head & arm placement) plus \`scripts/build-skills.mjs\` and \`docs/API-V3.md\`;
2. Create \`skills/<skill-id>/\` with plain readable files (\`manifest.json\`, \`icon.svg\`, \`index.html\`, \`style.css\`, \`skill.js\`, \`README.md\`; optional local \`./*.js\` and \`./*.css\` modules are auto-inlined):
   - Schema, 3 Window Modes & Limits: \`id\` matches folder (\`^[a-z0-9][a-z0-9-]{2,48}$\`), unique \`code\` (\`^KCS-[A-Z0-9-]{3,32}$\`), \`schemaVersion: 1\`, \`apiVersion: 1 | 2 | 3\` (use \`apiVersion: 3\` & \`minClientVersion: "5.2.7"\` for v3 capabilities); \`window.mode\`: \`"panel"\` (standard card, min \`240x110\`), \`"interactive"\` (v3 floating top-most capsule with host Esc exit), or \`"stage-overlay"\` (v3 transparent desktop overlay with \`stage.setOverlayBounds\` & \`stage.setClickThrough\`); max bundle 10 MB, isolated \`storage.local\` 512 KB, supports \`media-src data: blob:\` offline audio;
   - Security Redlines: runs inside \`<iframe sandbox="allow-scripts">\` + \`connect-src 'none'\`; strictly NO \`fetch\`, \`XMLHttpRequest\`, \`WebSocket\`, \`EventSource\`, \`sendBeacon\`, external http(s) script/link, \`eval\`, \`new Function\`, \`__TAURI__\`, \`document.cookie\`, \`localStorage\`/\`sessionStorage\`, or \`<script>\`/\`foreignObject\`/\`on*\` in \`icon.svg\`; zero keylogging, no ads/payments. Co-op uses ONLY \`KuroSkill.visit.*\` relay (<=4 KB, <=20 Hz); when \`room.freeChatUnlocked === false\` (stranger/blindbox room), send only numbers/booleans/coords/short enum IDs (no free text);
   - All 16 Whitelisted Permissions (\`window.KuroSkill\`):
     • Base & v2 (10): \`activity.daily_stats\`, \`pet.snapshot\`, \`pet.meta\` (real 2D/3D breed, name, \`avatarDataUrl\` & \`pawDataUrl\`), \`pet.memory\`, \`storage.local\` (<=512 KB), \`image.export\`, \`pet.reminder\` (background, max 8), \`pet.react\` (v2: 14 reactions + 8 SFX), \`system.status\` (v2), \`file.local\` (v2: <=2 MB user-picked text);
     • API v3.1 (6, v5.2.7+): \`pet.stage\` (exclusive desktop stage, cursor/window/screen coords, \`moveTo\`, \`setOverlayBounds\`/\`setClickThrough\`), \`pet.pose\` (2D+3D gaze/facing/10 motion presets/34 procedural pose channels), \`pet.overlay\` (5 cursor prop presets + \`custom\` PNG/WebP/SVG with Verlet \`rope\`/\`rod\` physics + 8 comic VFX), \`pet.events\` (privacy-safe L/R keyPulse, pet/treat interact, privacyChanged), \`pet.rhythm\` (privacy-safe unfocused lanes \`0..3\`/\`0..5\`, pauses on passwords), \`visit.coop\` (20 Hz/4 KB relay, blindbox matching, 1-click peer install, both cats' \`avatarDataUrl\`/\`pawDataUrl\`, \`setPeerPose\`/\`playPeerMotion\`, \`sendBubble\`, \`requestFriend\`);
     • Permission-free HUD: \`KuroSkill.bubble.*\` (overhead bubble) & \`KuroSkill.dock.*\` (pet-side Dock with native closed-window countdowns).
3. Test locally with \`npm run dev -- <skill-id>\` (or https://github.com/wuzihan1599/wumao-duty/ ) and \`赵财猫值班.exe --dev-skill <dir>\`, then run \`node scripts/build-skills.mjs --check\` and \`npm run build\` until 0 errors, and prepare a PR/Issue with intro, screenshots, and permission reasons.

My skill idea (let's refine details together before coding):
`+`- Skill name & gameplay: (e.g., Desktop Wooden-Fish Knocker / 2-Cat Draw & Guess / Transparent Desk Prop / Cat Pomodoro)
`+`- Category & window mode: (e.g., Desktop Overlay / Co-op Multiplayer / Productivity · panel / interactive / stage-overlay)
- Author nickname & style: (any handle + visual style)`:`请帮我为桌宠「赵财猫值班」开发并投稿一个桌面技能（100% 纯本地离线沙箱运行，合并后自动生成技能码上架技能广场）。

投稿渠道与官方文档：
- GitHub 仓库：https://github.com/wuzihan1599/wumao-duty（PR：https://github.com/wuzihan1599/wumao-duty/pulls 或 Issue：https://github.com/wuzihan1599/wumao-duty/issues）
- API v3.1 完整开发文档：https://github.com/wuzihan1599/wumao-duty/blob/main/docs/API-V3.md
- 在线网页沙盒：https://github.com/wuzihan1599/wumao-duty/

请按以下 3 步完成：
1. 先查看仓库里的官方范例（面板 \`skills/daily-typing-report/\`、API v3 双猫联机 \`skills/dual-gomoku/\` 含真实双方头像与猫爪落子）、\`docs/API-V3.md\` 与 \`scripts/build-skills.mjs\`，严格对齐协议；
2. 在 \`skills/<skill-id>/\` 下创建可读明文文件（\`manifest.json\`、\`icon.svg\`、\`index.html\`、\`style.css\`、\`skill.js\`、\`README.md\`，禁止混淆加密，支持内联同目录 \`./*.js\` 与 \`./*.css\`）：
   - 协议、3 种窗口模式与体积上限：\`manifest.id\` 须与目录名一致（\`^[a-z0-9][a-z0-9-]{2,48}$\`），唯一技能码 \`code\`（\`^KCS-[A-Z0-9-]{3,32}$\`），\`schemaVersion: 1\`、\`apiVersion: 1 | 2 | 3\`（使用 v3 能力须设 \`apiVersion: 3\` 与 \`minClientVersion: "5.2.7"\`）；支持 3 种 \`window.mode\`：\`"panel"\`（标准面板，最低 \`240×110\`）、\`"interactive"\`（v3 置顶透明胶囊 + 宿主 Esc 强退）、\`"stage-overlay"\`（v3 透明桌面叠加窗，支持 \`stage.setOverlayBounds\` 与 \`stage.setClickThrough\`）；单包上限 10 MB，隔离存储 512 KB，支持 \`media-src data: blob:\` 离线音效；
   - 安全与隐私红线：运行于无 \`allow-same-origin\` 的 \`<iframe>\` 与 \`connect-src 'none'\` 零外网 CSP；严禁 \`fetch\` / \`XMLHttpRequest\` / \`WebSocket\` / \`EventSource\` / \`sendBeacon\` / 外链脚本样式 / \`eval\` / \`new Function\` / \`__TAURI__\` / \`document.cookie\` / \`localStorage\` / \`sessionStorage\`；\`icon.svg\` 禁止 \`<script>\` / \`<foreignObject>\` / \`on*\`；严禁记录按键内容、夹带广告或收费。联机仅允许走 \`KuroSkill.visit.*\` 中继（≤4 KB / ≤20 Hz），陌生人/盲盒房（\`room.freeChatUnlocked === false\`）禁止发送自由文本，仅传数字/布尔/坐标/短枚举 ID；
   - 允许按需声明的 16 项白名单权限（\`window.KuroSkill\`）：
     • 基础与 v2（10 项）：\`activity.daily_stats\`、\`pet.snapshot\`、\`pet.meta\`（含 2D/3D/自定义皮肤的真实 \`avatarDataUrl\` 头像与 \`pawDataUrl\` 手臂/猫爪贴图）、\`pet.memory\`、\`storage.local\`（≤512 KB）、\`image.export\`、\`pet.reminder\`（关窗后台提醒，最多 8 条）、\`pet.react\`（v2：14 种互动反应 + 8 种音效）、\`system.status\`（v2）、\`file.local\`（v2：用户手选纯文本导入导出 ≤2 MB）；
     • API v3.1（6 项 · v5.2.7+）：\`pet.stage\`（独占桌面舞台、鼠标/窗口/屏幕坐标、\`moveTo\`、\`setOverlayBounds\`/\`setClickThrough\`）、\`pet.pose\`（驱动 2D+3D 猫咪视线/朝向/10 种预设动作/34 通道程序化姿态）、\`pet.overlay\`（5 款预设光标道具 + \`custom\` PNG/WebP/SVG 与 Verlet 软绳/杆物理 + 8 种漫画特效）、\`pet.events\`（脱敏左右手敲键脉冲、摸猫/喂零食与密码隐私事件）、\`pet.rhythm\`（隐私安全失焦轨道 \`0..3\`/\`0..5\`，输密码自动停发）、\`visit.coop\`（20 Hz/4 KB 联机中继、盲盒匹配、对方未装一键安全安装、双方真实 \`avatarDataUrl\`/\`pawDataUrl\`、\`setPeerPose\`/\`playPeerMotion\` 对手姿态同步、局内气泡 \`sendBubble\` 与好友申请 \`requestFriend\`）；
     • 免额外权限联动 HUD：\`KuroSkill.bubble.*\`（猫头顶气泡）与 \`KuroSkill.dock.*\`（贴猫挂件，支持关窗原生倒数）；
3. 本地秒测与自检：使用 \`npm run dev -- <skill-id>\`（或 https://github.com/wuzihan1599/wumao-duty/ ）与 \`赵财猫值班.exe --dev-skill <dir>\` 本地调试，再运行 \`node scripts/build-skills.mjs --check\` 和 \`npm run build\` 确保零报错，整理 PR/Issue 投稿内容（简介、截图与权限说明）。

我想做的技能想法（可以先和我聊聊细节再动手写）：
`+`- 技能名称与玩法：（例如：桌面透明敲木鱼 / 双猫你画我猜 / 互动桌搭小挂件 / 猫咪番茄钟）
`+`- 分类与窗口模式：（例如：桌面透明互动 / 双猫联机共玩 / 效率统计 · panel / interactive / stage-overlay）
- 作者昵称与风格：（随便起个署名 + 期望视觉风格）`}function le(){const e=S(),t=document.getElementById("skill-prompt-preview"),a=document.getElementById("submit-channel-blurb");t&&(t.textContent=Ot(pe)),a&&(a.textContent=pe==="cnb"?e["submit.blurbCnb"]:e["submit.blurbGithub"]),document.querySelectorAll("#submit-channel-seg .seg-btn").forEach(o=>{o.classList.toggle("active",o.dataset.channel===pe)}),document.querySelectorAll("#submit-template-pills .pill").forEach(o=>{o.classList.toggle("active",o.dataset.tpl===W)})}function Q(e){var t,a;document.querySelectorAll("#skill-submit-subnav .api-subtab").forEach(o=>{o.classList.toggle("active",o.dataset.sub===e)}),(t=document.getElementById("submit-pane-start"))==null||t.classList.toggle("active",e==="start"),(a=document.getElementById("submit-pane-rules"))==null||a.classList.toggle("active",e==="rules")}function S(){return Ca()}function E(e,t,a){return Ta(e.id,t,e[t],a)}function oe(e){const t=document.getElementById("toast");t&&(t.textContent=e,t.hidden=!1,ze!==null&&window.clearTimeout(ze),ze=window.setTimeout(()=>{t.hidden=!0},3600))}async function De(e){try{if(navigator.clipboard&&navigator.clipboard.writeText)return await navigator.clipboard.writeText(e),!0}catch{}const t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();const a=document.execCommand("copy");return document.body.removeChild(t),a}function Oa(e=!0){const t=S(),a=e?"176px":"212px";return`
    <div class="mini-poster">
      <div class="mp-top">
        <span class="mp-brand">
          <img src="${_}" alt="赵财猫值班" width="24" height="24" />
          <span>赵财猫值班</span>
        </span>
        <span>2026-12-09</span>
      </div>
      <div class="mp-head">
        <strong>${i(t["mp.daily.title"])}</strong>
        <div class="mp-pills">
          <span class="mp-rank">${i(t["mp.daily.rank"])}</span>
          <span class="mp-off">${i(t["mp.daily.off"])}</span>
        </div>
      </div>
      <div class="mp-metrics">
        <div class="mp-metric">
          <span>${i(t["mp.daily.keys"])}</span>
          <b>18,091</b>
        </div>
        <div class="mp-metric">
          <span>${i(t["mp.daily.clicks"])}</span>
          <b>2,030</b>
        </div>
      </div>
      <div class="mp-cat-wrap">
        <img
          class="mp-cat-img"
          src="${U}"
          alt="经典 3D 胖橘"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-chart">
        <div class="mp-chart-title">${i(t["mp.daily.curve"])}</div>
        <svg viewBox="0 0 280 64" width="100%" height="56" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="26" y1="10" x2="274" y2="10" stroke="rgba(128,110,168,0.18)" stroke-width="1"/>
          <line x1="26" y1="29" x2="274" y2="29" stroke="rgba(128,110,168,0.18)" stroke-width="1"/>
          <line x1="26" y1="48" x2="274" y2="48" stroke="rgba(128,110,168,0.22)" stroke-width="1"/>
          <defs>
            <linearGradient id="kcsAreaMini" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#5b4398" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="#5b4398" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <path d="M26 48 L108 48 L122 41 L136 16 L150 10 L165 22 L180 26 L195 36 L210 24 L225 38 L238 40 L238 48 Z" fill="url(#kcsAreaMini)"/>
          <path d="M26 48 L108 48 L122 41 L136 16 L150 10 L165 22 L180 26 L195 36 L210 24 L225 38 L238 40" stroke="#5b4398" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
          <path d="M26 48 L108 48 L122 46 L136 41 L150 43 L165 44 L180 45 L195 45 L210 43 L225 45 L238 45" stroke="#2b9a92" stroke-width="1.6" stroke-dasharray="3.5 2.5" stroke-linecap="round"/>
          <text x="22" y="13" text-anchor="end" font-size="7.5" fill="#776d8d">4,000</text>
          <text x="22" y="32" text-anchor="end" font-size="7.5" fill="#776d8d">2,000</text>
          <text x="22" y="51" text-anchor="end" font-size="7.5" fill="#776d8d">0</text>
          <text x="26" y="60" font-size="7.5" fill="#776d8d">00:00</text>
          <text x="86" y="60" text-anchor="middle" font-size="7.5" fill="#776d8d">06:00</text>
          <text x="150" y="60" text-anchor="middle" font-size="7.5" fill="#776d8d">12:00</text>
          <text x="212" y="60" text-anchor="middle" font-size="7.5" fill="#776d8d">18:00</text>
          <text x="274" y="60" text-anchor="end" font-size="7.5" fill="#776d8d">24:00</text>
        </svg>
      </div>
      <div class="mp-quote">${i(t["mp.daily.quote"])}</div>
    </div>
  `}function Wa(e=!0){const t=S(),a=e?"252px":"268px";return`
    <div class="mini-poster mini-poster-cafe">
      <div class="mp-top mp-cafe-top">
        <span class="mp-brand mp-cafe-brand">
          <img src="${_}" alt="赵财猫值班" width="24" height="24" />
          <span>赵财猫值班咖啡</span>
        </span>
        <span>${i(t["mp.cafe.sub"])}</span>
      </div>
      <div class="mp-head mp-cafe-head">
        <strong>${i(t["mp.cafe.title"])}</strong>
        <div class="mp-pills">
          <span class="mp-cafe-pill-gold">${i(t["mp.cafe.p1"])}</span>
          <span class="mp-cafe-pill-warm">${i(t["mp.cafe.p2"])}</span>
        </div>
      </div>
      <div class="mp-cafe-stage-wrap">
        <img
          class="mp-cafe-img"
          src="${La}"
          alt="赵财猫值班 3D 咖啡师"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-cafe-arts">
        <span>🐾</span><span>🐈‍⬛</span><span>💗</span><span>🌷</span><span>🌙</span>
        <em>${i(t["mp.cafe.foot"])}</em>
      </div>
    </div>
  `}function qa(e=!0){const t=S(),a=e?"174px":"190px";return`
    <div class="mini-poster mini-poster-salary">
      <div class="mp-top mp-sal-top">
        <span class="mp-brand mp-sal-brand">
          <span class="mp-sal-dot" aria-hidden="true"></span>
          <span>${i(t["mp.sal.title"])}</span>
        </span>
        <span class="mp-sal-badge">${i(t["mp.sal.badge"])}</span>
      </div>
      <div class="mp-sal-stage">
        <div class="mp-sal-poses">
          <span class="is-on">${i(t["mp.sal.now"])}</span>
          <span>${i(t["mp.sal.happy"])}</span>
          <span>${i(t["mp.sal.tired"])}</span>
        </div>
        <img
          class="mp-cat-img"
          src="${U}"
          alt="赵财猫值班 Salary Meter"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-sal-hero">
        <div class="mp-sal-amt"><em>¥</em><b>147.13280</b></div>
        <div class="mp-sal-bar"><i></i></div>
      </div>
      <div class="mp-sal-grid">
        <div><span>${i(t["mp.sal.hourly"])}</span><b>¥18.39</b></div>
        <div><span>${i(t["mp.sal.month"])}</span><b>¥1,037.53</b></div>
      </div>
      <div class="mp-sal-wish">${i(t["mp.sal.wish"])}</div>
    </div>
  `}function Ga(e=!0){const t=S(),a=e?"148px":"168px";return`
    <div class="mini-poster mini-poster-water">
      <div class="mp-top mp-wat-top">
        <span class="mp-brand mp-wat-brand">
          <img src="${_}" alt="赵财猫值班" width="24" height="24" />
          <span>${i(t["mp.wat.title"])}</span>
        </span>
        <span class="mp-wat-streak">${i(t["mp.wat.streak"])}</span>
      </div>
      <div class="mp-wat-stage">
        <div class="mp-wat-cat-box">
          <img
            class="mp-cat-img"
            src="${U}"
            alt="赵财猫值班 Water Reminder"
            style="width:${a}"
            loading="eager"
            decoding="async"
          />
        </div>
        <div class="mp-wat-cup-col">
          <div class="mp-wat-glass" aria-hidden="true">
            <div class="mp-wat-fill">
              <span class="mp-wat-bub b1"></span>
              <span class="mp-wat-bub b2"></span>
            </div>
            <span class="mp-wat-pct">75%</span>
          </div>
          <div class="mp-wat-ml"><b>1,500</b><span>/ 2,000 ml</span></div>
        </div>
      </div>
      <div class="mp-wat-cups" aria-hidden="true">
        <i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i>
        <i class="on"></i><i class="on"></i><i></i><i></i>
      </div>
      <div class="mp-wat-btns">
        <span class="mp-wat-btn-main">${i(t["mp.wat.cup"])}</span>
        <span class="mp-wat-btn-sub">${i(t["mp.wat.sip"])}</span>
      </div>
      <div class="mp-wat-quote">${i(t["mp.wat.quote"])}</div>
    </div>
  `}function Ha(e=!0){const t=S(),a=e?"146px":"168px",s=[4,4,4,18,52,84,68,30,76,95,88,62,16,6].map((n,r)=>`<i style="height:${n}%" class="${r===9?"peak":n>10?"on":""}"></i>`).join("");return`
    <div class="mini-poster mini-poster-countdown">
      <div class="mp-top mp-cd-top">
        <span class="mp-brand mp-cd-brand">
          <span class="mp-cd-dot" aria-hidden="true"></span>
          <span>${i(t["mp.cd.title"])}</span>
        </span>
        <span class="mp-cd-badge">${i(t["mp.cd.badge"])}</span>
      </div>
      <div class="mp-cd-hero">
        <div class="mp-cd-label">${i(t["mp.cd.label"])}</div>
        <div class="mp-cd-time">01:24:18</div>
        <div class="mp-cd-bar"><i></i></div>
        <div class="mp-cd-meta">
          <span>${i(t["mp.cd.done"])}</span>
          <span>09:00 → 18:00</span>
        </div>
      </div>
      <div class="mp-cd-stage">
        <img
          class="mp-cat-img"
          src="${U}"
          alt="赵财猫值班 Off-Work Countdown"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-cd-chart">
        <div class="mp-cd-chart-head">
          <span>${i(t["mp.cd.hourly"])}</span>
          <b>${i(t["mp.cd.keys"])}</b>
        </div>
        <div class="mp-cd-bars" aria-hidden="true">${s}</div>
      </div>
      <div class="mp-cd-foot">${i(t["mp.cd.foot"])}</div>
    </div>
  `}function Ja(e=!0){const t=S(),a=e?"136px":"156px",s=[["🌱",t["mp.bdg.b1"],!0],["⚡",t["mp.bdg.b2"],!0],["🔥",t["mp.bdg.b3"],!0],["👑",t["mp.bdg.b4"],!0],["🖱️",t["mp.bdg.b5"],!0],["📅",t["mp.bdg.b6"],!1]].map(([n,r,l])=>`<div class="mp-bdg-item ${l?"is-on":"is-lock"}"><i>${n}</i><span>${r}</span></div>`).join("");return`
    <div class="mini-poster mini-poster-badges">
      <div class="mp-top mp-bdg-top">
        <span class="mp-brand mp-bdg-brand">
          <img src="${_}" alt="赵财猫值班" width="24" height="24" />
          <span>${i(t["mp.bdg.title"])}</span>
        </span>
        <span class="mp-bdg-pill">${i(t["mp.bdg.pill"])}</span>
      </div>
      <div class="mp-bdg-stage">
        <img
          class="mp-cat-img"
          src="${U}"
          alt="赵财猫值班 Typing Badge Wall"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-bdg-grid">${s}</div>
      <div class="mp-bdg-foot">${i(t["mp.bdg.foot"])}</div>
    </div>
  `}function Ya(e=!0){const t=S(),a=e?"132px":"152px";return`
    <div class="mini-poster mini-poster-tomato">
      <div class="mp-top mp-tom-top">
        <span class="mp-brand mp-tom-brand">
          <img src="${_}" alt="赵财猫值班" width="24" height="24" />
          <span>${i(t["mp.tom.title"])}</span>
        </span>
        <span class="mp-tom-pill">${i(t["mp.tom.pill"])}</span>
      </div>
      <div class="mp-tom-stage">
        <div class="mp-tom-ring">
          <svg viewBox="0 0 180 180" class="mp-tom-svg" aria-hidden="true">
            <circle cx="90" cy="90" r="80" fill="none" stroke="rgba(225, 93, 68, 0.16)" stroke-width="8" />
            <circle
              cx="90"
              cy="90"
              r="80"
              fill="none"
              stroke="#e15d44"
              stroke-width="8"
              stroke-linecap="round"
              stroke-dasharray="502"
              stroke-dashoffset="126"
              transform="rotate(-90 90 90)"
            />
          </svg>
          <img
            class="mp-cat-img"
            src="${U}"
            alt="赵财猫值班 Pomodoro"
            style="width:${a}"
            loading="eager"
            decoding="async"
          />
        </div>
        <div class="mp-tom-timer">18:42</div>
      </div>
      <div class="mp-tom-stats">
        <div><span>${i(t["mp.tom.rounds"])}</span><b>4</b></div>
        <div><span>${i(t["mp.tom.mins"])}</span><b>100</b></div>
        <div><span>${i(t["mp.tom.streak"])}</span><b>5</b></div>
      </div>
      <div class="mp-tom-foot">${i(t["mp.tom.foot"])}</div>
    </div>
  `}function Za(e=!0){const t=S(),a=e?"142px":"162px";return`
    <div class="mini-poster mini-poster-slack">
      <div class="mp-top mp-slk-top">
        <span class="mp-brand mp-slk-brand">
          <span class="mp-slk-dot" aria-hidden="true"></span>
          <span>${i(t["mp.slk.title"])}</span>
        </span>
        <span class="mp-slk-badge">${i(t["mp.slk.badge"])}</span>
      </div>
      <div class="mp-slk-dual">
        <div class="mp-slk-box">
          <span>${i(t["mp.slk.off"])}</span>
          <b>01:38:12</b>
        </div>
        <div class="mp-slk-box is-pay">
          <span>${i(t["mp.slk.earned"])}</span>
          <b>¥246.85</b>
        </div>
      </div>
      <div class="mp-slk-stage">
        <img
          class="mp-cat-img"
          src="${U}"
          alt="赵财猫值班 Slack Countdown"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-slk-meter">
        <div class="mp-slk-meter-head">
          <span>${i(t["mp.slk.prog"])}</span>
          <span>${i(t["mp.slk.cap"])}</span>
        </div>
        <div class="mp-slk-bar"><i></i></div>
      </div>
      <div class="mp-slk-foot">${i(t["mp.slk.foot"])}</div>
    </div>
  `}function Xa(e=!0){const t=S(),a=e?"138px":"158px",s=[t["mp.hy2.d1"],t["mp.hy2.d2"],t["mp.hy2.d3"],t["mp.hy2.d4"],t["mp.hy2.d5"],"+15"].map((n,r)=>`<span class="${r===0?"on":""}">${n}</span>`).join("");return`
    <div class="mini-poster mini-poster-hydrate20">
      <div class="mp-top mp-hy2-top">
        <span class="mp-brand mp-hy2-brand">
          <span class="mp-hy2-dot" aria-hidden="true"></span>
          <span>${i(t["mp.hy2.title"])}</span>
        </span>
        <span class="mp-hy2-badge">${i(t["mp.hy2.badge"])}</span>
      </div>
      <div class="mp-hy2-stage">
        <img
          class="mp-cat-img"
          src="${U}"
          alt="赵财猫值班 Hydrate & Sit-Stand"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-hy2-prog">
        <div class="mp-hy2-prog-head">
          <span>${i(t["mp.hy2.today"])}</span>
          <b>88%</b>
        </div>
        <div class="mp-hy2-bar"><i></i></div>
      </div>
      <div class="mp-hy2-chips">${s}</div>
      <div class="mp-hy2-timers">
        <div><span>${i(t["mp.hy2.nextSip"])}</span><b>18:20</b></div>
        <div><span>${i(t["mp.hy2.standUp"])}</span><b>12:05</b></div>
      </div>
    </div>
  `}function Qa(e=!0){const t=S(),a=e?"128px":"148px";return`
    <div class="mini-poster mini-poster-pinball">
      <div class="mp-top mp-pin-top">
        <span class="mp-brand mp-pin-brand">
          <span class="mp-pin-dot" aria-hidden="true"></span>
          <span>${i(t["mp.pin.title"])}</span>
        </span>
        <span class="mp-pin-badge">${i(t["mp.pin.badge"])}</span>
      </div>
      <div class="mp-pin-scorebar">
        <div><span>${i(t["mp.pin.score"])}</span><b>${i(t["mp.pin.scoreVal"])}</b></div>
        <div><span>${i(t["mp.pin.board"])}</span><b>${i(t["mp.pin.boardVal"])}</b></div>
      </div>
      <div class="mp-pin-arena">
        <span class="mp-pin-peg p1" aria-hidden="true"></span>
        <span class="mp-pin-peg p2 is-gold" aria-hidden="true"></span>
        <span class="mp-pin-peg p3" aria-hidden="true"></span>
        <span class="mp-pin-peg p4 is-cyan" aria-hidden="true"></span>
        <span class="mp-pin-ball" aria-hidden="true"></span>
        <div class="mp-pin-orbit">
          <img
            class="mp-cat-img"
            src="${U}"
            alt="赵财猫值班 Starlight Pinball"
            style="width:${a}"
            loading="eager"
            decoding="async"
          />
        </div>
        <div class="mp-pin-flippers" aria-hidden="true">
          <i class="fl-l"></i>
          <span class="mp-pin-gate">×2 GATE</span>
          <i class="fl-r"></i>
        </div>
      </div>
      <div class="mp-pin-relics">
        <span class="on">⚡ Lv.3</span>
        <span class="on">🌈 Lv.2</span>
        <span class="on">🪙 Lv.2</span>
        <span>🌀 Lv.1</span>
      </div>
      <div class="mp-pin-charge">
        <div class="mp-pin-charge-head">
          <span>${i(t["mp.pin.charge"])}</span>
          <b>3 / 3</b>
        </div>
        <div class="mp-pin-bar"><i></i></div>
      </div>
    </div>
  `}function eo(e=!0){const t=S(),a=e?"124px":"142px";return`
    <div class="mini-poster mini-poster-travel">
      <div class="mp-top mp-trv-top">
        <span class="mp-brand mp-trv-brand">
          <span class="mp-trv-dot" aria-hidden="true"></span>
          <span>${i(t["mp.trv.title"])}</span>
        </span>
        <span class="mp-trv-stamp">${i(t["mp.trv.stamp"])}</span>
      </div>
      <div class="mp-trv-polaroid">
        <div class="mp-trv-sky">
          <span class="mp-trv-sun" aria-hidden="true"></span>
          <span class="mp-trv-city-tag">${i(t["mp.trv.city"])}</span>
          <svg class="mp-trv-hills" viewBox="0 0 220 52" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 52 L0 30 Q36 12 72 28 T146 24 T220 30 L220 52 Z" fill="rgba(78, 108, 128, 0.34)" />
            <path d="M0 52 L0 38 Q50 24 102 36 T220 34 L220 52 Z" fill="rgba(48, 72, 92, 0.48)" />
          </svg>
          <img
            class="mp-cat-img mp-trv-cat"
            src="${U}"
            alt="赵财猫值班 Travel Postcard"
            style="width:${a}"
            loading="eager"
            decoding="async"
          />
        </div>
        <div class="mp-trv-caption">
          <span>${i(t["mp.trv.cap"])}</span>
          <b>${i(t["mp.trv.pal"])}</b>
        </div>
      </div>
      <div class="mp-trv-meta">
        <div><span>${i(t["mp.trv.album"])}</span><b>14 / 31</b></div>
        <div><span>${i(t["mp.trv.ret"])}</span><b>24:18</b></div>
        <div><span>${i(t["mp.trv.boost"])}</span><b>⚡ ×6</b></div>
      </div>
    </div>
  `}function to(e=!0){const t=S(),a=e?"96px":"114px";return`
    <div class="mini-poster mini-poster-vitals">
      <div class="mp-top mp-vit-top">
        <span class="mp-brand mp-vit-brand">
          <span class="mp-vit-dot" aria-hidden="true"></span>
          <span>${i(t["mp.vit.title"])}</span>
        </span>
        <span class="mp-vit-pill">${i(t["mp.vit.pill"])}</span>
      </div>
      <div class="mp-vit-hero">
        <div class="mp-vit-bars">
          <div class="mp-vit-bar-row">
            <span class="mp-vit-lbl"><i class="dot-hun"></i>${i(t["mp.vit.hunger"])}</span>
            <div class="mp-vit-track"><div class="mp-vit-fill fill-hun" style="width:94%"></div></div>
            <b>94</b>
          </div>
          <div class="mp-vit-bar-row">
            <span class="mp-vit-lbl"><i class="dot-mood"></i>${i(t["mp.vit.mood"])}</span>
            <div class="mp-vit-track"><div class="mp-vit-fill fill-mood" style="width:98%"></div></div>
            <b>98</b>
          </div>
          <div class="mp-vit-bar-row">
            <span class="mp-vit-lbl"><i class="dot-eng"></i>${i(t["mp.vit.energy"])}</span>
            <div class="mp-vit-track"><div class="mp-vit-fill fill-eng" style="width:88%"></div></div>
            <b>88</b>
          </div>
        </div>
        <img
          class="mp-cat-img mp-vit-cat"
          src="${U}"
          alt="赵财猫值班 Vitals"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-vit-chart">
        <div class="mp-vit-chart-hd">
          <span>${i(t["mp.vit.curve"])}</span>
          <span>${i(t["mp.vit.hourly"])}</span>
        </div>
        <svg viewBox="0 0 210 42" width="100%" height="42" aria-hidden="true">
          <polyline fill="none" stroke="#f0a25a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="4,12 34,15 64,21 94,14 124,18 154,11 184,13 206,10" />
          <polyline fill="none" stroke="#e46e8e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="4,9 34,10 64,12 94,8 124,9 154,7 184,8 206,6" />
          <polyline fill="none" stroke="#6aaee0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="4,14 34,18 64,24 94,20 124,16 154,19 184,15 206,12" />
        </svg>
      </div>
      <div class="mp-vit-actions">
        <span>${i(t["mp.vit.fish"])}</span>
        <span>${i(t["mp.vit.can"])}</span>
        <span>${i(t["mp.vit.pudding"])}</span>
        <span class="mp-vit-pet">${i(t["mp.vit.pet"])}</span>
      </div>
    </div>
  `}const ft=["mp-com-emerald","mp-com-amber","mp-com-sky","mp-com-violet","mp-com-rose","mp-com-teal"];function ao(e){let t=0;for(let a=0;a<e.length;a+=1)t=t*31+e.charCodeAt(a)>>>0;return ft[t%ft.length]}function oo(e){const t=(e||"").trim();return t.startsWith("<svg")&&t.endsWith("</svg>")&&!/<script\b/i.test(t)&&!/\bon[a-z]+\s*=/i.test(t)&&!/<foreignObject\b/i.test(t)&&!/javascript:/i.test(t)?`<span class="mp-com-svg" aria-hidden="true">${t}</span>`:`<img src="${_}" alt="赵财猫值班" width="22" height="22" />`}function Wt(e){const t=S(),a=new Set(e.permissions||[]),o=[];return a.has("visit.coop")?o.push(t["comTag.coop"]):a.has("pet.stage")||a.has("pet.pose")?o.push(t["comTag.stageToy"]):e.apiVersion>=3?o.push(t["comTag.apiV3"]):e.apiVersion>=2?o.push(t["comTag.apiV2"]):e.category==="productivity"?o.push(t["comTag.productivity"]):e.category==="game"||e.category==="entertainment"?o.push(t["comTag.miniGame"]):o.push(t["comTag.companion"]),a.has("pet.react")?o.push(t["comTag.petReact"]):a.has("pet.reminder")?o.push(t["comTag.reminders"]):a.has("activity.daily_stats")?o.push(t["comTag.typingSync"]):a.has("pet.snapshot")?o.push(t["comTag.liveCat"]):o.push(t["comTag.offline"]),a.has("image.export")&&o.length<3?o.push(t["comTag.pngCard"]):a.has("file.local")&&o.length<3?o.push(t["comTag.localFiles"]):a.has("pet.snapshot")&&!o.includes(t["comTag.liveCat"])?o.push(t["comTag.liveCat"]):o.push(t["comTag.mitOpen"]),o.slice(0,3)}function so(e,t=!0){const a=S(),o=t?"132px":"150px",s=ao(e.id),n=E(e,"name",e.code),r=E(e,"tagline",E(e,"description","")),l=new Set(e.permissions||[]),p=e.apiVersion>=3?l.has("visit.coop")?a["comBadge.coop"]:l.has("pet.stage")||l.has("pet.pose")?a["comBadge.toy"]:"API v3 · v5.2.7+":e.apiVersion>=2?"API v2 · v5.2.5+":a["comBadge.offline"],h=Wt(e).map(c=>`<span>${i(c)}</span>`).join("");return`
    <div class="mini-poster mini-poster-community ${s}">
      <div class="mp-top mp-com-top">
        <span class="mp-brand mp-com-brand">
          ${oo(e.iconSvg)}
          <span class="mp-com-title">${i(n)}</span>
        </span>
        <span class="mp-com-pill">${i(p)}</span>
      </div>
      <div class="mp-com-stage">
        <span class="mp-com-code">${i(e.code)}</span>
        <img
          class="mp-cat-img"
          src="${U}"
          alt="${i(n)}"
          style="width:${o}"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div class="mp-com-card">
        <p>${i(r)}</p>
        <div class="mp-com-meta">
          <span>by ${i(e.author)}</span>
          <b>v${i(e.version)}</b>
        </div>
      </div>
      <div class="mp-com-chips">${h}</div>
    </div>
  `}const io=new Set(["cat-2048","cat-aquarium","cat-band","cat-bianzhong","cat-billiards","cat-box-gp","cat-card-gacha","cat-catch-duck","cat-christmas-tree","cat-cook-pot","cat-divination","cat-doudizhu","cat-farm","cat-gomoku","cat-guandan","cat-gym","cat-loaf-puzzle","cat-mahjong","cat-memo","cat-profile-card","cat-racing","cat-rock-paper-scissors","cat-sticky-notes","cat-tail-bartender","cat-tetris","clock-out-ritual","cyber-wooden-fish","duck-ask-catch","fidget-spinner","fish-pond","idle-cat-quest","ielts-cat","kitty-memo","live-typing-speed","luck-draw-poetry","lucky-paw","meow-french","mimi-garden","pay-ticker","pixel-ball-breaker","potty-buddy","salary-ticker","skyweave-isles","smoke-log","toilet-slack-bot","typing-mouse-hunt","wooden-fish","word-tower"]);function no(e,t=!0){const a=E(e,"name",e.code);return`
    <div class="${t?"mini-poster mini-poster-shot":"mini-poster mini-poster-shot is-modal"}">
      <img
        class="mp-shot-img"
        src="./skills/previews/${encodeURIComponent(e.id)}.webp"
        alt="${i(a)}"
        width="286"
        height="434"
        loading="lazy"
        decoding="async"
      />
    </div>
  `}function ro(e=!0){const t=S(),a=e?"260px":"292px";return`
    <div class="mini-poster mini-poster-gomoku">
      <div class="mp-top mp-gomoku-top">
        <span class="mp-brand mp-gomoku-brand">
          <img src="${_}" alt="赵财猫值班" width="24" height="24" />
          <span>${i(t["mp.gomoku.title"])}</span>
        </span>
        <span class="mp-gomoku-live">${i(t["mp.gomoku.live"])}</span>
      </div>
      <div class="mp-head mp-gomoku-head">
        <strong>${i(t["mp.gomoku.title"])}</strong>
        <div class="mp-pills">
          <span class="mp-gomoku-pill-gold">${i(t["mp.gomoku.p1"])}</span>
          <span class="mp-gomoku-pill-warm">${i(t["mp.gomoku.p2"])}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img"
          src="${$a}"
          alt="赵财猫值班 ${i(t["mp.gomoku.title"])}"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts">
        <em>${i(t["mp.gomoku.foot"])}</em>
      </div>
    </div>
  `}function lo(e=!0){const t=S(),a=e?"260px":"292px";return`
    <div class="mini-poster mini-poster-gomoku mini-poster-sketch">
      <div class="mp-top mp-gomoku-top">
        <span class="mp-brand mp-gomoku-brand">
          <img src="${_}" alt="赵财猫值班" width="24" height="24" />
          <span>${i(t["mp.sketch.title"])}</span>
        </span>
        <span class="mp-gomoku-live">${i(t["mp.sketch.live"])}</span>
      </div>
      <div class="mp-head mp-gomoku-head">
        <strong>${i(t["mp.sketch.title"])}</strong>
        <div class="mp-pills">
          <span class="mp-gomoku-pill-gold">${i(t["mp.sketch.p1"])}</span>
          <span class="mp-gomoku-pill-warm">${i(t["mp.sketch.p2"])}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img"
          src="${Ea}"
          alt="赵财猫值班 ${i(t["mp.sketch.title"])}"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts">
        <em>${i(t["mp.sketch.foot"])}</em>
      </div>
    </div>
  `}function co(e=!0){const t=S(),a=e?"260px":"292px";return`
    <div class="mini-poster mini-poster-gomoku mini-poster-billiards">
      <div class="mp-top mp-gomoku-top mp-billiards-top">
        <span class="mp-brand mp-gomoku-brand mp-billiards-brand">
          <img src="${_}" alt="赵财猫值班" width="24" height="24" />
          <span>${i(t["mp.billiards.title"])}</span>
        </span>
        <span class="mp-gomoku-live">${i(t["mp.gomoku.live"])}</span>
      </div>
      <div class="mp-head mp-gomoku-head mp-billiards-head">
        <strong>${i(t["mp.billiards.title"])}</strong>
        <div class="mp-pills">
          <span class="mp-billiards-pill-main">${i(t["mp.billiards.p1"])}</span>
          <span class="mp-billiards-pill-sub">${i(t["mp.billiards.p2"])}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img mp-billiards-img"
          src="${Pa}"
          alt="赵财猫值班 ${i(t["mp.billiards.title"])}"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts mp-billiards-arts">
        <em>${i(t["mp.billiards.foot"])}</em>
      </div>
    </div>
  `}function po(e=!0){const t=S(),a=e?"260px":"292px";return`
    <div class="mini-poster mini-poster-gomoku mini-poster-xiangqi">
      <div class="mp-top mp-gomoku-top mp-xiangqi-top">
        <span class="mp-brand mp-gomoku-brand mp-xiangqi-brand">
          <img src="${_}" alt="赵财猫值班" width="24" height="24" />
          <span>${i(t["mp.xiangqi.title"])}</span>
        </span>
        <span class="mp-gomoku-live">${i(t["mp.xiangqi.live"])}</span>
      </div>
      <div class="mp-head mp-gomoku-head mp-xiangqi-head">
        <strong>${i(t["mp.xiangqi.title"])}</strong>
        <div class="mp-pills">
          <span class="mp-xiangqi-pill-red">${i(t["mp.xiangqi.p1"])}</span>
          <span class="mp-xiangqi-pill-ink">${i(t["mp.xiangqi.p2"])}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img mp-xiangqi-img"
          src="${Da}"
          alt="赵财猫值班 ${i(t["mp.xiangqi.title"])}"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts mp-xiangqi-arts">
        <em>${i(t["mp.xiangqi.foot"])}</em>
      </div>
    </div>
  `}function uo(e=!0){const t=S(),a=e?"260px":"292px";return`
    <div class="mini-poster mini-poster-gomoku mini-poster-chess">
      <div class="mp-top mp-gomoku-top mp-chess-top">
        <span class="mp-brand mp-gomoku-brand mp-chess-brand">
          <img src="${_}" alt="赵财猫值班" width="24" height="24" />
          <span>${i(t["mp.chess.title"])}</span>
        </span>
        <span class="mp-gomoku-live">${i(t["mp.xiangqi.live"])}</span>
      </div>
      <div class="mp-head mp-gomoku-head mp-chess-head">
        <strong>${i(t["mp.chess.title"])}</strong>
        <div class="mp-pills">
          <span class="mp-chess-pill-royal">${i(t["mp.chess.p1"])}</span>
          <span class="mp-chess-pill-skill">${i(t["mp.chess.p2"])}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img mp-chess-img"
          src="${Ba}"
          alt="赵财猫值班 ${i(t["mp.chess.title"])}"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts mp-chess-arts">
        <em>${i(t["mp.chess.foot"])}</em>
      </div>
    </div>
  `}function mo(e=!0){const t=S(),a=e?"260px":"292px";return`
    <div class="mini-poster mini-poster-gomoku mini-poster-snowman">
      <div class="mp-top mp-gomoku-top mp-snowman-top">
        <span class="mp-brand mp-gomoku-brand mp-snowman-brand">
          <img src="${_}" alt="赵财猫值班" width="24" height="24" />
          <span>${i(t["mp.snowman.short"])}</span>
        </span>
        <span class="mp-gomoku-live">${i(t["mp.gomoku.live"])}</span>
      </div>
      <div class="mp-head mp-gomoku-head mp-snowman-head">
        <strong>${i(t["mp.snowman.title"])}</strong>
        <div class="mp-pills">
          <span class="mp-snowman-pill-ice">${i(t["mp.snowman.p1"])}</span>
          <span class="mp-snowman-pill-paw">${i(t["mp.snowman.p2"])}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img mp-snowman-img"
          src="${xa}"
          alt="赵财猫值班 ${i(t["mp.snowman.title"])}"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts mp-snowman-arts">
        <em>${i(t["mp.snowman.foot"])}</em>
      </div>
    </div>
  `}function go(e=!0){const t=S(),a=e?"260px":"292px";return`
    <div class="mini-poster mini-poster-gomoku mini-poster-jungle">
      <div class="mp-top mp-gomoku-top mp-jungle-top">
        <span class="mp-brand mp-gomoku-brand mp-jungle-brand">
          <img src="${_}" alt="赵财猫值班" width="24" height="24" />
          <span>${i(t["mp.jungle.short"])}</span>
        </span>
        <span class="mp-gomoku-live">${i(t["mp.xiangqi.live"])}</span>
      </div>
      <div class="mp-head mp-gomoku-head mp-jungle-head">
        <strong>${i(t["mp.jungle.title"])}</strong>
        <div class="mp-pills">
          <span class="mp-jungle-pill-leaf">${i(t["mp.jungle.p1"])}</span>
          <span class="mp-jungle-pill-amber">${i(t["mp.jungle.p2"])}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img mp-jungle-img"
          src="${Ka}"
          alt="赵财猫值班 ${i(t["mp.jungle.title"])}"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts mp-jungle-arts">
        <em>${i(t["mp.jungle.foot"])}</em>
      </div>
    </div>
  `}function Pe(e,t=!0){return e.id==="snowman-guard"?mo(t):e.id==="dual-jungle-chess"?go(t):e.id==="dual-gomoku"?ro(t):e.id==="dual-sketch"?lo(t):e.id==="dual-billiards"?co(t):e.id==="dual-xiangqi"?po(t):e.id==="dual-chess"?uo(t):e.id==="daily-typing-report"?Oa(t):e.id==="cat-cafe"?Wa(t):e.id==="salary-report"?qa(t):e.id==="water-reminder"?Ga(t):e.id==="work-countdown"?Ha(t):e.id==="key-badges"?Ja(t):e.id==="tomato-clock"?Ya(t):e.id==="slack-countdown"?Za(t):e.id==="hydration-reminder"?Xa(t):e.id==="starlight-pinball"?Qa(t):e.id==="travel-cat"?eo(t):e.id==="cat-vitals"?to(t):io.has(e.id)?no(e,t):so(e,t)}function Ie(e,t=!1){var u,v;const a=document.getElementById("detail-modal"),o=document.getElementById("modal-title"),s=document.getElementById("modal-body");if(!a||!o||!s)return;ie=e,N==null||N(),N=null;const n=S(),r=!!e.comingSoonVersion,l=Ge($);if(r){const f=E(e,"name",e.id);o.textContent=`${f} · ${l.codePill}`;const C=e.permissions.map(k=>`<li><strong><code>${i(k)}</code></strong> — ${i(n.permDesc[k]||k)}</li>`).join(""),w=We(e);s.innerHTML=`
      <div class="detail-split">
        <div class="detail-col" style="align-items:center;">
          ${Pe(e,!1)}
          <span class="stage-user-cat-note">${i(l.statsLabel)}</span>
        </div>
        <div class="detail-col">
          <div class="detail-meta-bar">
            <span>by <strong>${i(e.author)}</strong> · ${i(l.codePill)} · API v${i(String(e.apiVersion||3))}${w?`<span class="detail-cap-badges">${w}</span>`:""}</span>
          </div>
          <div class="audit-block upcoming-modal-banner">
            <h4>${i(l.modalBannerTitle)}</h4>
            <p class="card-desc">${i(l.modalBannerBody)}</p>
          </div>
          <div class="audit-block">
            <h4>${i(l.modalIntroTitle)}</h4>
            <p class="card-desc">${i(E(e,"description",""))}</p>
          </div>
          <div class="audit-block">
            <h4>${n.modalPrivacy}</h4>
            <p class="card-desc">${i(E(e,"privacyNote",""))}</p>
          </div>
          <div class="audit-block">
            <h4>${n.modalPerms}</h4>
            <ul class="perm-list">${C}</ul>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:4px;">
            <span class="btn btn-upcoming btn-pill" aria-disabled="true">⏳ ${i(l.actionSupport)}</span>
          </div>
        </div>
      </div>
    `,a.hidden=!1;return}o.textContent=`${E(e,"name",e.code)} · ${e.code}`;const p=e.permissions.map(f=>`<li><strong><code>${i(f)}</code></strong> — ${i(n.permDesc[f]||f)}</li>`).join(""),h=P.has(e.id),c=V(e.id),d=R(e.id),m=We(e);s.innerHTML=`
    <div class="detail-split">
      <div class="detail-col" style="align-items:center;">
        ${Pe(e,!1)}
        <span class="stage-user-cat-note">${e.id==="cat-cafe"?n.cafeScaleNote:n.stageUserCatNote}</span>
      </div>
      <div class="detail-col">
        <div class="detail-meta-bar">
          <span>by <strong>${i(e.author)}</strong> · v${i(e.version)} · API v${i(String(e.apiVersion||1))}${m?`<span class="detail-cap-badges">${m}</span>`:""}</span>
          <div class="detail-meta-stats">
            <span title="${n.downloadsTip}">${n.downloadsLabel} <strong data-skill-dl-num="${e.id}">${d.toLocaleString()}</strong></span>
            <button type="button" class="like-btn modal-like-btn ${h?"liked":""}" id="modal-like-btn" data-skill-like="${e.id}" title="${n.likeLabel}" aria-pressed="${h}">
              ${Nt()}<span>${n.likeLabel}</span><span data-like-num>${c.toLocaleString()}</span>
            </button>
          </div>
        </div>
        ${e.id==="cat-cafe"?`<div class="audit-block"><h4>☕ ${i(n.cafeScaleModalTitle)}</h4><p class="card-desc">${i(n.cafeScaleModalNote)}</p></div>`:""}
        <div class="audit-block">
          <h4>${n.modalPrivacy}</h4>
          <p class="card-desc">${i(E(e,"privacyNote",""))}</p>
        </div>
        <div class="audit-block">
          <h4>${n.modalPerms}</h4>
          <ul class="perm-list">${p}</ul>
        </div>
        <div class="audit-block">
          <h4>${n.modalSha}</h4>
          <code class="sha-code">${i(e.packSha256)}</code>
        </div>
        <div class="audit-block">
          <h4>${n.modalMirrors}</h4>
          <ul class="perm-list">
            <li><strong>${i(n["modal.mirror1"])}</strong>: <code>wuzihan1599.github.io/skills-cdn/${i(e.packFile)}</code></li>
            <li><strong>${i(n["modal.mirror2"])}</strong>: <code>github.com/wuzihan1599/wumao-duty/-/git/raw/main/dist/${i(e.packFile)}</code></li>
            <li><strong>${i(n["modal.mirror3"])}</strong>: <code>raw.githubusercontent.com/wuzihan1599/wumao-duty/main/dist/${i(e.packFile)}</code></li>
          </ul>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:4px;">
          <button type="button" class="btn btn-primary btn-pill" id="modal-copy-btn">${n.copyBtn} · ${i(e.code)}</button>
          <a class="btn btn-secondary btn-pill" href="${i(e.sourceUrl)}" target="_blank" rel="noopener noreferrer">${n.sourceBtn}</a>
        </div>
      </div>
    </div>
    <div id="skill-modal-comments-host"></div>
  `,(u=document.getElementById("modal-like-btn"))==null||u.addEventListener("click",f=>{Vt(e,f.currentTarget)}),(v=document.getElementById("modal-copy-btn"))==null||v.addEventListener("click",()=>{De(e.code).then(f=>{f&&(oe(n.toastCopied.replace("{code}",e.code).replace("{ver}",e.minClientVersion||"5.2.3")),Ft(e))})}),a.hidden=!1;const g=document.getElementById("skill-modal-comments-host");g&&(N=la(g,{targetType:"skill",targetId:e.id,targetTitle:`${E(e,"name",e.code)} (${e.code})`,autoScroll:t}))}function Re(){var m,g,u,v,f,C;const e=S();document.documentElement.lang=va[$],document.title=e.docTitle;const t=ba($),a=document.getElementById("brand-home");a&&(a.href=t,a.title=e["nav.homeTitle"],a.setAttribute("aria-label",e["nav.homeTitle"]));const o=document.getElementById("footer-home-link");o&&(o.href=t);const s=document.getElementById("nav-skins-link");s&&(s.href=ya($));const n=ka($);document.querySelectorAll("[data-download-link]").forEach(w=>{w.href=n}),(m=document.querySelector(".nav-tabs"))==null||m.setAttribute("aria-label",e["nav.ariaMain"]),(g=document.getElementById("theme-switcher"))==null||g.setAttribute("aria-label",e["nav.themeAria"]),(u=document.querySelector('[data-theme-set="light"]'))==null||u.setAttribute("title",e["nav.themeLightTitle"]),(v=document.querySelector('[data-theme-set="dark"]'))==null||v.setAttribute("title",e["nav.themeDarkTitle"]);const r=document.getElementById("btn-banner-dismiss");r&&(r.title=e["banner.dismissTitle"],r.setAttribute("aria-label",e["banner.dismissTitle"]));const l=document.getElementById("btn-dismiss-support-author");l&&(l.title=e["support.closeTitle"],l.setAttribute("aria-label",e["support.closeTitle"])),(f=document.getElementById("btn-modal-close"))==null||f.setAttribute("aria-label",e["modal.closeAria"]),(C=document.getElementById("btn-howto-close"))==null||C.setAttribute("aria-label",e["modal.closeAria"]),document.querySelectorAll("[data-i18n]").forEach(w=>{const k=w.dataset.i18n;k&&typeof e[k]=="string"&&(w.textContent=e[k])}),document.querySelectorAll("[data-i18n-html]").forEach(w=>{const k=w.dataset.i18nHtml;k&&typeof e[k]=="string"&&(w.innerHTML=e[k])});const p=document.getElementById("skill-search");p&&(p.placeholder=e.searchPh);const h=document.getElementById("coop-search");h&&(h.placeholder=e.coopSearchPh);const c=document.getElementById("skill-sort");if(c){const w={featured:e["sort.featured"],newest:e["sort.newest"],downloads:e["sort.downloads"],likes:e["sort.likes"]};c.setAttribute("aria-label",e["sort.aria"]);for(const k of Array.from(c.options))w[k.value]&&(k.textContent=w[k.value])}const d=document.getElementById("lang-current-label");d&&(d.textContent=ha[$]),document.querySelectorAll("#lang-menu .lang-btn").forEach(w=>{const k=ge(w.dataset.lang)===$;w.classList.toggle("active",k),w.setAttribute("aria-current",k?"true":"false")}),le()}const ho=new Set(["pet.stage","pet.pose","pet.overlay","pet.rhythm"]),qt=new Set(["all","stage_v3","productivity","companion","games","lifestyle","coop"]);function fe(e){return e.category==="coop"||Array.isArray(e.permissions)&&e.permissions.includes("visit.coop")}function Ze(e){return(Number(e.apiVersion)||1)>=3&&Array.isArray(e.permissions)&&e.permissions.some(t=>ho.has(t))}function We(e){const t=S(),a=[];if(e.comingSoonVersion){const o=Ge($);return fe(e)?a.push(`<span class="badge badge-coop">${i(t.badgeCoop)}</span>`):e.id==="cat-box-gp"&&a.push(`<span class="badge badge-coop">${i(o.raceCapBadge)}</span>`),a.push(`<span class="badge badge-upcoming-cap">⏳ ${i(o.codePill)}</span>`),a.join("")}if(fe(e)){const o=Mt(e.id);a.push(`<span class="badge badge-coop">${i(t.badgeCoop)}</span>`),a.push(`<span class="badge badge-coop-live" data-coop-live-rooms="${i(e.id)}"${o>0?"":" hidden"}>${o>0?`<i class="live-room-dot" aria-hidden="true"></i><span>${i(Ut(o))}</span>`:""}</span>`),a.push(`<span class="badge badge-blindbox">${i(t.badgeBlindbox)}</span>`)}return Ze(e)&&a.push(`<span class="badge badge-stage-v3">${i(t.badgeStageV3)}</span>`),a.join("")}function vo(e){const t=Number(e)||0;return t>=1024*1024?`${(t/(1024*1024)).toFixed(2)} MB`:`${Math.max(1,Math.round(t/1024))} KB`}function bt(e,t=!0){const a=e.trim().toLowerCase();if(a==="coop"){q("coop");return}de=qt.has(a)?a:"all",z=1,document.querySelectorAll("#skill-cat-pills .pill").forEach(o=>{o.classList.toggle("active",o.dataset.cat===de)}),t&&M()}function Gt(){const e=he.skills.filter(o=>!o.unlisted),t=new Set(e.map(o=>o.id)),a=sa.filter(o=>!t.has(o.id));return[...e,...a]}function Xe(){return Gt().filter(e=>!fe(e))}function Ht(){return Gt().filter(e=>fe(e))}const Jt=[{id:"ielts-cat",launchedAt:"2026-12-27"},{id:"cat-box-gp",launchedAt:"2026-12-26"},{id:"snowman-guard",launchedAt:"2026-12-23"},{id:"dual-jungle-chess",launchedAt:"2026-12-23"},{id:"cat-loaf-puzzle",launchedAt:"2026-12-23"},{id:"cat-tetris",launchedAt:"2026-12-23"},{id:"meow-french",launchedAt:"2026-12-23"},{id:"dual-chess",launchedAt:"2026-12-21"},{id:"cat-2048",launchedAt:"2026-12-21"},{id:"dual-xiangqi",launchedAt:"2026-12-21"},{id:"dual-billiards",launchedAt:"2026-12-21"},{id:"dual-sketch",launchedAt:"2026-12-21"},{id:"cat-christmas-tree",launchedAt:"2026-12-16"},{id:"skyweave-isles",launchedAt:"2026-12-16"},{id:"potty-buddy",launchedAt:"2026-12-16"},{id:"cat-bianzhong",launchedAt:"2026-12-16"},{id:"word-tower",launchedAt:"2026-12-16"},{id:"cat-profile-card",launchedAt:"2026-12-16"},{id:"live-typing-speed",launchedAt:"2026-12-16"},{id:"cat-memo",launchedAt:"2026-12-16"},{id:"cat-band",launchedAt:"2026-12-16"},{id:"clock-out-ritual",launchedAt:"2026-12-16"},{id:"cat-aquarium",launchedAt:"2026-12-16"},{id:"cat-racing",launchedAt:"2026-12-16"},{id:"travel-cat",launchedAt:"2026-12-15"},{id:"cat-vitals",launchedAt:"2026-12-15"}],fo=14,bo=2,yo=4,qe=["cat-cafe","daily-typing-report","travel-cat","cat-vitals","salary-report","hydration-reminder","work-countdown","starlight-pinball","key-badges","water-reminder","slack-countdown","tomato-clock"];function Ae(e,t=Date.now()){const a=Jt.find(o=>o.id===e.id);if(a){const o=Date.parse(`${a.launchedAt}T00:00:00Z`);return Number.isFinite(o)?(t-o)/864e5<=fo:!0}return e.official?!1:!qe.includes(e.id)}function ye(e){const t=Jt.findIndex(a=>a.id===e.id);return t>=0?t:9999}function G(e){return R(e)+V(e)*5}function Yt(e){const t=(e||"productivity").trim().toLowerCase();return t==="productivity"?"productivity":t==="game"||t==="games"||t==="entertainment"||t==="fun"?"games":t==="lifestyle"||t==="health"?"lifestyle":"companion"}function ko(e,t){if(Se==="downloads")return e.slice().sort((u,v)=>R(v.id)-R(u.id)||V(v.id)-V(u.id)||u.id.localeCompare(v.id));if(Se==="likes")return e.slice().sort((u,v)=>V(v.id)-V(u.id)||R(v.id)-R(u.id)||u.id.localeCompare(v.id));if(Se==="newest")return e.slice().sort((u,v)=>{const f=Ae(u)?1:0,C=Ae(v)?1:0;if(f!==C)return C-f;const w=ye(u)-ye(v);return w!==0?w:G(v.id)-G(u.id)});const a=Date.now(),o=[],s=[];for(const u of e)Ae(u,a)?o.push(u):s.push(u);o.sort((u,v)=>{const f=ye(u)-ye(v);return f!==0?f:G(v.id)-G(u.id)});const n=Math.min(o.length,Math.max(yo,Math.min(8,Math.floor(t/3)))),r=o.slice(0,Math.min(2,n)),l=o.slice(r.length),p=Math.max(0,n-r.length),h=[];if(p>0&&l.length>0){const v=Math.floor(a/36e5)*Math.max(1,p)%l.length;for(let f=0;f<p&&f<l.length;f+=1)h.push(l[(v+f)%l.length])}const c=[...r,...h],d=new Set(c.map(u=>u.id));for(const u of o)d.has(u.id)||s.push(u);s.sort((u,v)=>{if(ue){const w=G(v.id)-G(u.id);if(w!==0)return w;const k=R(v.id)-R(u.id);if(k!==0)return k;const I=V(v.id)-V(u.id);if(I!==0)return I}const f=qe.indexOf(u.id),C=qe.indexOf(v.id);return f!==-1||C!==-1?(f===-1?9999:f)-(C===-1?9999:C):u.official!==v.official?u.official?-1:1:u.id.localeCompare(v.id)});const m=s.slice(),g=Math.min(bo,m.length);return m.splice(g,0,...c),m}function wo(e,t){if(t<=7)return Array.from({length:t},(n,r)=>r+1);const a=[1],o=Math.max(2,e-1),s=Math.min(t-1,e+1);o>2&&a.push("ellipsis");for(let n=o;n<=s;n+=1)a.push(n);return s<t-1&&a.push("ellipsis"),a.push(t),a}function yt(e,t,a,o,s){const n=document.getElementById(e);if(!n)return;if(a<=1||o<=0){n.hidden=!0,n.innerHTML="";return}const r=S(),p=wo(t,a).map(c=>c==="ellipsis"?'<span class="plaza-page-ellipsis" aria-hidden="true">…</span>':`<button type="button" class="plaza-page-btn ${c===t?"active":""}" data-page="${c}" ${c===t?'aria-current="page"':""}>${c}</button>`).join(""),h=r.pageMeta.replace("{page}",String(t)).replace("{totalPages}",String(a)).replace("{total}",String(o));n.hidden=!1,n.innerHTML=`
    <div class="plaza-page-controls" role="navigation" aria-label="Pagination">
      <button type="button" class="plaza-page-btn plaza-page-nav" data-page="${t-1}" ${t<=1?"disabled":""}>${r.pagePrev}</button>
      <div class="plaza-page-nums">${p}</div>
      <button type="button" class="plaza-page-btn plaza-page-nav" data-page="${t+1}" ${t>=a?"disabled":""}>${r.pageNext}</button>
    </div>
    <span class="plaza-page-meta">${i(h)}</span>
  `,n.querySelectorAll("button[data-page]").forEach(c=>{c.addEventListener("click",()=>{const d=Number(c.dataset.page);!Number.isFinite(d)||d<1||d>a||d===t||(Xt(),s(d))})})}function So(e){const t=Dt.trim().toLowerCase(),a=Xe().filter(o=>{if(de==="stage_v3"){if(!Ze(o))return!1}else if(de!=="all"&&Yt(o.category)!==de)return!1;return t?[o.id,o.code,o.author,E(o,"name",""),E(o,"tagline",""),...Object.values(o.name||{}),...Object.values(o.tagline||{})].join(" ").toLowerCase().includes(t):!0});return ko(a,e)}function Co(){const e=Bt.trim().toLowerCase();return Ht().filter(a=>e?[a.id,a.code,a.author,E(a,"name",""),E(a,"tagline",""),...Object.values(a.name||{}),...Object.values(a.tagline||{})].join(" ").toLowerCase().includes(e):!0).slice().sort((a,o)=>+!!a.comingSoonVersion-+!!o.comingSoonVersion||G(o.id)-G(a.id)||R(o.id)-R(a.id)||a.id.localeCompare(o.id))}function Io(){const e=Xe(),t={all:e.length,stage_v3:0,productivity:0,companion:0,games:0,lifestyle:0};for(const s of e){Ze(s)&&(t.stage_v3+=1);const n=Yt(s.category);t[n]=(t[n]||0)+1}const a=S(),o={all:a["catPill.all"],stage_v3:a["catPill.stage_v3"],productivity:a["catPill.productivity"],companion:a["catPill.companion"],games:a["catPill.games"],lifestyle:a["catPill.lifestyle"]};document.querySelectorAll("#skill-cat-pills .pill").forEach(s=>{var p;const n=s.dataset.cat||"all",r=o[n]||s.textContent||"",l=(p=t[n])!=null?p:0;s.textContent=`${r} (${l})`})}function kt(e){var w;const t=S(),a=!!e.comingSoonVersion,o=Ge($),s=document.createElement("article");s.className=["skin-card",fe(e)?"is-coop-card":"",a?"is-upcoming-card":""].filter(Boolean).join(" ");const n=vo(e.packBytes),r=e.platforms.map(k=>k==="windows"?"Win / Win7":k==="macos"?"macOS":k==="android"?"Android":"Linux").join(" · "),l=`by ${e.author}`,p=t.copyBtn,c=(a?o.skillTags[e.id]||[o.actionSupport]:e.id==="dual-gomoku"?t.gomokuTags:e.id==="dual-sketch"?t.sketchTags:e.id==="dual-billiards"?t.billiardsTags:e.id==="dual-xiangqi"?t.xiangqiTags:e.id==="dual-chess"?t.chessTags:e.id==="daily-typing-report"?t.tags:e.id==="cat-cafe"?t.cafeTags:e.id==="salary-report"?t.salaryTags:e.id==="water-reminder"?t.waterTags:e.id==="work-countdown"?t.countdownTags:e.id==="key-badges"?t.badgeTags:e.id==="tomato-clock"?t.tomatoTags:e.id==="slack-countdown"?t.slackTags:e.id==="hydration-reminder"?t.hydrate20Tags:e.id==="starlight-pinball"?t.pinballTags:e.id==="travel-cat"?t.travelTags:e.id==="cat-vitals"?t.vitalsTags:Wt(e)).map(k=>`<span class="card-tag">${i(k)}</span>`).join(""),d=We(e),m=P.has(e.id),g=Ae(e),u=V(e.id),v=R(e.id);if(a)return s.innerHTML=`
      <div class="card-stage" data-open-detail="${i(e.id)}">
        <div class="card-badges-tl">
          <span class="badge badge-featured">${t.badgeOfficial}</span>
          <span class="badge badge-upcoming">${i(o.badgeSoon)}</span>
        </div>
        <div class="card-badges-tr">
          <span class="badge badge-upcoming-ver">v${i(e.comingSoonVersion||"5.2.8")}</span>
        </div>
        <div class="stage-poster-wrap">${Pe(e,!0)}</div>
        <span class="stage-user-cat-note">${i(o.statsLabel)}</span>
        ${d?`<div class="card-badges-bl">${d}</div>`:""}
        <span class="card-stage-upcoming-pill">${i(o.stagePill)}</span>
      </div>

      <div class="card-body">
        <div class="card-title-row">
          <h3>${i(E(e,"name",e.id))}</h3>
          <span class="card-code-pill is-upcoming">${i(o.codePill)}</span>
        </div>
        <div class="card-author-row">
          <span class="card-author-name" title="by ${i(e.author)} · ${i(r)}">${i(l)}</span>
          <div class="card-stats">
            <span class="card-upcoming-meta">${i(o.statsLabel)}</span>
          </div>
        </div>
        <p class="card-desc">${i(E(e,"tagline",""))}</p>
        <div class="card-tags">${c}</div>
        <div class="card-actions">
          <button type="button" class="btn btn-upcoming btn-sm btn-pill" data-open-detail="${i(e.id)}">
            ⏳ ${i(o.actionSupport)}
          </button>
          <button type="button" class="btn btn-secondary btn-sm btn-pill" data-open-detail="${i(e.id)}">
            ${i(o.previewBtn)}
          </button>
        </div>
      </div>
    `,s.querySelectorAll("[data-open-detail]").forEach(k=>{k.addEventListener("click",()=>Ie(e))}),s;s.innerHTML=`
      <div class="card-stage" data-open-detail="${i(e.id)}">
        <div class="card-badges-tl">
          ${e.official?`<span class="badge badge-featured">${t.badgeOfficial}</span>`:`<span class="badge badge-community">${t.badgeCommunity}</span>`}
          ${g?`<span class="badge badge-fresh">${t.badgeFresh}</span>`:e.offlineOnly?`<span class="badge badge-new">${t.badgeOffline}</span>`:""}
        </div>
        <div class="card-badges-tr">
          <span class="badge">v${i(e.version)}</span>
          <span class="badge">${n}</span>
        </div>
        <div class="stage-poster-wrap">${Pe(e,!0)}</div>
        <span class="stage-user-cat-note">${e.id==="cat-cafe"?t.cafeScaleNote:t.stageUserCatNote}</span>
        ${d?`<div class="card-badges-bl">${d}</div>`:""}
        <button type="button" class="like-btn card-stage-like-btn ${m?"liked":""}" data-skill-like="${i(e.id)}" title="${t.likeLabel}" aria-pressed="${m}">
          ${Nt()}<span data-like-num>${u.toLocaleString()}</span>
        </button>
      </div>

      <div class="card-body">
        <div class="card-title-row">
          <h3>${i(E(e,"name",e.code))}</h3>
          <span class="card-code-pill">${i(e.code)}</span>
        </div>
        <div class="card-author-row">
          <span class="card-author-name" title="by ${i(e.author)} · ${i(r)}">${i(l)}</span>
          <div class="card-stats">
            <span data-skill-dl="${i(e.id)}" title="${t.downloadsTip}">${t.downloadsLabel} ${v.toLocaleString()}</span>
            ${ra("skill",e.id)}
          </div>
        </div>
        <p class="card-desc">${i(E(e,"tagline",""))}</p>
        <div class="card-tags">${c}</div>
        <div class="card-actions">
          <button type="button" class="btn btn-primary btn-sm btn-pill" data-copy-code="${i(e.code)}">
            ${i(p)}
          </button>
          <button type="button" class="btn btn-secondary btn-sm btn-pill" data-open-detail="${i(e.id)}">
            ${t.detailBtn}
          </button>
          <a class="btn btn-ghost btn-sm btn-pill" href="${i(e.sourceUrl)}" target="_blank" rel="noopener noreferrer">
            ${t.sourceBtn}
          </a>
        </div>
      </div>
    `,s.querySelectorAll("[data-open-detail]").forEach(k=>{k.addEventListener("click",()=>Ie(e))}),(w=s.querySelector("[data-open-comments]"))==null||w.addEventListener("click",k=>{k.stopPropagation(),Ie(e,!0)});const f=s.querySelector("[data-skill-like]");f==null||f.addEventListener("click",k=>{k.stopPropagation(),Vt(e,f)});const C=s.querySelector("[data-copy-code]");return C==null||C.addEventListener("click",k=>{k.stopPropagation(),De(e.code).then(I=>{I&&C&&(C.textContent=t.copiedBtn,oe(t.toastCopied.replace("{code}",e.code).replace("{ver}",e.minClientVersion||"5.2.3")),Ft(e),window.setTimeout(()=>{C.textContent=S().copyBtn},2200))})}),s}function M(){const e=document.getElementById("skills-grid"),t=document.getElementById("skills-empty"),a=document.getElementById("cnt-skills"),o=document.getElementById("coop-skills-grid"),s=document.getElementById("coop-skills-empty"),n=document.getElementById("cnt-coop");if(a&&(a.textContent=String(Xe().length)),n&&(n.textContent=String(Ht().length)),Io(),e&&t){const r=Me(e);mt&&r.slots!==J.slots&&(z=ua(z,J.slots,r.slots)),J=r,mt=!0;const l=r.slots,p=So(l),h=Math.max(1,Math.ceil(p.length/l));z>h&&(z=h),z<1&&(z=1);const c=(z-1)*l,d=p.slice(c,c+l),m=g=>{z=g,M();const u=document.querySelector(".toolbar, #skills-pagination-top, #skills-grid");u==null||u.scrollIntoView({behavior:"smooth",block:"start"})};yt("skills-pagination-top",z,h,p.length,m),yt("skills-pagination",z,h,p.length,m),e.innerHTML="",t.hidden=p.length>0;for(const g of d)e.appendChild(kt(g))}if(o&&s){const r=Co();o.innerHTML="",s.hidden=r.length>0;for(const l of r)o.appendChild(kt(l))}Ye()}function q(e){var t,a,o;ne=e,document.querySelectorAll(".nav-tab[data-tab]").forEach(s=>{s.classList.toggle("active",s.dataset.tab===e)}),(t=document.getElementById("view-skills"))==null||t.classList.toggle("active",e==="skills"),(a=document.getElementById("view-coop"))==null||a.classList.toggle("active",e==="coop"),(o=document.getElementById("view-guide"))==null||o.classList.toggle("active",e==="guide"),(e==="skills"||e==="coop")&&Xt(),O==null||O.notifyContextChanged(e,$)}const Zt="zhaocaimao_skills_registry_cache_v1";function Ao(){try{const e=window.localStorage.getItem(Zt);if(!e)return;const t=JSON.parse(e);t&&t.schemaVersion===1&&Array.isArray(t.skills)&&t.skills.length>=he.skills.length&&(he=t)}catch{}}function To(e){try{const t={...e,skills:e.skills.filter(a=>a&&!a.unlisted)};window.localStorage.setItem(Zt,JSON.stringify(t))}catch{}}async function wt(e,t,a,o){const s=typeof AbortController!="undefined"?new AbortController:null,n=()=>s==null?void 0:s.abort();if(o){if(o.aborted)return null;o.addEventListener("abort",n,{once:!0})}const r=s?window.setTimeout(()=>s.abort(),t):0;try{const l=await fetch(e,{cache:a,signal:s==null?void 0:s.signal});if(!l.ok)return null;const p=await l.json();return p&&p.schemaVersion===1&&Array.isArray(p.skills)&&p.skills.length>0?p:null}catch{return null}finally{r&&window.clearTimeout(r),o&&o.removeEventListener("abort",n)}}async function Lo(){const e=typeof AbortController!="undefined"?new AbortController:null,t="/skills-cdn/public-index.json",a=["registry.json","https://wumao.vip.cpolar.cn/registry.json"],o=await new Promise(s=>{let n=!1,r=1,l=!1;const p=d=>{n||(n=!0,window.clearTimeout(c),e==null||e.abort(),s(d))},h=()=>{if(!(n||l)){l=!0,r+=a.length;for(const d of a)wt(d,6500,"default",e==null?void 0:e.signal).then(m=>{m?p(m):(r-=1,r<=0&&p(null))})}},c=window.setTimeout(h,1500);wt(t,6500,"default",e==null?void 0:e.signal).then(d=>{d?p(d):(r-=1,l?r<=0&&p(null):h())})});o&&(he=o,To(o),M())}function $o(){var p,h;const e="zhaocaimao_theme_v1",t=()=>document.documentElement.getAttribute("data-theme")==="light"?"light":"dark",a=()=>{try{return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}catch{return"dark"}},o=()=>{try{const c=new URLSearchParams(window.location.search).get("theme");return c==="light"||c==="dark"?c:null}catch{return null}},s=()=>{try{const c=window.localStorage.getItem(e);return c==="light"||c==="dark"?c:null}catch{return null}};let n=null;const r=(c,d,m)=>{const g=t();m&&g!==c&&(document.documentElement.classList.add("theme-switching"),n!==null&&window.clearTimeout(n),n=window.setTimeout(()=>{document.documentElement.classList.remove("theme-switching"),n=null},240)),document.documentElement.setAttribute("data-theme",c),document.querySelectorAll("[data-theme-set]").forEach(v=>{const f=v.dataset.themeSet===c;v.classList.toggle("active",f),v.setAttribute("aria-pressed",String(f))});const u=document.querySelector('meta[name="theme-color"]');if(u&&u.setAttribute("content",c==="light"?"#f5f6f8":"#06070a"),d)try{window.localStorage.setItem(e,c)}catch{}},l=(h=(p=o())!=null?p:s())!=null?h:a();if(r(l,!1,!1),document.querySelectorAll("[data-theme-set]").forEach(c=>{c.addEventListener("click",()=>{r(c.dataset.themeSet==="light"?"light":"dark",!0,!0)})}),window.addEventListener("storage",c=>{c.key===e&&(c.newValue==="light"||c.newValue==="dark"?r(c.newValue,!1,!0):c.newValue===null&&!o()&&r(a(),!1,!0))}),typeof window.matchMedia=="function"){const c=window.matchMedia("(prefers-color-scheme: light)"),d=m=>{o()||s()||r(m.matches?"light":"dark",!1,!0)};typeof c.addEventListener=="function"?c.addEventListener("change",d):typeof c.addListener=="function"&&c.addListener(d)}}function Eo(){var m,g,u,v,f,C,w,k,I,D,B,b,x,X,se,F,Qe,et;$o(),Ao(),Re(),$!=="zh"&&pt($,!1).then(y=>{y&&($=dt(),Re(),M(),O==null||O.notifyContextChanged(ne,$))});try{if(window.localStorage.getItem(ut)==="1"){const y=document.getElementById("skills-open-banner");y&&(y.hidden=!0)}}catch{}const e=new URLSearchParams(window.location.search),t=((m=e.get("tab"))==null?void 0:m.trim().toLowerCase())||"",a=((g=e.get("cat"))==null?void 0:g.trim().toLowerCase())||"";t==="submit"||t==="guide"?(q("guide"),Q(((u=e.get("sub"))==null?void 0:u.trim().toLowerCase())==="rules"?"rules":"start")):t==="coop"||a==="coop"?q("coop"):a&&qt.has(a)&&(q("skills"),bt(a,!1)),M(),document.querySelectorAll(".nav-tab[data-tab]").forEach(y=>{y.addEventListener("click",()=>{const A=y.dataset.tab,j=A==="guide"?"guide":A==="coop"?"coop":"skills";if(q(j),j==="skills"){const K=document.getElementById("skills-grid");if(K&&K.clientWidth>0){const H=Me(K);(H.slots!==J.slots||H.cols!==J.cols)&&M()}}})});const o=document.getElementById("lang-dropdown"),s=document.getElementById("lang-trigger"),n=document.getElementById("lang-menu"),r=$t(),l=n==null?void 0:n.querySelector(`.lang-btn[data-lang="${r}"]`);n&&l&&n.prepend(l),s==null||s.addEventListener("click",y=>{var j;y.stopPropagation();const A=(j=o==null?void 0:o.classList.toggle("open"))!=null?j:!1;s.setAttribute("aria-expanded",A?"true":"false")}),document.addEventListener("click",()=>{o==null||o.classList.remove("open"),s==null||s.setAttribute("aria-expanded","false")}),document.querySelectorAll("#lang-menu .lang-btn").forEach(y=>{y.addEventListener("click",()=>{const A=ge(y.dataset.lang);A&&(o==null||o.classList.remove("open"),s==null||s.setAttribute("aria-expanded","false"),pt(A,!0).then(j=>{var K;j&&($=dt(),Re(),M(),ie&&!((K=document.getElementById("detail-modal"))!=null&&K.hidden)&&Ie(ie,!1),O==null||O.notifyContextChanged(ne,$))}))})}),(v=document.getElementById("btn-hero-goto-submit"))==null||v.addEventListener("click",()=>{q("guide"),Q("start"),window.scrollTo({top:0,behavior:"smooth"})}),(f=document.getElementById("btn-banner-goto-guide"))==null||f.addEventListener("click",()=>{W="stage",q("guide"),Q("start"),le(),window.scrollTo({top:0,behavior:"smooth"})}),(C=document.getElementById("btn-banner-dismiss"))==null||C.addEventListener("click",()=>{const y=document.getElementById("skills-open-banner");y&&(y.hidden=!0);try{window.localStorage.setItem(ut,"1")}catch{}}),(w=document.getElementById("btn-coop-hero-submit"))==null||w.addEventListener("click",()=>{W="coop",q("guide"),Q("start"),le(),window.scrollTo({top:0,behavior:"smooth"})}),(k=document.getElementById("btn-coop-hero-howto"))==null||k.addEventListener("click",()=>{const y=document.getElementById("howto-modal");y&&(y.hidden=!1)}),(I=document.getElementById("coop-search"))==null||I.addEventListener("input",y=>{Bt=y.target.value||"",M()}),document.querySelectorAll("#submit-template-pills .pill").forEach(y=>{y.addEventListener("click",()=>{const A=y.dataset.tpl;W=A==="coop"||A==="stage"||A==="panel"?A:"all",le()})}),document.querySelectorAll("#skill-submit-subnav .api-subtab").forEach(y=>{y.addEventListener("click",()=>{Q(y.dataset.sub==="rules"?"rules":"start")})}),(D=document.getElementById("btn-goto-rules"))==null||D.addEventListener("click",()=>{Q("rules"),window.scrollTo({top:0,behavior:"smooth"})}),document.querySelectorAll("#submit-channel-seg .seg-btn").forEach(y=>{y.addEventListener("click",()=>{pe=y.dataset.channel==="github"?"github":"cnb",le()})});const p=()=>{const y=Ot(pe);De(y).then(A=>{if(!A)return;const j=S();oe(j["submit.toastPromptCopied"]);const K=document.getElementById("btn-skill-copy-prompt-mini"),H=document.getElementById("lbl-mini-copy-prompt"),be=document.getElementById("lbl-main-copy-prompt");K==null||K.classList.add("is-copied"),H&&(H.textContent=j["submit.miniCopied"]),be&&(be.textContent=j["submit.mainCopiedBtn"]),window.setTimeout(()=>{const tt=S();K==null||K.classList.remove("is-copied"),H&&(H.textContent=tt["submit.miniCopy"]),be&&(be.textContent=tt["submit.mainCopyBtn"])},2200)})};(B=document.getElementById("btn-skill-copy-prompt"))==null||B.addEventListener("click",p),(b=document.getElementById("btn-skill-copy-prompt-mini"))==null||b.addEventListener("click",p),(x=document.getElementById("skill-search"))==null||x.addEventListener("input",y=>{Dt=y.target.value||"",z=1,M()}),(X=document.getElementById("skill-sort"))==null||X.addEventListener("change",y=>{const A=y.target.value;Se=A==="newest"||A==="downloads"||A==="likes"?A:"featured",z=1,M()}),document.querySelectorAll("#skill-cat-pills .pill").forEach(y=>{y.addEventListener("click",()=>{bt(y.dataset.cat||"all",!0)})});const h=()=>{window.clearTimeout(Ke),Ke=window.setTimeout(()=>{if(Ke=0,ne!=="skills")return;const y=document.getElementById("skills-grid");if(!y||y.clientWidth<=0)return;const A=Me(y);(A.slots!==J.slots||A.cols!==J.cols)&&M()},100)};if(typeof ResizeObserver!="undefined"){const y=new ResizeObserver(()=>h()),A=document.getElementById("skills-grid");A&&y.observe(A)}window.addEventListener("resize",h);const c=document.getElementById("detail-modal");(se=document.getElementById("btn-modal-close"))==null||se.addEventListener("click",()=>{N==null||N(),N=null,ie=null,c&&(c.hidden=!0)}),c==null||c.addEventListener("click",y=>{y.target===c&&(N==null||N(),N=null,ie=null,c.hidden=!0)});const d=document.getElementById("howto-modal");(F=document.getElementById("btn-howto-open"))==null||F.addEventListener("click",()=>{d&&(d.hidden=!1)}),(Qe=document.getElementById("btn-howto-close"))==null||Qe.addEventListener("click",()=>{d&&(d.hidden=!0)}),(et=document.getElementById("btn-howto-ok"))==null||et.addEventListener("click",()=>{d&&(d.hidden=!0)}),d==null||d.addEventListener("click",y=>{y.target===d&&(d.hidden=!0)}),Lo(),Fa(),_e(),O=oa(()=>ne,()=>$),Po(),Do()}function Po(){var r;const e=document.getElementById("support-author");(r=document.getElementById("btn-dismiss-support-author"))==null||r.addEventListener("click",()=>{e&&(e.hidden=!0)});const t=document.getElementById("support-author-card"),a=document.getElementById("btn-toggle-support-douyin"),o=document.getElementById("btn-collapse-support-douyin"),s=document.getElementById("support-douyin-drawer"),n=a==null?void 0:a.querySelector("[data-douyin-toggle-label]");if(t&&a&&s){const l=p=>{t.classList.toggle("is-douyin-open",p),a.setAttribute("aria-expanded",String(p)),s.hidden=!p,p?s.removeAttribute("inert"):s.setAttribute("inert",""),n&&(n.textContent=p?"收起":"关注 / 商务联系")};a.addEventListener("click",()=>{l(!t.classList.contains("is-douyin-open"))}),o==null||o.addEventListener("click",()=>l(!1))}document.querySelectorAll("[data-copy-douyin]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.copyDouyin||"846359441";De(p).then(c=>{c&&oe(`已复制抖音号 ${p}`)});const h=l.textContent||`📋 复制抖音号 ${p}`;l.textContent=`✓ 已复制抖音号 ${p}`,window.setTimeout(()=>{l.textContent=h},1600)})})}function Xt(){document.querySelectorAll("[data-wjdl-bar]").forEach(t=>{t.hidden=!1});const e=document.getElementById("aliyun-edge-drawer");e&&(e.removeAttribute("data-dismissed"),e.hidden=!1)}function Do(){document.querySelectorAll("[data-dismiss-wjdl-bar]").forEach(d=>{d.addEventListener("click",m=>{m.preventDefault();const g=d.closest("[data-wjdl-bar]");g&&(g.hidden=!0)})});const e=document.getElementById("aliyun-edge-drawer"),t=document.getElementById("btn-aliyun-edge-close");if(!e||!t)return;const a=document.getElementById("edge-tab-btn-qw"),o=document.getElementById("edge-tab-btn-ali"),s=document.getElementById("edge-tab-btn-wj"),n=document.getElementById("edge-tab-pane-qw"),r=document.getElementById("edge-tab-pane-ali"),l=document.getElementById("edge-tab-pane-wj"),p=document.getElementById("rail-seg-qw"),h=document.getElementById("rail-seg-wj"),c=d=>{const m=d==="qw",g=d==="ali",u=d==="wj";e.setAttribute("data-active-tab",d),a==null||a.classList.toggle("is-active",m),a==null||a.setAttribute("aria-selected",String(m)),o==null||o.classList.toggle("is-active",g),o==null||o.setAttribute("aria-selected",String(g)),s==null||s.classList.toggle("is-active",u),s==null||s.setAttribute("aria-selected",String(u)),n==null||n.classList.toggle("is-active",m),r==null||r.classList.toggle("is-active",g),l==null||l.classList.toggle("is-active",u)};a==null||a.addEventListener("click",()=>c("qw")),o==null||o.addEventListener("click",()=>c("ali")),s==null||s.addEventListener("click",()=>c("wj")),p==null||p.addEventListener("mouseenter",()=>{e.getAttribute("data-active-tab")==="wj"&&c("qw")}),h==null||h.addEventListener("mouseenter",()=>c("wj")),e.addEventListener("mouseleave",()=>{document.activeElement instanceof HTMLElement&&e.contains(document.activeElement)&&document.activeElement.blur()});try{window.localStorage.removeItem("zhaocaimao_aliyun_drawer_dismissed_at")}catch{}t.addEventListener("click",d=>{d.preventDefault(),e.setAttribute("data-dismissed","1"),e.hidden=!0})}Eo();
