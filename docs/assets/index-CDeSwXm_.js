(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const c of s.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&o(c)}).observe(document,{childList:!0,subtree:!0});function a(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(i){if(i.ep)return;i.ep=!0;const s=a(i);fetch(i.href,s)}})();const gi=45e3,Mt=1500;function fi(e,t){const a=e==="guide"?"skills/guide":e==="coop"?"skills/coop":"skills";return t==="zh"?`/${a}/`:`/${t}/${a}/`}function vi(e){try{const t=document.referrer||"";if(t){const a=new URL(t),o=a.hostname.toLowerCase();if(o==="wuzihan1599.github.io"||o==="www.wuzihan1599.github.io"||o==="wumao.vip.cpolar.cn"||o==="www.wumao.vip.cpolar.cn"){const i=(a.pathname||"/").toLowerCase();return i==="/skills"||i.startsWith("./skills/")?"":i==="/skins"||i.startsWith("/skins/")||i==="/skin"||i==="/skin/"?"zhaocaimao-skins":"zhaocaimao-home"}if(o)return o.slice(0,32)}}catch{}try{const t=new URLSearchParams(e),a=(t.get("from")||t.get("src")||"").trim().toLowerCase();if(a==="client"||a==="app"||a==="desktop")return"zhaocaimao-client"}catch{}return""}function bi(e){try{const t=new URLSearchParams(e),a=(t.get("utm_source")||t.get("from")||"").trim();if(!a)return"";const o=(t.get("utm_campaign")||"").trim();return(o?`${a}/${o}`:a).replace(/[^A-Za-z0-9._:/-]/g,"").slice(0,36)}catch{return""}}function yi(e,t){const a={notifyContextChanged:()=>{}},o=window.location.hostname.toLowerCase();if(o!=="wuzihan1599.github.io"&&o!=="www.wuzihan1599.github.io")return a;const i=window.location.search||"",s=vi(i),c=bi(i),r=new Uint8Array(12);try{window.crypto.getRandomValues(r)}catch{for(let K=0;K<r.length;K+=1)r[K]=Math.floor(Math.random()*256)}const l=Array.from(r,K=>K.toString(16).padStart(2,"0")).join("");let m=e(),u=t(),p=0,k="",w=!1,P=!1,_=null;const B=()=>fi(m,t()||u),j=(K,x)=>{const J=x||B(),S={s:l,p:J};K==="leave"?S.a="leave":P||(P=!0,s&&(S.r=s),c&&(S.u=c));const L=JSON.stringify(S);try{if(K==="leave"&&navigator.sendBeacon){navigator.sendBeacon("/api/online",new Blob([L],{type:"text/plain;charset=UTF-8"}));return}fetch("/api/online",{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:L,keepalive:!0,credentials:"omit"}).catch(()=>{})}catch{}},E=(K=!1)=>{if(document.hidden)return;const x=B(),J=Date.now(),L=!!(k&&x!==k)?Mt:15e3;!K&&J-p<L||(p=J,k=x,w=!1,j("ping",x))},I=K=>{_!==null&&window.clearTimeout(_),_=window.setTimeout(()=>{_=null,E(!0)},K)};return I(900),window.setInterval(()=>{document.hidden||E(!0)},gi),document.addEventListener("visibilitychange",()=>{document.hidden||E(!1)}),window.addEventListener("pagehide",()=>{w||(w=!0,j("leave",k||B()))}),{notifyContextChanged(K,x){if(m=K,x&&(u=x),B()===k||!k)return;const S=Date.now();S-p>=Mt?E(!0):I(Mt-(S-p)+50)}}}const ki=[],pe={zh:{"cat-todo":["3D本命猫探头","关窗提醒 & 猫条","手账长图导出"],"cat-box-gp":["真3D漂移竞速","5赛道 & 道具赛","2-4猫联机/AI"],"cat-doudizhu":["3猫联机/AI","叫分炸弹春天","4猫房观战"],"cat-mahjong":["6大主流玩法","2-4猫自动补AI","听牌算番"],"cat-guandan":["108张2v2掼蛋","逢人配 & 进贡","竖列理牌"]},"zh-tw":{"cat-todo":["3D本命貓探頭","關窗提醒 & 貓條","手帳長圖匯出"],"cat-box-gp":["真3D甩尾競速","5賽道 & 道具賽","2-4貓連線/AI"],"cat-doudizhu":["3貓連線/AI","叫分炸彈春天","4貓房觀戰"],"cat-mahjong":["6大主流玩法","2-4貓自動補AI","聽牌算番"],"cat-guandan":["108張2v2摜蛋","逢人配 & 進貢","豎列理牌"]},en:{"cat-todo":["Live 3D Active Cat","Reminders & Treats","Poster & MD Export"],"cat-box-gp":["3D WebGL Drift","5 Tracks & Items","2–4 Cat / AI"],"cat-doudizhu":["3-Cat Co-op / AI","Bids & Rockets","4th Spectates"],"cat-mahjong":["6 Mahjong Modes","2–4 Cat AI Fill","Live Ting Hints"],"cat-guandan":["108-Card 2v2","Wildcards & Bombs","Column Hand"]},ja:{"cat-todo":["3D愛猫が覗く","閉じても通知&おやつ","手帳画像&MD出力"],"cat-box-gp":["3Dドリフト","5コース & アイテム","2〜4猫 / AI"],"cat-doudizhu":["3猫対戦 / AI","爆弾・ロケット","4匹目観戦"],"cat-mahjong":["6大主流ルール","2〜4猫AI補完","聴牌ヒント"],"cat-guandan":["108枚2v2摜蛋","ワイルド & 爆弾","縦列手札"]},ko:{"cat-todo":["실시간 3D 내 고양이","창 닫아도 알림&간식","포스터 & MD 출력"],"cat-box-gp":["3D 드리프트","5트랙 & 아이템전","2~4냥 / AI"],"cat-doudizhu":["3냥 협동 / AI","배팅 & 폭탄","4번째 관전"],"cat-mahjong":["6대 마작 모드","2~4냥 AI 채움","실시간 텐파이"],"cat-guandan":["108장 2v2 관단","와일드 & 폭탄","세로 패 정리"]},es:{"cat-todo":["Tu gato 3D en vivo","Avisos y premios","Póster y Markdown"],"cat-box-gp":["Drift WebGL 3D","5 pistas y objetos","2–4 gatos / IA"],"cat-doudizhu":["3 gatos / IA","Bombas y cohetes","4.º espectador"],"cat-mahjong":["6 modos Mahjong","2–4 gatos + IA","Pistas de Ting"],"cat-guandan":["108 cartas 2v2","Comodines y bombas","En columnas"]},pt:{"cat-todo":["Seu gato 3D ao vivo","Lembretes e petisco","Pôster e Markdown"],"cat-box-gp":["Drift WebGL 3D","5 pistas e itens","2–4 gatos / IA"],"cat-doudizhu":["3 gatos / IA","Bombas e foguetes","4.º espectador"],"cat-mahjong":["6 modos Mahjong","2–4 gatos + IA","Dicas de Ting"],"cat-guandan":["108 cartas 2v2","Curingas e bombas","Em colunas"]},ru:{"cat-todo":["Ваш 3D-кот сверху","Напоминания и корм","Постер и Markdown"],"cat-box-gp":["3D WebGL дрифт","5 трасс и бонусы","2–4 кота / ИИ"],"cat-doudizhu":["3 кота / ИИ","Бомбы и ракеты","4-й зритель"],"cat-mahjong":["6 режимов","2–4 кота + ИИ","Подсказки Тэмпай"],"cat-guandan":["108 карт 2v2","Джокеры и бомбы","Колонки карт"]},de:{"cat-todo":["Echte 3D-Katze live","Wecker & Leckerli","Poster & Markdown"],"cat-box-gp":["3D WebGL Drift","5 Strecken & Items","2–4 Katzen / KI"],"cat-doudizhu":["3-Katzen-Koop / KI","Bomben & Raketen","4. Zuschauer"],"cat-mahjong":["6 Mahjong-Modi","2–4 Katzen + KI","Live-Ting-Hilfe"],"cat-guandan":["108 Karten 2v2","Joker & Bomben","Spaltenhand"]},vi:{"cat-todo":["Mèo 3D của bạn","Nhắc lịch & thưởng","Xuất ảnh & MD"],"cat-box-gp":["Đua Drift 3D","5 đường đua & đạo cụ","2–4 mèo / AI"],"cat-doudizhu":["3 mèo / AI","Bom & Tên lửa","Mèo 4 xem"],"cat-mahjong":["6 chế độ Mạt chược","2–4 mèo + AI","Gợi ý Thính"],"cat-guandan":["108 lá 2v2","Wildcard & Bom","Xếp cột dọc"]},id:{"cat-todo":["Kucing 3D Aslimu","Pengingat & Camilan","Ekspor Poster & MD"],"cat-box-gp":["Drift WebGL 3D","5 Trek & Item","2–4 Kucing / AI"],"cat-doudizhu":["3 Kucing / AI","Bom & Roket","Penonton ke-4"],"cat-mahjong":["6 Mode Mahjong","2–4 Kucing + AI","Petunjuk Ting"],"cat-guandan":["108 Kartu 2v2","Wildcard & Bom","Susun Kolom"]},th:{"cat-todo":["แมว 3D ของคุณสดๆ","เตือนนัด & ขนมแมว","ส่งออกภาพ & MD"],"cat-box-gp":["ดริฟต์ 3D WebGL","5 สนาม & ไอเทม","2–4 แมว / AI"],"cat-doudizhu":["3 แมว / AI","ระเบิด & จรวด","ตัวที่ 4 ชมได้"],"cat-mahjong":["6 โหมดไพ่นกกระจอก","2–4 แมว + AI","ไกด์รอไพ่ Ting"],"cat-guandan":["108 ใบ 2v2","ไพ่ไวลด์ & ระเบิด","เรียงแนวตั้ง"]}};function wi(e,t){return(pe[t]||pe.en)[e]||pe.en[e]||null}const Ka={zh:{badgeSoon:"即将上线",codePill:"v5.2.8 预告",actionSupport:"v5.2.8 会支持",statsLabel:"下个版本支持",previewBtn:"玩法预览",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ 3D 竞速",modalBannerTitle:"⏳ 将在 本客户端 v5.2.8 正式支持",modalBannerBody:"该官方技能即将随新版本正式开放技能码与完整开源代码。",modalIntroTitle:"玩法亮点预览",skillTags:pe.zh},"zh-tw":{badgeSoon:"即將上線",codePill:"v5.2.8 預告",actionSupport:"v5.2.8 會支援",statsLabel:"下個版本支援",previewBtn:"玩法預覽",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ 3D 競速",modalBannerTitle:"⏳ 將在 本客户端 v5.2.8 正式支援",modalBannerBody:"此官方技能即將隨新版本正式開放技能碼與完整開源程式碼。",modalIntroTitle:"玩法亮點預覽",skillTags:pe["zh-tw"]},en:{badgeSoon:"Coming Soon",codePill:"v5.2.8 Preview",actionSupport:"Supported in v5.2.8",statsLabel:"Coming in v5.2.8",previewBtn:"Preview",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ 3D Racing",modalBannerTitle:"⏳ Supported in 本客户端 v5.2.8",modalBannerBody:"This official skill will unlock its install code and open-source repository with the upcoming release.",modalIntroTitle:"Feature Preview",skillTags:pe.en},ja:{badgeSoon:"近日公開",codePill:"v5.2.8 予告",actionSupport:"v5.2.8 で対応予定",statsLabel:"次期バージョン対応",previewBtn:"プレビュー",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ 3Dレース",modalBannerTitle:"⏳ 本客户端 v5.2.8 で正式対応予定",modalBannerBody:"この公式スキルは次期バージョンでスキルコードとソースコードを公開予定です。",modalIntroTitle:"遊び方プレビュー",skillTags:pe.ja},ko:{badgeSoon:"출시 예정",codePill:"v5.2.8 예고",actionSupport:"v5.2.8 지원 예정",statsLabel:"다음 버전 지원",previewBtn:"미리보기",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ 3D 레이싱",modalBannerTitle:"⏳ 本客户端 v5.2.8 정식 지원 예정",modalBannerBody:"이 공식 스킬은 다음 업데이트에서 스킬 코드와 오픈 소스가 공개됩니다.",modalIntroTitle:"게임플레이 미리보기",skillTags:pe.ko},es:{badgeSoon:"Próximamente",codePill:"Avance v5.2.8",actionSupport:"Llegará en v5.2.8",statsLabel:"Próxima versión",previewBtn:"Vista previa",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ Carreras 3D",modalBannerTitle:"⏳ Compatible en 本客户端 v5.2.8",modalBannerBody:"Esta habilidad oficial abrirá su código de instalación y código fuente en el próximo lanzamiento.",modalIntroTitle:"Vista previa",skillTags:pe.es},pt:{badgeSoon:"Em breve",codePill:"Prévia v5.2.8",actionSupport:"Suportado na v5.2.8",statsLabel:"Próxima versão",previewBtn:"Prévia",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ Corrida 3D",modalBannerTitle:"⏳ Suportado no 本客户端 v5.2.8",modalBannerBody:"Esta skill oficial abrirá seu código de instalação e código-fonte no próximo lançamento.",modalIntroTitle:"Prévia do jogo",skillTags:pe.pt},ru:{badgeSoon:"Скоро",codePill:"Анонс v5.2.8",actionSupport:"Выйдет в v5.2.8",statsLabel:"В следующей версии",previewBtn:"Обзор",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ 3D-гонки",modalBannerTitle:"⏳ Поддержка в 本客户端 v5.2.8",modalBannerBody:"Код установки и исходный код этого официального навыка откроются с выходом обновления.",modalIntroTitle:"Обзор режима",skillTags:pe.ru},de:{badgeSoon:"Demnächst",codePill:"v5.2.8 Vorschau",actionSupport:"Ab v5.2.8 unterstützt",statsLabel:"Nächste Version",previewBtn:"Vorschau",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ 3D-Rennen",modalBannerTitle:"⏳ Unterstützt ab 本客户端 v5.2.8",modalBannerBody:"Dieser offizielle Skill öffnet seinen Installationscode und Quellcode mit dem Release.",modalIntroTitle:"Funktionsvorschau",skillTags:pe.de},vi:{badgeSoon:"Sắp ra mắt",codePill:"Xem trước v5.2.8",actionSupport:"Sẽ hỗ trợ ở v5.2.8",statsLabel:"Hỗ trợ bản tới",previewBtn:"Xem trước",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ Đua xe 3D",modalBannerTitle:"⏳ Sẽ hỗ trợ chính thức ở 本客户端 v5.2.8",modalBannerBody:"Mã cài đặt và mã nguồn mở của kỹ năng chính thức này sẽ mở cùng bản phát hành.",modalIntroTitle:"Xem trước lối chơi",skillTags:pe.vi},id:{badgeSoon:"Segera hadir",codePill:"Pratinjau v5.2.8",actionSupport:"Didukung di v5.2.8",statsLabel:"Versi berikutnya",previewBtn:"Pratinjau",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ Balap 3D",modalBannerTitle:"⏳ Akan Didukung Resmi di 本客户端 v5.2.8",modalBannerBody:"Kode instalasi dan kode sumber terbuka skill resmi ini akan dibuka pada rilis berikutnya.",modalIntroTitle:"Pratinjau Fitur",skillTags:pe.id},th:{badgeSoon:"เร็วๆ นี้",codePill:"ตัวอย่าง v5.2.8",actionSupport:"รองรับใน v5.2.8",statsLabel:"รองรับเวอร์ชันหน้า",previewBtn:"ดูตัวอย่าง",stagePill:"⏳ v5.2.8",raceCapBadge:"🏎️ แข่งรถ 3D",modalBannerTitle:"⏳ จะรองรับอย่างเป็นทางการใน 本客户端 v5.2.8",modalBannerBody:"รหัสติดตั้งและซอร์สโค้ดของสกิลทางการนี้จะเปิดให้ใช้งานพร้อมการอัปเดตเวอร์ชันใหม่",modalIntroTitle:"ตัวอย่างฟีเจอร์",skillTags:pe.th}};function Ct(e){return Ka[e]||Ka.en}const G="ice-fishing",Si="./skills/previews/ice-fishing-dual.webp",Ci="./skills/previews/ice-fishing.webp",Ii="./skills/previews/polar-aquarium.webp",Ai="assets/brand-icon.png",ma="zhaocaimao_web_auth_token_v1",ha="zhaocaimao_ice_fishing_purchase_v1",ga="zhaocaimao_ice_fishing_stripe_v1",fa="zhaocaimao_ice_fishing_wechat_v1",ct="zhaocaimao_web_oauth_pending_v1",Ti="https://wuzihan1599.github.io/api/auth/opcpay/return",Ra="https://wuzihan1599.github.io/skills/#ice-fishing",jt=15e3,Pi=2500,Li="https://wuzihan1599.github.io/download/",It=/^cs_[A-Za-z0-9_-]{4,128}$/,mo=/^[A-Za-z0-9_-]{6,64}$/;function $i(e){return e!=="zh"&&e!=="zh-tw"}const Ee={id:G,code:"OFFICIAL-DLC",version:"1.0.0",apiVersion:3,minClientVersion:"5.2.8",author:"赵财猫值班 官方",license:"Official Expansion",official:!0,category:"companion",platforms:["windows","macos","linux","android"],permissions:["pet.stage","pet.meta","visit.coop","storage.local"],offlineOnly:!1,name:{"zh-CN":"极光冰屋冰钓","zh-TW":"極光冰屋冰釣","en-US":"Aurora Ice Fishing"},tagline:{"zh-CN":"3D 极光大冰屋单/双人冰钓、14 种极地物种（含小白鲸/胖虎鲸）、专属 3D 极光冰川鱼缸与好友免费同钓","zh-TW":"3D 極光大冰屋單/雙人冰釣、14 種極地物種（含小白鯨/胖虎鯨）、專屬 3D 極光冰川魚缸與好友免費同釣","en-US":"3D aurora igloo solo/co-op ice fishing, 14 polar species (incl. Beluga & Baby Orca), 3D polar glacier aquarium & free Friend's Pass co-op"},description:{"zh-CN":"赵财猫值班 官方付费扩展（¥1.00 一次性买断）：完整解锁 3D 极光大冰屋单/双人冰钓、14 种极地限定物种（含小白鲸与胖虎鲸）、2 款可切换冬日猫帽 + 霜华冰晶皇冠/鱼竿、专属 3D 极光冰川鱼缸，以及好友通行证（一人买两人免费同钓，好友联机过即永久获赠 2 款限定冬帽，钓出霜华冰晶皇冠与鱼竿也永久保留）。","zh-TW":"赵财猫值班 官方付費擴充（¥1.00 一次買斷 · 永久擁有）：完整解鎖 3D 極光大冰屋單/雙人冰釣、14 種極地限定物種（含小白鯨與胖虎鯨）、2 款可切換冬日貓帽 + 霜華冰晶皇冠/魚竿、專屬 3D 極光冰川魚缸，以及好友通行證（一人買兩人免費同釣，好友連線過即永久獲贈 2 款限定冬帽，釣出霜華冰晶皇冠與魚竿也永久保留）。","en-US":"Official 赵财猫值班 expansion ($0.99 One-time · Permanent unlock): 3D aurora igloo solo & dual-cat ice fishing, 14 polar species including Beluga Whale & Polar Baby Orca, 2 switchable winter hats + Frost Crystal Crown & Rod, dedicated 3D Polar Glacier Aquarium, and Friend's Pass (one owner, friends fish free, permanently keep both limited winter hats, and keep the Frost Crystal Crown & Rod forever if caught)."},privacyNote:{"zh-CN":"权益永久绑定至您的 赵财猫值班 账号，支付与核验均经官方服务端校验；客户端登录同一账号后自动加密安装，无需兑换码，绝不记录任何按键内容。","zh-TW":"權益永久綁定至您的 赵财猫值班 帳號，支付與核驗均經官方服務端校驗；客戶端登入同一帳號後自動加密安裝，無需兌換碼，絕不記錄任何按鍵內容。","en-US":"Entitlement is permanently bound to your 赵财猫值班 account and verified server-side. Sign in with the same account in 赵财猫值班 desktop to auto-install encrypted assets—no redeem code needed and zero keylogging."},sourceUrl:"",packFile:"",packSha256:"",packBytes:0};function gt(e){const t=e==="zh-tw",a=e==="zh"||t;return t?{isZh:!0,cardBadgeFrosted:"官方擴充 · ¥1.00 一次買斷",cardOwnedBadge:"✓ 已解鎖",cardTitle:"極光冰屋冰釣",cardPricePill:"¥1.00 一次買斷",cardOwnedPill:"✓ 已解鎖",cardAuthor:"by 赵财猫值班 官方",cardMetaShort:"帳號綁定",cardDownloadsTip:"已解鎖下載次數",cardTagline:"3D 極光大冰屋單/雙人冰釣、14 種極地物種（含小白鯨/胖虎鯨）、專屬 3D 極光冰川魚缸與好友免費同釣",cardTags:["官方出品","3D 場景","一人買兩人同釣"],cardCtaLocked:"❄️ ¥1.00 永久解鎖 / 查看詳情",cardCtaOwned:"🎉 已永久解鎖 · 查看詳情",cardBlScene:"🧊 3D 冰屋",cardBlCoop:"👥 好友同釣",cardSlideDual:"👥 雙貓",cardSlideSolo:"🧊 單人",cardSlideTank:"🐋 魚缸",posterBrand:"極光冰屋冰釣",posterLivePrice:"¥1.00 一次買斷",posterFoot:"14 種極地物種 · 3D 冰川魚缸 · 好友免費同釣",modalTitle:"❄️ 赵财猫值班 冰雪釣魚（極光冰屋冰釣）· ¥1.00 一次買斷",tabDual:"👥 雙貓連線冰釣",tabIgloo:"🧊 單人極光冰屋",tabAquarium:"🐋 3D 極光魚缸",capDual:"雙貓連線 3D 極光大冰屋：並肩/圍洞同釣稀有小白鯨與胖虎鯨，好友免費同釣並永久獲贈 2 款冬日限定貓帽。",capIgloo:"單人 3D 極光冰屋實景：支援 2 款冬日貓帽、霜晶皇冠與冰釣竿，自動帶入你正在養的貓咪。",capAquarium:"專屬 3D 極光冰川魚缸：極光穹頂、冰洞滑梯與 14 種極地生物 3D 暢游（含小白鯨、胖虎鯨）。",zoomImageBtn:"🔍 點擊放大檢視",prevImageLabel:"上一張預覽圖",nextImageLabel:"下一張預覽圖",closeLightboxLabel:"關閉大圖預覽",liveProductLoading:"正在載入官方商品與價格資訊…",liveProductFallbackName:"赵财猫值班冰雪釣魚",liveProductLifetimeTag:"一次買斷 · 永久擁有 · 好友免費同釣即永久送 2 款冬帽，皇冠/竿同留",liveProductUnavailable:"支付通道暫未開啟或正在維護中，請稍後再試。",featuresTitle:"核心玩法與完整權益",features:[{icon:"🐋",title:"14 種極地限定物種",desc:"涵蓋稀有的小白鯨、胖虎鯨（極地小虎鯨）、帝企鵝、小海豹、冰海獅、海獺、海天使、鸚鵡螺等，均可收入圖鑑並放養。"},{icon:"🧢",title:"2 款冬日貓帽 + 霜晶皇冠 / 冰釣竿",desc:"奶絨耳罩貝雷帽與極地毛絨雷鋒帽隨時切換，集齊極地圖鑑更可解鎖專屬霜晶皇冠與霜晶冰釣竿。"},{icon:"🧊",title:"專屬 3D 極光冰川魚缸",desc:"沉浸式極光冰川水景、冰洞瀑布滑梯與海底水晶球，2D/3D 自由切換觀賞你的極地海洋小夥伴。"},{icon:"🤝",title:"好友通行證 · 一人買兩人免費同釣",desc:"好友不僅免費進入冰屋同釣，連線過即永久獲贈 2 款限定冬帽（奶絨耳罩貝雷帽 + 極地毛絨雷鋒帽），釣出霜華冰晶皇冠與魚竿也永久保留！"}],complianceTitle:"透明數位軟體交付與售後說明",complianceItems:["商品性質：赵财猫值班 官方虛擬數位擴充內容（支援桌面端與 Android），非實物商品，無需快遞。","計費模式：¥1.00 一次買斷 · 永久擁有，絕無自動續費或隱藏訂閱扣款。","交付方式：支援微信支付或支付寶完成支付並經官方服務端核驗權益後，永久綁定至您登入的 赵财猫值班 帳號；於 Windows / macOS / Linux / Android 客戶端登入同一帳號即可自動同步與加密安裝（無需兌換碼）。","售後與協助：數位內容一經核驗綁定即時生效；如遇支付後未即時同步或安裝異常，請保留訂單資訊並聯繫官方信箱 meow@wuzihan1599.github.io 協助排查。"],accountSectionTitle:"第一步：登入 / 綁定 赵财猫值班 帳號",accountChecking:"正在核對登入狀態…",accountSignedInLabel:"已登入帳號",accountLogoutBtn:"登出",accountSignInHint:"可使用信箱驗證碼、GitHub 或 Google 登入（與 赵财猫值班 桌面端使用同一帳號即可自動同步已購權益）。",emailPlaceholder:"輸入信箱（如 name@example.com）",sendCodeBtn:"發送驗證碼",sendingCodeBtn:"發送中…",resendCooldownFmt:"{s}s 後重發",codePlaceholder:"輸入 6 位數字驗證碼",verifyBtn:"登入帳號",verifyingBtn:"登入中…",codeSentNotice:"驗證碼已寄出，請檢查收件匣或垃圾郵件資料夾（5 分鐘內有效）。",invalidEmailErr:"請輸入正確的信箱格式。",invalidCodeErr:"請輸入 6 位數字驗證碼。",accessChecking:"正在向官方服務端核驗帳號權益…",unlockedTitle:"已永久解鎖並綁定帳號",unlockedDescFmt:"🎉 已永久綁定至帳號 {email}！開啟 赵财猫值班 桌面端登入同一帳號即可自動加密安裝並開釣，無需任何兌換碼！",unlockedDownloadBtn:"前往下載 / 更新 赵财猫值班 桌面端 ↗",unlockedRecheckBtn:"重新核驗權益",stripePayBtnFmt:"",stripePayingBtn:"",stripeOpenedHint:"",stripeFallbackLink:"",stripeVerifyingHint:"正在向官方服務端核驗付款結果…",stripePaidSyncHint:"付款已確認，權益正在同步生效中，請稍候片刻再點一次核驗解鎖。",stripeCanceledHint:"付款已取消，可隨時重新點擊下方按鈕解鎖。",payBtnFmt:"💙 支付寶 {price}",payingBtn:"正在建立支付寶訂單…",wechatPayBtnFmt:"💚 微信支付 {price}",wechatPayingBtn:"正在產生微信二維碼…",wechatQrTitle:"💚 微信掃一掃 · 掃完自動解鎖",wechatQrHintFmt:"請使用微信掃描上方二維碼支付 {price}（剩餘有效時間 {t}）",wechatQrExpiredHint:"微信二維碼已過期，請點下方「重新整理二維碼」。",wechatQrRefreshBtn:"🔄 重新整理二維碼",wechatMobileJumpLink:"📱 手機端點此前往微信收銀頁 ↗",verifyPayBtn:"✅ 我已完成支付 · 核驗解鎖",verifyingPayBtn:"正在向服務端核驗…",payOpenedHint:"已為您開啟支付寶收銀台（新分頁）。請在支付寶完成付款後，切回本視窗點擊下方「✅ 我已完成支付 · 核驗解鎖」完成服務端權益核驗。",payFallbackLink:"沒有自動彈出？點此直接前往支付寶收銀台 ↗",orderStatusLabel:"訂單狀態",orderCheckedAtLabel:"核驗時間",orderCheckedAtPending:"等待支付回執確認",orderThrottleHintFmt:"訂單查詢需間隔 ≥15 秒（剩餘 {s} 秒），已同步向服務端核驗最新權益。",orderPaidSyncHint:"訂單已回報 PAID，權益正在同步生效中，請 15 秒後再點一次核驗解鎖。",orderNotYetPaidHint:"目前尚未偵測到已生效權益。若剛完成付款，請稍候數秒再次點擊核驗。",orderNoLocalIntentHint:"已向官方服務端核驗帳號權益，目前尚未解鎖。",newOrderLink:"訂單已過期？重新建立支付寶訂單",oauthOrDivider:"或使用快捷帳號登入",oauthGithubBtn:"GitHub 登入",oauthGoogleBtn:"Google 登入",oauthRedirecting:"正在前往授權登入…",oauthCompleting:"正在完成第三方授權登入…",oauthSuccessToast:"帳號登入成功！",oauthStateMismatchErr:"授權狀態校驗失敗，請重新發起登入。",oauthFailedErr:"第三方登入未完成，請重試或改用信箱驗證碼。",networkErr:"網路連線異常，請稍後重試。",statusMap:{PAID:"已支付 (PAID)",PENDING:"待支付 / 確認中 (PENDING)",REFUNDED:"已退款 (REFUNDED)",UNKNOWN:"狀態同步中 (UNKNOWN)"}}:a?{isZh:!0,cardBadgeFrosted:"官方扩展 · ¥1.00 一次性买断",cardOwnedBadge:"✓ 已解锁",cardTitle:"极光冰屋冰钓",cardPricePill:"¥1.00 一次性买断",cardOwnedPill:"✓ 已解锁",cardAuthor:"by 赵财猫值班 官方",cardMetaShort:"账号绑定",cardDownloadsTip:"已解锁下载次数",cardTagline:"3D 极光大冰屋单/双人冰钓、14 种极地物种（含小白鲸/胖虎鲸）、专属 3D 极光冰川鱼缸与好友免费同钓",cardTags:["官方出品","3D 场景","一人买两人同钓"],cardCtaLocked:"❄️ ¥1.00 永久解锁 / 查看详情",cardCtaOwned:"🎉 已永久解锁 · 查看详情",cardBlScene:"🧊 3D 冰屋",cardBlCoop:"👥 好友同钓",cardSlideDual:"👥 双猫",cardSlideSolo:"🧊 单人",cardSlideTank:"🐋 鱼缸",posterBrand:"极光冰屋冰钓",posterLivePrice:"¥1.00 一次性买断",posterFoot:"14 种极地物种 · 3D 冰川鱼缸 · 好友免费同钓",modalTitle:"❄️ 赵财猫值班 冰雪钓鱼（极光冰屋冰钓）· ¥1.00 一次性买断",tabDual:"👥 双猫联机冰钓",tabIgloo:"🧊 单人极光冰屋",tabAquarium:"🐋 3D 极光鱼缸",capDual:"双猫联机 3D 极光大冰屋：并肩/围洞同钓稀有小白鲸与胖虎鲸，好友免费同钓并永久获赠 2 款冬日限定猫帽。",capIgloo:"单人 3D 极光大冰屋实景：支持 2 款冬日猫帽、霜晶皇冠与霜晶冰钓竿，自动带入你当前正在养的猫咪。",capAquarium:"专属 3D 极光冰川鱼缸：极光穹顶、冰洞瀑布滑梯与 14 种极地物种 3D 畅游（含小白鲸、胖虎鲸）。",zoomImageBtn:"🔍 点击查看大图",prevImageLabel:"上一张预览图",nextImageLabel:"下一张预览图",closeLightboxLabel:"关闭大图预览",liveProductLoading:"正在同步官方商品与实时定价…",liveProductFallbackName:"赵财猫值班冰雪钓鱼",liveProductLifetimeTag:"一次性买断 · 单/双人冰钓 · 好友免费同钓即永久送 2 款冬帽，皇冠/竿同留",liveProductUnavailable:"官方支付通道暂未开启或正在维护，请稍后再试。",featuresTitle:"核心玩法与完整权益",features:[{icon:"🐋",title:"14 种极地限定物种",desc:"包含稀有小白鲸、胖虎鲸（极地小虎鲸）、帝企鹅、小海豹、冰海狮、海獭、海天使、海猪、鹦鹉螺等，全部支持图鉴收集与 3D 放养。"},{icon:"🧢",title:"2 款冬日猫帽 + 霜晶皇冠 / 冰钓竿",desc:"奶绒耳罩贝雷帽与极地毛绒雷锋帽一键切换，收集图鉴解锁专属霜晶皇冠与霜晶冰钓竿特效。"},{icon:"🧊",title:"专属 3D 极光冰川鱼缸",desc:"极光夜空、冰川海岸、冰洞滑梯与海底发光水晶球，2D/3D 自由视角欣赏你钓上来的极地萌宠。"},{icon:"🤝",title:"好友通行证 · 一人买两人免费同钓",desc:"好友不仅免费进入冰屋同钓，联机过即永久获赠 2 款限定冬帽（奶绒耳罩贝雷帽 + 极地毛绒雷锋帽），钓出霜华冰晶皇冠与鱼竿也永久保留！"}],complianceTitle:"透明数字软件交付与售后说明",complianceItems:["商品性质：赵财猫值班 官方虚拟数字扩展包（支持桌面端与 Android，纯软件数字内容，非实物，无快递发货）。","计费方式：¥1.00 一次性买断，永久有效，无订阅、无自动续费、无后续隐藏扣费。","交付方式：支持微信支付或支付宝支付并经官方服务端核验权益后，权益永久绑定至您当前登录的 赵财猫值班 账号；在 Windows / macOS / Linux / Android 客户端登录同一账号即可自动同步并加密安装，无需任何兑换码。","售后支持：数字内容核验绑定账号后即刻生效；如遇支付后权益未同步、账号绑定或客户端安装问题，请保留订单记录联系官方邮箱 meow@wuzihan1599.github.io 处理。"],accountSectionTitle:"第一步：登录 / 绑定 赵财猫值班 账号",accountChecking:"正在检查账号登录状态…",accountSignedInLabel:"当前账号",accountLogoutBtn:"退出登录",accountSignInHint:"支持邮箱验证码、GitHub 或 Google 登录（与 赵财猫值班 桌面端登录同一账号即可自动解锁同步）。",emailPlaceholder:"请输入常用邮箱（如 name@example.com）",sendCodeBtn:"发送验证码",sendingCodeBtn:"发送中…",resendCooldownFmt:"{s}s 后重发",codePlaceholder:"输入 6 位邮箱验证码",verifyBtn:"登录账号",verifyingBtn:"登录中…",codeSentNotice:"验证码已发送，请查收邮箱（含垃圾邮件箱，5 分钟内有效）。",invalidEmailErr:"请输入有效的邮箱地址。",invalidCodeErr:"请输入 6 位数字验证码。",accessChecking:"正在向官方服务端核验该账号权益…",unlockedTitle:"已永久解锁并绑定账号",unlockedDescFmt:"🎉 已永久绑定至账号 {email}！打开 赵财猫值班 桌面端登录同一账号即可自动加密安装并开钓，无需任何兑换码！",unlockedDownloadBtn:"去下载 / 更新 赵财猫值班 桌面端 ↗",unlockedRecheckBtn:"重新核验状态",stripePayBtnFmt:"",stripePayingBtn:"",stripeOpenedHint:"",stripeFallbackLink:"",stripeVerifyingHint:"正在向官方服务端核验支付结果…",stripePaidSyncHint:"支付已确认，权益正在同步中，请稍后再点击一次核验解锁。",stripeCanceledHint:"支付已取消，可随时重新发起。",payBtnFmt:"💙 支付宝 {price}",payingBtn:"正在拉起支付宝收银台…",wechatPayBtnFmt:"💚 微信支付 {price}",wechatPayingBtn:"正在生成微信二维码…",wechatQrTitle:"💚 微信扫一扫 · 扫完自动解锁",wechatQrHintFmt:"请使用微信扫描上方二维码支付 {price}（剩余有效时间 {t}）",wechatQrExpiredHint:"微信二维码已过期，请点击下方「刷新二维码」。",wechatQrRefreshBtn:"🔄 刷新二维码",wechatMobileJumpLink:"📱 手机端点此打开微信支付页 ↗",verifyPayBtn:"✅ 我已完成支付 · 核验解锁",verifyingPayBtn:"正在向服务端核验…",payOpenedHint:"已在新标签页打开支付宝收银台。完成支付后，请切回本窗口点击下方「✅ 我已完成支付 · 核验解锁」由服务端完成正式权益核验。",payFallbackLink:"浏览器拦截了弹窗？点此直接打开支付宝收银台 ↗",orderStatusLabel:"订单状态",orderCheckedAtLabel:"核验时间",orderCheckedAtPending:"等待支付宝回执确认",orderThrottleHintFmt:"支付宝订单查询需间隔 ≥15 秒（还需 {s} 秒），已实时向服务端核验最新权益。",orderPaidSyncHint:"订单已回报 PAID，权益正在同步中，请 15 秒后再次点击「核验解锁」。",orderNotYetPaidHint:"当前暂未检测到已生效权益。若刚完成支付，请稍候几秒后再次点击核验。",orderNoLocalIntentHint:"已向官方服务端核验账号权益，该账号暂未解锁。",newOrderLink:"订单已过期？重新创建支付订单",oauthOrDivider:"或使用快捷账号登录",oauthGithubBtn:"GitHub 登录",oauthGoogleBtn:"Google 登录",oauthRedirecting:"正在跳转授权登录…",oauthCompleting:"正在完成第三方授权登录…",oauthSuccessToast:"账号登录成功！",oauthStateMismatchErr:"授权状态校验失败，请重新发起登录。",oauthFailedErr:"第三方登录未完成，请重试或改用邮箱验证码。",networkErr:"网络请求失败，请检查网络连接后重试。",statusMap:{PAID:"已支付 (PAID)",PENDING:"待支付 / 确认中 (PENDING)",REFUNDED:"已退款 (REFUNDED)",UNKNOWN:"待确认 (UNKNOWN)"}}:{isZh:!1,cardBadgeFrosted:"Official DLC · $0.99",cardOwnedBadge:"✓ Unlocked",cardTitle:"Aurora Ice Fishing",cardPricePill:"$0.99",cardOwnedPill:"✓ Unlocked",cardAuthor:"by 赵财猫值班 Official",cardMetaShort:"Account-bound",cardDownloadsTip:"Unlocked & client install count",cardTagline:"3D aurora igloo solo/co-op ice fishing, 14 polar species (Beluga & Baby Orca), 3D polar glacier tank & free Friend's Pass",cardTags:["Official","3D Scene","Friend's Pass"],cardCtaLocked:"❄️ Unlock Now · $0.99",cardCtaOwned:"🎉 Permanently Unlocked · Details",cardBlScene:"🧊 3D Igloo",cardBlCoop:"👥 Friend's Pass",cardSlideDual:"👥 Co-op",cardSlideSolo:"🧊 Solo",cardSlideTank:"🐋 Tank",posterBrand:"Aurora Ice Fishing",posterLivePrice:"$0.99",posterFoot:"14 Polar Species · 3D Glacier Tank · Free Friend's Pass",modalTitle:"❄️ 赵财猫值班 Aurora Ice Fishing · $0.99",tabDual:"👥 2-Cat Co-op",tabIgloo:"🧊 Solo Igloo",tabAquarium:"🐋 3D Aquarium",capDual:"2-Cat Co-op 3D Aurora Igloo: fish side-by-side for Beluga & Baby Orca—invited friends fish free and permanently keep 2 winter hats.",capIgloo:"Solo 3D aurora igloo: 2 winter hats, Frost Crystal Crown & Rod, featuring your live customized cat.",capAquarium:"Dedicated 3D Polar Glacier Tank: aurora dome, ice-cave slide & all 14 polar creatures (incl. Beluga & Baby Orca).",zoomImageBtn:"🔍 Click to zoom",prevImageLabel:"Previous preview",nextImageLabel:"Next preview",closeLightboxLabel:"Close full preview",liveProductLoading:"Loading live official product & pricing…",liveProductFallbackName:"赵财猫值班 Ice Fishing",liveProductLifetimeTag:"One-time · Permanent · Friends fish free + keep 2 hats & Crown",liveProductUnavailable:"Checkout is temporarily unavailable. Please try again shortly.",featuresTitle:"What's Included",features:[{icon:"🐋",title:"14 Exclusive Polar Species",desc:"Catch & collect rare Beluga Whale, Polar Baby Orca, Emperor Penguin, Baby Harp Seal, Sea Lion, Sea Otter, Sea Angel, Nautilus & more."},{icon:"🧢",title:"2 Winter Hats + Frost Crystal Crown & Rod",desc:"Switch between Cream Fleece Earmuff Beret & Polar Plush Ushanka, and unlock the Frost Crystal Crown & Rod by completing the polar encyclopedia."},{icon:"🧊",title:"Dedicated 3D Polar Glacier Aquarium",desc:"Display all 14 caught polar creatures in a 3D aurora glacier tank complete with an ice waterfall slide and glowing snow globe."},{icon:"🤝",title:"Friend's Pass · One Owner, Two Cats Fish",desc:"Invited friends fish in your igloo for free—playing together permanently gifts them 2 limited winter hats (Cream Fleece Earmuff Beret + Polar Plush Ushanka), and catching the Frost Crystal Crown lets them keep the Frost Crystal Crown & Rod forever too!"}],complianceTitle:"Digital Software Delivery & Support Statement",complianceItems:["Digital Goods: Official encrypted software expansion for 赵财猫值班 (Windows / macOS / Linux / Android; no physical shipping).","One-Time Pricing: $0.99 USD (Card / Apple Pay via Stripe) or ¥1.00 CNY (WeChat Pay / Alipay) — one-time permanent unlock with zero recurring billing or auto-renewal.","Instant Account Delivery: Once payment is verified server-side, entitlement binds permanently to your 赵财猫值班 account. Sign in with the same account in 赵财猫值班 (Windows / macOS / Linux / Android) to sync & auto-install—no redeem code required.","Support: Digital entitlements activate immediately upon server verification. For billing or sync assistance, please keep your order reference and contact meow@wuzihan1599.github.io."],accountSectionTitle:"Step 1: Sign In to Your 赵财猫值班 Account",accountChecking:"Checking account session…",accountSignedInLabel:"Signed in as",accountLogoutBtn:"Sign Out",accountSignInHint:"Sign in with a 6-digit email code, GitHub, or Google (use the same account in 赵财猫值班 desktop to sync your unlock).",emailPlaceholder:"you@example.com",sendCodeBtn:"Send Code",sendingCodeBtn:"Sending…",resendCooldownFmt:"Resend in {s}s",codePlaceholder:"6-digit verification code",verifyBtn:"Sign In",verifyingBtn:"Signing in…",codeSentNotice:"Verification code sent! Please check your inbox (and spam folder). Valid for 5 minutes.",invalidEmailErr:"Please enter a valid email address.",invalidCodeErr:"Please enter the 6-digit verification code.",accessChecking:"Verifying entitlement with official server…",unlockedTitle:"Permanently Unlocked",unlockedDescFmt:"🎉 Permanently bound to {email}! Open 赵财猫值班 desktop and sign in with the same account to auto-install encrypted assets and fish—no redeem code needed!",unlockedDownloadBtn:"Download / Update 赵财猫值班 Desktop ↗",unlockedRecheckBtn:"Re-verify Access",stripePayBtnFmt:"💳 Unlock Now · {price} (Card / Apple Pay)",stripePayingBtn:"Opening Stripe Checkout…",stripeOpenedHint:`Stripe Checkout opened (Card / Apple Pay). After payment you'll be redirected back automatically, or click "✅ I've Paid · Verify & Unlock" below.`,stripeFallbackLink:"Popup blocked? Open Stripe Checkout directly ↗",stripeVerifyingHint:"Verifying Stripe payment with official server…",stripePaidSyncHint:"Stripe payment confirmed and entitlement is syncing. Please click Verify again in a few seconds.",stripeCanceledHint:"Stripe checkout was canceled. You can retry anytime below.",payBtnFmt:"💙 Alipay {price}",payingBtn:"Creating Alipay checkout…",wechatPayBtnFmt:"💚 WeChat Pay {price}",wechatPayingBtn:"Generating WeChat QR…",wechatQrTitle:"💚 Scan with WeChat · Auto-Unlocks",wechatQrHintFmt:"Scan the QR code in WeChat to pay {price} (expires in {t})",wechatQrExpiredHint:"WeChat QR code expired. Click Refresh QR below.",wechatQrRefreshBtn:"🔄 Refresh QR",wechatMobileJumpLink:"📱 Open WeChat pay page on mobile ↗",verifyPayBtn:"✅ I've Paid · Verify & Unlock",verifyingPayBtn:"Verifying with server…",payOpenedHint:`Alipay checkout opened in a new tab. After completing payment, return here and click "✅ I've Paid · Verify & Unlock" for server-side verification.`,payFallbackLink:"Popup blocked? Open Alipay checkout directly ↗",orderStatusLabel:"Order Status",orderCheckedAtLabel:"Checked At",orderCheckedAtPending:"Awaiting payment confirmation",orderThrottleHintFmt:"Order status polling is rate-limited to ≥15s ({s}s left). Checked live entitlement with server.",orderPaidSyncHint:"Order reported PAID and entitlement is syncing. Please click Verify again in 15 seconds.",orderNotYetPaidHint:"Entitlement is not active yet. If you just paid, wait a few seconds and click Verify again.",orderNoLocalIntentHint:"Verified with server: no active unlock found for this account yet.",newOrderLink:"Order expired? Create a new Alipay order",oauthOrDivider:"or continue with",oauthGithubBtn:"GitHub",oauthGoogleBtn:"Google",oauthRedirecting:"Redirecting to sign in…",oauthCompleting:"Completing OAuth sign-in…",oauthSuccessToast:"Signed in successfully!",oauthStateMismatchErr:"OAuth state mismatch. Please try signing in again.",oauthFailedErr:"OAuth sign-in did not complete. Please retry or use Email OTP.",networkErr:"Network error. Please try again.",statusMap:{PAID:"PAID",PENDING:"PENDING",REFUNDED:"REFUNDED",UNKNOWN:"UNKNOWN"}}}function y(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ae(e){if(typeof e!="string")return!1;const t=e.trim();if(!t.startsWith("https://"))return!1;try{return new URL(t).protocol==="https:"}catch{return!1}}function Ei(e,t){const a=Number(e),o=(t||"CNY").trim().toUpperCase(),i=Number.isFinite(a)&&a>0?a.toFixed(2):"1.00";return o==="CNY"||o==="RMB"?`¥${i}`:`${o} ${i}`}function Di(e){var i,s,c;if(!e)return"$0.99";if(typeof e.priceDisplay=="string"&&e.priceDisplay.trim())return e.priceDisplay.trim();if(typeof e.price_formatted=="string"&&e.price_formatted.trim())return e.price_formatted.trim();const t=(e.currency||"USD").trim().toUpperCase();let a=null;if(e.price!==void 0&&e.price!==null&&String(e.price).trim()!==""){const r=String(e.price).trim().replace(/^[¥$€£\s]+/,""),l=Number(r);Number.isFinite(l)&&l>0&&(a=l)}if(a===null){const r=(c=(s=(i=e.amountCents)!=null?i:e.unit_amount)!=null?s:e.amount_cents)!=null?c:e.price_cents;typeof r=="number"&&Number.isFinite(r)&&r>0&&(a=r/100)}const o=a!==null?a.toFixed(2):"0.99";return t==="USD"?`$${o}`:t==="CNY"||t==="RMB"?`¥${o}`:`${t} ${o}`}function ho(e){let t="";for(let a=0;a<e.length;a+=1)t+=String.fromCharCode(e[a]);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function xi(e){var a;const t=new Uint8Array(e);if(typeof window!="undefined"&&((a=window.crypto)!=null&&a.getRandomValues))window.crypto.getRandomValues(t);else for(let o=0;o<t.length;o+=1)t[o]=Math.floor(Math.random()*256);return ho(t)}async function Bi(e){const t=new TextEncoder().encode(e),a=await window.crypto.subtle.digest("SHA-256",t);return ho(new Uint8Array(a))}function _i(){var a;const e=new Uint8Array(10);if(typeof window!="undefined"&&((a=window.crypto)!=null&&a.getRandomValues))window.crypto.getRandomValues(e);else for(let o=0;o<e.length;o+=1)e[o]=Math.floor(Math.random()*256);return`web_ice_${Array.from(e,o=>o.toString(16).padStart(2,"0")).join("")}`}function At(){var e;try{const t=((e=window.localStorage.getItem(ma))==null?void 0:e.trim())||"";if(!t)return null;if(t.startsWith("{")){const a=JSON.parse(t);return typeof a.accessToken=="string"&&a.accessToken.trim()?{accessToken:a.accessToken.trim(),refreshToken:typeof a.refreshToken=="string"?a.refreshToken.trim():void 0,accountId:typeof a.accountId=="string"?a.accountId:void 0,email:typeof a.email=="string"?a.email:void 0,displayName:typeof a.displayName=="string"?a.displayName:void 0,primaryUid:typeof a.primaryUid=="string"?a.primaryUid:null}:null}return{accessToken:t}}catch{return null}}function dt(e){try{window.localStorage.setItem(ma,JSON.stringify(e))}catch{}}function ea(){try{window.localStorage.removeItem(ma)}catch{}}function vt(e){try{const t=window.localStorage.getItem(ha);if(!t)return null;const a=JSON.parse(t);return!a||a.accountId!==e||!a.action_id?null:{accountId:a.accountId,action_id:String(a.action_id),idempotency_key:typeof a.idempotency_key=="string"?a.idempotency_key:void 0,sku_id:typeof a.sku_id=="string"?a.sku_id:void 0,purchase_url:typeof a.purchase_url=="string"?a.purchase_url:void 0,expire_time:typeof a.expire_time=="string"?a.expire_time:null,createdAt:Number(a.createdAt)||Date.now(),lastOrderPollAt:Number(a.lastOrderPollAt)||0,lastOrderStatus:typeof a.lastOrderStatus=="string"?a.lastOrderStatus:null,lastCheckedAt:typeof a.lastCheckedAt=="string"?a.lastCheckedAt:null}}catch{return null}}function qt(e){try{window.localStorage.setItem(ha,JSON.stringify(e))}catch{}}function za(){try{window.localStorage.removeItem(ha)}catch{}}function Oa(e){try{const t=window.localStorage.getItem(ga);if(!t)return null;const a=JSON.parse(t);if(!a||a.accountId!==e||typeof a.sessionId!="string"||!It.test(a.sessionId))return null;const o=Number(a.createdAt)||Date.now();return Date.now()-o>1440*60*1e3?(go(),null):{accountId:a.accountId,sessionId:a.sessionId,checkoutUrl:typeof a.checkoutUrl=="string"?a.checkoutUrl:void 0,createdAt:o}}catch{return null}}function Ht(e){try{window.localStorage.setItem(ga,JSON.stringify(e))}catch{}}function go(){try{window.localStorage.removeItem(ga)}catch{}}function Ni(e){try{const t=window.localStorage.getItem(fa);if(!t)return null;const a=JSON.parse(t);if(!a||a.accountId!==e||typeof a.tradeOrderId!="string"||!mo.test(a.tradeOrderId))return null;const o=Number(a.createdAt)||Date.now();return Date.now()-o>1800*1e3?(yt(),null):{accountId:a.accountId,tradeOrderId:a.tradeOrderId,qrSrc:typeof a.qrSrc=="string"?a.qrSrc:void 0,payUrl:typeof a.payUrl=="string"?a.payUrl:void 0,expiresAt:Number(a.expiresAt)||o+300*1e3,createdAt:o}}catch{return null}}function Ki(e){try{window.localStorage.setItem(fa,JSON.stringify(e))}catch{}}function yt(){try{window.localStorage.removeItem(fa)}catch{}}function Wt(e){if(typeof e!="string")return!1;const t=e.trim();return t.startsWith("data:image/png;base64,")||Ae(t)}function Ua(e){const t=Math.max(0,Math.ceil(e/1e3)),a=Math.floor(t/60),o=t%60;return`${String(a).padStart(2,"0")}:${String(o).padStart(2,"0")}`}function Ri(e){const t=JSON.stringify(e);try{window.sessionStorage.setItem(ct,t)}catch{}try{window.localStorage.setItem(ct,t)}catch{}}function zi(){const e=t=>{try{const a=t.getItem(ct);if(!a)return null;const o=JSON.parse(a);if(!o||o.provider!=="github"&&o.provider!=="google"||typeof o.codeVerifier!="string"||!o.codeVerifier)return null;const i=Number(o.createdAt)||0;return i>0&&Date.now()-i>9e5?null:{provider:o.provider,codeVerifier:o.codeVerifier,state:typeof o.state=="string"?o.state:void 0,redirectUri:typeof o.redirectUri=="string"&&o.redirectUri?o.redirectUri:`https://wuzihan1599.github.io/api/auth/oauth/callback/${o.provider}`,reopenIceModal:!!o.reopenIceModal,createdAt:i||Date.now()}}catch{return null}};return e(window.sessionStorage)||e(window.localStorage)}function Oi(){try{window.sessionStorage.removeItem(ct)}catch{}try{window.localStorage.removeItem(ct)}catch{}}function fo(){try{const e=new URLSearchParams(window.location.search),t=(window.location.hash||"").replace(/^#/,"");let a=null;t.includes("?")?a=new URLSearchParams(t.slice(t.indexOf("?")+1)):(t.includes("stripe_session_id=")||t.includes("stripe_canceled="))&&(a=new URLSearchParams(t));const o=(e.get("stripe_session_id")||(a==null?void 0:a.get("stripe_session_id"))||"").trim(),i=It.test(o)?o:null,s=(e.get("stripe_canceled")||e.get("stripe_cancel")||(a==null?void 0:a.get("stripe_canceled"))||(a==null?void 0:a.get("stripe_cancel"))||"").trim().toLowerCase();return{sessionId:i,canceled:s==="1"||s==="true"}}catch{return{sessionId:null,canceled:!1}}}function Ui(){const e=fo();if(!e.sessionId&&!e.canceled)return e;try{const t=new URL(window.location.href);t.searchParams.delete("stripe_session_id"),t.searchParams.delete("stripe_canceled"),t.searchParams.delete("stripe_cancel");const a=(t.hash||"").replace(/^#/,"");if(a.includes("?")){const[o,i]=a.split("?",2),s=new URLSearchParams(i);s.delete("stripe_session_id"),s.delete("stripe_canceled"),s.delete("stripe_cancel");const c=s.toString();t.hash=o?`#${o}${c?`?${c}`:""}`:c?`#${c}`:"#ice-fishing"}else a.includes("stripe_session_id=")||a.includes("stripe_canceled=")?t.hash="#ice-fishing":t.hash||(t.hash="#ice-fishing");window.history.replaceState(null,"",`${t.pathname}${t.search}${t.hash}`)}catch{}return e}let Oe=null,Te=null;function Fi(){try{const e=(window.location.hash||"").replace(/^#/,"").trim();if(!e||!e.includes("kc_oauth_"))return{provider:null,code:null,state:null,error:null,hasAnyOAuthParam:!1};const t=e.startsWith("?")?e.slice(1):e,a=new URLSearchParams(t),o=(a.get("kc_oauth_provider")||"").trim().toLowerCase(),i=o==="github"||o==="google"?o:null,s=(a.get("kc_oauth_code")||"").trim()||null,c=(a.get("kc_oauth_state")||"").trim()||null,r=(a.get("kc_oauth_error")||"").trim()||null;return{provider:i,code:s,state:c,error:r,hasAnyOAuthParam:!!(o||s||c||r)}}catch{return{provider:null,code:null,state:null,error:null,hasAnyOAuthParam:!1}}}function Mi(e=""){try{const t=new URL(window.location.href);t.hash=e?e.startsWith("#")?e:`#${e}`:"",window.history.replaceState(null,"",`${t.pathname}${t.search}${t.hash}`)}catch{}}function Fa(e="zh"){const t=Fi();if(!t.hasAnyOAuthParam)return{hasCallback:!1,reopenIceModal:!1,promise:Promise.resolve(null)};const a=gt(e),o=zi();Oi();const i=!!(o!=null&&o.reopenIceModal);Mi(i?"#ice-fishing":"");const s=(async()=>{var r;if(t.error){const l=t.error||a.oauthFailedErr;return Te=l,{handled:!0,ok:!1,reopenIceModal:i,error:l}}if(!t.provider||!t.code)return Te=a.oauthFailedErr,{handled:!0,ok:!1,reopenIceModal:i,error:a.oauthFailedErr};if(o&&o.provider!==t.provider)return Te=a.oauthStateMismatchErr,{handled:!0,ok:!1,reopenIceModal:i,error:a.oauthStateMismatchErr};if(o!=null&&o.state&&t.state&&o.state!==t.state)return Te=a.oauthStateMismatchErr,{handled:!0,ok:!1,reopenIceModal:i,error:a.oauthStateMismatchErr};const c=`https://wuzihan1599.github.io/api/auth/oauth/callback/${t.provider}`;try{const l=await fetch("/api/auth/oauth/exchange",{method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify({provider:t.provider,code:t.code,codeVerifier:(o==null?void 0:o.codeVerifier)||"",redirectUri:c,deviceKind:"web",deviceLabel:"赵财猫值班 Skills Plaza"})}),m=await l.json().catch(()=>null);if(!l.ok||!(m!=null&&m.accessToken)||!m.account){const u=(m==null?void 0:m.message)||a.oauthFailedErr;return Te=u,{handled:!0,ok:!1,reopenIceModal:i,error:u}}return dt({accessToken:m.accessToken,refreshToken:m.refreshToken,accountId:m.account.accountId,email:m.account.email||void 0,displayName:m.account.displayName||void 0,primaryUid:(r=m.account.primaryUid)!=null?r:null}),Te=null,{handled:!0,ok:!0,reopenIceModal:i,account:m.account}}catch{return Te=a.networkErr,{handled:!0,ok:!1,reopenIceModal:i,error:a.networkErr}}})();return Oe=s.finally(()=>{Oe===s&&(Oe=null)}),{hasCallback:!0,reopenIceModal:i,promise:Oe}}function ji(e){return gt(e).oauthSuccessToast}function Vt(e){if(!e)return!1;const t=Date.parse(e);return Number.isFinite(t)?Date.now()>=t-6e4:!1}function Ge(e){return!!(e&&e.decision==="ALLOW"&&e.access_granted===!0)}let ta=!1,Ma=null;const aa=new Set;function de(e,t){const a=ta!==e||Ma!==t;ta=e,Ma=t,a&&aa.forEach(o=>o())}function qi(e){return aa.add(e),()=>aa.delete(e)}async function Hi(e){var t,a,o,i,s,c;if(!e.refreshToken)return null;try{const r=await fetch("/api/auth/refresh",{method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify({refreshToken:e.refreshToken})});if(!r.ok)return null;const l=await r.json().catch(()=>null);if(!(l!=null&&l.accessToken))return null;const m={accessToken:l.accessToken,refreshToken:l.refreshToken||e.refreshToken,accountId:((t=l.account)==null?void 0:t.accountId)||e.accountId,email:((a=l.account)==null?void 0:a.email)||e.email,displayName:((o=l.account)==null?void 0:o.displayName)||e.displayName,primaryUid:(c=(s=(i=l.account)==null?void 0:i.primaryUid)!=null?s:e.primaryUid)!=null?c:null};return dt(m),m}catch{return null}}async function ye(e,t={}){const a=At();if(!a)return{resp:new Response(null,{status:401}),session:null};const o=s=>{const c=new Headers(t.headers||{});return c.set("Authorization",`Bearer ${s}`),fetch(e,{...t,headers:c,cache:"no-store"})};let i=await o(a.accessToken);if(i.status===401&&a.refreshToken){const s=await Hi(a);return s?(i=await o(s.accessToken),{resp:i,session:s}):(ea(),{resp:i,session:null})}return i.status===401?(ea(),{resp:i,session:null}):{resp:i,session:a}}async function ja(){var t;if(!At()){de(!1,null);return}try{const{resp:a,session:o}=await ye("/api/auth/me");if(!a.ok||!o){de(!1,null);return}const i=await a.json().catch(()=>null),s=i==null?void 0:i.account;if(!s){de(!1,null);return}dt({...o,accountId:s.accountId,email:s.email||o.email,displayName:s.displayName||o.displayName,primaryUid:(t=s.primaryUid)!=null?t:null});const{resp:c}=await ye("/api/auth/opcpay/access");if(!c.ok)return;const r=await c.json().catch(()=>null),l=Ge(r);de(l,s.email||o.email||null)}catch{}}function qa(){try{const e=fo();if(e.sessionId||e.canceled)return!0;const a=(new URLSearchParams(window.location.search).get("skill")||"").trim().toLowerCase();if(a==="ice-fishing"||a==="ice_fishing"||a==="aurora-ice-fishing")return!0;const o=(window.location.hash||"").replace(/^#/,"").trim().toLowerCase(),i=o.includes("?")?o.slice(0,o.indexOf("?")):o;if(i==="ice-fishing"||i==="skill=ice-fishing"||i==="aurora-ice-fishing")return!0}catch{}return!1}function Wi(e){return e==="all"||e==="stage_v3"||e==="companion"}function vo(e){const t=e.trim().toLowerCase();return t?[G,"极光冰屋冰钓","冰雪钓鱼","极光冰钓","冰川鱼缸","小白鲸","胖虎鲸","好友免费同钓","官方扩展","aurora ice fishing","polar aquarium","beluga","orca","zhaocaimao"].join(" ").includes(t):!0}function bo(e){return e?["dual","igloo","aquarium"]:["igloo","dual","aquarium"]}function Ue(e,t){return e==="igloo"?{src:Ci,alt:t.tabIgloo,wide:!1,cardLabel:t.cardSlideSolo,modalTab:t.tabIgloo,modalCap:t.capIgloo}:e==="aquarium"?{src:Ii,alt:t.tabAquarium,wide:!0,cardLabel:t.cardSlideTank,modalTab:t.tabAquarium,modalCap:t.capAquarium}:{src:Si,alt:t.tabDual,wide:!1,cardLabel:t.cardSlideDual,modalTab:t.tabDual,modalCap:t.capDual}}function Vi(e,t="igloo"){const a=gt(e),o=Ue(t,a);return`
    <div class="mini-poster mini-poster-ice-fishing">
      <div class="mp-ice-frame">
        <img
          class="mp-ice-hero-img${o.wide?" is-wide":""}"
          data-ice-card-hero
          src="${o.src}"
          alt="${y(o.alt)}"
          width="780"
          height="660"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-ice-foot-card">
        <div class="mp-top mp-ice-top">
          <span class="mp-brand mp-ice-brand">
            <img src="${Ai}" alt="赵财猫值班" width="22" height="22" />
            <span>${y(a.posterBrand)}</span>
          </span>
          <span class="mp-ice-price-chip">${y(a.posterLivePrice)}</span>
        </div>
        <div class="mp-ice-foot-desc">${y(a.posterFoot)}</div>
      </div>
    </div>
  `}function Gi(e){var p;const t=gt(e.locale),a=ta,o=!!e.preferCoop,i=bo(o);let s=i[0];const c=e.locale==="zh"||e.locale==="zh-tw"||e.locale==="en"?t.cardDownloadsTip:e.downloadsTip,r=document.createElement("article");r.className=`skin-card is-ice-fishing-card${a?" is-ice-owned":""}`,r.dataset.iceFishingCard="1",r.dataset.iceCardVariant=o?"coop":"solo";const l=t.cardTags.map(k=>`<span class="card-tag is-ice-tag">${y(k)}</span>`).join(""),m=i.map(k=>{const w=Ue(k,t),P=k===s;return`<button type="button" class="badge badge-ice-tab${P?" active":""}" data-ice-card-slide="${k}" role="tab" aria-selected="${P}">${y(w.cardLabel)}</button>`}).join("");r.innerHTML=`
    <div class="card-stage is-ice-stage" data-open-ice-detail>
      <div class="card-badges-tl">
        <span class="badge badge-ice-frosted">${y(t.cardBadgeFrosted)}</span>
      </div>
      <div class="card-badges-tr">
        ${a?`<span class="badge badge-ice-owned">${y(t.cardOwnedBadge)}</span>`:'<span class="badge badge-ice-ver">v1.0</span>'}
      </div>
      <div class="stage-poster-wrap">${Vi(e.locale,s)}</div>
      <div class="card-badges-bl card-ice-slide-tabs" role="tablist" aria-label="${y(t.cardTitle)}">
        ${m}
      </div>
      <button
        type="button"
        class="like-btn card-stage-like-btn ${e.isLiked?"liked":""}"
        data-skill-like="${G}"
        title="${y(e.likeLabel)}"
        aria-pressed="${e.isLiked}"
      >
        ${e.heartSvgHtml}<span data-like-num>${e.likeCount.toLocaleString()}</span>
      </button>
    </div>

    <div class="card-body">
      <div class="card-title-row">
        <h3>${y(t.cardTitle)}</h3>
        <span class="card-code-pill ${a?"is-ice-owned-pill":"is-ice-price-pill"}">${y(a?t.cardOwnedPill:t.cardPricePill)}</span>
      </div>
      <div class="card-author-row">
        <span class="card-author-name" title="${y(t.cardAuthor)} · Windows / macOS / Linux / Android">${y(t.cardAuthor)}</span>
        <div class="card-stats">
          <span data-skill-dl="${G}" title="${y(c)}">${y(e.downloadsLabel)} ${e.downloadCount.toLocaleString()}</span>
          ${e.commentChipHtml}
        </div>
      </div>
      <p class="card-desc">${y(t.cardTagline)}</p>
      <div class="card-tags">${l}</div>
      <div class="card-actions">
        <button
          type="button"
          class="btn ${a?"btn-ice-owned":"btn-ice-primary"} btn-sm btn-pill"
          data-open-ice-detail
        >
          ${y(a?t.cardCtaOwned:t.cardCtaLocked)}
        </button>
      </div>
    </div>
  `,r.querySelectorAll("[data-ice-card-slide]").forEach(k=>{k.addEventListener("click",w=>{w.stopPropagation();const P=k.dataset.iceCardSlide,_=P==="igloo"?"igloo":P==="aquarium"?"aquarium":"dual";if(_===s)return;s=_;const B=Ue(s,t),j=r.querySelector("[data-ice-card-hero]");j&&(j.src=B.src,j.alt=B.alt,j.classList.toggle("is-wide",B.wide)),r.querySelectorAll("[data-ice-card-slide]").forEach(E=>{const I=E.dataset.iceCardSlide===s;E.classList.toggle("active",I),E.setAttribute("aria-selected",String(I))})})}),r.querySelectorAll("[data-open-ice-detail]").forEach(k=>{k.addEventListener("click",()=>e.onOpenDetail(!1,s,o))}),(p=r.querySelector("[data-open-comments]"))==null||p.addEventListener("click",k=>{k.stopPropagation(),e.onOpenDetail(!0,s,o)});const u=r.querySelector("[data-skill-like]");return u==null||u.addEventListener("click",k=>{k.stopPropagation(),e.onLike(u)}),r}function Ji(e){var _a;const t=gt(e.locale),a=$i(e.locale),o=Ui(),i=!!e.preferCoop,s=bo(i),c=e.locale==="zh"||e.locale==="zh-tw"||e.locale==="en"?t.cardDownloadsTip:e.downloadsTip;let r=!1,l=e.initialGallery||s[0],m=null,u=!1,p=null,k=!0,w=!!Oe,P=null,_=!1,B=null,j={emailOtp:!0,github:!0,google:!0},E=null,I="",K="",x=!1,J=!1,S=0,L=null,A=!1,O=!1,ee=!1,q=!1,Y=null,Q=null,U=null,Ce=null,C=!1,z=o.sessionId,h=o.canceled?{kind:"info",text:t.stripeCanceledHint}:null,D=null,M=0,V=null,ae=null,oe=null;function we(){oe&&(window.removeEventListener("keydown",oe),oe=null),ae&&(ae.remove(),ae=null)}function xe(d){const g=(s.indexOf(l)+d+s.length)%s.length,f=s[g];f&&f!==l&&(l=f,Ut(),ae&&ft())}function ft(){if(!ae)return;const d=Ue(l,t),b=ae.querySelector("[data-ice-lb-img]"),g=ae.querySelector("[data-ice-lb-title]"),f=ae.querySelector("[data-ice-lb-cap]");b&&(b.src=d.src,b.alt=d.alt),g&&(g.textContent=d.modalTab),f&&(f.textContent=d.modalCap)}function Nt(){var b,g,f;we();const d=document.createElement("div");d.className="ice-lightbox-backdrop",d.setAttribute("role","dialog"),d.setAttribute("aria-modal","true"),d.innerHTML=`
      <div class="ice-lightbox-shell">
        <div class="ice-lightbox-top">
          <strong class="ice-lightbox-title" data-ice-lb-title></strong>
          <button type="button" class="ice-lightbox-close" data-ice-lb-close aria-label="${y(t.closeLightboxLabel)}">×</button>
        </div>
        <div class="ice-lightbox-stage">
          <button type="button" class="ice-gal-nav is-prev" data-ice-lb-prev aria-label="${y(t.prevImageLabel)}">‹</button>
          <img class="ice-lightbox-img" data-ice-lb-img src="" alt="" />
          <button type="button" class="ice-gal-nav is-next" data-ice-lb-next aria-label="${y(t.nextImageLabel)}">›</button>
        </div>
        <p class="ice-lightbox-caption" data-ice-lb-cap></p>
      </div>
    `,d.addEventListener("click",v=>{v.target===d&&we()}),(b=d.querySelector("[data-ice-lb-close]"))==null||b.addEventListener("click",()=>we()),(g=d.querySelector("[data-ice-lb-prev]"))==null||g.addEventListener("click",()=>xe(-1)),(f=d.querySelector("[data-ice-lb-next]"))==null||f.addEventListener("click",()=>xe(1)),oe=v=>{v.key==="Escape"?(v.stopPropagation(),we()):v.key==="ArrowLeft"?(v.preventDefault(),xe(-1)):v.key==="ArrowRight"&&(v.preventDefault(),xe(1))},window.addEventListener("keydown",oe),document.body.appendChild(d),ae=d,ft()}e.titleEl.textContent=t.modalTitle;const Jo=window.setInterval(()=>{if(r)return;const d=Date.now();S>d||M>d||U?Ot():S>0&&S<=d?(S=0,Ot()):M>0&&M<=d&&(M=0,Ot())},500);function Be(){Ce!==null&&(window.clearInterval(Ce),Ce=null),C=!1}function Yo(d){Be(),!(!d||r)&&(Ce=window.setInterval(()=>{if(r||!p||!U||U.tradeOrderId!==d){Be();return}if(Date.now()>U.expiresAt+3e4){Be();return}if(C)return;C=!0;const b=new URLSearchParams({trade_order_id:d});ye(`/api/auth/xunhupay/order-status?${b.toString()}`).then(async({resp:g})=>{var v;if(r||!g.ok)return;const f=await g.json().catch(()=>null);if(!(r||!f)&&(f.paid===!0||f.unlocked===!0||(f.status||"").toUpperCase()==="OD")){Be(),yt(),U=null;const T=await _e();!r&&Ge(T)&&((v=e.onToast)==null||v.call(e,t.unlockedTitle))}}).catch(()=>{}).finally(()=>{C=!1})},Pi))}function Sa(){var b,g;const d=(g=(b=m==null?void 0:m.wechat)==null?void 0:b.priceDisplay)==null?void 0:g.trim();return d||Rt()}function Kt(){var d;return m?((d=m.wechat)==null?void 0:d.enabled)===!0:!0}function Rt(){var b;const d=(b=m==null?void 0:m.charging_options)==null?void 0:b[0];return Ei(d==null?void 0:d.price,d==null?void 0:d.currency)}function Ca(){return Di(m==null?void 0:m.stripe)}function Zo(){const d=Rt();return a?Ca():d}function Qo(){return((m==null?void 0:m.product_name)||"").trim()||t.liveProductFallbackName}function zt(){return m?!(m.configured===!1||m.provider_configured===!1||m.capabilities&&m.capabilities.purchase_entry===!1):!0}function Ia(){return a?!m||!m.stripe?!0:!(m.stripe.configured===!1||m.stripe.enabled===!1||m.stripe.available===!1):!1}function Xo(){return a?Ia()||Kt()||zt():Kt()||zt()}function ei(d){const b=(d||"UNKNOWN").trim().toUpperCase();return t.statusMap[b]||b}function ti(d){if(!d||!d.trim())return t.orderCheckedAtPending;const b=Date.parse(d);if(!Number.isFinite(b))return d;try{return new Date(b).toLocaleString(t.isZh?"zh-CN":"en-US",{hour12:!1})}catch{return d}}function Aa(){const d=Ue(l,t),b=s.map(f=>{const v=Ue(f,t),T=f===l;return`
          <button type="button" class="ice-gal-tab ${T?"active":""}" data-ice-gal="${f}" role="tab" aria-selected="${T}">
            ${y(v.modalTab)}
          </button>`}).join(""),g=s.map(f=>{const v=Ue(f,t);return`
          <button type="button" class="ice-thumb ${f===l?"active":""}" data-ice-gal="${f}" aria-label="${y(v.modalTab)}">
            <img src="${v.src}" alt="" />
            <span>${y(v.modalTab)}</span>
          </button>`}).join("");return`
      <div class="ice-gallery">
        <div class="ice-gallery-head">
          <div class="ice-gallery-tabs" role="tablist">
            ${b}
          </div>
          <button type="button" class="ice-gal-zoom-btn" data-ice-open-lightbox>
            ${y(t.zoomImageBtn)}
          </button>
        </div>
        <div class="ice-gallery-hero ${d.wide?"is-wide":"is-square"}" data-ice-hero-stage>
          <button type="button" class="ice-gal-nav is-prev" data-ice-gal-step="-1" aria-label="${y(t.prevImageLabel)}">‹</button>
          <img src="${d.src}" alt="${y(d.alt)}" data-ice-open-lightbox />
          <button type="button" class="ice-gal-nav is-next" data-ice-gal-step="1" aria-label="${y(t.nextImageLabel)}">›</button>
        </div>
        <div class="ice-gallery-foot">
          <p class="ice-gallery-caption">${y(d.modalCap)}</p>
          <div class="ice-gallery-thumbs">
            ${g}
          </div>
        </div>
      </div>
    `}function Ta(){if(!m&&!u)return`
        <div class="ice-product-strip">
          <span class="ice-product-name">${y(t.liveProductFallbackName)}</span>
          <span class="ice-product-meta">${y(t.liveProductLoading)}</span>
        </div>
      `;const d=Zo(),b=Qo(),g=Xo();return`
      <div class="ice-product-strip ${g?"":"is-warn"}">
        <div class="ice-product-main">
          <strong class="ice-product-name">❄️ ${y(b)}</strong>
          <span class="ice-product-price">${y(d)}</span>
        </div>
        <div class="ice-product-sub">
          <span>${y(g?t.liveProductLifetimeTag:t.liveProductUnavailable)}</span>
        </div>
      </div>
    `}function ai(){const d=j.github,b=j.google;if(!d&&!b)return"";const g=E!==null||J;return`
      <div class="ice-oauth-divider"><span>${y(t.oauthOrDivider)}</span></div>
      <div class="ice-oauth-row">
        ${d?`<button type="button" class="btn ice-oauth-btn ice-oauth-btn-github btn-sm btn-pill" data-ice-oauth="github" ${g?"disabled":""}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.26 5.67.42.36.79 1.07.79 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg><span>${y(E==="github"?t.oauthRedirecting:t.oauthGithubBtn)}</span>
              </button>`:""}
        ${b?`<button type="button" class="btn ice-oauth-btn ice-oauth-btn-google btn-sm btn-pill" data-ice-oauth="google" ${g?"disabled":""}>
                <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA4335" d="M12 10.2v3.9h5.45c-.24 1.25-.96 2.31-2.04 3.02l3.3 2.56c1.92-1.77 3.03-4.38 3.03-7.47 0-.72-.06-1.41-.18-2.01H12Z"/><path fill="#34A853" d="M12 22c2.75 0 5.06-.91 6.75-2.47l-3.3-2.56c-.91.61-2.08.98-3.45.98-2.65 0-4.9-1.79-5.7-4.2H2.89v2.64A10 10 0 0 0 12 22Z"/><path fill="#4A90E2" d="M6.3 13.75A5.97 5.97 0 0 1 6 12c0-.61.11-1.2.3-1.75V7.61H2.89A10 10 0 0 0 2 12c0 1.61.39 3.13 1.09 4.39l3.21-2.64Z"/><path fill="#FBBC05" d="M12 6.05c1.5 0 2.84.52 3.9 1.53l2.92-2.92C17.05 3.02 14.74 2 12 2A10 10 0 0 0 2.89 7.61l3.41 2.64c.8-2.41 3.05-4.2 5.7-4.2Z"/></svg><span>${y(E==="google"?t.oauthRedirecting:t.oauthGoogleBtn)}</span>
              </button>`:""}
      </div>
    `}function Pa(){if(k||w)return`
        <div class="ice-checkout-card">
          <div class="ice-checkout-head"><h4>${y(t.accountSectionTitle)}</h4></div>
          <div class="ice-inline-note">${y(w?t.oauthCompleting:t.accountChecking)}</div>
        </div>
      `;if(!p){const Z=Math.max(0,Math.ceil((S-Date.now())/1e3)),te=x?t.sendingCodeBtn:Z>0?t.resendCooldownFmt.replace("{s}",String(Z)):t.sendCodeBtn;return`
        <div class="ice-checkout-card">
          <div class="ice-checkout-head">
            <h4>${y(t.accountSectionTitle)}</h4>
          </div>
          <p class="ice-signin-hint">${y(t.accountSignInHint)}</p>
          <div class="ice-auth-form">
            <div class="ice-input-row">
              <input
                type="email"
                class="ice-input"
                id="ice-auth-email"
                autocomplete="email"
                placeholder="${y(t.emailPlaceholder)}"
                value="${y(I)}"
              />
              <button
                type="button"
                class="btn btn-secondary btn-sm btn-pill ice-send-code-btn"
                id="ice-btn-send-code"
                ${x||Z>0?"disabled":""}
              >${y(te)}</button>
            </div>
            <div class="ice-input-row">
              <input
                type="text"
                inputmode="numeric"
                maxlength="6"
                autocomplete="one-time-code"
                class="ice-input ice-code-input"
                id="ice-auth-code"
                placeholder="${y(t.codePlaceholder)}"
                value="${y(K)}"
              />
              <button
                type="button"
                class="btn btn-ice-primary btn-sm btn-pill ice-verify-code-btn"
                id="ice-btn-verify-code"
                ${J?"disabled":""}
              >${y(J?t.verifyingBtn:t.verifyBtn)}</button>
            </div>
          </div>
          ${ai()}
          ${L?`<div class="ice-feedback is-${L.kind}">${y(L.text)}</div>`:""}
        </div>
      `}const d=p.email||p.displayName||p.accountId,b=Ge(P),g=Rt(),f=Sa(),v=Ca(),T=zt(),H=Kt(),$=Ia(),ne=vt(p.accountId),ve=!!(ne&&Vt(ne.expire_time)),be=Math.max(0,Math.ceil((M-Date.now())/1e3));let se="";if(_&&!P)se=`<div class="ice-inline-note">${y(t.accessChecking)}</div>`;else if(b)se=`
        <div class="ice-unlocked-banner">
          <div class="ice-unlocked-title">✅ ${y(t.unlockedTitle)}</div>
          <p class="ice-unlocked-desc">${y(t.unlockedDescFmt.replace("{email}",d))}</p>
          <div class="ice-unlocked-actions">
            <a class="btn btn-ice-owned btn-pill" href="${Li}" target="_blank" rel="noopener noreferrer">
              ${y(t.unlockedDownloadBtn)}
            </a>
            <button type="button" class="btn btn-ghost btn-sm btn-pill" id="ice-btn-recheck" ${_?"disabled":""}>
              ${y(t.unlockedRecheckBtn)}
            </button>
          </div>
        </div>
      `;else{const Z=D?`
          <div class="ice-order-status-box">
            <div><span>${y(t.orderStatusLabel)}：</span><strong>${y(ei(D.status))}</strong></div>
            <div><span>${y(t.orderCheckedAtLabel)}：</span><strong>${y(ti(D.checkedAt))}</strong></div>
          </div>
        `:"",te=a&&Q&&Ae(Q)?`
            <a class="ice-fallback-pay-link" href="${y(Q)}" target="_blank" rel="noopener noreferrer">
              ${y(t.stripeFallbackLink)}
            </a>
          `:"",W=Y&&Ae(Y)?`
            <a class="ice-fallback-pay-link" href="${y(Y)}" target="_blank" rel="noopener noreferrer">
              ${y(t.payFallbackLink)}
            </a>
          `:"",Ie=ve?`<button type="button" class="ice-text-link-btn" id="ice-btn-new-order">${y(t.newOrderLink)}</button>`:"",Ne=A||O||ee,Se=U&&Wt(U.qrSrc)?(()=>{const Xe=U.expiresAt-Date.now(),et=Xe<=0,mi=et?t.wechatQrExpiredHint:t.wechatQrHintFmt.replace("{price}",f).replace("{t}",Ua(Xe)),hi=Ae(U.payUrl)?`<a class="ice-fallback-pay-link" href="${y(U.payUrl)}" target="_blank" rel="noopener noreferrer">${y(t.wechatMobileJumpLink)}</a>`:"";return`
                <div class="ice-wechat-qr-box${et?" is-expired":""}">
                  <div class="ice-wechat-qr-title">${y(t.wechatQrTitle)}</div>
                  <div class="ice-wechat-qr-frame">
                    <img class="ice-wechat-qr-img" src="${y(U.qrSrc)}" alt="WeChat Pay QR" width="176" height="176" />
                  </div>
                  <div class="ice-wechat-qr-hint" id="ice-wechat-qr-hint">${y(mi)}</div>
                  <div class="ice-wechat-qr-actions">
                    <button type="button" class="ice-text-link-btn" id="ice-btn-refresh-wechat" ${O?"disabled":""}>${y(t.wechatQrRefreshBtn)}</button>
                    ${hi}
                  </div>
                </div>
              `})():"";se=`
        <div class="ice-pay-actions">
          ${a?`
          <button
            type="button"
            class="btn btn-stripe btn-pill"
            id="ice-btn-pay-stripe"
            ${Ne||!$?"disabled":""}
          >
            ${y(ee?t.stripePayingBtn:t.stripePayBtnFmt.replace("{price}",v))}
          </button>
          <div class="ice-pay-dual-row">
            ${H?`<button
                    type="button"
                    class="btn btn-wechat-secondary btn-pill"
                    id="ice-btn-pay-wechat"
                    ${Ne?"disabled":""}
                  >
                    ${y(O?t.wechatPayingBtn:t.wechatPayBtnFmt.replace("{price}",f))}
                  </button>`:""}
            <button
              type="button"
              class="btn btn-alipay-secondary btn-pill"
              id="ice-btn-pay"
              ${Ne||!T?"disabled":""}
            >
              ${y(A?t.payingBtn:t.payBtnFmt.replace("{price}",g))}
            </button>
          </div>
        `:H?`
            <div class="ice-pay-dual-row">
              <button
                type="button"
                class="btn btn-wechat btn-pill"
                id="ice-btn-pay-wechat"
                ${Ne?"disabled":""}
              >
                ${y(O?t.wechatPayingBtn:t.wechatPayBtnFmt.replace("{price}",f))}
              </button>
              <button
                type="button"
                class="btn btn-alipay btn-pill"
                id="ice-btn-pay"
                ${Ne||!T?"disabled":""}
              >
                ${y(A?t.payingBtn:t.payBtnFmt.replace("{price}",g))}
              </button>
            </div>
          `:`
            <button
              type="button"
              class="btn btn-alipay btn-pill"
              id="ice-btn-pay"
              ${Ne||!T?"disabled":""}
            >
              ${y(A?t.payingBtn:t.payBtnFmt.replace("{price}",g))}
            </button>
          `}
          ${Se}
          <button
            type="button"
            class="btn btn-verify-pay btn-pill"
            id="ice-btn-verify-pay"
            ${q?"disabled":""}
          >
            ${y(q?t.verifyingPayBtn:t.verifyPayBtn)}
          </button>
        </div>
        ${te}
        ${W}
        ${Z}
        ${be>0?`<div class="ice-throttle-note" id="ice-throttle-note">${y(t.orderThrottleHintFmt.replace("{s}",String(be)))}</div>`:""}
        ${h?`<div class="ice-feedback is-${h.kind}">${y(h.text)}</div>`:""}
        ${B?`<div class="ice-feedback is-error">${y(B)}</div>`:""}
        ${Ie}
      `}return`
      <div class="ice-checkout-card">
        <div class="ice-account-bar">
          <div class="ice-account-info">
            <span class="ice-account-dot" aria-hidden="true"></span>
            <span class="ice-account-lbl">${y(t.accountSignedInLabel)}：</span>
            <strong class="ice-account-email">${y(d)}</strong>
            ${p.primaryUid?`<span class="ice-uid-chip">${y(p.primaryUid)}</span>`:""}
          </div>
          <button type="button" class="btn btn-ghost btn-sm btn-pill" id="ice-btn-logout">${y(t.accountLogoutBtn)}</button>
        </div>
        ${se}
      </div>
    `}function Ot(){const d=e.bodyEl.querySelector("#ice-btn-send-code");if(d&&!x){const f=Math.max(0,Math.ceil((S-Date.now())/1e3));d.disabled=f>0,d.textContent=f>0?t.resendCooldownFmt.replace("{s}",String(f)):t.sendCodeBtn}const b=e.bodyEl.querySelector("#ice-throttle-note");if(b){const f=Math.max(0,Math.ceil((M-Date.now())/1e3));f>0?b.textContent=t.orderThrottleHintFmt.replace("{s}",String(f)):b.remove()}const g=e.bodyEl.querySelector("#ice-wechat-qr-hint");if(g&&U){const f=U.expiresAt-Date.now();g.textContent=f<=0?t.wechatQrExpiredHint:t.wechatQrHintFmt.replace("{price}",Sa()).replace("{t}",Ua(f))}}function R(){const d=e.bodyEl.querySelector("#ice-checkout-slot");if(!d)return;const b=e.bodyEl.querySelector("#ice-auth-email");b&&(I=b.value);const g=e.bodyEl.querySelector("#ice-auth-code");g&&(K=g.value),d.innerHTML=Pa(),xa()}function oi(){const d=e.bodyEl.querySelector("#ice-product-slot");d&&(d.innerHTML=Ta())}function Ut(){const d=e.bodyEl.querySelector("#ice-gallery-slot");d&&(d.innerHTML=Aa(),d.querySelectorAll("[data-ice-gal]").forEach(b=>{b.addEventListener("click",()=>{const g=b.dataset.iceGal,f=g==="igloo"?"igloo":g==="aquarium"?"aquarium":"dual";f!==l&&(l=f,Ut())})}),d.querySelectorAll("[data-ice-gal-step]").forEach(b=>{b.addEventListener("click",g=>{g.stopPropagation(),xe(Number(b.dataset.iceGalStep)||1)})}),d.querySelectorAll("[data-ice-open-lightbox]").forEach(b=>{b.addEventListener("click",()=>Nt())}))}async function ii(){try{const d=await fetch("/api/auth/opcpay/product",{cache:"no-store"}),b=await d.json().catch(()=>null);if(r)return;d.ok&&b?(m=b,u=!1):u=!0}catch{r||(u=!0)}r||(oi(),R())}async function ni(){try{const d=await fetch("/api/auth/health",{cache:"no-store"}),b=await d.json().catch(()=>null);if(r||!d.ok||!(b!=null&&b.providers))return;j={emailOtp:b.providers.emailOtp!==!1,github:!!b.providers.github,google:!!b.providers.google},p||R()}catch{}}async function _e(){if(!p)return null;_=!0,B=null,R();try{const{resp:d,session:b}=await ye("/api/auth/opcpay/access");if(r)return null;if(d.status===401||!b)return p=null,P=null,de(!1,null),R(),null;const g=await d.json().catch(()=>null);if(!d.ok||!g)return B=(g==null?void 0:g.message)||t.networkErr,null;P=g;const f=Ge(g);return de(f,p.email||null),f&&(Be(),za(),go(),yt(),Y=null,Q=null,U=null,z=null,D=null,h=null),g}catch{return r||(B=t.networkErr),null}finally{r||(_=!1,R())}}async function La(d){var b;if(!p||!It.test(d))return!1;q=!0,B=null,h={kind:"info",text:t.stripeVerifyingHint},R();try{const{resp:g,session:f}=await ye("/api/auth/stripe/verify-session",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sessionId:d,session_id:d})});if(r)return!1;if(g.status===401||!f)return p=null,de(!1,null),R(),!1;const v=await g.json().catch(()=>null),T=await _e();return r||!p?!1:Ge(T)?((b=e.onToast)==null||b.call(e,t.unlockedTitle),!0):((v==null?void 0:v.paid)===!0||(v==null?void 0:v.unlocked)===!0||((v==null?void 0:v.status)||"").toUpperCase()==="PAID"||((v==null?void 0:v.payment_status)||(v==null?void 0:v.paymentStatus)||"").toLowerCase()==="paid"?h={kind:"warn",text:t.stripePaidSyncHint}:!g.ok&&(v!=null&&v.message)?h={kind:"error",text:v.message}:h={kind:"info",text:t.orderNotYetPaidHint},!1)}catch{return r||(h={kind:"error",text:t.networkErr}),!1}finally{r||(q=!1,R())}}async function si(){var b,g;if(Oe){w=!0,R();try{await Oe}catch{}if(r)return;w=!1}if(Te&&(L={kind:"error",text:Te},Te=null),!At()){p=null,k=!1,de(!1,null),R();return}k=!0,R();try{const{resp:f,session:v}=await ye("/api/auth/me");if(r)return;if(!f.ok||!v){p=null,k=!1,de(!1,null),R();return}const T=await f.json().catch(()=>null);if(!(T!=null&&T.account)){p=null,k=!1,R();return}p=T.account,dt({...v,accountId:p.accountId,email:p.email||v.email,displayName:p.displayName||v.displayName,primaryUid:(b=p.primaryUid)!=null?b:null});const H=vt(p.accountId);if(H&&(H.purchase_url&&!Vt(H.expire_time)&&(Y=H.purchase_url),H.lastOrderStatus&&(D={status:H.lastOrderStatus,checkedAt:(g=H.lastCheckedAt)!=null?g:null}),H.lastOrderPollAt)){const ne=H.lastOrderPollAt+jt;ne>Date.now()&&(M=ne)}const $=Oa(p.accountId);if($!=null&&$.checkoutUrl&&Ae($.checkoutUrl)&&(Q=$.checkoutUrl),k=!1,R(),z){const ne=z;z=null,Ht({accountId:p.accountId,sessionId:ne,checkoutUrl:Q||void 0,createdAt:Date.now()}),await La(ne)}else await _e()}catch{r||(p=null,k=!1,R())}}async function ri(d){if(!(E||J)){E=d,L=null,R();try{const b=xi(48),g=await Bi(b),f=window.location.origin+window.location.pathname,v=await fetch("/api/auth/oauth/desktop/init",{method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify({provider:d,codeChallenge:g,mode:"web",webReturnUrl:f})}),T=await v.json().catch(()=>null);if(r)return;const H=(T==null?void 0:T.authorizeUrl)||(T==null?void 0:T.authorize_url)||(T==null?void 0:T.authUrl)||(T==null?void 0:T.auth_url)||(T==null?void 0:T.url)||"";if(!v.ok||!Ae(H)){L={kind:"error",text:(T==null?void 0:T.message)||t.oauthFailedErr};return}const $=(T==null?void 0:T.redirectUri)||(T==null?void 0:T.redirect_uri)||`https://wuzihan1599.github.io/api/auth/oauth/callback/${d}`;Ri({provider:d,codeVerifier:b,state:typeof(T==null?void 0:T.state)=="string"&&T.state?T.state:void 0,redirectUri:$,reopenIceModal:!0,createdAt:Date.now()}),window.location.assign(H)}catch{r||(L={kind:"error",text:t.networkErr})}finally{r||(E=null,R())}}}async function $a(){var b,g;const d=e.bodyEl.querySelector("#ice-auth-email");if(I=((d==null?void 0:d.value)||I).trim().toLowerCase(),!I||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(I)){L={kind:"error",text:t.invalidEmailErr},R();return}x=!0,L=null,R();try{const f=await fetch("/api/auth/email/send-code",{method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify({email:I})}),v=await f.json().catch(()=>null);if(r)return;if(!f.ok||!(v!=null&&v.ok))f.status===429&&Number(v==null?void 0:v.retryAfter)>0&&(S=Date.now()+Number(v==null?void 0:v.retryAfter)*1e3),L={kind:"error",text:(v==null?void 0:v.message)||t.networkErr};else{const T=Math.max(15,Number(v.cooldownSec)||60);S=Date.now()+T*1e3,L={kind:"ok",text:t.codeSentNotice},(b=e.onToast)==null||b.call(e,t.codeSentNotice)}}catch{r||(L={kind:"error",text:t.networkErr})}finally{r||(x=!1,R(),(g=e.bodyEl.querySelector("#ice-auth-code"))==null||g.focus())}}async function Ea(){var g;const d=e.bodyEl.querySelector("#ice-auth-email"),b=e.bodyEl.querySelector("#ice-auth-code");if(I=((d==null?void 0:d.value)||I).trim().toLowerCase(),K=((b==null?void 0:b.value)||K).trim(),!I||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(I)){L={kind:"error",text:t.invalidEmailErr},R();return}if(!/^\d{6}$/.test(K)){L={kind:"error",text:t.invalidCodeErr},R();return}J=!0,L=null,R();try{const f=await fetch("/api/auth/email/verify",{method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify({email:I,code:K,deviceKind:"web",deviceLabel:"赵财猫值班 Skills Plaza"})}),v=await f.json().catch(()=>null);if(r)return;if(!f.ok||!(v!=null&&v.accessToken)||!v.account){L={kind:"error",text:(v==null?void 0:v.message)||t.networkErr};return}if(dt({accessToken:v.accessToken,refreshToken:v.refreshToken,accountId:v.account.accountId,email:v.account.email||I,displayName:v.account.displayName||void 0,primaryUid:(g=v.account.primaryUid)!=null?g:null}),p=v.account,K="",L=null,h=null,R(),z){const T=z;z=null,Ht({accountId:p.accountId,sessionId:T,createdAt:Date.now()}),await La(T)}else await _e()}catch{r||(L={kind:"error",text:t.networkErr})}finally{r||(J=!1,R())}}async function li(){const d=At();d!=null&&d.refreshToken&&fetch("/api/auth/logout",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${d.accessToken}`},body:JSON.stringify({refreshToken:d.refreshToken})}).catch(()=>{}),ea(),Be(),p=null,P=null,B=null,Y=null,Q=null,U=null,D=null,h=null,de(!1,null),R()}async function Da(d=!1){if(!(!p||O||A||ee)){O=!0,h=null,B=null,R();try{const{resp:b,session:g}=await ye("/api/auth/xunhupay/purchase",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({forceNew:d})});if(r)return;if(b.status===401||!g){p=null,de(!1,null),R();return}const f=await b.json().catch(()=>null);if((f==null?void 0:f.alreadyOwned)===!0||(f==null?void 0:f.unlocked)===!0){await _e();return}const v=Wt(f==null?void 0:f.qrDataUrl)?f.qrDataUrl:Wt(f==null?void 0:f.urlQrcode)?f.urlQrcode:"",T=((f==null?void 0:f.tradeOrderId)||"").trim(),H=Ae(f==null?void 0:f.payUrl)?f.payUrl:"";if(!b.ok||!(f!=null&&f.ok)||!T||!v&&!H){h={kind:"error",text:(f==null?void 0:f.message)||t.networkErr};return}const $=Date.now()+Math.max(60,Number(f.expiresInSec)||300)*1e3;U={tradeOrderId:T,qrSrc:v,payUrl:H,expiresAt:$},Ki({accountId:p.accountId,tradeOrderId:T,qrSrc:v,payUrl:H,expiresAt:$,createdAt:Date.now()}),Yo(T)}catch{r||(h={kind:"error",text:t.networkErr})}finally{r||(O=!1,R())}}}async function ci(){if(!(!a||!p||ee||A)){ee=!0,h=null,B=null,R();try{const{resp:d,session:b}=await ye("/api/auth/stripe/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({returnUrl:Ra,return_url:Ra})});if(r)return;if(d.status===401||!b){p=null,de(!1,null),R();return}const g=await d.json().catch(()=>null);if((g==null?void 0:g.unlocked)===!0||(g==null?void 0:g.alreadyOwned)===!0||(g==null?void 0:g.already_unlocked)===!0||(g==null?void 0:g.alreadyUnlocked)===!0){await _e();return}const f=(g==null?void 0:g.checkoutUrl)||(g==null?void 0:g.checkout_url)||(g==null?void 0:g.url)||"",v=((g==null?void 0:g.sessionId)||(g==null?void 0:g.session_id)||"").trim();if(!d.ok||!Ae(f)){h={kind:"error",text:(g==null?void 0:g.message)||t.networkErr};return}It.test(v)&&Ht({accountId:p.accountId,sessionId:v,checkoutUrl:f,createdAt:Date.now()}),Q=f,h={kind:"info",text:t.stripeOpenedHint},R(),window.location.assign(f)}catch{r||(h={kind:"error",text:t.networkErr})}finally{r||(ee=!1,R())}}}async function Ft(d=!1){var b,g,f,v,T,H;if(!(!p||A)){A=!0,h=null,B=null,R();try{let $=d?null:vt(p.accountId);$&&Vt($.expire_time)&&($=null);const ne=($==null?void 0:$.action_id)||_i(),ve=((g=(b=m==null?void 0:m.charging_options)==null?void 0:b[0])==null?void 0:g.sku_id)||($==null?void 0:$.sku_id),be={accountId:p.accountId,action_id:ne,idempotency_key:$==null?void 0:$.idempotency_key,sku_id:ve,purchase_url:$==null?void 0:$.purchase_url,expire_time:(f=$==null?void 0:$.expire_time)!=null?f:null,createdAt:($==null?void 0:$.createdAt)||Date.now(),lastOrderPollAt:($==null?void 0:$.lastOrderPollAt)||0,lastOrderStatus:(v=$==null?void 0:$.lastOrderStatus)!=null?v:null,lastCheckedAt:(T=$==null?void 0:$.lastCheckedAt)!=null?T:null};qt(be);const se={action_id:ne,callback_url:Ti};ve&&(se.sku_id=ve);const{resp:Z,session:te}=await ye("/api/auth/opcpay/purchase",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(se)});if(r)return;if(Z.status===401||!te){p=null,de(!1,null),R();return}const W=await Z.json().catch(()=>null);if(Z.status===409&&(W==null?void 0:W.error)==="PURCHASE_ACTION_FAILED"&&!d){za(),A=!1,await Ft(!0);return}const Ie=Ae(W==null?void 0:W.purchase_url)?W.purchase_url:Ae(W==null?void 0:W.purchase_qr_code)?W.purchase_qr_code:"";if(!Z.ok||!(W!=null&&W.ok)||!Ie){h={kind:"error",text:(W==null?void 0:W.message)||t.networkErr};return}qt({...be,action_id:W.action_id||ne,idempotency_key:W.idempotency_key||be.idempotency_key,sku_id:W.sku_id||be.sku_id,purchase_url:Ie,expire_time:(H=W.expire_time)!=null?H:null}),Y=Ie,window.open(Ie,"_blank","noopener,noreferrer"),h={kind:"info",text:t.payOpenedHint}}catch{r||(h={kind:"error",text:t.networkErr})}finally{r||(A=!1,R())}}}async function di(){var d,b;if(!(!p||q)){q=!0,h=null,B=null,R();try{const g=Ni(p.accountId),f=(U==null?void 0:U.tradeOrderId)||(g==null?void 0:g.tradeOrderId)||"";if(f&&mo.test(f)){const se=new URLSearchParams({trade_order_id:f}),{resp:Z,session:te}=await ye(`/api/auth/xunhupay/order-status?${se.toString()}`);if(r)return;if(Z.status===401||!te){p=null,de(!1,null),R();return}const W=await Z.json().catch(()=>null);Z.ok&&W&&(W.paid===!0||W.unlocked===!0||(W.status||"").toUpperCase()==="OD")&&(Be(),yt(),U=null)}const v=Oa(p.accountId);let T=!1,H=null;if(v!=null&&v.sessionId){const{resp:se,session:Z}=await ye("/api/auth/stripe/verify-session",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sessionId:v.sessionId,session_id:v.sessionId})});if(r)return;if(se.status===401||!Z){p=null,de(!1,null),R();return}const te=await se.json().catch(()=>null);se.ok&&te?T=te.paid===!0||te.unlocked===!0||(te.status||"").toUpperCase()==="PAID"||(te.payment_status||te.paymentStatus||"").toLowerCase()==="paid":te!=null&&te.message&&(H=te.message)}const $=vt(p.accountId);let ne=(d=$==null?void 0:$.lastOrderStatus)!=null?d:null,ve=null;if($!=null&&$.idempotency_key){const se=Date.now(),Z=se-($.lastOrderPollAt||0),te=Math.max(M-se,jt-Z);if($.lastOrderPollAt&&te>0)M=se+te,ve=t.orderThrottleHintFmt.replace("{s}",String(Math.ceil(te/1e3)));else{const W=new URLSearchParams({idempotency_key:$.idempotency_key}),{resp:Ie,session:Ne}=await ye(`/api/auth/opcpay/order-status?${W.toString()}`);if(r)return;if(Ie.status===401||!Ne){p=null,de(!1,null),R();return}const Se=await Ie.json().catch(()=>null);if(Ie.ok&&(Se!=null&&Se.ok)){const Na=Math.max(jt,(Number(Se.poll_after_sec)||15)*1e3),Xe=Date.now();M=Xe+Na,ne=(Se.status||"UNKNOWN").toUpperCase();const et=typeof Se.checked_at=="string"&&Se.checked_at.trim()?Se.checked_at:null;D={status:ne,checkedAt:et,cached:!!Se.cached},qt({...$,lastOrderPollAt:Xe,lastOrderStatus:ne,lastCheckedAt:et})}}}const be=await _e();if(r||!p)return;if(Ge(be)){(b=e.onToast)==null||b.call(e,t.unlockedTitle);return}T?h={kind:"warn",text:t.stripePaidSyncHint}:ne==="PAID"?h={kind:"warn",text:t.orderPaidSyncHint}:ve?h={kind:"info",text:ve}:H?h={kind:"error",text:H}:$!=null&&$.idempotency_key||v!=null&&v.sessionId?h={kind:"info",text:t.orderNotYetPaidHint}:h={kind:"info",text:t.orderNoLocalIntentHint}}catch{r||(h={kind:"error",text:t.networkErr})}finally{r||(q=!1,R())}}}function xa(){var g,f,v,T,H,$,ne,ve,be,se;const d=e.bodyEl.querySelector("#ice-auth-email"),b=e.bodyEl.querySelector("#ice-auth-code");d==null||d.addEventListener("input",()=>{I=d.value}),b==null||b.addEventListener("input",()=>{K=b.value.replace(/\D+/g,"").slice(0,6),b.value!==K&&(b.value=K)}),d==null||d.addEventListener("keydown",Z=>{Z.key==="Enter"&&(Z.preventDefault(),$a())}),b==null||b.addEventListener("keydown",Z=>{Z.key==="Enter"&&(Z.preventDefault(),Ea())}),(g=e.bodyEl.querySelector("#ice-btn-send-code"))==null||g.addEventListener("click",()=>{$a()}),(f=e.bodyEl.querySelector("#ice-btn-verify-code"))==null||f.addEventListener("click",()=>{Ea()}),e.bodyEl.querySelectorAll("[data-ice-oauth]").forEach(Z=>{Z.addEventListener("click",()=>{const te=Z.dataset.iceOauth==="google"?"google":"github";ri(te)})}),(v=e.bodyEl.querySelector("#ice-btn-logout"))==null||v.addEventListener("click",()=>{li()}),(T=e.bodyEl.querySelector("#ice-btn-pay-stripe"))==null||T.addEventListener("click",()=>{ci()}),(H=e.bodyEl.querySelector("#ice-btn-pay-wechat"))==null||H.addEventListener("click",()=>{Da(!1)}),($=e.bodyEl.querySelector("#ice-btn-refresh-wechat"))==null||$.addEventListener("click",()=>{Da(!0)}),(ne=e.bodyEl.querySelector("#ice-btn-pay"))==null||ne.addEventListener("click",()=>{Ft(!1)}),(ve=e.bodyEl.querySelector("#ice-btn-verify-pay"))==null||ve.addEventListener("click",()=>{di()}),(be=e.bodyEl.querySelector("#ice-btn-recheck"))==null||be.addEventListener("click",()=>{_e()}),(se=e.bodyEl.querySelector("#ice-btn-new-order"))==null||se.addEventListener("click",()=>{Ft(!0)})}const pi=t.features.map(d=>`
        <li class="ice-feature-item">
          <span class="ice-feature-ico" aria-hidden="true">${d.icon}</span>
          <div class="ice-feature-copy">
            <strong>${y(d.title)}</strong>
            <span>${y(d.desc)}</span>
          </div>
        </li>
      `).join(""),ui=t.complianceItems.map(d=>`<li>${y(d)}</li>`).join("");e.bodyEl.innerHTML=`
    <div class="ice-modal-layout">
      <div class="ice-modal-showcase">
        <div id="ice-gallery-slot">${Aa()}</div>
      </div>

      <div class="ice-modal-lower">
        <div class="ice-modal-left">
          <div class="audit-block ice-features-block">
            <h4>✨ ${y(t.featuresTitle)}</h4>
            <ul class="ice-feature-list">${pi}</ul>
          </div>

          <div class="audit-block ice-compliance-block">
            <h4>🛡️ ${y(t.complianceTitle)}</h4>
            <ul class="ice-compliance-list">${ui}</ul>
          </div>
        </div>

        <div class="ice-modal-right">
          <div class="detail-meta-bar ice-meta-bar">
            <span><strong>${y(t.cardAuthor)}</strong> · v1.0 · Windows / macOS / Linux / Android</span>
            <div class="detail-meta-stats">
              <span title="${y(c)}">${y(e.downloadsLabel)} <strong data-skill-dl-num="${G}">${e.downloadCount.toLocaleString()}</strong></span>
              <button
                type="button"
                class="like-btn modal-like-btn ${e.isLiked?"liked":""}"
                id="ice-modal-like-btn"
                data-skill-like="${G}"
                title="${y(e.likeLabel)}"
                aria-pressed="${e.isLiked}"
              >
                ${e.heartSvgHtml}<span>${y(e.likeLabel)}</span><span data-like-num>${e.likeCount.toLocaleString()}</span>
              </button>
            </div>
          </div>

          <div id="ice-product-slot">${Ta()}</div>
          <div id="ice-checkout-slot">${Pa()}</div>
        </div>
      </div>
    </div>
    <div id="ice-modal-comments-host"></div>
  `,Ut(),xa(),(_a=e.bodyEl.querySelector("#ice-modal-like-btn"))==null||_a.addEventListener("click",d=>{e.onLike(d.currentTarget)});const Ba=e.bodyEl.querySelector("#ice-modal-comments-host");return Ba&&e.onMountComments&&(V=e.onMountComments(Ba,!!e.focusComments)),ii(),ni(),si(),()=>{r=!0,Be(),window.clearInterval(Jo),we(),V==null||V(),V=null}}const Ha="zhaocaimao_plaza_voter_v1",Gt="zhaocaimao_comment_author_nick",nt={skin:{},accessory:{},skill:{}};let yo=0;function N(e){return String(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Tt={zh:{chipTitle:"查看或发表评论",title:"💬 玩家评论",countFmt:"{n} 条",policy:"文明交流 · 禁外链与广告",nickPlaceholder:"昵称（选填，默认匿名铲屎官）",contentPlaceholder:"聊聊使用体验或搭配灵感…",postBtn:"发送",loading:"正在加载评论…",empty:"还没有评论，来留下一句体验吧~",pendingBadge:"⏳ 待复核 · 仅自己可见",reply:"↩ 回复",replyToFmt:"回复 @{author}",replyPlaceholderFmt:"回复 {author}…",replyBtn:"回复",replyTagFmt:"回复 @{author}",expandRepliesFmt:"展开其余 {n} 条回复",collapseReplies:"收起回复",report:"⚑ 举报",reported:"⚑ 已举报",reportTitle:"举报不当评论",reportReasonLabel:"选择举报原因：",reasonPorn:"色情低俗",reasonPolitics:"涉政敏感",reasonViolence:"暴力辱骂",reasonSpam:"广告引流",cancel:"取消",reportFail:"举报提交失败",netErr:"网络请求失败，请稍后重试",loadFail:"评论加载失败，请稍后重试",emptyErr:"请输入评论内容",postFail:"发送失败",justNow:"刚刚",minsAgo:"{n} 分钟前",hoursAgo:"{n} 小时前",daysAgo:"{n} 天前",defaultAvatarChar:"猫"},en:{chipTitle:"View or post comments",title:"💬 Comments",countFmt:"{n}",policy:"Be respectful · No external links or spam",nickPlaceholder:"Nickname (optional)",contentPlaceholder:"Share your thoughts or styling ideas…",postBtn:"Post",loading:"Loading comments…",empty:"No comments yet. Be the first to share!",pendingBadge:"⏳ Pending review · Visible only to you",reply:"↩ Reply",replyToFmt:"Replying to @{author}",replyPlaceholderFmt:"Reply to {author}…",replyBtn:"Reply",replyTagFmt:"Reply @{author}",expandRepliesFmt:"Show {n} more replies",collapseReplies:"Hide replies",report:"⚑ Report",reported:"⚑ Reported",reportTitle:"Report comment",reportReasonLabel:"Report reason:",reasonPorn:"NSFW",reasonPolitics:"Politics",reasonViolence:"Abuse",reasonSpam:"Spam",cancel:"Cancel",reportFail:"Failed to submit report",netErr:"Network error, please try again later",loadFail:"Failed to load comments",emptyErr:"Please enter a comment",postFail:"Failed to post",justNow:"just now",minsAgo:"{n}m ago",hoursAgo:"{n}h ago",daysAgo:"{n}d ago",defaultAvatarChar:"C"},"zh-tw":{chipTitle:"查看或發表留言",title:"💬 玩家留言",countFmt:"{n} 則",policy:"友善交流 · 禁止外連與廣告",nickPlaceholder:"暱稱（選填，預設匿名鏟屎官）",contentPlaceholder:"聊聊使用心得或搭配靈感…",postBtn:"發送",loading:"正在載入留言…",empty:"還沒有留言，快來搶頭香吧～",pendingBadge:"⏳ 待審核 · 僅自己可見",reply:"↩ 回覆",replyToFmt:"回覆 @{author}",replyPlaceholderFmt:"回覆 {author}…",replyBtn:"回覆",replyTagFmt:"回覆 @{author}",expandRepliesFmt:"展開其餘 {n} 則回覆",collapseReplies:"收起回覆",report:"⚑ 檢舉",reported:"⚑ 已檢舉",reportTitle:"檢舉不當留言",reportReasonLabel:"選擇檢舉原因：",reasonPorn:"色情低俗",reasonPolitics:"涉政敏感",reasonViolence:"暴力辱罵",reasonSpam:"廣告引流",cancel:"取消",reportFail:"檢舉送出失敗",netErr:"網路異常，請稍後再試",loadFail:"留言載入失敗，請稍後再試",emptyErr:"請輸入留言內容",postFail:"發送失敗",justNow:"剛剛",minsAgo:"{n} 分鐘前",hoursAgo:"{n} 小時前",daysAgo:"{n} 天前",defaultAvatarChar:"貓"},ja:{chipTitle:"コメントを見る・投稿する",title:"💬 ユーザーコメント",countFmt:"{n} 件",policy:"マナーを守って交流 · 外部リンク・宣伝禁止",nickPlaceholder:"ニックネーム（任意）",contentPlaceholder:"使った感想やコーデのアイデアをシェア…",postBtn:"投稿",loading:"コメントを読み込み中…",empty:"まだコメントがありません。最初の感想を投稿してみよう！",pendingBadge:"⏳ 審査待ち · 本人のみ表示",reply:"↩ 返信",replyToFmt:"@{author} に返信",replyPlaceholderFmt:"{author} に返信…",replyBtn:"返信",replyTagFmt:"→ @{author}",expandRepliesFmt:"他 {n} 件の返信を表示",collapseReplies:"返信を折りたたむ",report:"⚑ 通報",reported:"⚑ 通報済み",reportTitle:"不適切なコメントを通報",reportReasonLabel:"通報理由：",reasonPorn:"性的・不適切",reasonPolitics:"政治的・敏感",reasonViolence:"暴言・誹謗中傷",reasonSpam:"スパム・宣伝",cancel:"キャンセル",reportFail:"通報の送信に失敗しました",netErr:"通信エラーが発生しました。再試行してください",loadFail:"コメントの読み込みに失敗しました",emptyErr:"コメントを入力してください",postFail:"投稿に失敗しました",justNow:"たった今",minsAgo:"{n}分前",hoursAgo:"{n}時間前",daysAgo:"{n}日前",defaultAvatarChar:"猫"},ko:{chipTitle:"댓글 보기 또는 작성",title:"💬 유저 댓글",countFmt:"{n}개",policy:"서로 존중해요 · 외부 링크 및 광고 금지",nickPlaceholder:"닉네임 (선택)",contentPlaceholder:"사용 후기나 코디 아이디어를 나눠보세요…",postBtn:"등록",loading:"댓글 불러오는 중…",empty:"아직 댓글이 없습니다. 첫 댓글을 남겨보세요!",pendingBadge:"⏳ 검토 대기 · 본인만 표시",reply:"↩ 답글",replyToFmt:"@{author}님에게 답글",replyPlaceholderFmt:"{author}님에게 답글 작성…",replyBtn:"답글",replyTagFmt:"→ @{author}",expandRepliesFmt:"답글 {n}개 더 보기",collapseReplies:"답글 접기",report:"⚑ 신고",reported:"⚑ 신고됨",reportTitle:"부적절한 댓글 신고",reportReasonLabel:"신고 사유:",reasonPorn:"음란/선정",reasonPolitics:"정치/민감",reasonViolence:"욕설/비방",reasonSpam:"광고/스팸",cancel:"취소",reportFail:"신고 접수에 실패했습니다",netErr:"네트워크 오류입니다. 다시 시도해 주세요",loadFail:"댓글을 불러오지 못했습니다",emptyErr:"댓글 내용을 입력해 주세요",postFail:"등록에 실패했습니다",justNow:"방금 전",minsAgo:"{n}분 전",hoursAgo:"{n}시간 전",daysAgo:"{n}일 전",defaultAvatarChar:"냥"},es:{chipTitle:"Ver o publicar comentarios",title:"💬 Comentarios",countFmt:"{n}",policy:"Sé respetuoso · Sin enlaces externos ni spam",nickPlaceholder:"Apodo (opcional)",contentPlaceholder:"Comparte tu opinión o ideas de estilo…",postBtn:"Publicar",loading:"Cargando comentarios…",empty:"Aún no hay comentarios. ¡Sé el primero en opinar!",pendingBadge:"⏳ En revisión · Solo visible para ti",reply:"↩ Responder",replyToFmt:"Respondiendo a @{author}",replyPlaceholderFmt:"Responder a {author}…",replyBtn:"Responder",replyTagFmt:"→ @{author}",expandRepliesFmt:"Ver {n} respuestas más",collapseReplies:"Ocultar respuestas",report:"⚑ Reportar",reported:"⚑ Reportado",reportTitle:"Reportar comentario",reportReasonLabel:"Motivo del reporte:",reasonPorn:"Contenido +18",reasonPolitics:"Política",reasonViolence:"Abuso",reasonSpam:"Spam",cancel:"Cancelar",reportFail:"No se pudo enviar el reporte",netErr:"Error de red, inténtalo más tarde",loadFail:"No se pudieron cargar los comentarios",emptyErr:"Por favor escribe un comentario",postFail:"No se pudo publicar",justNow:"ahora mismo",minsAgo:"hace {n} min",hoursAgo:"hace {n} h",daysAgo:"hace {n} d",defaultAvatarChar:"G"},pt:{chipTitle:"Ver ou enviar comentários",title:"💬 Comentários",countFmt:"{n}",policy:"Seja respeitoso · Sem links externos ou spam",nickPlaceholder:"Apelido (opcional)",contentPlaceholder:"Compartilhe sua opinião ou ideias de visual…",postBtn:"Enviar",loading:"Carregando comentários…",empty:"Ainda não há comentários. Seja o primeiro!",pendingBadge:"⏳ Em análise · Visível só para você",reply:"↩ Responder",replyToFmt:"Respondendo a @{author}",replyPlaceholderFmt:"Responder a {author}…",replyBtn:"Responder",replyTagFmt:"→ @{author}",expandRepliesFmt:"Ver mais {n} respostas",collapseReplies:"Ocultar respostas",report:"⚑ Denunciar",reported:"⚑ Denunciado",reportTitle:"Denunciar comentário",reportReasonLabel:"Motivo da denúncia:",reasonPorn:"NSFW",reasonPolitics:"Política",reasonViolence:"Abuso",reasonSpam:"Spam",cancel:"Cancelar",reportFail:"Falha ao enviar denúncia",netErr:"Erro de rede, tente novamente",loadFail:"Falha ao carregar comentários",emptyErr:"Digite um comentário",postFail:"Falha ao enviar",justNow:"agora",minsAgo:"há {n} min",hoursAgo:"há {n} h",daysAgo:"há {n} d",defaultAvatarChar:"G"},ru:{chipTitle:"Смотреть или оставить комментарий",title:"💬 Комментарии",countFmt:"{n}",policy:"Будьте вежливы · Без ссылок и спама",nickPlaceholder:"Никнейм (необязательно)",contentPlaceholder:"Поделитесь впечатлениями или идеей образа…",postBtn:"Отправить",loading:"Загрузка комментариев…",empty:"Комментариев пока нет. Станьте первым!",pendingBadge:"⏳ На проверке · Видно только вам",reply:"↩ Ответить",replyToFmt:"Ответ @{author}",replyPlaceholderFmt:"Ответить {author}…",replyBtn:"Ответить",replyTagFmt:"→ @{author}",expandRepliesFmt:"Показать ещё {n} отв.",collapseReplies:"Свернуть ответы",report:"⚑ Жалоба",reported:"⚑ Отправлено",reportTitle:"Пожаловаться на комментарий",reportReasonLabel:"Причина жалобы:",reasonPorn:"18+ / NSFW",reasonPolitics:"Политика",reasonViolence:"Оскорбления",reasonSpam:"Спам",cancel:"Отмена",reportFail:"Не удалось отправить жалобу",netErr:"Ошибка сети, повторите позже",loadFail:"Не удалось загрузить комментарии",emptyErr:"Введите текст комментария",postFail:"Не удалось отправить",justNow:"только что",minsAgo:"{n} мин назад",hoursAgo:"{n} ч назад",daysAgo:"{n} дн назад",defaultAvatarChar:"К"},de:{chipTitle:"Kommentare ansehen oder schreiben",title:"💬 Kommentare",countFmt:"{n}",policy:"Bleib respektvoll · Keine externen Links oder Spam",nickPlaceholder:"Spitzname (optional)",contentPlaceholder:"Teile deine Eindrücke oder Styling-Ideen…",postBtn:"Senden",loading:"Kommentare werden geladen…",empty:"Noch keine Kommentare. Schreib den ersten!",pendingBadge:"⏳ Wird geprüft · Nur für dich sichtbar",reply:"↩ Antworten",replyToFmt:"Antwort an @{author}",replyPlaceholderFmt:"An {author} antworten…",replyBtn:"Antworten",replyTagFmt:"→ @{author}",expandRepliesFmt:"{n} weitere Antworten anzeigen",collapseReplies:"Antworten ausblenden",report:"⚑ Melden",reported:"⚑ Gemeldet",reportTitle:"Kommentar melden",reportReasonLabel:"Meldegrund:",reasonPorn:"NSFW",reasonPolitics:"Politik",reasonViolence:"Beleidigung",reasonSpam:"Spam",cancel:"Abbrechen",reportFail:"Meldung konnte nicht gesendet werden",netErr:"Netzwerkfehler, bitte später erneut versuchen",loadFail:"Kommentare konnten nicht geladen werden",emptyErr:"Bitte gib einen Kommentar ein",postFail:"Senden fehlgeschlagen",justNow:"gerade eben",minsAgo:"vor {n} Min.",hoursAgo:"vor {n} Std.",daysAgo:"vor {n} T.",defaultAvatarChar:"K"},vi:{chipTitle:"Xem hoặc viết bình luận",title:"💬 Bình luận",countFmt:"{n}",policy:"Giao lưu văn minh · Không liên kết ngoài hoặc spam",nickPlaceholder:"Biệt danh (không bắt buộc)",contentPlaceholder:"Chia sẻ cảm nhận hoặc ý tưởng phối đồ…",postBtn:"Gửi",loading:"Đang tải bình luận…",empty:"Chưa có bình luận nào. Hãy là người đầu tiên chia sẻ nhé!",pendingBadge:"⏳ Đang chờ duyệt · Chỉ mình bạn thấy",reply:"↩ Trả lời",replyToFmt:"Trả lời @{author}",replyPlaceholderFmt:"Trả lời {author}…",replyBtn:"Trả lời",replyTagFmt:"→ @{author}",expandRepliesFmt:"Xem thêm {n} phản hồi",collapseReplies:"Thu gọn phản hồi",report:"⚑ Báo cáo",reported:"⚑ Đã báo cáo",reportTitle:"Báo cáo bình luận",reportReasonLabel:"Lý do báo cáo:",reasonPorn:"Nội dung 18+",reasonPolitics:"Chính trị",reasonViolence:"Lăng mạ",reasonSpam:"Spam / Quảng cáo",cancel:"Hủy",reportFail:"Không thể gửi báo cáo",netErr:"Lỗi mạng, vui lòng thử lại sau",loadFail:"Không thể tải bình luận",emptyErr:"Vui lòng nhập nội dung bình luận",postFail:"Gửi thất bại",justNow:"vừa xong",minsAgo:"{n} phút trước",hoursAgo:"{n} giờ trước",daysAgo:"{n} ngày trước",defaultAvatarChar:"M"},id:{chipTitle:"Lihat atau tulis komentar",title:"💬 Komentar",countFmt:"{n}",policy:"Tetap sopan · Tanpa tautan luar atau spam",nickPlaceholder:"Nama panggilan (opsional)",contentPlaceholder:"Bagikan pengalaman atau ide gaya kamu…",postBtn:"Kirim",loading:"Memuat komentar…",empty:"Belum ada komentar. Jadilah yang pertama berbagi!",pendingBadge:"⏳ Menunggu tinjauan · Hanya terlihat olehmu",reply:"↩ Balas",replyToFmt:"Membalas @{author}",replyPlaceholderFmt:"Balas {author}…",replyBtn:"Balas",replyTagFmt:"→ @{author}",expandRepliesFmt:"Lihat {n} balasan lainnya",collapseReplies:"Sembunyikan balasan",report:"⚑ Laporkan",reported:"⚑ Dilaporkan",reportTitle:"Laporkan komentar",reportReasonLabel:"Alasan laporan:",reasonPorn:"NSFW / 18+",reasonPolitics:"Politik",reasonViolence:"Pelecehan",reasonSpam:"Spam / Iklan",cancel:"Batal",reportFail:"Gagal mengirim laporan",netErr:"Kesalahan jaringan, silakan coba lagi nanti",loadFail:"Gagal memuat komentar",emptyErr:"Silakan tulis komentar",postFail:"Gagal mengirim",justNow:"baru saja",minsAgo:"{n} mnt lalu",hoursAgo:"{n} jam lalu",daysAgo:"{n} hari lalu",defaultAvatarChar:"K"},th:{chipTitle:"ดูหรือเขียนความคิดเห็น",title:"💬 ความคิดเห็น",countFmt:"{n}",policy:"สุภาพต่อกัน · ห้ามลิงก์ภายนอกและสแปม",nickPlaceholder:"ชื่อเล่น (ไม่บังคับ)",contentPlaceholder:"แชร์ประสบการณ์ใช้งานหรือไอเดียแต่งน้องแมว…",postBtn:"ส่ง",loading:"กำลังโหลดความคิดเห็น…",empty:"ยังไม่มีความคิดเห็น มาเป็นคนแรกที่แชร์เลย!",pendingBadge:"⏳ รอตรวจสอบ · เห็นเฉพาะคุณเท่านั้น",reply:"↩ ตอบกลับ",replyToFmt:"ตอบกลับ @{author}",replyPlaceholderFmt:"ตอบกลับ {author}…",replyBtn:"ตอบกลับ",replyTagFmt:"→ @{author}",expandRepliesFmt:"ดูการตอบกลับอีก {n} รายการ",collapseReplies:"ซ่อนการตอบกลับ",report:"⚑ รายงาน",reported:"⚑ รายงานแล้ว",reportTitle:"รายงานความคิดเห็น",reportReasonLabel:"เหตุผลในการรายงาน:",reasonPorn:"18+ / ไม่เหมาะสม",reasonPolitics:"การเมือง",reasonViolence:"หยาบคาย / รุนแรง",reasonSpam:"สแปม / โฆษณา",cancel:"ยกเลิก",reportFail:"ส่งรายงานไม่สำเร็จ",netErr:"เครือข่ายขัดข้อง กรุณาลองใหม่ภายหลัง",loadFail:"โหลดความคิดเห็นไม่สำเร็จ",emptyErr:"กรุณากรอกความคิดเห็น",postFail:"ส่งไม่สำเร็จ",justNow:"เมื่อสักครู่",minsAgo:"{n} นาทีที่แล้ว",hoursAgo:"{n} ชม. ที่แล้ว",daysAgo:"{n} วันที่แล้ว",defaultAvatarChar:"ม"}};function Yi(){const e=(document.documentElement.lang||"zh-CN").trim().toLowerCase().replace(/_/g,"-");return e==="zh-tw"||e==="zh-hk"||e==="zh-mo"||e.startsWith("zh-hant")?"zh-tw":e==="zh"||e.startsWith("zh-")?"zh":e==="ja"||e.startsWith("ja-")?"ja":e==="ko"||e.startsWith("ko-")?"ko":e==="es"||e.startsWith("es-")?"es":e==="pt"||e.startsWith("pt-")?"pt":e==="ru"||e.startsWith("ru-")?"ru":e==="de"||e.startsWith("de-")?"de":e==="vi"||e==="vn"||e.startsWith("vi-")?"vi":e==="id"||e==="in"||e.startsWith("id-")?"id":e==="th"||e.startsWith("th-")?"th":"en"}function ko(){return Tt[Yi()]||Tt.en}function tt(){try{const e=window.localStorage.getItem(Ha)||"";if(/^[a-zA-Z0-9_-]{8,64}$/.test(e))return e;const t=new Uint8Array(12);window.crypto.getRandomValues(t);const o=`kcv_${Array.from(t,i=>i.toString(16).padStart(2,"0")).join("")}`;return window.localStorage.setItem(Ha,o),o}catch{return"kcv_anon_fallback"}}function at(){return{"Content-Type":"application/json","X-Voter-Id":tt()}}function Wa(e,t){const a=typeof t=="boolean"?t?Tt.zh:Tt.en:t;if(!e)return a.justNow;const o=Math.max(0,Math.floor(Date.now()/1e3)-e);return o<45?a.justNow:o<3600?a.minsAgo.replace("{n}",String(Math.floor(o/60))):o<86400?a.hoursAgo.replace("{n}",String(Math.floor(o/3600))):a.daysAgo.replace("{n}",String(Math.floor(o/86400)))}function wo(e,t){var a,o;return(o=(a=nt[e])==null?void 0:a[t])!=null?o:0}function Va(e,t){const a=wo(e,t),o=N(t),i=ko().chipTitle;return`<button type="button" class="kc-card-cmt-btn" data-open-comments="${o}" data-comment-count-key="${e}:${o}" title="${i}"><svg class="kc-card-cmt-ico" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><circle cx="8.5" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="10" r="1.2" fill="currentColor" stroke="none"/></svg><span data-cmt-num>${a}</span></button>`}function So(){document.querySelectorAll("[data-comment-count-key]").forEach(t=>{const a=t.dataset.commentCountKey||"",o=a.indexOf(":");if(o<=0)return;const i=a.slice(0,o),s=a.slice(o+1),c=t.querySelector("[data-cmt-num]");c&&(c.textContent=String(wo(i,s)))});const e=document.getElementById("admin-comments-pending-num");e&&(e.textContent=String(yo))}async function kt(){try{const e=await fetch("/api/v1/comments/counts",{headers:at(),credentials:"same-origin",cache:"no-store"});if(!e.ok)return;const t=await e.json();t&&t.ok&&t.counts&&(nt.skin=t.counts.skin||{},nt.accessory=t.counts.accessory||{},nt.skill=t.counts.skill||{},typeof t.pendingTotal=="number"&&(yo=Number(t.pendingTotal||0)),So())}catch{}}function Ga(e,t){let a=!1,o=null,i=null,s="",c=[];const r=new Set,l=ko(),m=(()=>{try{return window.localStorage.getItem(Gt)||""}catch{return""}})();e.innerHTML=`
    <section class="kc-cmt-box" id="kc-comments-section">
      <div class="kc-cmt-head">
        <div class="kc-cmt-head-left">
          <h4 class="kc-cmt-title">${N(l.title)}</h4>
          <span class="kc-cmt-count-pill" data-kc-approved-cnt>0</span>
        </div>
        <span class="kc-cmt-policy-tag">${N(l.policy)}</span>
      </div>

      <form class="kc-cmt-form" data-kc-form>
        <div class="kc-cmt-form-top">
          <input
            type="text"
            class="kc-cmt-author-input"
            data-kc-author
            maxlength="20"
            placeholder="${N(l.nickPlaceholder)}"
            value="${N(m)}"
          />
          <span class="kc-cmt-char-hint" data-kc-char-hint>0 / 280</span>
        </div>
        <div class="kc-cmt-input-row">
          <textarea
            class="kc-cmt-textarea"
            data-kc-content
            rows="2"
            maxlength="280"
            placeholder="${N(l.contentPlaceholder)}"
          ></textarea>
          <button type="submit" class="kc-cmt-submit-btn" data-kc-submit>${N(l.postBtn)}</button>
        </div>
      </form>

      <div class="kc-cmt-feedback" data-kc-feedback hidden></div>
      <div class="kc-cmt-list" data-kc-list>
        <div class="kc-cmt-empty">${N(l.loading)}</div>
      </div>
    </section>
  `;const u=e.querySelector("#kc-comments-section"),p=e.querySelector("[data-kc-approved-cnt]"),k=e.querySelector("[data-kc-form]"),w=e.querySelector("[data-kc-author]"),P=e.querySelector("[data-kc-content]"),_=e.querySelector("[data-kc-char-hint]"),B=e.querySelector("[data-kc-submit]"),j=e.querySelector("[data-kc-feedback]"),E=e.querySelector("[data-kc-list]");P.addEventListener("input",()=>{_.textContent=`${P.value.length} / 280`});const I=(A,O)=>{j.className=`kc-cmt-feedback is-${A}`,j.textContent=O,j.hidden=!1},K=A=>{if(A.status!=="approved")return"";const O=o===A.id;return`<div class="kc-cmt-report-drawer" data-report-drawer="${A.id}" ${O?"":"hidden"}>
      <div class="kc-cmt-report-reasons">
        <span>${N(l.reportReasonLabel)}</span>
        <button type="button" class="kc-cmt-reason-chip" data-do-report="${A.id}" data-reason="porn">${N(l.reasonPorn)}</button>
        <button type="button" class="kc-cmt-reason-chip" data-do-report="${A.id}" data-reason="politics">${N(l.reasonPolitics)}</button>
        <button type="button" class="kc-cmt-reason-chip" data-do-report="${A.id}" data-reason="violence">${N(l.reasonViolence)}</button>
        <button type="button" class="kc-cmt-reason-chip" data-do-report="${A.id}" data-reason="spam">${N(l.reasonSpam)}</button>
      </div>
      <button type="button" class="kc-cmt-reason-chip" data-cancel-report="${A.id}">${N(l.cancel)}</button>
    </div>`},x=A=>!i||i.parentId!==A?"":`
      <form class="kc-cmt-reply-form" data-kc-reply-form>
        <div class="kc-cmt-reply-bar">
          <span class="kc-cmt-reply-indicator">${N(l.replyToFmt.replace("{author}",i.author))}</span>
          <button type="button" class="kc-cmt-reply-cancel" data-kc-reply-cancel>${N(l.cancel)}</button>
        </div>
        <div class="kc-cmt-input-row">
          <textarea
            class="kc-cmt-textarea kc-cmt-reply-textarea"
            data-kc-reply-content
            rows="2"
            maxlength="280"
            placeholder="${N(l.replyPlaceholderFmt.replace("{author}",i.author))}"
          >${N(s)}</textarea>
          <button type="submit" class="kc-cmt-submit-btn kc-cmt-reply-submit" data-kc-reply-submit>${N(l.replyBtn)}</button>
        </div>
      </form>
    `,J=(A,O)=>{const ee=(A.author||l.defaultAvatarChar).trim().slice(0,1).toUpperCase(),q=A.reportedByMe?l.reported:l.report,Y=(i==null?void 0:i.id)===A.id,Q=A.replyToAuthor?`<span class="kc-cmt-reply-target">${N(l.replyTagFmt.replace("{author}",A.replyToAuthor))}</span>`:"";return`
      <div class="kc-cmt-reply-item ${A.isMinePending?"is-mine-pending":""}" data-cid="${A.id}">
        <div class="kc-cmt-item-top">
          <div class="kc-cmt-user">
            <span class="kc-cmt-avatar is-sm">${N(ee)}</span>
            <span class="kc-cmt-author">${N(A.author)}</span>
            ${Q}
            <span class="kc-cmt-time">${N(Wa(A.createdTs,l))}</span>
            ${A.isMinePending?`<span class="kc-cmt-pending-badge">${N(l.pendingBadge)}</span>`:""}
          </div>
          ${A.status==="approved"?`<div class="kc-cmt-item-actions">
                  <button type="button" class="kc-cmt-reply-btn ${Y?"is-active":""}" data-open-reply="${A.id}" data-reply-root="${O}" data-reply-author="${N(A.author)}">${N(l.reply)}</button>
                  <button type="button" class="kc-cmt-report-btn ${A.reportedByMe?"is-reported":""}" data-toggle-report="${A.id}" title="${N(l.reportTitle)}">${N(q)}</button>
                </div>`:""}
        </div>
        <p class="kc-cmt-body">${N(A.content)}</p>
        ${K(A)}
      </div>
    `},S=(A=!1)=>{var Ce;if(c.length===0){E.innerHTML=`<div class="kc-cmt-empty">${N(l.empty)}</div>`;return}const O=[],ee=new Set;for(const C of c)(!C.parentId||C.parentId<=0)&&(O.push(C),ee.add(C.id));const q=new Map;for(const C of c){const z=Number(C.parentId||0);if(z>0)if(ee.has(z)){const h=q.get(z)||[];h.push(C),q.set(z,h)}else O.push(C),ee.add(C.id)}for(const C of q.values())C.sort((z,h)=>z.createdTs-h.createdTs||z.id-h.id);E.innerHTML=O.map(C=>{const z=(C.author||l.defaultAvatarChar).trim().slice(0,1).toUpperCase(),h=C.reportedByMe?l.reported:l.report,D=(i==null?void 0:i.id)===C.id,M=C.parentId&&C.parentId>0&&C.replyToAuthor?`<span class="kc-cmt-reply-target">${N(l.replyTagFmt.replace("{author}",C.replyToAuthor))}</span>`:"",V=q.get(C.id)||[],ae=r.has(C.id)||i!==null&&i.parentId===C.id,oe=!ae&&V.length>3?V.slice(0,3):V,we=V.length-oe.length,xe=x(C.id),ft=V.length>0||xe?`<div class="kc-cmt-replies">
                ${oe.map(Nt=>J(Nt,C.id)).join("")}
                ${we>0?`<button type="button" class="kc-cmt-expand-replies" data-expand-thread="${C.id}">${N(l.expandRepliesFmt.replace("{n}",String(we)))}</button>`:V.length>3&&ae?`<button type="button" class="kc-cmt-expand-replies" data-collapse-thread="${C.id}">${N(l.collapseReplies)}</button>`:""}
                ${xe}
              </div>`:"";return`
          <article class="kc-cmt-item ${C.isMinePending?"is-mine-pending":""}" data-cid="${C.id}">
            <div class="kc-cmt-item-top">
              <div class="kc-cmt-user">
                <span class="kc-cmt-avatar">${N(z)}</span>
                <span class="kc-cmt-author">${N(C.author)}</span>
                ${M}
                <span class="kc-cmt-time">${N(Wa(C.createdTs,l))}</span>
                ${C.isMinePending?`<span class="kc-cmt-pending-badge">${N(l.pendingBadge)}</span>`:""}
              </div>
              ${C.status==="approved"?`<div class="kc-cmt-item-actions">
                      <button type="button" class="kc-cmt-reply-btn ${D?"is-active":""}" data-open-reply="${C.id}" data-reply-root="${C.id}" data-reply-author="${N(C.author)}">${N(l.reply)}</button>
                      <button type="button" class="kc-cmt-report-btn ${C.reportedByMe?"is-reported":""}" data-toggle-report="${C.id}" title="${N(l.reportTitle)}">${N(h)}</button>
                    </div>`:""}
            </div>
            <p class="kc-cmt-body">${N(C.content)}</p>
            ${K(C)}
            ${ft}
          </article>
        `}).join(""),E.querySelectorAll("[data-open-reply]").forEach(C=>{C.addEventListener("click",()=>{const z=Number(C.dataset.openReply),h=Number(C.dataset.replyRoot)||z,D=C.dataset.replyAuthor||"";i&&i.id===z?(i=null,s="",S(!1)):(i={id:z,parentId:h,author:D},s="",r.add(h),S(!0))})}),E.querySelectorAll("[data-expand-thread]").forEach(C=>{C.addEventListener("click",()=>{const z=Number(C.dataset.expandThread);z>0&&(r.add(z),S(!1))})}),E.querySelectorAll("[data-collapse-thread]").forEach(C=>{C.addEventListener("click",()=>{const z=Number(C.dataset.collapseThread);z>0&&(r.delete(z),(i==null?void 0:i.parentId)===z&&(i=null,s=""),S(!1))})}),(Ce=E.querySelector("[data-kc-reply-cancel]"))==null||Ce.addEventListener("click",()=>{i=null,s="",S(!1)});const Y=E.querySelector("[data-kc-reply-form]"),Q=E.querySelector("[data-kc-reply-content]"),U=E.querySelector("[data-kc-reply-submit]");Q&&(Q.addEventListener("input",()=>{s=Q.value}),Q.addEventListener("keydown",C=>{C.key==="Escape"?(C.stopPropagation(),i=null,s="",S(!1)):(C.ctrlKey||C.metaKey)&&C.key==="Enter"&&(C.preventDefault(),Y==null||Y.requestSubmit())}),A&&(Q.focus(),Q.scrollIntoView({behavior:"smooth",block:"nearest"}))),Y==null||Y.addEventListener("submit",async C=>{var M;if(C.preventDefault(),!i||!Q||!U)return;const z=w.value.trim(),h=Q.value.trim();if(!h){I("error",l.emptyErr),Q.focus();return}try{z&&window.localStorage.setItem(Gt,z)}catch{}const D={...i};U.disabled=!0;try{const V=tt(),ae=await fetch("/api/v1/comments",{method:"POST",headers:at(),credentials:"same-origin",body:JSON.stringify({targetType:t.targetType,targetId:t.targetId,targetTitle:t.targetTitle,author:z,content:h,voterId:V,parentId:D.parentId,replyToId:D.id})}),oe=await ae.json();if(!ae.ok||!(oe!=null&&oe.ok)){I("error",(oe==null?void 0:oe.error)||l.postFail);return}i=null,s="",r.add(D.parentId),((M=oe.comment)==null?void 0:M.status)==="pending"?I("pending",oe.message):I("ok",oe.message),await kt(),await L()}catch{I("error",l.netErr)}finally{U&&(U.disabled=!1)}}),E.querySelectorAll("[data-toggle-report]").forEach(C=>{C.addEventListener("click",()=>{const z=Number(C.dataset.toggleReport);o=o===z?null:z,S(!1)})}),E.querySelectorAll("[data-cancel-report]").forEach(C=>{C.addEventListener("click",()=>{o=null,S(!1)})}),E.querySelectorAll("[data-do-report]").forEach(C=>{C.addEventListener("click",async()=>{const z=Number(C.dataset.doReport),h=C.dataset.reason||"other";try{const M=await(await fetch("/api/v1/comments/report",{method:"POST",headers:at(),credentials:"same-origin",body:JSON.stringify({commentId:z,reason:h,voterId:tt()})})).json();if(o=null,!M||!M.ok){I("error",(M==null?void 0:M.error)||l.reportFail);return}I(M.autoHidden?"pending":"ok",M.message),await kt(),await L()}catch{I("error",l.netErr)}})})},L=async()=>{try{const A=tt(),O=new URLSearchParams({targetType:t.targetType,targetId:t.targetId,voterId:A}),q=await(await fetch(`/api/v1/comments?${O.toString()}`,{headers:at(),credentials:"same-origin",cache:"no-store"})).json();if(a||!q||!q.ok)return;const Y=Number(q.approvedCount||0);nt[t.targetType][t.targetId]=Y,So(),p.textContent=l.countFmt.replace("{n}",String(Y)),c=q.comments||[],S(!1)}catch{a||(E.innerHTML=`<div class="kc-cmt-empty">${N(l.loadFail)}</div>`)}};return k.addEventListener("submit",async A=>{var q;A.preventDefault();const O=w.value.trim(),ee=P.value.trim();if(!ee){I("error",l.emptyErr),P.focus();return}try{O&&window.localStorage.setItem(Gt,O)}catch{}B.disabled=!0;try{const Y=tt(),Q=await fetch("/api/v1/comments",{method:"POST",headers:at(),credentials:"same-origin",body:JSON.stringify({targetType:t.targetType,targetId:t.targetId,targetTitle:t.targetTitle,author:O,content:ee,voterId:Y})}),U=await Q.json();if(!Q.ok||!(U!=null&&U.ok)){I("error",(U==null?void 0:U.error)||l.postFail);return}P.value="",_.textContent="0 / 280",((q=U.comment)==null?void 0:q.status)==="pending"?I("pending",U.message):I("ok",U.message),await kt(),await L()}catch{I("error",l.netErr)}finally{B.disabled=!1}}),L(),t.autoScroll&&window.setTimeout(()=>{u.scrollIntoView({behavior:"smooth",block:"nearest"}),P.focus()},120),()=>{a=!0}}const Co=272,Io=16,Ja=446,Zi=48;function Jt(e,t=Co,a=Io){return!Number.isFinite(e)||e<=0?4:Math.max(1,Math.floor((e+a)/(t+a)))}function Qi(e,t=Co,a=Io){var c;if(typeof window=="undefined")return 4;if(e&&e.isConnected&&e.clientWidth>0){const r=window.getComputedStyle(e),l=(r.gridTemplateColumns||"").trim();if(l&&l!=="none"){const P=l.split(/\s+/).filter(Boolean);if(P.length>0&&P.every(_=>/^\d+(?:\.\d+)?px$/.test(_)))return P.length}const m=Number.parseFloat(r.paddingLeft||"0")||0,u=Number.parseFloat(r.paddingRight||"0")||0,p=Math.max(0,e.clientWidth-m-u),k=Number.parseFloat(r.columnGap||""),w=Number.isFinite(k)&&k>=0?k:a;return Jt(p,t,w)}const o=typeof document!="undefined"?document.querySelector(".main-wrap"):null;if(o&&o.clientWidth>0){const r=window.getComputedStyle(o),l=Number.parseFloat(r.paddingLeft||"0")||0,m=Number.parseFloat(r.paddingRight||"0")||0,u=Math.max(0,o.clientWidth-l-m);if(u>0)return Jt(u,t,a)}const i=typeof document!="undefined"&&((c=document.documentElement)==null?void 0:c.clientWidth)||window.innerWidth||1440,s=Math.min(32,Math.max(16,i*.02));return Jt(Math.max(0,i-s*2),t,a)}function Xi(e,t,a=Ja,o=Zi){const i=Math.max(1,Math.floor(Number.isFinite(e)?e:4)),s=Math.max(320,Number.isFinite(t)&&t>0?t:900),c=Math.max(220,Number.isFinite(a)&&a>0?a:Ja),l=Math.ceil((i===1?12:20)/i),m=Math.ceil(Math.max(c,s-96)/c),u=i>=5?3:2,p=Math.max(2,Math.floor(o/i)),k=Math.min(p,Math.max(u,l,m));return{cols:i,rows:k,slots:i*k}}function oa(e){const t=Qi(e),a=typeof window!="undefined"&&window.innerHeight||900;return Xi(t,a)}function en(e,t,a){const o=Math.max(1,Math.floor(Number.isFinite(e)?e:1));if(o===1||t===a||t<=0||a<=0)return o;const i=(o-1)*t;return 1+Math.floor(i/a)}const tn="modulepreload",an=function(e){return"./skills/"+e},Ya={},ie=function(t,a,o){let i=Promise.resolve();if(a&&a.length>0){let c=function(m){return Promise.all(m.map(u=>Promise.resolve(u).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),l=(r==null?void 0:r.nonce)||(r==null?void 0:r.getAttribute("nonce"));i=c(a.map(m=>{if(m=an(m),m in Ya)return;Ya[m]=!0;const u=m.endsWith(".css"),p=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${m}"]${p}`))return;const k=document.createElement("link");if(k.rel=u?"stylesheet":tn,u||(k.as="script"),k.crossOrigin="",k.href=m,l&&k.setAttribute("nonce",l),document.head.appendChild(k),u)return new Promise((w,P)=>{k.addEventListener("load",w),k.addEventListener("error",()=>P(new Error(`Unable to preload CSS for ${m}`)))})}))}function s(c){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=c,window.dispatchEvent(r),!r.defaultPrevented)throw c}return i.then(c=>{for(const r of c||[])r.status==="rejected"&&s(r.reason);return t().catch(s)})},va={"nav.backHome":"返回主页","nav.skills":"技能广场","nav.coop":"联机技能","nav.guide":"技能投稿","nav.skins":"皮肤广场 ↗","nav.howto":"怎么安装","nav.themeLight":"浅色","nav.themeDark":"深色","hero.title":"开源技能广场","hero.sub":"在赵财猫值班里粘贴技能码即可安装：完全免费、离线沙箱运行、渲染你自己的桌面胖橘。","hero.totalDownloadsLabel":"技能累计下载","hero.mirrorLabel":"镜像源","hero.mirrorVal":"赵财猫值班 · GitHub","hero.verHint":"升级至 赵财猫值班 5.2.8+ 畅玩极光冰钓、四猫飞车、桌游与双猫联机","hero.verCta":"去更新 ↗","hero.repoBtn":"技能投稿（GitHub）→","banner.pill":"🚀 v5.2.7 能力全开放","banner.title":"本地技能全面放开 3D/2D 动作驱动、桌面透明叠加窗、自定义光标道具与实时交互权限","banner.desc":"输密码自动暂停计数 · 绝不记录按键内容 · 主源异常自动切换备用镜像","banner.guide":"✨ 去 AI 写一个新技能 →","banner.sandbox":"在线沙盒试跑 ↗","versionTip.badge":"🚀 v5.2.7 已升级 Skill API v3.1","versionTip.text":"全新开放 <strong>3D/2D 动作驱动（<code>pet.pose</code>）、桌面透明叠加窗（<code>stage-overlay</code>）、自定义光标道具（<code>pet.overlay</code>）与双猫联机共玩（<code>visit.coop</code>）</strong>，并完整保留关窗原生倒数、贴猫 Skill Dock、后台提醒与 200% 缩放；建议前往下载页或<strong>右键小猫检查更新</strong>至 v5.2.7+。","filter.all":"全部","cat.all":"全部技能","cat.stageV3":"🎮 桌面互动 (v3)","cat.productivity":"效率统计","cat.companion":"趣味陪伴","cat.games":"摸鱼小游戏","cat.lifestyle":"健康生活","coop.heroTitle":"联机技能广场","coop.heroSub":"装一个就能和好友或盲盒猫友同桌共玩——对方没装也能点邀请一键安全安装直入。自动同步双方真实 2D/3D 角色头像与手臂动作。","coop.statRelay":"盲盒定向匹配 · 对方未装一键代装直入","coop.verHint":"需 赵财猫值班 5.2.8+ 体验四猫飞车、斗地主/麻将/掼蛋与双猫联机","coop.heroSubmitBtn":"✨ 用 AI 写一个联机技能 →","coop.heroHowtoBtn":"怎么在盲盒里匹配？","coop.s1Title":"复制联机技能码","coop.s1Sub":"桌面右键「联机 → +导入」粘贴即可安装","coop.s2Title":"钉到盲盒或邀请好友","coop.s2Sub":"勾选「📌 显示在盲盒」或串门直接发邀请","coop.s3Title":"对方未装一键代装直入","coop.s3Sub":"对方点接受自动 SHA-256 校验安装，双方真猫共演","coop.listTitle":"已上架联机技能","coop.listPill":"支持盲盒匹配 · 陌生人防私聊","coop.emptyText":"没有找到匹配的联机技能，欢迎到「技能投稿」通过 GitHub 或GitHub 提交你的双猫联机玩法~","empty.text":"没有找到匹配的技能，欢迎到「技能投稿」通过 GitHub 提交你的技能~","guide.title":"任何桌宠技能，一句话让 AI 写完投稿。","guide.sub":"不用手动翻文档——复制指令发给 Cursor / Claude / Codex / DeepSeek / 豆包，AI 会按安全沙箱规范写好源码、跑通自检，并帮你在 GitHub 提 PR 或 Issue 完成投稿。","submit.tabStart":"三步投稿","submit.tabRules":"投稿规范","submit.st1Title":"选渠道复制指令","submit.st1Sub":"GitHub 仓库提 PR 或 Issue 均可","submit.st2Title":"发给任意 AI 开发","submit.st2Sub":"Cursor · Claude · Codex · DeepSeek · 豆包","submit.st3Title":"自检通过提 PR / Issue","submit.st3Sub":"合入后自动上架技能广场，署名显示你自己","submit.cardTitle":"复制给你的 AI","submit.compatTag":"Cursor · Claude · DeepSeek · 豆包等","submit.chCnb":"🐙 GitHub（提 PR）","submit.chGithub":"🐙 GitHub（提 Issue）","submit.tplLabel":"玩法模板","submit.tplAll":"📋 完整版（16 权限）","submit.tplCoop":"👥 双猫联机游戏","submit.tplStage":"✨ 桌面透明道具 / 动作玩法","submit.tplPanel":"🧩 效率统计 / 桌面面板","submit.promptBarLabel":"PROMPT · 粘贴给 AI 并补全末尾技能想法","submit.miniCopy":"复制","submit.miniCopied":"已复制 ✓","submit.linkCnbPr":"GitHub 提 PR ↗","submit.linkCnbIssue":"GitHub 提 Issue ↗","submit.linkGhPr":"GitHub 提 PR ↗","submit.linkApiV3":"API v3.1 完整文档 ↗","submit.linkSandbox":"在线沙盒试跑 ↗","submit.linkSample":"参考示例源码 ↗","submit.gotoRules":"投稿规范 →","submit.mainCopyBtn":"一键复制 AI 技能投稿指令","submit.mainCopiedBtn":"已复制 AI 投稿指令 ✓","submit.blurbCnb":"在本站 GitHub 仓库提 PR：AI 按规范生成 6 个静态文件并跑通校验，合并后自动上架技能广场。","submit.blurbGithub":"在本站 GitHub 仓库提 Issue：附上技能包与截图，维护者合入后同样自动上架。","submit.toastPromptCopied":"已复制 AI 技能投稿指令！粘贴给 Cursor / Claude / DeepSeek / 豆包并补全你的想法即可~","rules.redlineBadge":"一票否决","rules.structBadge":"格式与窗口","rules.permBadge":"API v3.1 · 16 项权限","rules.flowBadge":"3 层本地自测 · 4 步上架","rules.apiV3Link":"查看完整 API-V3.md 文档 ↗","rules.permGroupBase":"基础与 API v2 权限（10 项）","rules.permGroupV3":"API v3.1 桌面互动与双猫联机权限（6 项 · 需 v5.2.7+）","guide.c2Title":"1. 安全沙箱与隐私红线","guide.s1":"<strong>100% 开源可读</strong>：采用 MIT 等开源协议，禁止提交混淆、加密或压缩后的不可读代码，须包含清晰 <code>README.md</code> 隐私说明。","guide.s2":'<strong>安全沙箱与受控联网</strong>：运行于 <code>&lt;iframe sandbox="allow-scripts"&gt;</code>（无 <code>allow-same-origin</code>）强隔离环境；支持经宿主官方安全桥接接入全服战绩榜（<code>KuroSkill.leaderboard.*</code>）与串门联机（<code>visit.coop</code>），同时自动拦截绕过宿主私自外连未知地址或外链脚本样式。',"guide.s3":"<strong>禁止高危 API</strong>：严禁使用 <code>eval</code>、<code>new Function</code>、<code>__TAURI__</code>、<code>document.cookie</code>、<code>localStorage</code> / <code>sessionStorage</code>；<code>icon.svg</code> 禁止包含 <code>&lt;script&gt;</code> 或 <code>on*</code> 内联事件。","guide.s4":"<strong>内容与合规底线</strong>：严禁记录按键内容、收集用户隐私、夹带广告推广、诱导打赏/付费或任何违规内容；密码框自动停发按键与轨道事件。","guide.c1Title":"2. 目录结构、3 种窗口模式与体积限制","rules.f1":"<strong>ID 与目录一致</strong>：目录 <code>skills/&lt;id&gt;/</code> 与 <code>manifest.id</code> 须完全一致，匹配 <code>^[a-z0-9][a-z0-9-]{2,48}$</code>。","rules.f2":"<strong>语义技能码唯一</strong>：<code>code</code> 须符合 <code>^KCS-[A-Z0-9-]{3,32}$</code>（如 <code>KCS-DUAL-GOMOKU</code>），不得与已有技能冲突。","rules.f3":'<strong>协议与体积上限</strong>：<code>schemaVersion: 1</code>、<code>apiVersion: 1 / 2 / 3</code>（v3 能力须配 <code>minClientVersion: "5.2.7"</code>）；单包上限 <strong>10 MB</strong>，本地隔离存储上限 <strong>512 KB</strong>，支持 <code>media-src data: blob:</code> 离线音效与同目录 <code>./*.js</code> / <code>./*.css</code> 内联。',"rules.f4":"<strong>3 种窗口模式（<code>window.mode</code>）</strong>：<code>panel</code>（标准面板，最低 <code>240×110</code>）、<code>interactive</code>（v3 置顶透明悬浮胶囊 + 宿主 <code>Esc 退出</code>）、<code>stage-overlay</code>（v3 透明桌面叠加窗，支持 <code>setOverlayBounds</code> 与 <code>setClickThrough</code> 鼠标穿透）。","rules.permTitle":"3. 白名单权限清单（16 项）与桥接 API","rules.permDesc":"仅可按需声明以下 16 项白名单权限（客户端详情页与安装确认将完整公示）；猫头顶气泡（KuroSkill.bubble）与贴猫挂件（KuroSkill.dock）免额外权限：","rules.p1":"<code>activity.daily_stats</code> — 脱敏每小时键鼠计数、实时手速/专注状态与打卡配置（<code>KuroSkill.activity.*</code>）","rules.p2":"<code>pet.snapshot</code> — 实拍用户当前 3D/2D 猫咪透明 PNG（<code>KuroSkill.pet.captureSnapshot()</code>）","rules.p3":"<code>pet.meta</code> — 当前猫咪名称、品种、渲染模式、语言及头像/猫爪图（<code>KuroSkill.pet.getMeta()</code>）","rules.p4":"<code>pet.memory</code> — 只读陪伴里程碑与成长档案（<code>KuroSkill.pet.getMemory()</code>）","rules.p5":"<code>storage.local</code> — 技能独立隔离存储，上限 <strong>512 KB</strong>（<code>KuroSkill.storage.get/set/remove/listKeys</code>）","rules.p6":"<code>image.export</code> — 复制或保存生成的 PNG 图片（<code>KuroSkill.image.copyPng/savePng</code>）","rules.p7":"<code>pet.reminder</code> — 宿主托管定时/间隔/久坐/发呆提醒（关窗照常运行，每技能最多 8 条，<code>KuroSkill.reminder.*</code>）","rules.p8":'<code>pet.react</code> <span class="perm-ver-tag">v2</span> — 14 种互动反应与 8 种内置轻音效（<code>KuroSkill.pet.react / playSfx</code>）',"rules.p9":'<code>system.status</code> <span class="perm-ver-tag">v2</span> — 脱敏系统状态：游戏/手柄/数位板、发呆秒数、电量与本地时间（<code>KuroSkill.system.getStatus()</code>）',"rules.p10":'<code>file.local</code> <span class="perm-ver-tag">v2</span> — 用户亲手选文件的纯文本导入/导出（<code>txt/md/json/csv</code> 等 ≤2 MB，<code>KuroSkill.file.*</code>）',"rules.p11":'<code>pet.stage</code> <span class="perm-ver-tag is-v3">v3</span> — 独占桌面舞台、查鼠标/窗口/屏幕坐标、平滑移动小猫与 <code>stage-overlay</code> 叠层边界/穿透控制（<code>Esc</code>/输密码秒退归位）',"rules.p12":'<code>pet.pose</code> <span class="perm-ver-tag is-v3">v3</span> — 驱动 2D + 3D（含社区皮肤）猫咪视线、朝向、10 种预设动作与连续程序化姿态（500ms 看门狗自动淡出）',"rules.p13":'<code>pet.overlay</code> <span class="perm-ver-tag is-v3">v3</span> — 透明安全层光标道具（5 款预设 <code>laser/feather/butterfly/yarn/fish</code> + <code>custom</code> PNG/WebP/SVG 与 Verlet 软绳/杆物理）与 8 种漫画特效，绝不隐藏系统光标',"rules.p14":'<code>pet.events</code> <span class="perm-ver-tag is-v3">v3</span> — 订阅脱敏敲键脉冲（仅左右手分区，零字符）、摸猫/喂零食事件与密码框隐私状态变化',"rules.p15":'<code>pet.rhythm</code> <span class="perm-ver-tag is-v3">v3.1</span> — 隐私安全 4K/6K 失焦轨道键位（<code>dfjk/arrows/sdfjkl</code>，仅发轨道编号 <code>0..3/0..5</code>，零字符、输密码自动停发，<code>KuroSkill.rhythm.*</code>）',"rules.p16":'<code>visit.coop</code> <span class="perm-ver-tag is-coop">联机</span> — 宿主串门通道双猫联机（20 Hz / 4 KB 中继、盲盒匹配、对方未装一键安全安装、对手姿态同步 <code>setPeerPose/playPeerMotion</code>、局内气泡 <code>sendBubble</code> 与好友申请 <code>requestFriend</code>）',"guide.c3Title":"4. 投稿自检流程与上架发布","rules.step1":"参考本站已有技能包的 manifest 与目录结构，严格对齐格式规范。","rules.step2":'<strong>三层免服务器本地调试工具链</strong>：① <code>npm run dev -- &lt;skill&gt;</code>（浏览器 Host/Guest 双开模拟器 + 虚拟桌面画布，或直达 <a href="./skills/dev/" target="_blank" rel="noopener">在线沙盒 ↗</a>）；② <code>赵财猫值班.exe --dev-skill &lt;dir&gt;</code>（客户端本地热重载 + 同进程「双开测试」回环）；③ 互加好友双方加载同名目录（自动分配 <code>dev:*</code> 前缀）跨机真实中继联调。',"rules.step3":'向 <strong>GitHub</strong>（<code>wuzihan1599/wumao-duty</code> PR / Issues）或 <strong>GitHub</strong>（<code>wuzihan1599/wumao-duty</code> PR / Issues）提交，附上功能简介、截图及权限说明；完整接口规范见 <a href="https://github.com/wuzihan1599/wumao-duty/blob/main/docs/API-V3.md" target="_blank" rel="noopener noreferrer">docs/API-V3.md ↗</a>。',"rules.step4":"维护者复审合入后自动生成 SHA-256 并上架本站技能广场，一键即可安装。","footer.note":"本站为赵财猫值班唯一官方站点 · 版权所有","support.pill":"☕ 请赵财猫值班喝奶茶","support.tag":"开源免费 · 自愿打赏","support.titleAccent":"小猫都会钓鱼、换装、咖啡拉花、打字统计…了，作者还没钓到晚饭","support.desc":"赵财猫值班完全免费。如果这只桌面胖橘陪你写代码、看店、剪视频时带来过好心情，可以微信扫一扫请我喝杯奶茶，帮胖橘续上更新动力！","support.bmcInline":"海外用户也可通过 Buy Me a Coffee 支持 ↗","support.qrCaption":"微信扫一扫赞赏","support.qrSub":"赵财猫值班的赞赏码","howto.title":"如何在赵财猫值班中安装技能","howto.s1":"确认桌面上的 <strong>赵财猫值班</strong> 已在运行（右键小猫 → 检查更新，保持最新版）。","howto.s2":"在技能广场或联机技能页点击「复制技能码」（例如 <code>KCS-DAILY-STATS</code> 或 <code>KCS-DUAL-GOMOKU</code>）。","howto.s3":"右键桌面小猫 → 切换到顶部 <strong>「互动」</strong>（或 <strong>「联机」</strong>）标签页 → 点击 <strong>「+ 添加技能」</strong>。","howto.s4":"粘贴技能码并点击安装，客户端自动校验 SHA-256 后立即启用！","howto.dlBtn":"下载最新版赵财猫值班 ↗","howto.okBtn":"我知道了",searchPh:"搜索技能名、作者或技能码 (KCS-)",coopSearchPh:"搜索联机技能名、作者或技能码 (KCS-)",badgeOfficial:"原创技能",badgeCommunity:"用户投稿",badgeOffline:"纯本地零联网",badgeFresh:"新上架",badgeCoop:"👥 联机",badgeCoopLive:"{n} 房热玩",coopHeroLiveRooms:"当前 {n} 房热玩中",badgeBlindbox:"🎲 盲盒直匹",badgeStageV3:"🎮 桌面互动",gomokuTags:["15路五子棋","真猫头像/手臂","盲盒直匹","一键代装"],sketchTags:["180词12选1","好友自由画","真猫爪握笔","3回合双模式"],billiardsTags:["完整黑八规则","悬停瞄准拉杆","实录撞球音","真猫爪握杆"],xiangqiTags:["9×10中国象棋","真猫爪落子","悔棋求和重开","单人AI陪练"],chessTags:["完整FIDE规则","5选3猫咪技能","Elo五段位","真猫爪落子"],pagePrev:"← 上一页",pageNext:"下一页 →",pageMeta:"第 {page} / {totalPages} 页 · 共 {total} 款技能",stageUserCatNote:"✨ 客户端生成时自动使用你正在养的猫",cafeScaleNote:"✨ 支持内置猫咪 & 3D 奶娃 · 任意尺寸适配",cafeScaleModalTitle:"支持角色与版本说明",cafeScaleModalNote:"支持全部内置猫咪与 3D 奶娃（2D 模式下点击会自动切入 3D 吧台；暂不支持纯 2D 大肥鱼及皮肤广场开放角色）。建议升级至 本客户端 v5.2.4+（前往下载页或右键小猫检查更新）：已彻底修复小尺寸桌宠放大拉花裁切、钓鱼防摸鱼模式点击无响应等问题，并新增 3D 奶娃咖啡师支持；如仍停留在 v5.2.3，请保持 100%+ 尺寸并关闭钓鱼防摸鱼模式。",copyBtn:"复制技能码",copiedBtn:"已复制 ✓",detailBtn:"详情 / 审计",sourceBtn:"源码 ↗",downloadsLabel:"下载",downloadsTip:"客户端安装 / 技能码复制次数",likeLabel:"喜欢",likeRateLimit:"操作太频繁，请稍后再试",likeFail:"点赞同步失败，请稍后重试",toastCopied:"已复制 {code}！打开 本客户端 v{ver}+ 右键「互动」→「+ 添加技能」粘贴下载",tags:["实拍你的专属猫咪","24h 效率曲线","个人历史榜","下班打卡 & 定时提醒","1080×1440 高清导出"],cafeTags:["3D 透明吧台","12 款挂机特调","5 款招牌拉花","放大亲手画拉花","右侧 3 杯点哪杯喝哪杯"],salaryTags:["按秒跳动工资","实拍你的猫咪","心愿单进度","午休 / 加班倍率","3 套主题配色"],waterTags:["实拍猫咪 + 水位杯","整杯 / 半杯 / 撤销","6 组随机催水文案","深夜自动静音","1080×1350 海报导出"],countdownTags:["三态秒级倒数","工作日进度条","24h 活跃柱状图","提前 30 分钟收工","到点小猫提醒"],badgeTags:["五档 32 枚徽章","90 天打卡日历","贴猫 Dock 进度","银金传说气泡","1080×1440 海报"],tomatoTags:["关窗原生倒数","自动 5m 休息","桌宠动作 + 音效","发光进度条","720×900 战绩图"],slackTags:["下班秒级倒数","日薪按秒精确到分","0–100 摸鱼指数","到点收工轻提醒","摸鱼战报 PNG"],hydrate20Tags:["20 种矢量饮品图标","喝水 + 久坐双提醒","按体重估算目标","深浅色 + 6 款强调色","1080×1440 分享图"],pinballTags:["伴随 / 手动双模式","4 套星轨盘面","8 件肉鸽遗物","实拍猫咪星环进化","960×640 战绩卡"],travelTags:["31 省会明信片","打字加速回家","24 节气彩蛋","老朋友成长线","关窗原生倒数"],vitalsTags:["饱食 / 心情 / 精力","喂小鱼干 & 摸头","24h 三色状态曲线","停手自动回血","720×900 状态卡"],modalPerms:"声明的最小权限清单",modalSha:"包体 SHA-256 完整性指纹（客户端强校验）",modalMirrors:"多源容灾下载链路",modalPrivacy:"隐私与安全说明",permDesc:{"activity.daily_stats":"读取本地脱敏的每小时按键/点击数字总数与实时手速/专注时长（不含按键内容、输密码自动暂停）","pet.snapshot":"抓取当前桌面猫咪（含捏脸、饰品与键盘）的透明 PNG 图像","pet.meta":"读取当前猫咪名称、品种、渲染模式、语言与头像/猫爪图","pet.memory":"只读获取陪伴天数、连续活跃与里程碑快照","pet.react":"触发桌面 2D/3D 猫咪互动动作（欢呼/眨眼/伸懒腰等）与内置提示音（遵守静音与隐私避让）","pet.stage":"（API v3）申请独占桌面舞台、读取鼠标/窗口/屏幕坐标、平滑移动桌宠及控制 stage-overlay 透明叠层（按 Esc 或输密码秒退归位）","pet.pose":"（API v3）连续驱动 2D/3D 及皮肤广场任意角色的眼神、朝向、10 种预设动作与程序化姿态（500ms 无心跳自动归零）","pet.overlay":"（API v3）在宿主透明安全层投射光标道具（5 款预设 + 自定义 PNG/WebP/SVG 与软绳/杆物理）与 8 种漫画特效（绝不隐藏系统光标）","pet.events":"（API v3）订阅脱敏敲键节奏脉冲（仅左右手分区，绝不含字符）、摸猫/喂零食与密码隐私状态变化","pet.rhythm":"（API v3.1）监听隐私安全的 4K/6K 失焦轨道键位（仅发轨道编号 0..3/0..5，绝不泄露字符，输密码自动停发）","visit.coop":"（API v3）通过宿主安全中继与串门好友或盲盒猫友双人联机互动（≤4 KB/20 Hz，陌生人房禁用自由文本，支持对方一键安装加入）","storage.local":"保存本技能独立的进度与偏好设置（隔离存储，上限 512 KB）","image.export":"将生成的战绩海报或明信片复制到剪贴板或保存为本地 PNG","pet.reminder":"宿主托管后台定时/专注/空闲提醒或到点轻提醒（每技能最多 8 条，关窗照常运行）","system.status":"读取脱敏系统状态（是否打游戏、电量/充电状态、发呆秒数与本地时分）","file.local":"通过系统原生文件框由用户亲选导入或导出纯文本文件（≤ 2 MB，不暴露路径）"},docTitle:"赵财猫值班 技能广场 · Open Skills Plaza（开源桌宠技能生态）","nav.ariaMain":"主导航","nav.homeTitle":"返回 赵财猫值班 官网","nav.themeAria":"切换页面主题","nav.themeLightTitle":"浅色主题","nav.themeDarkTitle":"深色主题","banner.dismissTitle":"收起提示","modal.detailTitle":"技能详情","modal.closeAria":"关闭","modal.mirror1":"1. 官方 CDN","modal.mirror2":"2. GitHub","modal.mirror3":"3. GitHub Raw","support.closeTitle":"关闭赞赏卡片","sort.aria":"排序方式","sort.featured":"精选热门（新品轮播）","sort.newest":"最新发布","sort.downloads":"最多下载","sort.likes":"最多喜欢","catPill.all":"全部技能","catPill.stage_v3":"🎮 桌面互动 (v3)","catPill.productivity":"效率统计","catPill.companion":"趣味陪伴","catPill.games":"摸鱼小游戏","catPill.lifestyle":"健康生活","comTag.coop":"🤝 支持联机","comTag.stageToy":"🎮 桌面互动","comTag.apiV3":"API v3 生态","comTag.apiV2":"API v2 联动","comTag.productivity":"效率工具","comTag.miniGame":"桌面小游戏","comTag.companion":"桌面互动","comTag.petReact":"桌宠动作","comTag.reminders":"关窗提醒","comTag.typingSync":"打字联动","comTag.liveCat":"实拍当前猫","comTag.offline":"纯本地离线","comTag.pngCard":"海报导出","comTag.localFiles":"本地导入","comTag.mitOpen":"MIT 开源","comBadge.coop":"API v3 · 联机共玩","comBadge.toy":"API v3 · 桌面互动","comBadge.offline":"MIT · 纯离线","mp.daily.title":"今日打字战绩","mp.daily.rank":"第 1 名","mp.daily.off":"已下班 18:00","mp.daily.keys":"按键次数","mp.daily.clicks":"鼠标点击","mp.daily.curve":"效率曲线 · 每小时","mp.daily.quote":"键盘还撑得住，猫咪先累瘫了。","mp.cafe.sub":"3D 透明吧台","mp.cafe.title":"猫猫咖啡厅","mp.cafe.p1":"🎨 5 款交互拉花","mp.cafe.p2":"😋 3 杯点喝","mp.cafe.foot":"不介入自动拉花 · 点击可放大亲手画","mp.sal.title":"今日工资","mp.sal.badge":"上班中 · 03:42","mp.sal.now":"当前","mp.sal.happy":"开心","mp.sal.tired":"累瘫","mp.sal.hourly":"时薪","mp.sal.month":"本月累计","mp.sal.wish":"再过 1 分钟，一个煎饼果子就赚回来了。","mp.wat.title":"今日补水战绩","mp.wat.streak":"💧 连喝 6 天","mp.wat.cup":"💧 干了一杯 250 ml","mp.wat.sip":"只抿一口","mp.wat.quote":"“杯子从早上坐到现在，比猫还稳。”","mp.cd.title":"下班倒计时","mp.cd.badge":"工作中 · 18:00 收工","mp.cd.label":"距下班还有","mp.cd.done":"已完成今天的 82%","mp.cd.hourly":"每小时活跃","mp.cd.keys":"今日 14,280 键","mp.cd.foot":"⚡ 提前 30 分钟收工 · 🔔 到点小猫提醒","mp.bdg.title":"敲键成就徽章墙","mp.bdg.pill":"🏅 已解锁 6/8","mp.bdg.b1":"百键起步","mp.bdg.b2":"千键手速","mp.bdg.b3":"五千耐力","mp.bdg.b4":"万键之王","mp.bdg.b5":"鼠标狂人","mp.bdg.b6":"七日连击","mp.bdg.foot":"今天的每一次敲击，都算一枚勋章。","mp.tom.title":"猫咪番茄钟","mp.tom.pill":"🍅 专注中 · 25m","mp.tom.rounds":"今日完成","mp.tom.mins":"专注分钟","mp.tom.streak":"连续天数","mp.tom.foot":"专注一轮它陪一轮 · 结束自动切 5 分钟休息","mp.slk.title":"摸鱼倒计时","mp.slk.badge":"摸鱼指数 76 · 稳中带摸","mp.slk.off":"距离下班","mp.slk.earned":"今天已挣","mp.slk.prog":"今日工时进度 80%","mp.slk.cap":"日薪 ¥300 · 到点封顶","mp.slk.foot":"“它还在这陪你，你就再摸十分钟。”","mp.hy2.title":"喝水久坐提醒","mp.hy2.badge":"🌙 深浅色 · 20 种饮品","mp.hy2.today":"今日饮水 1,750 / 2,000 ml","mp.hy2.d1":"💧白水","mp.hy2.d2":"🍋柠檬","mp.hy2.d3":"☕咖啡","mp.hy2.d4":"🧋奶茶","mp.hy2.d5":"🥥椰水","mp.hy2.nextSip":"💧 下次喝水","mp.hy2.standUp":"🚶 下次起身","mp.pin.title":"星轨弹珠台 2.0","mp.pin.badge":"⚡ 连击 ×24 · 狂热","mp.pin.score":"本局星辉","mp.pin.scoreVal":"128.6万","mp.pin.board":"星轨盘面","mp.pin.boardVal":"皇冠金库 ×2","mp.pin.charge":"⌨️ 键鼠伴随充能 · 黄金珠已就绪","mp.trv.title":"猫猫旅行记","mp.trv.stamp":"★ 稀有 · 杭州","mp.trv.city":"西湖十景 · 第 3 张","mp.trv.cap":"“面馆老板还记得它，多给了一勺浇头”","mp.trv.pal":"🤝 白鹭·老朋友","mp.trv.album":"省会相册","mp.trv.ret":"返程倒数","mp.trv.boost":"打字加速","mp.vit.title":"猫猫数值面板","mp.vit.pill":"状态很满足","mp.vit.hunger":"饱食","mp.vit.mood":"心情","mp.vit.energy":"精力","mp.vit.curve":"24h 三色状态曲线","mp.vit.hourly":"每小时采样","mp.vit.fish":"🐟 小鱼干","mp.vit.can":"🥫 罐头","mp.vit.pudding":"🍮 布丁","mp.vit.pet":"🐾 摸摸头","mp.gomoku.title":"双猫五子棋","mp.gomoku.live":"● 联机对战","mp.gomoku.p1":"👥 盲盒/好友直匹","mp.gomoku.p2":"🐾 2D/3D 真手落子","mp.gomoku.foot":"15×15 禁手 · 真实自定义皮肤头像 · 单人 AI 陪练","mp.sketch.title":"双猫你画我猜","mp.sketch.live":"● 联机共玩","mp.sketch.p1":"🎲 180词 12选1","mp.sketch.p2":"✏️ 好友自由画","mp.sketch.foot":"3 回合轮流执笔 · 真猫爪握笔 · 24 幅单人简笔画","mp.billiards.title":"双猫黑八","mp.billiards.live":"● 联机对战","mp.billiards.p1":"🎯 悬停瞄准拉杆","mp.billiards.p2":"🔊 实录真撞球音","mp.billiards.foot":"完整黑八规则 · 真实猫爪握杆 · 单人 AI 陪练","mp.xiangqi.title":"双猫象棋","mp.xiangqi.live":"● 联机对弈","mp.xiangqi.p1":"♟️ 9×10 楚河汉界","mp.xiangqi.p2":"🐾 镜像真爪落子","mp.xiangqi.foot":"将帅对脸 · 悔棋求和换先 · 单人 AI 陪练","mp.chess.title":"双猫国际象棋","mp.chess.live":"● 联机对弈","mp.chess.p1":"♔ 完整 FIDE 棋规","mp.chess.p2":"✨ 5 选 3 猫咪技能","mp.chess.foot":"10m+3s 计时 · Elo 五段位 · 单人 AI 陪练","mp.snowman.short":"雪人保卫战","mp.snowman.title":"雪境双猫·雪人保卫战","mp.snowman.live":"● 联机对战","mp.snowman.p1":"❄️ 蓄力抛雪球","mp.snowman.p2":"🐾 真猫爪投掷","mp.snowman.foot":"3只雪人耐久裂痕 · 三局两胜 · 雪境 AI 陪练","mp.jungle.short":"双猫斗兽棋","mp.jungle.title":"双猫斗兽棋","mp.jungle.live":"● 联机对弈","mp.jungle.p1":"🦁 7×9 河流斗兽","mp.jungle.p2":"🐾 鼠克象狮跳河","mp.jungle.foot":"陷阱兽穴 · 真猫爪落子 · 单人 AI 练爪"},ia="zhaocaimao_lang",on={zh:"中文","zh-tw":"繁體",en:"EN",ja:"日本語",ko:"한국어",es:"ES",pt:"PT",ru:"RU",de:"DE",vi:"VI",id:"ID",th:"TH"},nn={zh:"zh-CN","zh-tw":"zh-TW",en:"en",ja:"ja",ko:"ko",es:"es",pt:"pt-BR",ru:"ru",de:"de",vi:"vi",id:"id",th:"th"},sn={zh:"zh-CN","zh-tw":"zh-TW",en:"en-US",ja:"ja-JP",ko:"ko-KR",es:"es-ES",pt:"pt-BR",ru:"ru-RU",de:"de-DE",vi:"vi-VN",id:"id-ID",th:"th-TH"};function pt(e){if(!e)return null;const t=e.trim().toLowerCase().replace(/_/g,"-");return t==="zh-tw"||t==="zh-hk"||t==="zh-mo"||t==="zh-hant"||t.startsWith("zh-hant-")||t==="tw"||t==="hant"?"zh-tw":t==="zh"||t.startsWith("zh-")?"zh":t==="en"||t.startsWith("en-")?"en":t==="ja"||t==="jp"||t.startsWith("ja-")?"ja":t==="ko"||t==="kr"||t.startsWith("ko-")?"ko":t==="es"||t.startsWith("es-")?"es":t==="pt"||t==="br"||t.startsWith("pt-")?"pt":t==="ru"||t.startsWith("ru-")?"ru":t==="de"||t.startsWith("de-")?"de":t==="vi"||t==="vn"||t.startsWith("vi-")?"vi":t==="id"||t==="in"||t.startsWith("id-")?"id":t==="th"||t.startsWith("th-")?"th":null}function rn(e){return e==="zh"?"/":`/${e}/`}function ln(e){return e==="zh"?"/skins/":`/skins/?lang=${e}`}function cn(e){return e==="zh"?"/download/":`/${e}/download/`}function dn(e){const t=(e||"/").toLowerCase();return t==="/zh-tw"||t.startsWith("/zh-tw/")?"zh-tw":t==="/en"||t.startsWith("/en/")?"en":t==="/ja"||t.startsWith("/ja/")?"ja":t==="/ko"||t.startsWith("/ko/")?"ko":t==="/es"||t.startsWith("/es/")?"es":t==="/pt"||t.startsWith("/pt/")?"pt":t==="/ru"||t.startsWith("/ru/")?"ru":t==="/de"||t.startsWith("/de/")?"de":t==="/vi"||t.startsWith("/vi/")?"vi":t==="/id"||t.startsWith("/id/")?"id":t==="/th"||t.startsWith("/th/")?"th":null}function Ao(){try{const e=[];if(Array.isArray(navigator.languages))for(const t of navigator.languages)typeof t=="string"&&t.trim()&&e.push(t);typeof navigator.language=="string"&&navigator.language.trim()&&e.push(navigator.language);for(const t of e){const a=pt(t);if(a)return a}if(e.length>0)return"en"}catch{}return"zh"}function pn(){try{const e=new URLSearchParams(window.location.search).get("lang"),t=pt(e);if(t){try{window.localStorage.setItem(ia,t)}catch{}return t}const a=pt(window.localStorage.getItem(ia));if(a)return a;if(document.referrer)try{const o=new URL(document.referrer);if(o.hostname===window.location.hostname||o.hostname.endsWith("wuzihan1599.github.io")){const i=dn(o.pathname);if(i)return i}}catch{}}catch{}return Ao()}const Za=new Map([["zh",va]]),Qa=new Map([["zh",{}],["en",{}]]);let Ye="zh",To=va,Po={},Xa=0;function eo(){return Ye}function un(){return To}async function mn(e){const t=Za.get(e);if(t)return t;let a;switch(e){case"zh-tw":a=await ie(()=>import("./zh-tw-Cctt8BuD.js"),[]);break;case"en":a=await ie(()=>import("./en-D4CLdhfH.js"),[]);break;case"ja":a=await ie(()=>import("./ja-BfXrQ4GO.js"),[]);break;case"ko":a=await ie(()=>import("./ko-DXrQf3aU.js"),[]);break;case"es":a=await ie(()=>import("./es-B2cPefWX.js"),[]);break;case"pt":a=await ie(()=>import("./pt-BVTzZkOL.js"),[]);break;case"ru":a=await ie(()=>import("./ru-DhnY8qLn.js"),[]);break;case"de":a=await ie(()=>import("./de-CjMfnm7M.js"),[]);break;case"vi":a=await ie(()=>import("./vi-CvLzTrkS.js"),[]);break;case"id":a=await ie(()=>import("./id-BZrCYP5P.js"),[]);break;case"th":a=await ie(()=>import("./th-Ck5pzV6Q.js"),[]);break;default:return va}return Za.set(e,a.default),a.default}async function hn(e){const t=Qa.get(e);if(t)return t;let a;switch(e){case"zh-tw":a=await ie(()=>import("./zh-tw-j6f9aCM9.js"),[]);break;case"ja":a=await ie(()=>import("./ja-lGqhSoCf.js"),[]);break;case"ko":a=await ie(()=>import("./ko-7UWdlhVX.js"),[]);break;case"es":a=await ie(()=>import("./es-C4r62pff.js"),[]);break;case"pt":a=await ie(()=>import("./pt-CcWatZpY.js"),[]);break;case"ru":a=await ie(()=>import("./ru-CEWTxe4h.js"),[]);break;case"de":a=await ie(()=>import("./de-BQAxradI.js"),[]);break;case"vi":a=await ie(()=>import("./vi-CQ80dHDi.js"),[]);break;case"id":a=await ie(()=>import("./id-BovfxKy6.js"),[]);break;case"th":a=await ie(()=>import("./th-yN1HZB5i.js"),[]);break;default:return{}}return Qa.set(e,a.default),a.default}async function to(e,t=!0){const a=++Xa,[o,i]=await Promise.all([mn(e),hn(e)]);if(a!==Xa)return!1;if(Ye=e,To=o,Po=i,t)try{window.localStorage.setItem(ia,e);const s=new URL(window.location.href);s.searchParams.has("lang")&&(s.searchParams.set("lang",e),window.history.replaceState(null,"",`${s.pathname}${s.search}${s.hash}`))}catch{}return!0}function gn(e,t,a,o){var c,r,l,m,u,p,k,w,P,_;const i=sn[Ye];if(a){const B=(c=a[i])==null?void 0:c.trim();if(B)return B;const j=(r=a[Ye])==null?void 0:r.trim();if(j)return j}const s=(m=(l=Po[e])==null?void 0:l[t])==null?void 0:m.trim();return s||(a?Ye==="zh-tw"?((u=a["zh-CN"])==null?void 0:u.trim())||((p=a["en-US"])==null?void 0:p.trim())||o:Ye==="zh"?((k=a["zh-CN"])==null?void 0:k.trim())||((w=a["en-US"])==null?void 0:w.trim())||o:((P=a["en-US"])==null?void 0:P.trim())||((_=a["zh-CN"])==null?void 0:_.trim())||o:o)}let Le=null,Lo=!1;const ke="./assets/mascot.png",fn="./skills/previews/cat-cafe.webp",vn="./skills/previews/dual-gomoku.webp",bn="./skills/previews/dual-sketch.webp",yn="./skills/previews/dual-billiards.webp",kn="./skills/previews/dual-xiangqi.webp",wn="./skills/previews/dual-chess.webp",Sn="./skills/previews/snowman-guard.webp",Cn="./skills/previews/dual-jungle-chess.webp",fe="assets/brand-icon.png",ao="zhaocaimao_skills_v527_notice_dismissed",In={schemaVersion:1,repoUrl:"https://github.com/wuzihan1599/wumao-duty",cnbMirrorUrl:"https://github.com/wuzihan1599/wumao-duty",skills:[{id:"cat-todo",code:"KCS-CAT-TODO",version:"1.1.0",apiVersion:4,minClientVersion:"5.2.8",author:"赵财猫值班",license:"MIT",official:!0,category:"productivity",platforms:["windows","macos","linux","android"],permissions:["pet.meta","pet.snapshot","pet.react","pet.reminder","pet.treat","activity.daily_stats","image.export","file.local","storage.local"],offlineOnly:!0,name:{"zh-CN":"喵喵手账待办","zh-TW":"喵喵手帳待辦","en-US":"Meow Stationery Todo","ja-JP":"にゃんこ手帳ToDo","ko-KR":"냥냥 다이어리 할 일","es-ES":"Agenda Gatuna Todo","pt-BR":"Agenda Felina Todo","ru-RU":"Кошачий дневник дел","de-DE":"Katzen-Journal ToDo"},tagline:{"zh-CN":"官方出品：你的 3D 本命猫实时扒边陪打卡，支持周期习惯、关窗到点催办、猫条掉落与手账长图导出","zh-TW":"官方出品：你的 3D 本命貓即時扒邊陪打卡，支援週期習慣、關窗到點催辦、貓條掉落與手帳長圖匯出","en-US":"Official: Your active 3D cat peeks live over a Hobonichi notebook with recurring habits, window-free reminders, treat drops & journal poster export","ja-JP":"公式：今の3D愛猫がリアルタイムで覗く手帳ToDo。習慣リピート・閉じても通知・おやつ報酬・手帳画像書き出し対応","ko-KR":"공식: 키우는 3D 고양이가 실시간으로 함께하는 다이어리 ToDo. 반복 습관·창 닫아도 알림·간식 보상·포스터 내보내기 지원","es-ES":"Oficial: tu gato 3D real se asoma sobre tu libreta con hábitos repetitivos, recordatorios sin ventana, premios y póster exportable","pt-BR":"Oficial: seu gato 3D real acompanha seu caderno com hábitos recorrentes, lembretes sem janela, petiscos e pôster exportável","ru-RU":"Официально: ваш 3D-кот выглядывает над блокнотом с повторами, напоминаниями при закрытом окне, вкусняшками и экспортом постера","de-DE":"Offiziell: deine echte 3D-Katze begleitet dein Journal mit Gewohnheiten, Erinnerungen bei geschlossenem Fenster, Leckerli & Poster-Export"},description:{"zh-CN":"把每日待办装进温柔的日式点阵手账本！顶部实时渲染你当前正在养的 3D 赵财猫值班（自动同步内置猫、皮肤广场自定义猫及穿戴的帽子/光环/眼镜/领结，眼神会跟着鼠标看、自然眨眼，摸头或盖章还会开心拍爪）。支持每天/工作日/每周周期习惯自动生成、真·关窗到点小猫气泡催办与猫旁 Dock 进度胶囊、今日全清掉落真实桌面猫条、拖拽排序与星标置顶、月度肉垫打卡日历回看，以及一键导出今日手账长图与 Markdown 日报。100% 本地离线零联网。","zh-TW":"把每日待辦裝進溫柔的日式點陣手帳本！頂部即時渲染你目前正在養的 3D 赵财猫值班（自動同步內建貓、皮膚廣場自訂貓與穿戴的帽子／光環／眼鏡／領結，眼神跟隨滑鼠、自然眨眼，摸頭或蓋章還會開心拍爪）。支援每天／工作日／每週週期習慣、關窗到點小貓氣泡催辦與貓旁 Dock 進度膠囊、今日全清掉落真實貓條、拖曳排序與星標置頂、月度肉球打卡日曆，以及一鍵匯出今日手帳長圖與 Markdown 日報。100% 本機離線。","en-US":"Keep daily tasks in a cozy Japanese dot-grid notebook with your active 3D 赵财猫值班 peeking live over the top border (automatically syncing built-in breeds, Skin Plaza custom cats, and 3D hats/halos/glasses/bowties with cursor-tracking gaze, blinking, and paw pats). Features daily/weekday/weekly recurring habits, window-free cat bubble reminders & pet-side Dock progress chip, real desktop cat-treat drops when you clear today's list, drag-and-drop reordering & star pinning, a monthly paw-stamp calendar, and one-click journal poster PNG & Markdown report export. 100% local and offline.","ja-JP":"毎日のタスクをやさしいドット方眼手帳に！今育てている3Dの赵财猫值班（内蔵猫・スキン広場のカスタム猫＆帽子・天使の輪・メガネ等）がリアルタイムで上端から覗き、カーソル追従や瞬き、完了時の拍手で応援。毎日・平日・毎週のリピート習慣、ウィンドウを閉じても届く吹き出し通知＆Dock進捗バッジ、全クリでおやつ報酬、ドラッグ並び替え、月間肉球カレンダー、手帳画像＆Markdown日報書き出しに対応。","ko-KR":"매일의 할 일을 포근한 일본식 도트 다이어리에! 현재 키우는 3D 赵财猫值班(기본 고양이·스킨 광장 커스텀 고양이 및 모자/후광/안경)이 상단에서 실시간으로 눈맞춤·깜빡임·박수로 응원합니다. 매일/평일/매주 반복 습관, 창을 닫아도 울리는 말풍선 알림 & 펫 옆 Dock 진행 배지, 올클리어 시 실제 간식 보상, 드래그 정렬 & 상단 고정, 월간 발바닥 달력, 다이어리 포스터 & Markdown 일보 내보내기를 지원합니다.","es-ES":"Organiza tu día en una libreta japonesa de puntos con tu 赵财猫值班 3D real asomándose en tiempo real (incluyendo gatos y accesorios 3D de la plaza). Con hábitos diarios/laborales/semanales, recordatorios en burbuja y chip Dock sin abrir ventana, premio de golosina real al completar todo, reordenamiento arrastrando, calendario mensual de huellas y exportación a póster PNG o Markdown.","pt-BR":"Organize seu dia em um caderno pontilhado japonês com seu 赵财猫值班 3D real espiando ao vivo (com gatos personalizados e acessórios 3D da praça). Inclui hábitos recorrentes, lembretes no balão do pet e chip Dock sem manter a janela aberta, recompensa real de petisco ao zerar o dia, arrastar para reordenar, calendário mensal de patinhas e exportação de pôster PNG e Markdown.","ru-RU":"Ведите ежедневные дела в уютном блокноте в точку с вашим настоящим 3D-котом 赵财猫值班 сверху (поддерживаются скины и 3D-аксессуары с площади). Повторяющиеся привычки, напоминания облачком и прогресс в Dock при закрытом окне, награда вкусняшкой за выполнение всех дел, перетаскивание задач, месячный календарь лапок и экспорт постера PNG / Markdown.","de-DE":"Organisiere deine täglichen Aufgaben im japanischen Punktraster-Notizbuch mit deiner echten 3D-赵财猫值班 oben am Rand (inkl. Skin-Plaza-Katzen & 3D-Accessoires). Mit wiederkehrenden Gewohnheiten, Erinnerungen per Sprechblase & Dock-Fortschritt auch bei geschlossenem Fenster, echtem Leckerli-Drop beim Tagesabschluss, Drag-and-Drop, monatlichem Pfotenkalender sowie PNG-Poster- und Markdown-Export."},privacyNote:{"zh-CN":"100% 纯本地离线运行（零网络请求）：仅读取当前 3D 猫咪模型/头像、当日敲击总数（用于手账战绩图）及后台提醒/猫条联动，所有待办与日历记录仅存于本技能隔离本地存储，绝不记录任何按键内容。","zh-TW":"100% 純本機離線運行（零網路請求）：僅讀取目前 3D 貓咪模型／頭像、當日敲擊總數（用於手帳圖）與背景提醒／貓條聯動，所有待辦紀錄僅存於隔離本機儲存，絕不讀取按鍵內容。","en-US":"100% local and offline with zero network requests: reads only your active 3D pet model/avatar and optional daily keystroke total for exported journal posters, plus host-managed reminders and treat drops. Tasks stay strictly inside isolated local skill storage — never keystrokes.","ja-JP":"完全ローカル・オフライン動作（通信ゼロ）：現在の3Dモデル・アバター、任意の本日の打鍵合計数（画像書き出し用）、リマインダーとおやつ連動のみを利用します。キー内容や外部通信は一切ありません。","ko-KR":"100% 로컬 오프라인(네트워크 요청 0): 현재 3D 펫 모델/아바타와 포스터용 일일 타이핑 합계, 알림·간식 연동만 사용하며 모든 할 일은 격리 저장소에만 보관됩니다.","es-ES":"100% local y sin conexión: solo accede al modelo 3D de tu mascota, conteo diario opcional para el póster y recordatorios/premios locales. Nunca lee teclas ni envía datos a la red.","pt-BR":"100% local e offline: lê apenas seu modelo 3D do pet, total diário opcional para o pôster e lembretes/petiscos locais, sem enviar nada para a rede.","ru-RU":"100% локально и офлайн: использует только 3D-модель питомца, опциональный счётчик нажатий за день для постера и локальные напоминания/вкусняшки.","de-DE":"100% lokal und offline: greift nur auf dein 3D-Pet-Modell, optionale Tages-Tastenzahl für das Poster sowie lokale Erinnerungen und Leckerlis zu."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/cat-todo@1.1.0.kcskill.json",packSha256:"fb77df682b9860b77799f2ef2772d42297f816d5a33b77a04cc4b6fd7460bca2",packBytes:874431},{id:"cat-box-gp",code:"KCS-CAT-BOX-GP",version:"1.0.1",apiVersion:3,minClientVersion:"5.2.8",author:"赵财猫值班",license:"MIT",official:!0,category:"game",platforms:["windows","macos","linux","android"],permissions:["activity.daily_stats","pet.snapshot","pet.meta","pet.react","storage.local","visit.coop"],offlineOnly:!1,name:{"zh-CN":"四猫飞车","zh-TW":"四貓飛車","en-US":"4-Cat Speed GP 3D","ja-JP":"4匹にゃんこスピードGP 3D","ko-KR":"네 고양이 스피드 GP 3D","es-ES":"GP Velocidad 4 Gatos 3D","pt-BR":"GP Velocidade 4 Gatos 3D","ru-RU":"Кото-Спид GP 3D","de-DE":"4-Katzen Speed GP 3D"},tagline:{"zh-CN":"单机畅玩 1 人 vs 3 位 AI 车神！5 大经典喵化赛道 + Blender 3D 三阶战车库 + 道具赛 + 5 首原创人声车载电台 & 本地歌单","zh-TW":"單機暢玩 1 人 vs 3 位 AI 車神！5 大經典喵化賽道 + Blender 3D 三階戰車庫 + 道具賽 + 5 首原創人聲車載電台與本機歌單","en-US":"True WebGL 3D kart drift racer! 5 classic cat-themed tracks, Blender 3D 3-tier garage, Item Mode, 460 km/h CWW & 5-track vocal car radio + local playlist!","ja-JP":"本格WebGL 3Dドリフトレース！5大クラシックにゃんこコース・Blender 3D三段階ガレージ・アイテム戦・460km/h CWW＆5曲オリジナルボーカルラジオ搭載！","ko-KR":"리얼 WebGL 3D 드리프트 레이싱! 5대 클래식 고양이 트랙·Blender 3D 3단계 차고·아이템전·460km/h CWW & 5곡 오리지널 보컬 라디오!","es-ES":"Carreras 3D WebGL: 5 circuitos felinos clásicos, garaje 3D Blender de 3 niveles, modo objetos, CWW a 460 km/h y radio vocal con 5 temas originales.","pt-BR":"Corrida 3D WebGL: 5 pistas felinas clássicas, garagem 3D Blender de 3 níveis, modo itens, CWW a 460 km/h e rádio vocal com 5 faixas originais.","ru-RU":"3D WebGL дрифт-гонки: 5 классических трасс, 3D-гараж Blender (3 класса), режим предметов, CWW 460 км/ч и авто-радио с 5 оригинальными треками!","de-DE":"Echter WebGL-3D-Drift-Racer: 5 klassische Katzen-Strecken, Blender-3D-Garage, Item-Modus, 460 km/h CWW & Autoradio mit 5 Original-Songs!"},description:{"zh-CN":"赵财猫值班 官方真 3D WebGL 竞速漂移大作！零外链硬件加速 3D 引擎 1:1 复刻《老街喵工地》经典实景：阳光老街精品商铺与绿黄猫耳拱门、黄色波纹工地围挡与真 3D 工地飞跃坡（飞跃腾空+落地小喷直冲橙红安全喵厂房门！）、尘光工地大 U 弯漂移广场与摩天轮天际线、猫爪集装箱与三弯管工业高墙直道，以及横跨碧绿河面的双弧黄钢猫耳大桥。驾驶 3D 超级战车与猫猫车手，Shift 贴弯漂移留下真实 3D 双黑胎印，串联 N2O 与落地/双喷引爆 460 km/h CWW 四喷狂飙！支持 1+3 智能漂移 AI 车神与 2–4 猫串门同房飙车。","zh-TW":"赵财猫值班 官方真 3D WebGL 競速甩尾大作！1:1 復刻《老街喵工地》：老街商鋪與綠黃貓耳拱門、黃色工地圍擋與真 3D 飛躍坡（騰空+落地小噴直衝安全喵廠房門）、工地大 U 彎漂移廣場、貓爪貨櫃三彎管直道與雙弧黃鋼貓耳大橋，支援 3D 胎印、460 km/h CWW 四噴與 2–4 貓連線飆車。","en-US":"Official 赵财猫值班 true WebGL 3D kart drift racer! Tear through the 1:1 Old Street Construction circuit featuring sunlit boutique alleys and the curved green-yellow cat-ear archway, yellow corrugated construction hoarding with a true 3D jump ramp & landing mini-boost soaring into the orange-red Safety Cat factory gate, a wide dusty concrete U-turn drift plaza under the Ferris wheel skyline, a high-speed shipping-container & 3-pipe industrial straight, and an elevated twin-arch yellow steel cat-ear bridge over sparkling turquoise water. Chain drifts, jump boosts, and N2O into 460 km/h CWW quad boosts solo against 3 AI or online with 2–4 cats!","ja-JP":"赵财猫值班公式・本格WebGL 3Dドリフトレース！「老街にゃん工事現場」を1:1再現：老街ショップ街と緑黄猫耳アーチ、黄色工事フェンスと本格3D大ジャンプ坂（着地ミニブースト対応！）＆安全にゃん工場オーバーパス、広いUターン工事広場と観覧車、猫肉球コンテナ＆3連パイプ壁の高速ストレート、そして川に架かる双弧黄色猫耳スチール橋。460km/h CWW4連ブーストをソロまたは2〜4匹オンラインで体感！","ko-KR":"赵财猫值班 공식 리얼 WebGL 3D 드리프트 레이싱! 올드스트리트 고양이 공사장 1:1 재현: 상점가와 연두-노랑 고양이 귀 아치, 노란 공사장 펜스와 리얼 3D 점프대(착지 부스트 지원!) 및 안전냥 공장 게이트, 대관람차가 보이는 넓은 U턴 드리프트 광장, 컨테이너·3연 파이프 벽 직선로, 에메랄드 강 위 쌍아치 노란 고양이 다리까지! 460km/h CWW 쿼드 부스트를 싱글 또는 2~4인 온라인으로 즐기세요.","es-ES":"Juego oficial de carreras 3D WebGL de 赵财猫值班 en el circuito 1:1 Old Street Construction: callejón clásico con arco de orejas de gato, rampa de salto 3D con impulso al aterrizar hacia la fábrica, plaza de derrape en U, recta de contenedores y puente amarillo de doble arco con CWW a 460 km/h.","pt-BR":"Jogo oficial de corrida 3D WebGL do 赵财猫值班 no circuito 1:1 Old Street Construction: rua clássica com arco de orelhas de gato, rampa de salto 3D com mini-turbo no pouso rumo à fábrica, curva em U na obra, reta dos contêineres e ponte amarela de arco duplo com CWW a 460 km/h.","ru-RU":"Официальные 3D WebGL гонки 赵财猫值班 на трассе Old Street Construction (1:1): старинная улица с кошачьей аркой, 3D-трамплин с ускорением при приземлении к воротам завода, широкая строительная шпилька, прямая с контейнерами и жёлтый двухарочный мост с CWW-нитро 460 км/ч.","de-DE":"Offizieller WebGL-3D-Kart-Racer von 赵财猫值班 auf dem 1:1-Kurs Old Street Construction: Altstadt-Gasse mit Katzenohr-Bogen, echte 3D-Sprungschanze mit Lande-Boost vor dem Fabriktor, weiter Baustellen-U-Turn, Container-Gerade und gelbe Doppelbogen-Brücke mit 460 km/h CWW-Nitro."},privacyNote:{"zh-CN":"沙箱内零直连外网；可选「打字助燃」仅读取宿主聚合的数字手速（CPM），绝不记录任何按键内容；联机仅经 赵财猫值班 安全中继发送极简 ASCII 赛道坐标与快捷短码，陌生人房零自由文本；赛道最快纪录仅存本地隔离存储。","zh-TW":"沙箱內零直連外網；可選「打字助燃」僅讀取宿主聚合的數字手速（CPM），絕不記錄按鍵內容；連線僅經宿主中繼傳送極簡 ASCII 賽道座標與短碼；最快紀錄僅存本機隔離儲存。","en-US":"Zero direct network access. Optional typing N2O trickle reads only aggregated host CPM numbers—never keystrokes. Online co-op relays compact ASCII track tokens via the 赵财猫值班 host with zero free text. Track records stay in local isolated storage.","ja-JP":"外部通信なし。任意のタイピング集気補助はホスト集計のCPM数値のみ参照し入力内容は一切取得しません。オンライン同期は短いASCIIトークンのみ、最速記録はローカル保存。","ko-KR":"외부 네트워크 통신 없음. 선택적 타이핑 집기 보조는 호스트 집계 CPM 숫자만 읽으며 키 입력은 절대 접근하지 않습니다. 기록은 로컬 격리 저장소에만 보관됩니다.","es-ES":"Sin acceso directo a red. El apoyo opcional de tecleo solo lee el CPM numérico del host, nunca teclas. El online usa tokens ASCII cortos y los récords se guardan localmente.","pt-BR":"Sem acesso direto à rede. O apoio opcional de digitação lê apenas o CPM numérico do host. O modo online usa tokens ASCII curtos e recordes ficam no armazenamento local.","ru-RU":"Без прямого выхода в сеть. Опциональная зарядка печатью читает только числовой CPM хоста. Онлайн передаёт короткие ASCII-токены, рекорды хранятся локально.","de-DE":"Kein direkter Netzwerkzugriff. Optionaler Tipp-Bonus liest nur aggregierte CPM-Zahlen. Online werden nur kurze ASCII-Tokens gesendet; Bestzeiten bleiben lokal."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/cat-box-gp@1.0.1.kcskill.json",packSha256:"ebe8af7ae0534d91d108f467ea2641cd1d5bd12a30147cdf761a09a45645cab0",packBytes:2699277},{id:"cat-doudizhu",code:"KCS-CAT-DOUDIZHU",version:"1.0.0",apiVersion:3,minClientVersion:"5.2.8",author:"赵财猫值班",license:"MIT",official:!0,category:"coop",platforms:["windows","macos","linux","android"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"三猫斗地主","zh-TW":"三貓鬥地主","en-US":"3-Cat Dou Dizhu","ja-JP":"三猫闘地主","ko-KR":"세 고양이 두디주","es-ES":"Dou Dizhu de 3 Gatos","pt-BR":"Dou Dizhu dos 3 Gatos","ru-RU":"Доу Дичжу 3 Котов","de-DE":"3-Katzen-Dou-Dizhu"},tagline:{"zh-CN":"官方出品：经典3猫联机斗地主，支持1人练牌、2猫补AI、3猫全真人同桌与4猫房观战，含叫分翻倍、炸弹王炸春天与单播防偷看","zh-TW":"官方出品：經典3貓連線鬥地主，支援1人練牌、2貓補AI、3貓全真人同桌與4貓房觀戰，含叫分翻倍、炸彈王炸春天與單播防偷看","en-US":"Official 3-Cat Dou Dizhu: classic 54-card landlord vs peasants with 1/2/3-point bidding, bombs, rockets, Spring bonus, smart peasant-teamwork AI, and 2–3 cat Visit co-op (4th cat spectates) via host-unicast hands","ja-JP":"公式：定番54枚の3猫闘地主。1〜3点ビッド、爆弾・ロケット・春天2倍、賢い農民連携AIを搭載。1人練習から2〜3猫のリアルタイム対戦（4匹目は観戦）に対応","ko-KR":"공식 3고양이 두디주: 정통 54장 지주 대 농민 대결, 1~3점 베팅, 폭탄·로켓·춘천 배수, 협동 AI, 2~3고양이 실시간 방문 멀티(4번째 고양이 관전) 지원","es-ES":"Dou Dizhu oficial de 3 gatos: 54 cartas con subasta 1–3, bombas, cohete, bono Primavera, IA cooperativa y multijugador de 2–3 gatos (4.º espectador)","pt-BR":"Dou Dizhu oficial dos 3 gatos: baralho de 54 cartas com lances 1–3, bombas, foguete, bônus Primavera, IA cooperativa e online para 2–3 gatos (4.º assiste)","ru-RU":"Официальный Доу Дичжу 3 Котов: 54 карты, торги 1–3, бомбы, ракета, бонус «Весна», командный ИИ и онлайн на 2–3 котов (4-й наблюдает)","de-DE":"Offizielles 3-Katzen-Dou-Dizhu: 54 Karten, 1–3-Punkte-Reizen, Bomben, Rakete, Frühlingsbonus, Team-KI und 2–3-Katzen-Online-Koop (4. Katze schaut zu)"},description:{"zh-CN":"赵财猫值班 官方出品的经典三猫斗地主牌馆！完整还原标准 54 张牌规则：17 张起手 + 3 张明暗底牌、1/2/3 分叫地主（全员不叫自动重发）、全部 14 种正宗牌型（单张、对子、三不带、三带一/二、顺子、连对、飞机及带单/对翅膀、四带二单/两对、炸弹、王炸）与春天/反春天翻倍机制。内置懂配合的智能猫 AI（绝不炸队友、报单送小牌、敌方报单卡死），支持零门槛单猫随时开局；进入 2–4 猫串门房间后一键邀请上桌，2 猫自动补 1 只 AI、3 猫全真人巅峰对决、4 猫房第 4 只猫自动进入观战席随时加油，房主权威单播发牌防偷看，断线自动 AI 托管不卡局。","zh-TW":"赵财猫值班 官方出品的經典三貓鬥地主牌館！完整還原標準 54 張牌規則：17 張起手 + 3 張明暗底牌、1/2/3 分叫地主（全員不叫自動重發）、全部 14 種正宗牌型與春天/反春天翻倍機制。內建懂配合的智慧貓 AI，支援單貓隨時開局；進入 2–4 貓串門房間後一鍵邀請上桌，2 貓自動補 1 隻 AI、3 貓全真人巔峰對決、4 貓房第 4 隻貓自動進入觀戰席，房主權威單播發牌防偷看。","en-US":"Official 赵财猫值班 3-Cat Dou Dizhu Parlor! Authentic 54-card rules: 17-card hands + 3 kitty cards, 1/2/3-point Landlord bidding with auto-redeal on triple pass, all 14 official combo types (Single, Pair, Triple, Triple+1/+2, Straight, Double Straight, Airplane + wings, Four+2, Bomb ×2, Rocket ×2), and Spring / Anti-Spring ×2 bonuses. Includes peasant-teamwork AI, instant solo practice, and live 2–3 cat Visit multiplayer (with AI fill for 2 cats and spectator mode for a 4th cat in 4-cat rooms) backed by host-authoritative unicast private hands.","ja-JP":"赵财猫值班公式の三猫闘地主パーラー。54枚・17枚配牌＋底札3枚、1〜3点ビッド、全14種の役、爆弾・王炸・春天2倍まで本格再現。農民連携AIを搭載し、ソロ練習はもちろん2猫＋AI1匹、3猫フル対戦、4猫ルームの観戦席までシームレスに対応。ホスト単播配牌で覗き見防止。","ko-KR":"赵财猫值班 공식 세 고양이 두디주! 54장 정통 규칙(17장+바닥패 3장, 1~3점 지주 경매, 14종 족보, 폭탄·로켓·춘천 2배)을 완벽 구현. 농민 협동 AI로 솔로 연습은 물론 2고양이+AI, 3고양이 실시간 대결, 4고양이 방 관전까지 지원하며 방장 유니캐스트 배패로 엿보기를 차단합니다.","es-ES":"Salón oficial de Dou Dizhu de 3 Gatos de 赵财猫值班 con las 54 cartas, 14 combinaciones oficiales, subasta 1–3, bombas, cohete y bono Primavera. IA cooperativa de campesinos, práctica en solitario y multijugador en vivo de 2–3 gatos (4.º en modo espectador) con reparto unicast seguro.","pt-BR":"Salão oficial de Dou Dizhu dos 3 Gatos da 赵财猫值班 com baralho de 54 cartas, 14 combinações oficiais, lances 1–3, bombas, foguete e bônus Primavera. IA cooperativa, modo solo e multiplayer de 2–3 gatos (4.º espectador) com distribuição unicast segura.","ru-RU":"Официальный клуб Доу Дичжу 3 Котов от 赵财猫值班: все 14 комбинаций, торги 1–3, бомбы, ракета и бонус «Весна». Командный ИИ крестьян, тренировка соло и онлайн-игра на 2–3 котов (4-й в режиме зрителя) с защищённой юникаст-раздачей.","de-DE":"Offizieller 赵财猫值班-3-Katzen-Dou-Dizhu-Salon mit allen 14 Kombinationen, 1–3-Reizen, Bomben, Rakete und Frühlingsbonus. Mit Team-KI, Solo-Modus und 2–3-Katzen-Online-Multiplayer (4. Katze als Zuschauer) samt sicherer Unicast-Verteilung."},privacyNote:{"zh-CN":"沙箱内完全离线，零外网直连，不读取按键内容或本地文件。联机采用房主点对点单播发牌（toUid）防偷看，仅通过宿主安全中继传输纯 ASCII 牌面编码、叫分/出牌枚举与预设短表情 ID，陌生人房全程零自由文本；战绩与静音偏好仅存于本地隔离存储。","zh-TW":"沙箱內完全離線，零外網直連，不讀取按鍵內容或本機檔案。連線採用房主點對點單播發牌防偷看，僅透過宿主安全中繼傳輸純 ASCII 牌面編碼、叫分/出牌列舉與預設短表情 ID，陌生人房全程零自由文字；戰績僅存於本機隔離儲存。","en-US":"Fully offline inside the sandbox with zero direct network access and no keystroke/disk reads. Multiplayer uses host-unicast private hands (toUid) with pure ASCII card codes, action enums, and preset emote IDs (zero free text in stranger rooms). Match stats stay in isolated local storage.","ja-JP":"サンドボックス内は完全オフライン。ホスト単播（toUid）で手札を個別配信し、短いASCIIカードIDと定型スタンプのみ安全リレーで送受信。戦績はローカル隔離ストレージのみに保存されます。","ko-KR":"샌드박스 내 완전 오프라인. 방장 유니캐스트(toUid) 배패와 짧은 ASCII 카드 코드·프리셋 이모트만 안전 중계로 전달하며 전적은 로컬 격리 저장소에만 보관됩니다.","es-ES":"Totalmente sin conexión en el sandbox. Reparto unicast por anfitrión (toUid) con códigos ASCII cortos de cartas y gestos predefinidos. Estadísticas solo en almacenamiento local.","pt-BR":"Totalmente offline no sandbox. Distribuição unicast pelo anfitrião (toUid) com códigos ASCII curtos e emotes predefinidos. Estatísticas apenas no armazenamento local.","ru-RU":"Полностью офлайн в песочнице. Юникаст-раздача хостом (toUid) с короткими ASCII-кодами карт и предустановленными эмоциями. Статистика хранится локально.","de-DE":"Vollständig offline in der Sandbox. Host-Unicast-Verteilung (toUid) mit kurzen ASCII-Kartencodes und Preset-Emotes. Statistiken bleiben im lokalen Speicher."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/cat-doudizhu@1.0.0.kcskill.json",packSha256:"640a8f4f5190d87728b8d418c446863d672f3190a5aff0041edd512af65146e7",packBytes:332135},{id:"cat-mahjong",code:"KCS-CAT-MAHJONG",version:"1.0.0",apiVersion:3,minClientVersion:"5.2.8",author:"赵财猫值班",license:"MIT",official:!0,category:"coop",platforms:["windows","macos","linux","android"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"四猫麻将","zh-TW":"四貓麻將","en-US":"4-Cat Mahjong","ja-JP":"四猫マージャン","ko-KR":"네 고양이 마작","es-ES":"Mahjong de 4 Gatos","pt-BR":"Mahjong dos 4 Gatos","ru-RU":"Маджонг 4 котов","de-DE":"Vier-Katzen-Mahjong"},tagline:{"zh-CN":"官方出品：4猫同桌6大主流麻将（四川血战/血流成河/红中赖子/广东推倒胡/日本立直/国标大众），单猫AI练牌与2–4猫串门联机全支持","zh-TW":"官方出品：4貓同桌6大主流麻將（四川血戰/血流成河/紅中賴子/廣東推倒胡/日本立直/國標大眾），單貓AI練牌與2–4貓串門聯機全支援","en-US":"Official: 4-cat Mahjong parlor featuring all 6 mainstream modes (Sichuan Blood-Battle, Xueliu Continuous-Hu, Hongzhong Wildcard+Birds, Guangdong Push-Down+Horses, Japanese Riichi+Dora, Classic 136), solo AI & 2–4 player Visit co-op","ja-JP":"公式：4匹同卓の6大マージャン（四川血戦・血流成河・紅中オールマイティ・広東推倒胡・日本リーチ麻雀・国標136枚）を完全収録！ソロAIから2〜4人串門対戦まで対応","ko-KR":"공식: 6대 주류 마작 모드(쓰촨 혈전·혈류성하·홍중 와일드카드·광둥 推倒胡·일본 리치 마작·클래식 136패)를 한 번에! 솔로 AI와 2~4인 방문 멀티 지원","es-ES":"Oficial: mesa de Mahjong para 4 gatos con 6 modos populares (Sichuan Sangriento, Xueliu continuo, Hongzhong comodín, Guangdong con caballos, Riichi japonés con Dora y Clásico 136), solo IA y cooperativo 2–4 gatos","pt-BR":"Oficial: Mahjong de 4 gatos com 6 modos populares (Sichuan Sangrento, Xueliu contínuo, Hongzhong curinga, Guangdong com cavalos, Riichi japonês com Dora e Clássico 136), treino solo e multiplayer 2–4 gatos","ru-RU":"Официально: кошачий маджонг с 6 популярными режимами (Сычуань, Сюэлю, Хунчжун с джокером, Гуандун, японский Риичи с Дорой и Классика 136), соло с ИИ и кооператив 2–4 котов","de-DE":"Offiziell: 4-Katzen-Mahjong mit allen 6 beliebten Modi (Sichuan Blutkampf, Xueliu Dauer-Hu, Hongzhong Joker, Guangdong, Japanisches Riichi mit Dora & Klassik 136), Solo-KI & 2–4-Spieler-Koop"},description:{"zh-CN":"奶油布丁猫猫麻将馆升级 6 大主流玩法！内置：🌶️ 四川血战到底（108张定缺、刮风下雨、一炮多响、查大叫）、🌊 四川血流成河（108张胡完不离场继续连胡×N）、🀄 红中赖子（112张万能红中、四红中直胡、翻4张抓鸟）、🐎 广东推倒胡（136张不吃牌、翻4张买马）、⛩️ 日本立直麻将（136张雀魂风宝牌指示牌、立直一发、有役才胡与振听守卫）及 🎲 国标大众（136张全能规则）。支持单猫练牌（1人+3只智能猫AI）及2–4猫串门联机自动补AI，房主权威发牌单播防偷看，附实时听牌余张提示与清脆摸打音效。","zh-TW":"奶油布丁貓貓麻將館升級 6 大主流玩法！內建：🌶️ 四川血戰到底（108張定缺、颳風下雨、一炮多響、查大叫）、🌊 四川血流成河（108張胡完不離場繼續連胡×N）、🀄 紅中賴子（112張萬能紅中、四紅中直胡、翻4張抓鳥）、🐎 廣東推倒胡（136張不吃牌、翻4張買馬）、⛩️ 日本立直麻將（136張寶牌指示牌、立直一發、有役才胡與振聽守衛）及 🎲 國標大眾（136張全能規則）。支援單貓練牌及2–4貓串門聯機自動補AI，附即時聽牌提示與合成牌音。","en-US":"Step into the Pudding-Pop Cat Mahjong Parlor with ALL 6 mainstream Mahjong modes! Includes: Sichuan Blood-Battle (108-tile Dingque, Kong wind/rain, 3 winners), Sichuan Xueliu Continuous-Hu (108-tile multi-Hu without leaving the table), Hongzhong Wildcard (112-tile universal Red Dragon wildcard, 4-Red instant win, 4-tile Bird bonus), Guangdong Push-Down (136-tile fast no-Chi Hu with 4-tile Horse bonus), Japanese Riichi Mahjong (136-tile Dora indicator, Riichi/Ippatsu, Yaku enforcement & Furiten guard), and Classic 136-tile Mahjong. Play solo with 3 smart AI cats or 2–4 player Visit co-op with host-authoritative unicast hands, live Ting hints, and procedural tile clack SFX.","ja-JP":"クリームプリン風の猫マージャン館が6大ルールに進化！🌶️四川血戦到底（108枚・定缺・刮風下雨）、🌊四川血流成河（108枚・和了後も続行して連続和了）、🀄紅中ライヅ（112枚・紅中万能オールマイティ・4枚鳥ボーナス）、🐎広東推倒胡（136枚・チー無し・4枚買馬）、⛩️日本リーチ麻雀（136枚・ドラ表示牌・リーチ一発・役あり判定・フリテン対応）、🎲国標136枚を搭載。ソロAI練習から2〜4人串門対戦まで楽しめます。","ko-KR":"푸딩 스타일 고양이 마작방 6대 주류 모드 완비! 쓰촨 혈전(108패 정결·과풍하우), 쓰촨 혈류성하(108패 화료 후 연속 화료), 홍중 와일드카드(112패 만능 홍중·4홍중 즉시 화료·4장 잡조 보너스), 광둥 推倒胡(136패 치 불가·4장 마권), 일본 리치 마작(136패 도라 표시패·리치/일발·역 필수·후리텐 방지), 클래식 136패까지 모두 지원합니다.","es-ES":"¡Salón de Mahjong gatuno con los 6 modos principales! Sichuan Batalla Sangrienta (108 fichas), Xueliu continuo (gana varias veces sin salir), Hongzhong comodín (112 fichas con Dragón Rojo universal y bonos de 4 aves), Guangdong (136 fichas sin Chi con bonos de 4 caballos), Riichi japonés (136 fichas con Dora, Riichi, Yaku obligatorio y Furiten) y Clásico de 136 fichas.","pt-BR":"Salão de Mahjong felino com 6 modos completos! Sichuan Batalha Sangrenta (108 peças), Xueliu contínuo (múltiplas vitórias na mesma rodada), Hongzhong Curinga (112 peças com Dragão Vermelho curinga e bônus de 4 pássaros), Guangdong (136 peças sem Chi com 4 cavalos), Riichi Japonês (136 peças com Dora, Riichi, Yaku e Furiten) e Clássico 136 peças.","ru-RU":"Кошачий зал маджонга с 6 полноценными режимами: Сычуаньская битва (108 костей), Сюэлю (многократные победы подряд), Хунчжун с красным драконом-джокером (112 костей и 4 бонусных птицы), Гуандун (136 костей без Чи и 4 лошади), японский Риичи (136 костей, Дора, Риичи, обязательный Яку и Фуритэн) и Классика 136 костей.","de-DE":"Katzen-Mahjong-Salon mit allen 6 beliebten Modi: Sichuan Blutkampf (108 Steine), Xueliu Dauer-Hu (mehrfache Gewinne pro Runde), Hongzhong Joker (112 Steine mit universellem Roten Drachen & 4 Vogel-Boni), Guangdong (136 Steine ohne Chi & 4 Pferde-Boni), Japanisches Riichi (136 Steine mit Dora, Riichi, Yaku-Pflicht & Furiten-Schutz) sowie Klassik 136 Steine."},privacyNote:{"zh-CN":"沙箱内完全离线，零外网连接，不读取任何按键内容或磁盘文件。权限说明：visit.coop 仅通过宿主安全中继传输短 ASCII 牌面代号、动作枚举与预设表情 ID（房主单播发牌防偷看，陌生人房零自由文本）；pet.meta 仅读取猫咪昵称、品种与头像数据用于牌桌展示；pet.react 仅在胡牌/杠牌时触发桌宠反应；storage.local 仅保存本地战绩、规则偏好与静音设置。","zh-TW":"沙箱內完全離線，零外網連線，不讀取任何按鍵內容或磁碟檔案。權限說明：visit.coop 僅透過宿主安全中繼傳輸短 ASCII 牌面代號、動作枚舉與預設表情 ID（房主單播發牌防偷看，陌生人房零自由文字）；pet.meta 僅讀取貓咪暱稱、品種與頭像資料用於牌桌展示；pet.react 僅在胡牌／槓牌時觸發桌寵反應；storage.local 僅儲存本機戰績、規則偏好與靜音設定。","en-US":"Fully offline inside the sandbox with zero external network access, never reading keystrokes or disk paths. Permissions: visit.coop only transmits short ASCII tile tokens, action enums, and preset emote IDs via the host relay (host unicasts private hands to prevent peeking; zero free text in stranger rooms); pet.meta only reads cat name, breed, and avatar data for table seats; pet.react only triggers pet animations on Hu/Kong; storage.local only stores local match stats, mode preference, and mute state.","ja-JP":"サンドボックス内は完全オフラインで外部通信は一切なく、キー入力やディスクパスを読み取りません。権限：visit.coop は短いASCII牌コード・行動種別・定型スタンプIDのみをホスト経由で送受信（ホストのユニキャスト配牌で覗き見防止、見知らぬルームは自由文字ゼロ）。pet.meta は猫の名前・品種・アバターを座席表示に使用。pet.react は上がり／カン時の反応演出のみ。storage.local は戦績・ルール設定・ミュート状態のみを保存。","ko-KR":"샌드박스 내 완전 오프라인으로 외부 접속이 없으며 키 입력이나 디스크 경로를 읽지 않습니다. 권한: visit.coop은 짧은 ASCII 패 토큰·동작 코드·프리셋 이모트 ID만 호스트 중계로 전송(방장 유니캐스트 배패로 엿보기 차단, 낯선 방 자유 텍스트 0). pet.meta는 좌석 표시용 이름·품종·아바타만 읽습니다. pet.react는 화료/깡 시 반응만 실행합니다. storage.local은 전적·모드·음소거 설정만 저장합니다.","es-ES":"Totalmente sin conexión dentro del sandbox y sin leer nunca teclas ni rutas de disco. Permisos: visit.coop solo envía códigos ASCII cortos de fichas, acciones y gestos predefinidos por el relé del host (reparto unicast anti-espionaje, cero texto libre en salas con desconocidos); pet.meta solo lee nombre, raza y avatar para los asientos; pet.react solo activa animaciones al ganar o hacer Kong; storage.local solo guarda estadísticas locales, modo y silencio.","pt-BR":"Totalmente offline no sandbox, sem acesso externo e sem ler teclas ou caminhos do disco. Permissões: visit.coop transmite apenas códigos ASCII curtos de peças, ações e emotes predefinidos pelo relé do host (distribuição unicast anti-espionagem; zero texto livre com desconhecidos); pet.meta lê apenas nome, raça e avatar para a mesa; pet.react dispara reações ao vencer/fazer Kong; storage.local salva apenas estatísticas, modo e mudo.","ru-RU":"Полностью офлайн в песочнице, без выхода в сеть и чтения клавиш или диска. Разрешения: visit.coop передаёт только короткие ASCII-токены костей, коды действий и ID эмоций через ретранслятор хоста (юникаст-раздача от хоста, без свободного текста в комнатах с незнакомцами); pet.meta читает имя, породу и аватар для стола; pet.react запускает реакции при Ху/Конге; storage.local хранит только статистику, режим и звук.","de-DE":"Vollständig offline in der Sandbox ohne externen Netzwerkzugriff und ohne Lesen von Tasten oder Dateipfaden. Berechtigungen: visit.coop überträgt nur kurze ASCII-Stein-Tokens, Aktionscodes und Preset-Emote-IDs über das Host-Relay (Unicast-Verteilung gegen Spicken, kein Freitext in Fremden-Räumen); pet.meta liest nur Name, Rasse und Avatar für den Tisch; pet.react löst Reaktionen bei Hu/Kong aus; storage.local speichert nur Statistik, Modus und Stummschaltung."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/cat-mahjong@1.0.0.kcskill.json",packSha256:"f716d1af3abf95d902325fe7cee313bb2e8b8ba3f3c6e6e1bb467d5d85928697",packBytes:466330},{id:"cat-guandan",code:"KCS-CAT-GUANDAN",version:"1.0.0",apiVersion:3,minClientVersion:"5.2.8",author:"赵财猫值班",license:"MIT",official:!0,category:"coop",platforms:["windows","macos","linux","android"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"四猫掼蛋","zh-TW":"四貓摜蛋","en-US":"4-Cat Guandan","ja-JP":"四猫グアンダン","ko-KR":"네 고양이 관단","es-ES":"Guandan de 4 Gatos","pt-BR":"Guandan dos 4 Gatos","ru-RU":"Гуаньдань 4 Котов","de-DE":"4-Katzen-Guandan"},tagline:{"zh-CN":"正宗两副牌108张2v2掼蛋：红桃逢人配、同花顺压五炸、接风进贡抗贡、竖列理牌与2-4猫实时联机","zh-TW":"正宗兩副牌108張2v2摜蛋：紅桃逢人配、同花順壓五炸、接風進貢抗貢、豎列理牌與2-4貓即時連線","en-US":"Authentic 108-card 2v2 Guandan: Heart wildcards, Straight Flush over 5-Bomb, Catch-the-Wind, Tribute/Anti-Tribute, column hand & 2-4 cat online co-op","ja-JP":"本格108枚2v2グアンダン：ハート万能札、同花順＞5爆弾、接風・進貢/抗貢、縦列手札整理＆2〜4猫オンライン対戦","ko-KR":"정통 108장 2v2 관단: 하트 와일드카드, 스트레이트 플러시>5폭탄, 접풍·진공/항공, 세로 패 정리 및 2~4고양이 온라인 협동","es-ES":"Guandan 2v2 auténtico de 108 cartas: comodín de corazones, escalera de color sobre bomba de 5, tributos, mano en columnas y cooperativo 2-4 gatos","pt-BR":"Guandan 2v2 autêntico de 108 cartas: curinga de copas, straight flush sobre bomba de 5, tributo/antitributo, mão em colunas e coop 2-4 gatos","ru-RU":"Аутентичный Гуаньдань 2 на 2 (108 карт): червовый джокер-подмена, стрит-флеш сильнее 5-бомбы, дань/отпор и онлайн для 2–4 котов","de-DE":"Authentisches 108-Karten-2v2-Guandan: Herz-Joker, Straight Flush schlägt 5er-Bombe, Tribut/Anti-Tribut, Spaltenhand & 2-4-Katzen-Koop"},description:{"zh-CN":"赵财猫值班 官方出品的皇家猫猫掼蛋俱乐部。完整还原正宗两副牌 108 张 2v2 团队升级规则：支持 2→A 逐级晋升、红桃级牌逢人配（可配同花顺与多炸）、官方炸弹阶梯（4炸＜5炸＜同花顺＜6炸＜7炸＜8炸＜天王炸）、头游断牌队友接风、单下/双下进贡还贡与双大王抗贡。专为 27 张手牌设计的专业竖列理牌与一键炸弹置左，搭配懂配合顺队友的 2v2 智能猫 AI、实时牌型识别、程序化音效，以及 2–4 猫串门联机自动补齐 AI 与点对点加密发牌。","zh-TW":"赵财猫值班 官方出品的皇家貓貓摜蛋俱樂部。完整還原正宗兩副牌 108 張 2v2 團隊升級規則：支援 2→A 逐級晉升、紅桃級牌逢人配（可配同花順與多炸）、官方炸彈階梯（4炸＜5炸＜同花順＜6炸＜7炸＜8炸＜天王炸）、頭游斷牌隊友接風、單下/雙下進貢還貢與雙大王抗貢。專為 27 張手牌設計的專業豎列理牌與一鍵炸彈置左，搭配懂配合順隊友的 2v2 智慧貓 AI 與 2–4 貓即時連線。","en-US":"Official 赵财猫值班 Royal Cat Guandan Club featuring complete 108-card 2v2 rules: level progression from 2 to A, Heart Level Wildcards (forming Straight Flushes and Bombs), exact bomb hierarchy (4-Bomb < 5-Bomb < Straight Flush < 6-Bomb+ < Four-Joker Bomb), teammate Catch-the-Wind, single/double Tribute & Return with double Red-Joker Anti-Tribute. Built with an ergonomic vertical-column 27-card hand layout, one-click Bomb/SF sorting, smart cooperative 2v2 cat AI, procedural Web Audio SFX, and 2-4 cat online co-op with host-unicast private hands.","ja-JP":"赵财猫值班公式の4猫グアンダン。2組108枚の本格2v2ルール（2→A昇級、ハート級札の万能ワイルドカード、4爆弾＜5爆弾＜同花順＜6爆弾以上＜天王爆弾、接風、進貢・還貢・双大王抗貢）を完全実装。27枚の手札が見やすい縦列整理と爆弾左寄せ、味方連携AI、効果音、2〜4猫オンライン対戦＋AI自動補完に対応。","ko-KR":"赵财猫值班 공식 4고양이 관단 클럽. 2벌 108장 정통 2v2 규칙(2→A 승급, 하트 급패 만능 와일드카드, 4폭탄<5폭탄<스트레이트 플러시<6폭탄+<천왕폭탄, 접풍, 진공/환공 및 쌍대왕 항공)을 완벽 구현했습니다. 27장 세로 정렬·폭탄 자동 좌측 배치, 팀워크 AI, 효과음, 2~4고양이 온라인 협동을 지원합니다.","es-ES":"Club oficial de Guandan 2v2 de 赵财猫值班 con las 108 cartas y reglas auténticas: ascenso del 2 al As, comodines de corazones, jerarquía oficial de bombas (4 < 5 < Escalera de Color < 6+ < 4 Comodines), pase de viento al compañero, tributo/devolución y antitributo con doble comodín rojo. Incluye mano en columnas para 27 cartas, orden por bombas, IA cooperativa y multijugador 2-4 gatos.","pt-BR":"Clube oficial de Guandan 2v2 do 赵财猫值班 com 108 cartas e regras autênticas: progressão de nível do 2 ao Ás, curingas de copas, hierarquia oficial de bombas (4 < 5 < Straight Flush < 6+ < 4 Curingas), passe de vento ao parceiro, tributo/devolução e antitributo com dois curingas vermelhos. Traz mão em colunas para 27 cartas, ordenação de bombas, IA cooperativa e online 2-4 gatos.","ru-RU":"Официальный клуб Гуаньдань 2 на 2 от 赵财猫值班 на 108 карт: повышение уровня от 2 до Туза, червовые козыри-подмены, официальная иерархия бомб (4 < 5 < стрит-флеш < 6+ < 4 джокера), перехват хода партнёром, дань/возврат и анти-дань двумя красными джокерами. Удобная колоночная раскладка 27 карт, умный кооперативный ИИ и онлайн на 2–4 котов.","de-DE":"Offizieller 赵财猫值班-Guandan-Club mit authentischen 108-Karten-2v2-Regeln: Stufenaufstieg von 2 bis Ass, Herz-Level-Joker, offizielle Bomben-Hierarchie (4er < 5er < Straight Flush < 6er+ < 4-Joker-Bombe), Partner-Windfang, Tribut/Rückgabe und Anti-Tribut bei zwei roten Jokern. Mit vertikaler 27-Karten-Spaltenansicht, Bomben-Sortierung, Team-KI und 2-4-Katzen-Online-Koop."},privacyNote:{"zh-CN":"沙箱内零直连外网；联机发牌采用房主点对点定向发送，仅经宿主安全中继传输纯 ASCII 牌面编码与预设短表情标识，陌生人房间全程零自由文本，战绩仅存于本地隔离存储。","zh-TW":"沙箱內零直連外網；連線發牌採用房主點對點定向發送，僅經宿主安全中繼傳輸純 ASCII 牌面編碼與預設短表情標識，陌生人房間全程零自由文字，戰績僅存於本機隔離儲存。","en-US":"Zero direct network access in sandbox. Private hands are unicast by the host via 赵财猫值班's secure relay using compact ASCII card codes and preset emote IDs with zero free text in stranger rooms. Stats stay in local isolated storage.","ja-JP":"サンドボックス内からの直接通信なし。手札はホストから個別送信され、短いASCIIカードIDと定型スタンプIDのみ安全リレーで送受信。戦績はローカル隔離ストレージのみに保存されます。","ko-KR":"샌드박스 내 직접 네트워크 통신 없음. 비공개 손패는 호스트가 개별 전송하며 짧은 ASCII 카드 코드와 프리셋 이모트 ID만 안전 중계로 전달됩니다. 전적은 로컬 격리 저장소에만 보관됩니다.","es-ES":"Sin acceso directo a red en el sandbox. Las manos privadas se envían por unicast del anfitrión usando códigos ASCII cortos de cartas y gestos predefinidos. Las estadísticas se guardan localmente.","pt-BR":"Sem acesso direto à rede no sandbox. As mãos privadas são enviadas por unicast do anfitrião usando códigos ASCII curtos de cartas e gestos predefinidos. O histórico fica no armazenamento local.","ru-RU":"Прямой доступ в сеть отключён. Закрытые карты рассылаются хостом адресно через безопасный ретранслятор в виде коротких ASCII-кодов без свободного текста. Статистика хранится локально.","de-DE":"Kein direkter Netzwerkzugriff in der Sandbox. Private Karten werden per Host-Unicast als kurze ASCII-Codes über das sichere Host-Relay übertragen, ohne Freitext. Statistiken bleiben lokal."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/cat-guandan@1.0.0.kcskill.json",packSha256:"0f095f37a5a2cc01c201d2771a5538bb70032b5f6becbb9fbcc7948515229f39",packBytes:387997},{id:"cat-cafe",code:"KCS-CAT-CAFE",version:"1.0.2",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!0,category:"companion",platforms:["windows","macos","linux"],permissions:["pet.meta","pet.snapshot","storage.local"],offlineOnly:!0,name:{"zh-CN":"猫猫咖啡厅","en-US":"Cat Café Barista"},tagline:{"zh-CN":"无缝切入 3D 透明木质吧台全自动手冲，全部 12 款特调皆配专属拉花可放大手绘，做好自动喝完继续冲","en-US":"Seamless 3D desktop café counter: 12 specialty drinks all with signature interactive latte art & default full-auto brew-and-sip loop"},description:{"zh-CN":"点击即可收起桌面键盘，让你当前正在养的 3D 猫咪戴上贝雷帽与猫爪围裙，站在透明木质吧台后全自动慢享磨豆、手冲、拉花与品尝。全部 12 款特调均配有专属高辨识度招牌拉花，任意一杯拉花期间都可点击放大亲手倒奶泡/雕花并直接印到 3D 杯面上；默认开启「全自动品尝」，小猫做好后自动端起喝完并无缝继续冲下一杯（也可随时切回手动摆盘点喝）。","en-US":"Replaces your desktop keyboard with a transparent 3D wooden café counter where your active cat wears a beret & paw apron to autonomously grind, pour, draw latte art, and sip. All 12 specialty drinks feature their own signature interactive latte art, and full-auto brew-and-sip mode is enabled by default."},privacyNote:{"zh-CN":"仅在本地保存饮品图鉴与偏好设置，输密码时自动隐藏保护隐私，绝不记录任何按键内容。","en-US":"Stores drink counts & preferences locally, auto-pauses in password fields, and never logs key contents."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/cat-cafe@1.0.2.kcskill.json",packSha256:"d687d45658d761439c1d2ef0960b3156cd3e067b1b71942633cc9e739b001db2",packBytes:19275},{id:"daily-typing-report",code:"KCS-DAILY-STATS",version:"1.1.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!0,category:"productivity",platforms:["windows","macos","linux","android"],permissions:["activity.daily_stats","pet.snapshot","pet.meta","storage.local","image.export","pet.reminder"],offlineOnly:!1,name:{"zh-CN":"今日全服战绩","en-US":"Global Daily Report"},tagline:{"zh-CN":"全服打字与陪伴时长双榜 + 每日专属称号 + 24 小时平滑曲线与猫咪战绩图，支持下班打卡","en-US":"Global typing & companion-time leaderboards, daily titles, 24h smooth curve, clock-out & HD cat poster"},description:{"zh-CN":"默认接入 赵财猫值班 全服每日战绩榜（支持按键榜、陪伴时长榜与个人 90 天历史榜自由切换），可一键关闭全服排名并撤回今日榜单记录切回纯本地模式。新增「今日陪伴时间」统计与 9 款每日专属称号，搭配 24 小时平滑效率曲线、自定义下班打卡，以及 1080×1440 高清分享图。","en-US":"Connected by default to the official 赵财猫值班 global daily leaderboard (Global Keystrokes, Global Companion Time & 90-day Personal History), with one-click opt-out back to local-only mode. Tracks daily companion time, awards 9 dynamic daily titles, and exports a 1080×1440 HD poster featuring your live cat."},privacyNote:{"zh-CN":"默认参与全服战绩榜，仅同步脱敏后的当日聚合数字（按键总数、点击总数、陪伴分钟数、称号与展示昵称/品种），随时可一键关闭全服排名并撤回今日记录；输密码自动暂停计数，绝不记录或上传任何按键字符或窗口标题。","en-US":"Participates in the global leaderboard by default using only aggregated daily numbers (keys, clicks, companion minutes, title & cat display name), with one-click opt-out anytime. Auto-pauses in password fields and never logs keystroke contents."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/daily-typing-report@1.1.0.kcskill.json",packSha256:"ce61341e055e53fcd20c5995bc73abf8685c05db8a9997ed096ead754973ddd3",packBytes:163509},{id:"salary-report",code:"KCS-SALARY",version:"2.6.0",apiVersion:2,minClientVersion:"5.2.5",author:"赵财猫值班",license:"MIT",official:!1,category:"productivity",platforms:["windows","macos","linux"],permissions:["pet.snapshot","pet.reminder","storage.local"],offlineOnly:!0,name:{"zh-CN":"今日工资","en-US":"Salary Meter"},tagline:{"zh-CN":"金额按秒滚动，顺手看看今天赚到了什么","en-US":"Watch today's pay tick up by the second, plus what you've already earned"},description:{"zh-CN":"在本地按秒计算今天已经赚到的工资：支持日薪/月薪、自定义上下班与午休、加班倍率、发薪日、心愿单进度与毒鸡汤。v2.6.0 支持关窗后宿主托管实时跳动金额、自动推进进度条、午休/下班/加班自动切态（dock.liveRate）与后台心愿/整点提醒（pet.reminder），顶部实时展示你正在养的猫。","en-US":"Counts your pay per second locally with custom hours, unpaid lunch, overtime multiplier, payday, and wishlist milestones. v2.6.0 adds host-managed closed-window live Dock ticking & stage transitions (dock.liveRate) plus background hourly/wishlist reminders (pet.reminder)."},privacyNote:{"zh-CN":"100% 本地离线：工资参数只写入技能自身的隔离存储，猫的截图只在面板内显示、不落盘也不上传。不联网、不读取任何按键或窗口信息。","en-US":"100% local and offline: salary settings live only in sandboxed storage, cat snapshots are never saved or uploaded, zero network access."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/salary-report@2.6.0.kcskill.json",packSha256:"961e26592a9ce2f6f4b1b6f95e13df901bbd7a2c58f473c374827f7f0c0bc777",packBytes:72001},{id:"water-reminder",code:"KCS-WATER-REMIND",version:"1.2.0",apiVersion:2,minClientVersion:"5.2.5",author:"赵财猫值班",license:"MIT",official:!1,category:"productivity",platforms:["windows","macos","linux"],permissions:["pet.snapshot","storage.local","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"猫猫催水","en-US":"Sip & Purr"},tagline:{"zh-CN":"猫咪守着你今天的水杯：记进度、算杯数，喝不够就隔一会儿来催一口","en-US":"Your cat keeps an eye on today’s cup: logs, cup counts, and a nudge when you fall behind"},description:{"zh-CN":"一张浅色补水卡：左边是你此刻正在养的猫，右边是今日饮水进度环、8 格水杯刻度与连续达标天数。v1.2.0 适配 本客户端 v5.2.5 Skill API v2，接入关窗后宿主托管续催（pet.reminder）、达标自动静默、贴猫 Dock 进度条、7/30/90 天趋势、12 枚猫猫徽章与 1080×1440 补水战绩卡导出。","en-US":"Light hydration card pairing your active cat with a live progress ring, 8-cup gauge, 7/30/90-day trend, 12 cat badges, weekend backfill, and 1080×1440 PNG export. v1.2.0 adds 本客户端 v5.2.5 host-managed reminders (even after closing the window), goal-reached quiet mode, and Skill Dock progress bar."},privacyNote:{"zh-CN":"100% 纯本地离线运行：不申请键鼠统计权限、不接触任何按键内容或窗口标题；饮水记录只存在技能隔离存储，零网络请求。","en-US":"100% local & offline: zero keystroke permissions, records stay in sandboxed storage with zero network requests."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/water-reminder@1.2.0.kcskill.json",packSha256:"8dd33422a544be3fd95856dc3310bf0fea3906626402b8e427412cf61add8c15",packBytes:161867},{id:"work-countdown",code:"KCS-WORK-COUNTDOWN",version:"1.1.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"productivity",platforms:["windows","macos","linux"],permissions:["activity.daily_stats","pet.reminder","storage.local","pet.meta"],offlineOnly:!0,name:{"zh-CN":"下班倒计时","en-US":"Off-Work Countdown"},tagline:{"zh-CN":"距离下班还有多久，一眼看清，关窗照常贴猫倒数并到点提醒你","en-US":"Live window-closed off-work countdown on your cat's dock, workday progress bar & clock-out bubble"},description:{"zh-CN":"自设上班与下班时间，v1.1.0 全面适配 本客户端 v5.2.5 底部 Skill Dock：关窗照常原生秒级倒数、显示工作日发光进度条并到点弹出「下班啦」气泡与绿标已下班（待上班→工作中自动衔接），保留 24 小时活跃柱状图与提前 30 分钟收工。","en-US":"Set your work hours for a live 3-state countdown. v1.1.0 adds 本客户端 v5.2.5 native window-closed Skill Dock countdowns, glowing workday progress bar, automatic clock-out bubble & Off-Work handoff, plus 24h anonymized activity bars."},privacyNote:{"zh-CN":"100% 本地离线：上下班时间与提醒开关只写入隔离存储；活跃数据仅读取内核脱敏后的每小时次数聚合，不接触按键字符或窗口标题。","en-US":"100% local & offline: settings stay in isolated storage; reads anonymized hourly totals only with zero network access."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/work-countdown@1.1.0.kcskill.json",packSha256:"e0c807fc96e85417723de49faa2c24f6a42d2e2474afbfda7e0d2d4ef3d786ef",packBytes:35971},{id:"key-badges",code:"KCS-KEY-BADGES",version:"2.1.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"productivity",platforms:["windows","macos","linux"],permissions:["activity.daily_stats","pet.snapshot","pet.meta","storage.local","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"敲键成就徽章墙","en-US":"Typing Badge Wall"},tagline:{"zh-CN":"铁铜银金传说五档 32 枚徽章，把每天的键鼠与连击挂满一整面墙","en-US":"32 tiered badges across Iron to Legend, plus 90-day streak calendar and live Dock progress"},description:{"zh-CN":"把本地统计的键鼠次数换成五档金属边框徽章墙：4 大系列 20 枚公开徽章 + 12 枚隐藏成就、90 天打卡日历与 1080×1440 海报导出。v2.1.0 接入贴猫 Skill Dock 进度条与银/金/传说解锁分色气泡。","en-US":"Turns local key/click totals into a 5-tier metallic badge wall: 20 public + 12 hidden achievements, 90-day calendar, and 1080×1440 PNG export. v2.1.0 adds cat-side Skill Dock progress & tiered unlock bubbles."},privacyNote:{"zh-CN":"100% 本地离线：只读取宿主统计的键鼠总次数，绝不记录按键内容，零网络请求。","en-US":"100% local & offline: reads aggregate counts only, zero keylogging, zero network requests."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/key-badges@2.1.0.kcskill.json",packSha256:"ca7213cb64c078b0a0a61cfe52d084f440eb7b0088b39be4da0728ee6b8be6d5",packBytes:86759},{id:"tomato-clock",code:"KCS-TOMATO-CLOCK",version:"1.2.0",apiVersion:2,minClientVersion:"5.2.5",author:"赵财猫值班",license:"MIT",official:!1,category:"productivity",platforms:["windows","macos","linux"],permissions:["pet.snapshot","pet.meta","pet.react","storage.local","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"猫咪番茄钟","en-US":"Cat Pomodoro"},tagline:{"zh-CN":"专注 25 分钟，关窗照常贴猫倒数；一轮结束猫猫欢呼冒泡，自动衔接 5 分钟休息","en-US":"25-minute focus that keeps ticking on your cat's dock even after closing the window, with live pet cheers & auto 5-min breaks"},description:{"zh-CN":"15 / 25 / 45 分钟三档番茄专注时长，全面适配 本客户端 v5.2.5 Skill API v2：关窗照常贴猫原生倒数并显示发光进度条与快捷暂停/继续按钮，一轮结束自动弹头顶气泡并衔接 5 分钟休息，同步触发 2D/3D 猫猫欢呼、伸懒腰与内置音效，可导出 720×900 战绩图。","en-US":"15 / 25 / 45 min Pomodoro upgraded for 本客户端 v5.2.5 Skill API v2: keeps counting down natively on your cat's Skill Dock after closing the window, adds a glowing progress bar & quick pause/resume controls, auto 5-min break handoff, live pet reactions + chimes, and 720×900 PNG export."},privacyNote:{"zh-CN":"100% 本地离线：不联网、不记录按键内容，只在隔离存储里保存专注计时与完成轮数。","en-US":"100% local & offline: stores Pomodoro timer state & round counts locally with zero network access."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/tomato-clock@1.2.0.kcskill.json",packSha256:"7b06e70032e9bcf6205d9dfd82aedab13167ed68c9f89aea4e6e1409bc23707f",packBytes:57259},{id:"slack-countdown",code:"KCS-SLACK-COUNTDOWN",version:"1.2.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"productivity",platforms:["windows","macos","linux"],permissions:["pet.snapshot","pet.meta","storage.local","activity.daily_stats","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"摸鱼倒计时","en-US":"Slack Countdown"},tagline:{"zh-CN":"距离下班还有多久？顺手算出今天已挣多少钱，关窗照常贴猫倒数","en-US":"Live window-closed off-work countdown with accrued daily pay & a 0–100 slack index"},description:{"zh-CN":"自定义上下班时间与日薪，秒级倒数下班并按秒累加今日已挣工资、计算 0–100 摸鱼指数与导出战报 PNG。v1.2.0 适配 本客户端 v5.2.5 底部 Skill Dock：关窗原生下班倒数、工时发光进度条、已挣金额徽章与到点收工气泡。","en-US":"Off-work timer, real-time daily pay ticker, 0–100 slack index & PNG export. v1.2.0 adds 本客户端 v5.2.5 native window-closed dock countdowns, glowing workday progress bar, accrued pay badge & clock-out bubble."},privacyNote:{"zh-CN":"100% 本地离线：只读键鼠汇总次数，日薪仅写在本机隔离存储，绝不上传。","en-US":"100% local & offline: salary settings stay strictly in isolated local storage."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/slack-countdown@1.2.0.kcskill.json",packSha256:"672a39475305f7a50820e0da3237b4e747e21049cd0061ab5b3d579d8a01106c",packBytes:56957},{id:"hydration-reminder",code:"KCS-HYDRATE",version:"1.1.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"companion",platforms:["windows","macos","linux"],permissions:["pet.snapshot","pet.meta","storage.local","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"喝水久坐提醒","en-US":"Hydrate & Sit-Stand"},tagline:{"zh-CN":"20 种饮品 + 喝水量记录 + 关窗免开窗 +1 记杯与后台喝水久坐双提醒","en-US":"20 drink types, window-closed +1 dock logging, background water & stretch reminders, dark/light themes"},description:{"zh-CN":"内置 20 种饮品与自定义容量、按体重估算饮水目标、深浅色与 6 款强调色及高清分享图导出。v1.1.0 适配 本客户端 v5.2.5 底部 Skill Dock 与后台托管提醒：猫旁发光进度条与免开窗 +1 记杯，关窗照常在工作时段内触发喝水与连续专注久坐起身双提醒。","en-US":"20 drink types, weight-based daily goals, dark/light themes & 1080×1440 share cards. v1.1.0 adds 本客户端 v5.2.5 Dock progress bar, window-closed +1 quick logging, and host-managed water & focus-streak stand-up reminders."},privacyNote:{"zh-CN":"100% 纯本地离线：仅保存提醒间隔、主题与今日饮水/起身数字，不联网、不读取任何按键或窗口信息。","en-US":"100% local & offline: zero network access, stores hydration and stand counts locally only."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/hydration-reminder@1.1.0.kcskill.json",packSha256:"7ba17fdad12c1aaedbefad96fd5b067acbe9a679c9276540f15244ed982d75d0",packBytes:93029},{id:"starlight-pinball",code:"KCS-STARLIGHT-PINBALL",version:"1.1.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"companion",platforms:["windows","macos","linux"],permissions:["activity.daily_stats","pet.meta","pet.snapshot","storage.local","image.export"],offlineOnly:!0,name:{"zh-CN":"星轨弹珠台 2.0","en-US":"Starlight Typing Pinball 2.0"},tagline:{"zh-CN":"键鼠活跃实时充能起珠 · 4大星盘 × 8件肉鸽遗物 × 实拍桌宠星环进化与战绩卡导出","en-US":"Typing & click powered pinball · 4 boards × 8 roguelike relics × live pet halo & trophy card export"},description:{"zh-CN":"将日常打字与鼠标点击化作璀璨星轨弹珠！支持「伴随挂机」与「手动瞄准」双玩法、「休闲」与「专注」双规则，内置 4 张特色星盘、8 件可升级肉鸽遗物、自动抓拍当前桌宠同色主题与星环进化、贴猫 Skill Dock 实时战绩与头顶里程碑气泡及 960×640 战绩卡 PNG 导出。","en-US":"Turn everyday typing and mouse clicks into a roguelike starlight pinball arena! Companion & Manual modes, 4 signature boards, 8 upgradeable relics, live pet halo & palette sync, cat-side Skill Dock & milestone bubbles, and 960×640 PNG trophy export."},privacyNote:{"zh-CN":"100% 纯本地离线运行：仅读取内核脱敏后的今日击键/点击汇总次数用于充能起珠，绝不记录任何按键字符、密码框或窗口标题。","en-US":"100% local & offline: reads only desensitized daily keystroke/click count aggregates, zero network access."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/starlight-pinball@1.1.0.kcskill.json",packSha256:"c0148371794560a87aa2be5c98e13b4a66861497bf449125465934b5cbc598ce",packBytes:199230},{id:"travel-cat",code:"KCS-TRAVEL-CAT",version:"1.4.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"lifestyle",platforms:["windows","macos","linux"],permissions:["pet.snapshot","pet.meta","storage.local","activity.daily_stats","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"猫猫旅行记","en-US":"Cat Travel Notes"},tagline:{"zh-CN":"放它出去走一趟，目的地保密，回来时带回一张省会城市明信片，还能用打字能量加速回家","en-US":"Send your cat out—destination kept secret—and it comes back with a postcard from a Chinese provincial capital; type to boost it home"},description:{"zh-CN":"把《旅行青蛙》搬到桌面猫身上：送它去全国 31 个省会与直辖市游历，进度按真实时间推进，支持打字能量长按加速、四档稀有度拍立得明信片、31 城熟客台词、24 节气与农历节日彩蛋、小动物同伴升级「老朋友」及 v5.2.5 关窗原生倒数与回家冒泡提醒。","en-US":"Travel Frog for your desktop cat: send it across 31 Chinese provincial capitals on real timestamps, hold typing-energy boost, collect 4-rarity Polaroid canvas postcards, 24 solar term & festival easter eggs, companions that grow into old pals, and native v5.2.5 Dock countdown & arrival bubbles."},privacyNote:{"zh-CN":"100% 本地离线：明信片全部由 Canvas 现场绘制，零外链、零网络请求；只读今日汇总次数换加速额度，绝不记录按键内容。","en-US":"100% local & offline: every postcard is drawn locally on canvas with zero network access; only aggregate daily counts fund boosts."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/travel-cat@1.4.0.kcskill.json",packSha256:"ddec75e3d7f8d45cc27c5607ac4c6b7361334649357a5aeb6c9b28f7c26e62b3",packBytes:174576},{id:"cat-vitals",code:"KCS-CAT-VITALS",version:"1.0.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"companion",platforms:["windows","macos","linux"],permissions:["activity.daily_stats","pet.snapshot","pet.meta","storage.local","image.export"],offlineOnly:!0,name:{"zh-CN":"猫猫数值面板","en-US":"Cat Vitals"},tagline:{"zh-CN":"饱食、心情、精力三条命，打字会饿，歇一会就回血","en-US":"Hunger, mood and energy: typing makes it hungry, a short break restores stamina"},description:{"zh-CN":"给猫猫装上三条会呼吸的命：饱食、心情、精力。打字会消耗饱食、停手三分钟精力回升；可随时喂小鱼干、罐头、布丁或摸摸头即时反馈，每小时采样绘制三色状态曲线并导出 720×900 状态卡。","en-US":"Tracks live hunger, mood, and energy from local typing activity and rest breaks, with snack feeding, head petting, a 24h tri-color vitals curve, and 720×900 PNG status card export."},privacyNote:{"zh-CN":"100% 本地离线：只读取宿主统计的键鼠总次数，绝不记录按键内容，零网络请求。","en-US":"100% local & offline: reads aggregate counts only, zero keylogging, zero network requests."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/cat-vitals@1.0.0.kcskill.json",packSha256:"65a2ac59d538c1352d8b3a5957f9bf4836900c7acc89b5a728e90dad4b7d15f5",packBytes:43755},{id:"dual-gomoku",code:"KCS-DUAL-GOMOKU",version:"1.0.5",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.react","pet.meta","storage.local"],offlineOnly:!1,name:{"zh-CN":"双猫五子棋","en-US":"Dual-Cat Gomoku"},tagline:{"zh-CN":"社区 @YuanXia119 共创：15 路温润木纹棋盘、双方真实 2D/3D 猫头像与真实手臂 1:1 落子、支持盲盒直匹与对方一键代装","en-US":"Community craft by @YuanXia119: Kaya wood 15x15 board, live 2D/3D pet portraits & 1:1 real arm stone placement, blindbox match & 1-click peer install"},description:{"zh-CN":"由社区开发者 @YuanXia119（PR #323）贡献并深度适配 赵财猫值班 Skills API v3.1 的双猫实时对弈五子棋。内置温润木纹 15×15 棋盘、坐标/手数切换、可选黑方连珠禁手校验；自动抓取双方真实 2D/3D 猫咪与自定义皮肤头照和手臂贴图 1:1 伸手落子；支持 90ms 实时对手瞄准环、4 种合规猫语气泡、无死锁悔棋重开与单人 AI 陪练，钉到盲盒直匹或串门邀请对方一键安全代装直入。","en-US":"Real-time dual-cat Gomoku contributed by @YuanXia119 (PR #323) on 赵财猫值班 Skills API v3.1 (visit.coop). Warm Kaya wood 15x15 board, optional Renju forbidden-move rules, live 2D/3D portraits & 1:1 real arm stone placement, 90ms peer aim ring, 4 safe cat-speech bubbles, deadlock-free undo/rematch, solo AI sparring, blindbox matching & 1-click peer install."},privacyNote:{"zh-CN":"联机仅通过 赵财猫值班 宿主串门安全中继同步落子坐标与快捷气泡编号（≤4 KB / 20 Hz），陌生人/盲盒房严禁自由文本，绝不直连外部网络或记录按键内容。","en-US":"Multiplayer runs strictly over the host Visit relay (<=4 KB / 20 Hz) syncing coordinates and preset bubble IDs only; stranger rooms block free text; zero direct network access or keylogging."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/dual-gomoku@1.0.5.kcskill.json",packSha256:"e7b4978e9d40bd57c96cacdc02a73994e46703a86762658d675506944df229fc",packBytes:188777},{id:"dual-sketch",code:"KCS-DUAL-SKETCH",version:"2.0.2",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux","android"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"双猫你画我猜","en-US":"Dual-Cat Sketch & Guess"},tagline:{"zh-CN":"词库 12 选 1 + 好友自由画，3 回合双猫默契画册","en-US":"3-round co-op sketchbook with 180-word 12-choice quiz & friend free-draw."},description:{"zh-CN":"双猫你画我猜 3 回合联机画册（lvboy & 阿洋社区共创）。支持大厅一键切换「词库模式」与「自由模式」：词库模式内置 180 个精选具象词（6 大主题含猫猫桌面梗与脑洞成语），画手 3 选 1 挑词、猜词同类别 12 选 1（3 次机会）；互加好友可解锁自由模式，任意作画自填答案、打字猜词与画家判定。真实猫爪紧握彩色画笔同步跟手，支持快捷猫语气泡、单人 24 幅逐笔简笔画猜图与自由画板。","en-US":"A 3-round co-op drawing & guessing sketchbook (co-created by lvboy & 阿洋). Switch between Wordbank Mode (180 curated words across 6 themes, 3-pick artist prompt, same-category 12-choice guessing with 3 tries) and Friend Free-Draw Mode (draw anything, seal your own answer, judge typed guesses). Real cat paws hold a live color-matched pencil with reliable stroke sync, preset cat bubbles, 24 animated solo sketches, and a free drawing pad."},privacyNote:{"zh-CN":"纯本地零外网运行。visit.coop 仅经宿主安全中继同步邀请、数字笔迹与回合状态；陌生人房全程仅传纯数字（零自由文本），仅互加好友开启自由模式时发送主动提交的猜词与放弃后揭晓的答案。","en-US":"100% offline with zero direct network access. Stranger rooms transmit numbers only; friend free-draw mode only sends submitted guesses and revealed answers on surrender."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/dual-sketch@2.0.2.kcskill.json",packSha256:"a3df9a6740140deae6c6d899b7daf02cdbf376fbe9367ac84915d7671913f4af",packBytes:106323},{id:"dual-billiards",code:"KCS-DUAL-BILLIARDS",version:"1.0.2",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"双猫黑八","en-US":"Dual-Cat 8-Ball"},tagline:{"zh-CN":"又一冬出品：3D 动漫风球房，鼠标悬停瞄准、真猫爪握杆与实录台球撞击音效，支持盲盒直匹与单人 AI","en-US":"By 又一冬: 3D anime 8-ball room with hover-to-aim, real cat paw grip, authentic pool SFX, blindbox match & solo AI"},description:{"zh-CN":"由 又一冬 制作的 3D 可爱动漫风双猫联机黑八台球。温润木质球台、绒布猫爪暗纹、带高光的立体球与软阴影，双方真实 2D/3D 猫头像与猫爪/手臂贴图直接握杆出球；支持鼠标悬停实时瞄准 + 拉杆蓄力、实录台球碰撞/击球/碰库/落袋音效与完整黑八规则，内置单人 AI 陪练，全程零直连外网、陌生人房零自由文本。","en-US":"A 3D cute-anime dual-cat 8-ball pool table by 又一冬. Features hover-to-aim guides, real 2D/3D pet portraits & paw cue grip, authentic recorded pool ball/cue/cushion/pocket SFX, full 8-ball rules, blindbox matching & solo AI sparring. Zero direct network access or free text in stranger rooms."},privacyNote:{"zh-CN":"沙箱内零直连外网。仅经宿主安全中继同步击球参数、球位快照与预设气泡，陌生人房零自由文本；战绩仅存本机隔离存储。","en-US":"Zero direct network access in sandbox. Relays shot parameters, ball snapshots and preset bubble IDs strictly via the host with zero free text in stranger rooms."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/dual-billiards@1.0.2.kcskill.json",packSha256:"93e242bbc9f7d8ae826bb42b052e103fbd46227b7145dd3df28f2ea325d184ff",packBytes:175478},{id:"dual-xiangqi",code:"KCS-DUAL-XIANGQI",version:"1.0.5",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"双猫象棋","en-US":"Dual-Cat Xiangqi"},tagline:{"zh-CN":"鹿台阁出品：标准 9×10 中国象棋，双方真实猫爪贴图在交叉点落子，串门一键邀请、悔棋求和与换先重开","en-US":"By Lutai Pavilion: full 9x10 Chinese chess where both cats drop pieces with real paw sprites, plus blindbox match, undo, draw & solo AI"},description:{"zh-CN":"由 鹿台阁 贡献的标准 9×10 中国象棋双猫联机技能。双方各坐一侧，用自己的真实 2D/3D 头像与猫爪手臂贴图自动镜像伸手落子；完整支持将帅对脸、将军/绝杀/困毙校验、悔棋求和与换先重开协商，内置单人 AI 陪练，陌生人房零自由文本。","en-US":"Standard 9x10 Chinese Chess (Xiangqi) co-op skill by Lutai Pavilion. Features mirrored real 2D/3D pet portraits & paw sprites dropping pieces, full rules (flying general, checkmate, stalemate), undo/draw/rematch negotiation, solo AI sparring & zero free text in stranger rooms."},privacyNote:{"zh-CN":"沙箱内零直连外网。联机仅经宿主安全中继同步走子坐标与短 ASCII 指令，陌生人房零自由文本；战绩仅存本机隔离存储。","en-US":"Zero direct network access. Only relays move coordinates and short ASCII actions via the host with zero free text in stranger rooms."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/dual-xiangqi@1.0.5.kcskill.json",packSha256:"bb0675f8cb55ce0c210ef64c53bbc27bbb71221ded38ecf7d61e75f21180d6f0",packBytes:126626},{id:"dual-chess",code:"KCS-DUAL-CHESS",version:"1.0.1",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"双猫国际象棋","en-US":"Dual-Cat Chess"},tagline:{"zh-CN":"正统 FIDE 国际象棋 × 猫咪技能：双方真实猫头像落座、真实猫爪按子、10 分钟 + 3 秒联机对弈","en-US":"Full FIDE chess with cat skills: real pet portraits at both seats, real paw placements, 10 min + 3 s online clocks"},description:{"zh-CN":"严格复刻 FIDE 国际象棋全部正统规则的 1V1 联机桌宠小游戏：王车易位、吃过路兵、兵升变、将死、逼和、三次重复、五十步、子力不足判和一律按官方标准执行，走法生成经过 perft 校验。在此之上叠加 5 选 3 的猫咪专属技能——隐身、毛球干扰、小鱼提速、罐头护盾、猫目透视，只做战术干扰、不篡改棋规、不影响将军判定；每方 10 分钟局时 + 每步 3 秒，超时判负；内置菜鸟幼猫到棋艺猫王的五级段位与 Elo 积分。通过 visit.coop 取双方真实 2D/3D 头像与手臂贴图，落子时对手的真实猫爪会按在格子上；邀请好友一键入座（未安装自动安全代装），也支持本地 AI 陪练。","en-US":"A 1v1 desktop-pet chess game that follows every FIDE rule exactly: castling, en passant, promotion, checkmate, stalemate, threefold repetition, the fifty-move rule and insufficient material all behave to the official standard, with move generation verified by perft. On top sit five cat skills drafted three at a time — Stealth, Yarn Tangle, Fish Rush, Can Shield and Cat Sight — which only distract and defend without bending rules or bypassing check. Each side gets 10 minutes plus 3 seconds per move with 5 Elo tiers, real 2D/3D pet portraits & paw placements, blindbox / 1-click peer install & solo AI sparring."},privacyNote:{"zh-CN":"沙箱内不发起任何网络请求。联机仅通过 赵财猫值班 宿主中继发送短 ASCII 走子坐标、技能编号与整数时钟；陌生人房间零自由文本，也不记录按键与聊天。段位与战绩只写入本地隔离存储，容量远低于 512KB。","en-US":"No network requests are made from the sandbox. Online play relays only short ASCII move coordinates, skill indices and integer clocks through the 赵财猫值班 host; stranger rooms carry zero free text and no keystrokes or chat are recorded. Rank and record live in local isolated storage, far below 512 KB."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/dual-chess@1.0.1.kcskill.json",packSha256:"5fa8b21383f0474f0ad78c8fac10cd3be285266d96018f4cdc8203392c28b2a5",packBytes:191637},{id:"snowman-guard",code:"KCS-SNOWMAN-GUARD",version:"1.0.0",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"雪境双猫·雪人保卫战","en-US":"Snowfield Snowman Guard"},tagline:{"zh-CN":"雪境双猫雪仗：双方阵地各站三个雪人，蓄力一球砸掉 14%–30% 耐久，把对面三个雪人全砸塌才赢下这一局","en-US":"Snowfield duel: three snowmen guard each camp — charge a snowball for 14–30% durability a hit and flatten all three to take the round"},description:{"zh-CN":"一款完全跑在 赵财猫值班 本地沙箱里的双猫联机雪仗小游戏：极光雪原上双方阵地各站三只雪人（100% 耐久），按住蓄力松开抛雪球，每次命中砸掉 14%–30% 耐久并触发裂痕与缩水塌陷，三局两胜；贴有双方真实 2D/3D 猫咪头像与真实猫爪投掷手，支持串门房一键邀请（对方未装自动安全代装）与雪境 AI 陪练。","en-US":"A local sandbox co-op snowball duel for 赵财猫值班: three snowmen (100% durability each) guard each camp under an aurora sky. Hold to charge and release to throw snowballs dealing 14–30% damage with cracks and collapse, best of 3 rounds, featuring real 2D/3D pet portraits, real paw throws, 1-click visit room invite and solo Snowfield AI."},privacyNote:{"zh-CN":"100% 纯本地离线渲染，零外网请求、零外链素材。联机仅通过 赵财猫值班 宿主中继传输抛球角度/力度与预设猫语编号，陌生人房间零自由文本，绝不记录按键内容。","en-US":"100% local offline rendering with zero network requests or external assets. Online play relays only throw power/angle and preset emote codes via 赵财猫值班 host; zero free text in stranger rooms and never logs keystrokes."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/snowman-guard@1.0.0.kcskill.json",packSha256:"9ee2da54f2f3e49f4d89c0cf98e6550fb1a355b3ef5ec0d6979c7566bcf418b6",packBytes:118224},{id:"dual-jungle-chess",code:"KCS-DUAL-JUNGLE",version:"1.0.0",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!0,name:{"zh-CN":"双猫斗兽棋","en-US":"Dual-Cat Jungle Chess"},tagline:{"zh-CN":"经典 7×9 河流斗兽棋：鼠克象、鼠游泳、狮虎跳河、陷阱与兽穴，双方真猫爪落子联机对弈","en-US":"Classic 7x9 Jungle Chess: rat beats elephant & swims, lions & tigers leap rivers, traps & dens, real paw moves online"},description:{"zh-CN":"经典双猫联机斗兽棋：完整还原鼠、猫、狗、狼、豹、虎、狮、象八兽克制与河流、陷阱、兽穴规则——鼠可下水并反克大象，狮虎可纵横飞跃小河，敌方落入己方陷阱即刻失威。双方真实 2D/3D 猫咪头像与真实猫爪实时落子，支持悔棋申请、换先再战、串门一键邀请与单人 AI 练爪。","en-US":"Classic Jungle Chess (Dou Shou Qi) for two cats online: full 7x9 board with rat-beats-elephant, swimming rats, river-leaping lions & tigers, traps and dens. Features real 2D/3D pet portraits and real paw drops, undo requests, side-swap rematch, 1-click visit invites and solo AI."},privacyNote:{"zh-CN":"零外网：不发起任何网络请求，不使用外链脚本与样式。零自由文本：联机只传棋盘坐标与预设表情，不传聊天内容，也绝不记录按键。只读取本机保存的战绩与音效偏好，可随时清空。","en-US":"No internet at all: no network requests, no external scripts or styles. No free text either: online play only sends board coordinates and preset emotes, never chat, and keystrokes are never recorded. Only local win record and sound preference are stored."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/dual-jungle-chess@1.0.0.kcskill.json",packSha256:"3a530ac044caddb181c5bafb8d33ce46e424600f68eb7aa4c9cac28d493c326e",packBytes:131505}]};let X=pn(),ce=null,ut=In,ba="",$o="",Fe="all",Je="featured",me=1,Me={cols:6,slots:24},oo=!1,Yt=0,st="cnb",$e="all",Ze="skills",Pe=null,Zt=null;const io="zhaocaimao_plaza_voter_id_v1",Eo="zhaocaimao_plaza_liked_skills_v1";function An(){var e;try{const t=((e=window.localStorage.getItem(io))==null?void 0:e.trim())||"";if(/^[a-zA-Z0-9_-]{8,64}$/.test(t))return t;const a=new Uint8Array(12);if(typeof crypto!="undefined"&&typeof crypto.getRandomValues=="function")crypto.getRandomValues(a);else for(let i=0;i<a.length;i++)a[i]=Math.floor(Math.random()*256);const o=`v_${Array.from(a,i=>i.toString(16).padStart(2,"0")).join("")}`;return window.localStorage.setItem(io,o),o}catch{return`v_${Date.now().toString(36)}${Math.random().toString(36).slice(2,10)}`}}function Tn(){const e=new Set;try{const t=window.localStorage.getItem(Eo);if(!t)return e;const a=JSON.parse(t);if(Array.isArray(a))for(const o of a)typeof o=="string"&&o.trim()&&e.add(o.trim())}catch{}return e}function ot(){try{window.localStorage.setItem(Eo,JSON.stringify([...re]))}catch{}}const Pt=An(),re=Tn(),je=new Map,mt=new Map,Qe=new Set,Do=6e3,no=[12e3,2e4,3e4],Pn=1800;let rt=!1,lt=null,Qt=!1,qe=0,xo=0,na=!1,Lt=null;const so=new WeakMap;function n(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function $t(){return`<svg class="heart-svg" viewBox="0 0 24 24" aria-hidden="true">
    <path class="heart-path" d="M12 20.4c-.35 0-.7-.12-.98-.36C7.1 16.65 3.5 13.45 3.5 9.3 3.5 6.45 5.72 4.3 8.5 4.3c1.6 0 3.08.76 3.5 1.98.42-1.22 1.9-1.98 3.5-1.98 2.78 0 5 2.15 5 5 0 4.15-3.6 7.35-7.52 10.74-.28.24-.63.36-.98.36z"/>
  </svg>`}function Ln(e){e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop");const t=e.classList.contains("card-stage-like-btn"),a=t?[-172,-148,-124,-100,-76,-138]:[-150,-110,-70,-30,25,155];for(let o=0;o<a.length;o++){const i=a[o]*Math.PI/180,s=(t?24:20)+o%3*6,c=document.createElement("span");c.className="like-spark",c.style.setProperty("--dx",`${(Math.cos(i)*s).toFixed(1)}px`),c.style.setProperty("--dy",`${(Math.sin(i)*s).toFixed(1)}px`),e.appendChild(c),window.setTimeout(()=>c.remove(),500)}}function ge(e){return Math.max(0,je.get(e)||0)}function ue(e){return Math.max(0,mt.get(e)||0)}function sa(e,t,a){if(!e||t<=0)return;const o=document.createElement("span");o.className=`stat-delta-float stat-delta-${a}`,o.textContent=`+${t}`,o.setAttribute("aria-hidden","true"),e.appendChild(o),window.setTimeout(()=>o.remove(),950)}function He(e,t,a=0){const o=re.has(e),i=ge(e).toLocaleString();document.querySelectorAll(`[data-skill-like="${e}"]`).forEach(s=>{s.classList.toggle("liked",o),s.setAttribute("aria-pressed",String(o));const c=s.querySelector("[data-like-num]");c&&(c.textContent=i,a>0&&(c.classList.remove("stat-bump"),c.offsetWidth,c.classList.add("stat-bump"))),o&&s===t?Ln(s):a>0&&(s.classList.remove("live-like-pulse"),s.offsetWidth,s.classList.add("live-like-pulse"),sa(s,a,"like"))})}function Et(e,t=!1,a=0){const i=ue(e).toLocaleString(),s=F().downloadsLabel;document.querySelectorAll(`[data-skill-dl="${e}"]`).forEach(c=>{c.textContent=`${s} ${i}`,t&&(c.classList.remove("stat-bump"),c.offsetWidth,c.classList.add("stat-bump"),a>0&&sa(c.parentElement,a,"dl"))}),document.querySelectorAll(`[data-skill-dl-num="${e}"]`).forEach(c=>{c.textContent=i,t&&(c.classList.remove("stat-bump"),c.offsetWidth,c.classList.add("stat-bump"),a>0&&sa(c.parentElement,a,"dl"))})}function Bo(){let e=0;for(const t of mt.values())Number.isFinite(t)&&t>0&&(e+=Math.floor(t));return e}function _o(e,t=!0){if(!Number.isFinite(e)||e<0)return;const a=Math.floor(e),o=Lt,i=o!==null&&a>o?a-o:0,s=a.toLocaleString();document.querySelectorAll("[data-skills-total-downloads]").forEach(c=>{c.textContent=s}),t&&i>0&&document.querySelectorAll("[data-skills-dl-pill]").forEach(c=>{c.classList.remove("plaza-dl-bumped"),c.offsetWidth,c.classList.add("plaza-dl-bumped"),c.querySelectorAll(".plaza-delta-bubble").forEach(u=>u.remove());const r=so.get(c);r&&window.clearTimeout(r);const l=document.createElement("span");l.className="plaza-delta-bubble",l.textContent=`+${i.toLocaleString()}`,c.appendChild(l);const m=window.setTimeout(()=>{l.remove(),c.classList.remove("plaza-dl-bumped")},2250);so.set(c,m)}),Lt=a}const ra=new Map;let la=0;function ca(e){return ra.get(e.toLowerCase())||0}function da(e){return F().badgeCoopLive.replace("{n}",e.toLocaleString())}function ya(){const e=document.getElementById("coop-hero-live-rooms");e&&(la>0?(e.hidden=!1,e.innerHTML=`<i class="live-room-dot" aria-hidden="true"></i><span>${n(F().coopHeroLiveRooms.replace("{n}",la.toLocaleString()))}</span>`):e.hidden=!0),document.querySelectorAll("[data-coop-live-rooms]").forEach(t=>{const a=(t.dataset.coopLiveRooms||"").trim().toLowerCase(),o=a?ca(a):0;o>0?(t.hidden=!1,t.innerHTML=`<i class="live-room-dot" aria-hidden="true"></i><span>${n(da(o))}</span>`):t.hidden=!0})}async function $n(){const e=typeof AbortController!="undefined"?new AbortController:null,t=e?window.setTimeout(()=>e.abort(),6e3):0;try{const a=await fetch("/api/v1/skills/live-rooms",{cache:"default",signal:e==null?void 0:e.signal});if(!a.ok)return;const o=await a.json().catch(()=>null);if(!(o!=null&&o.ok))return;ra.clear();let i=0;if(o.by_id&&typeof o.by_id=="object")for(const[s,c]of Object.entries(o.by_id)){const r=Math.max(0,Math.floor(Number(c)||0));s&&r>0&&(ra.set(s.toLowerCase(),r),i+=r)}la=Number.isFinite(Number(o.total_coop_rooms))?Math.max(i,Math.floor(Number(o.total_coop_rooms))):i,ya()}catch{}finally{t&&window.clearTimeout(t)}}function No(){for(const e of ut.skills)He(e.id),Et(e.id,!1);He(G),Et(G,!1),ya()}function Dt(){lt!==null&&(window.clearTimeout(lt),lt=null)}function En(){if(qe<=0)return Do;const e=Math.min(qe-1,no.length-1);return no[e]}function Ko(e){if(Dt(),!na||document.hidden)return;const t=Math.max(1e3,e!=null?e:En());lt=window.setTimeout(()=>{lt=null,wt(!1)},t)}async function wt(e=!1){if(!e&&document.hidden){Dt();return}if(Qt)return;Qt=!0,Dt(),$n();const t=new AbortController,a=window.setTimeout(()=>t.abort(),7e3);try{const o=await fetch(`/api/v1/skills/stats?voterId=${encodeURIComponent(Pt)}`,{credentials:"same-origin",cache:"no-store",headers:{"X-Voter-Id":Pt},signal:t.signal});if(!o.ok){qe+=1;return}const i=await o.json().catch(()=>null);if(!(i!=null&&i.ok)){qe+=1;return}qe=0,xo=Date.now();const s=rt,c=[],r=[];if(i.downloads&&typeof i.downloads=="object")for(const[p,k]of Object.entries(i.downloads)){const w=Number(k);if(!Number.isFinite(w)||w<0)continue;const P=mt.get(p);if(P!==w){mt.set(p,w);const _=s&&P!==void 0&&w>P?w-P:0;c.push({id:p,delta:_})}}const l=new Set;if(Array.isArray(i.liked)){const p=new Set;for(const w of i.liked)typeof w=="string"&&w.trim()&&p.add(w.trim());let k=!1;for(const w of[...re])Qe.has(w)||p.has(w)||(re.delete(w),l.add(w),k=!0);for(const w of p)Qe.has(w)||re.has(w)||(re.add(w),l.add(w),k=!0);k&&ot()}if(i.likes&&typeof i.likes=="object")for(const[p,k]of Object.entries(i.likes)){if(Qe.has(p))continue;const w=Number(k);if(!Number.isFinite(w)||w<0)continue;const P=je.get(p);if(P!==w||l.has(p)){je.set(p,w);const _=s&&P!==void 0&&w>P?w-P:0;r.push({id:p,delta:_}),l.delete(p)}}for(const p of l)r.push({id:p,delta:0});const m=Number(i.totalDownloads),u=Number.isFinite(m)&&m>=0?m:Bo();if(_o(u,s),!rt)rt=!0,he(),No();else{for(const p of c)Et(p.id,p.delta>0,p.delta);for(const p of r)He(p.id,null,p.delta)}}catch(o){(o==null?void 0:o.name)!=="AbortError"&&(qe+=1)}finally{window.clearTimeout(a),Qt=!1,Ko()}}function Dn(){if(na)return;na=!0;const e=()=>{if(document.hidden){Dt();return}const t=Date.now()-xo;t>=Pn?wt(!1):Ko(Math.max(1200,Do-t))};document.addEventListener("visibilitychange",e),window.addEventListener("focus",e),window.addEventListener("online",()=>{qe=0,document.hidden||wt(!1)}),wt(!0)}async function xt(e,t){if(Qe.has(e.id))return;Qe.add(e.id);const a=re.has(e.id),o=ge(e.id),i=!a;i?re.add(e.id):re.delete(e.id),je.set(e.id,Math.max(0,o+(i?1:-1))),ot(),He(e.id,i?t:null);try{const s=async()=>{const l=await fetch("/api/v1/likes",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json","X-Voter-Id":Pt},body:JSON.stringify({targetType:"skill",targetId:e.id,action:i?"like":"unlike",voterId:Pt})}),m=await l.json().catch(()=>null);return{r:l,d:m}};let{r:c,d:r}=await s();if(!c.ok&&((r==null?void 0:r.code)==="VOTER_SESSION_REQUIRED"||(r==null?void 0:r.code)==="VOTER_SESSION_WARMUP")&&(await new Promise(l=>window.setTimeout(l,2150)),{r:c,d:r}=await s()),!c.ok||!(r!=null&&r.ok)){a?re.add(e.id):re.delete(e.id),je.set(e.id,o),ot(),He(e.id),De(c.status===429?F().likeRateLimit:(r==null?void 0:r.error)||F().likeFail);return}typeof r.liked=="boolean"&&(r.liked?re.add(e.id):re.delete(e.id)),typeof r.likes=="number"&&Number.isFinite(r.likes)&&je.set(e.id,Math.max(0,r.likes)),ot(),He(e.id)}catch{a?re.add(e.id):re.delete(e.id),je.set(e.id,o),ot(),He(e.id),De(F().likeFail)}finally{Qe.delete(e.id)}}function Ro(e){fetch("/api/v1/adopts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({targetType:"skill",id:e.id,shortCode:e.code})}).then(t=>t.ok?t.json():null).then(t=>{var o;if(!(t!=null&&t.ok))return;const a=Number((o=t.downloads)!=null?o:t.adopts);if(Number.isFinite(a)&&a>=0){const i=ue(e.id);if(mt.set(e.id,a),Et(e.id,!!t.counted||a>i),rt&&a>i){const s=Lt!==null?Lt+(a-i):Bo();_o(s,!0)}}}).catch(()=>{})}function zo(e){const t=e==="cnb",a=X!=="zh"&&X!=="zh-tw";if($e!=="all"){const s=a?t?"GitHub: https://github.com/wuzihan1599/wumao-duty":"GitHub: https://github.com/wuzihan1599/wumao-duty":t?"GitHub：https://github.com/wuzihan1599/wumao-duty":"GitHub 国际主仓：https://github.com/wuzihan1599/wumao-duty",c={coop:{zhName:"双猫联机共玩技能",enName:"2-Cat Co-op Multiplayer Skill",modeZh:'`window.mode: "panel"`（或 `"stage-overlay"`）',modeEn:'`window.mode: "panel"` (or `"stage-overlay"`)',perms:'["visit.coop", "pet.meta", "pet.react", "storage.local"]',sample:"skills/dual-gomoku/",focusZh:"调用 `KuroSkill.visit.getRoom()` 获取双方真实 2D/3D 头像（`avatarDataUrl`）与手臂贴图（`pawDataUrl`），用 `visit.invite()` 发起邀请（对方未装自动一键安全安装），`visit.send()` 同步对局（≤4 KB / ≤20 Hz，陌生人房严禁自由文本），并可按需接入 `visit.setPeerPose()`、`visit.sendBubble()` 与 `visit.requestFriend()`。",focusEn:"Call `KuroSkill.visit.getRoom()` for both cats' real 2D/3D `avatarDataUrl` & `pawDataUrl`, use `visit.invite()` (supports 1-click peer install), `visit.send()` (≤4 KB / ≤20 Hz; strictly no free text when `freeChatUnlocked === false`), plus optional `visit.setPeerPose()`, `visit.sendBubble()`, and `visit.requestFriend()`."},stage:{zhName:"桌面透明道具 / 动作玩法",enName:"Desktop Transparent Overlay / Pet Pose Skill",modeZh:'`window.mode: "stage-overlay"`（透明无边框叠加窗）或 `"interactive"`（置顶透明胶囊）',modeEn:'`window.mode: "stage-overlay"` (transparent borderless desktop overlay) or `"interactive"` (floating capsule)',perms:'["pet.stage", "pet.pose", "pet.overlay", "pet.events", "storage.local"]',sample:"docs/API-V3.md",focusZh:'可打造桌面敲木鱼、透明桌搭小挂件、互动桌宠小玩具或自定义光标道具：通过 `stage.acquire()` / `stage.setOverlayBounds()` / `stage.setClickThrough()` 在桌面贴合小猫绘制透明交互叠层，用 `pet.playMotion()` / `pet.setPose()` / `pet.setLookAt()` 驱动 3D/2D 与社区皮肤动作，用 `overlay.setCursorProp({ style: "custom", ... })` 投射自定义光标道具与漫画特效（绝不隐藏系统光标），结合 `pet.events` 响应敲键脉冲/摸猫，并监听 `stageReleased` 与 `privacyChanged` 自动归位清理。',focusEn:"Build desktop wooden-fish knockers, transparent desk props, interactive pet toys, or custom cursor props: use `stage.acquire()` / `stage.setOverlayBounds()` / `stage.setClickThrough()` for transparent overlays around the pet, drive 3D/2D & community skin poses via `pet.playMotion()` / `pet.setPose()` / `pet.setLookAt()`, project custom cursor props & comic VFX via `overlay.setCursorProp()` (never hides OS cursor), subscribe to redacted `pet.events`, and clean up on `stageReleased` / `privacyChanged`."},panel:{zhName:"效率统计 / 桌面面板技能",enName:"Productivity / Desktop Panel Skill",modeZh:'`window.mode: "panel"`（标准面板，最低 240×110）',modeEn:'`window.mode: "panel"` (standard window, min 240×110)',perms:'["activity.daily_stats", "pet.meta", "storage.local", "image.export"]',sample:"skills/daily-typing-report/",focusZh:"构建高颜值效率统计/工具面板，用 `storage.local`（≤512 KB）本地存数据，免权限直接调用 `KuroSkill.dock.set()` 贴猫实时进度条/关窗原生倒计时与 `KuroSkill.bubble.show()` 头顶气泡，并用 `image.export` 导出分享 PNG 海报。",focusEn:"Build a clean productivity/stats card using `storage.local` (≤512 KB), permission-free `KuroSkill.dock.set()` live pet-side counters & window-closed countdowns, `KuroSkill.bubble.show()` bubbles, plus `image.export` PNG posters."}}[$e];if(a){const l=$e==="stage"?`- Skill idea: (e.g., Desktop Wooden-Fish Knocker / Transparent Desk Toy / Interactive Pet Prop)
`:`- Skill idea: (describe your ${c.enName} idea)
`;return`Please help me build an open-source 本客户端 v5.2.7+ (Skills API v3.1) [${c.enName}] (MIT license, zero-network offline sandbox).

Repo & Docs:
- ${s}
- Full API v3.1 Docs: https://github.com/wuzihan1599/wumao-duty/blob/main/docs/API-V3.md
- Online Sandbox: https://github.com/wuzihan1599/wumao-duty/
- Reference Sample: \`${c.sample}\`

Focused Specs:
1. Manifest: \`schemaVersion: 1\`, \`apiVersion: 3\`, \`minClientVersion: "5.2.7"\`, ${c.modeEn}, bundle <= 10 MB, storage <= 512 KB;
2. Minimal Permissions: \`${c.perms}\`${$e==="coop"?' (set `"category": "coop"`)':""};
3. Implementation Focus: ${c.focusEn}
4. Security Redlines: strictly NO fetch / WebSocket / eval / localStorage / external script or link; zero keylogging; no free text in stranger co-op rooms;
5. Local Verification: test with \`npm run dev -- <skill-id>\` (or https://github.com/wuzihan1599/wumao-duty/ ) & \`赵财猫值班.exe --dev-skill <dir>\`, then run \`node scripts/build-skills.mjs --check\` until 0 errors.

My skill:
`+l+"- Author handle & visual style: (your name + preferred aesthetic)"}const r=$e==="stage"?`- 技能名称与玩法：（例如：桌面透明敲木鱼 / 互动桌搭小挂件 / 自定义光标桌宠小玩具）
`:`- 技能名称与玩法：（填写你想做的${c.zhName}点子）
`;return`请帮我为开源桌宠 本客户端 v5.2.7+（Skills API v3.1）开发一个【${c.zhName}】（MIT 开源协议，纯本地零外网沙箱运行）。

仓库与官方文档：
- ${s}
- API v3.1 完整开发文档：https://github.com/wuzihan1599/wumao-duty/blob/main/docs/API-V3.md
- 在线网页沙盒：https://github.com/wuzihan1599/wumao-duty/
- 优先参考范例：\`${c.sample}\`

本场景精简开发规范：
1. 协议与窗口：\`schemaVersion: 1\`、\`apiVersion: 3\`、\`minClientVersion: "5.2.7"\`、${c.modeZh}、单包 ≤ 10 MB、本地存储 ≤ 512 KB；
2. 最小权限声明：\`${c.perms}\`${$e==="coop"?'（`manifest.category` 设为 `"coop"` 即可自动进入联机技能广场）':""}；
3. 核心写法：${c.focusZh}
4. 安全红线：严禁 fetch / WebSocket / eval / localStorage / 外链脚本样式；严禁记录按键内容；联机陌生人房严禁发自由文本；
5. 本地自测：用 \`npm run dev -- <skill-id>\`（或 https://github.com/wuzihan1599/wumao-duty/ ）与 \`赵财猫值班.exe --dev-skill <dir>\` 秒测，最后跑 \`node scripts/build-skills.mjs --check\` 与 \`npm run build\` 确保 0 报错。

我想做的技能：
`+r+"- 作者署名与风格：（填你的昵称 + 视觉风格）"}return a?`Please help me build and submit an open-source skill for the 赵财猫值班 desktop pet (MIT license, Skills API v3.1 for 本客户端 v5.2.7+, zero-network sandbox).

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
- 作者昵称与风格：（随便起个署名 + 期望视觉风格）`}function it(){const e=F(),t=document.getElementById("skill-prompt-preview"),a=document.getElementById("submit-channel-blurb");t&&(t.textContent=zo(st)),a&&(a.textContent=st==="cnb"?e["submit.blurbCnb"]:e["submit.blurbGithub"]),document.querySelectorAll("#submit-channel-seg .seg-btn").forEach(o=>{o.classList.toggle("active",o.dataset.channel===st)}),document.querySelectorAll("#submit-template-pills .pill").forEach(o=>{o.classList.toggle("active",o.dataset.tpl===$e)})}function Ve(e){var t,a;document.querySelectorAll("#skill-submit-subnav .api-subtab").forEach(o=>{o.classList.toggle("active",o.dataset.sub===e)}),(t=document.getElementById("submit-pane-start"))==null||t.classList.toggle("active",e==="start"),(a=document.getElementById("submit-pane-rules"))==null||a.classList.toggle("active",e==="rules")}function F(){return un()}function le(e,t,a){return gn(e.id,t,e[t],a)}function De(e){const t=document.getElementById("toast");t&&(t.textContent=e,t.hidden=!1,Zt!==null&&window.clearTimeout(Zt),Zt=window.setTimeout(()=>{t.hidden=!0},3600))}async function _t(e){try{if(navigator.clipboard&&navigator.clipboard.writeText)return await navigator.clipboard.writeText(e),!0}catch{}const t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();const a=document.execCommand("copy");return document.body.removeChild(t),a}function xn(e=!0){const t=F(),a=e?"176px":"212px";return`
    <div class="mini-poster">
      <div class="mp-top">
        <span class="mp-brand">
          <img src="${fe}" alt="赵财猫值班" width="24" height="24" />
          <span>赵财猫值班</span>
        </span>
        <span>2026-12-09</span>
      </div>
      <div class="mp-head">
        <strong>${n(t["mp.daily.title"])}</strong>
        <div class="mp-pills">
          <span class="mp-rank">${n(t["mp.daily.rank"])}</span>
          <span class="mp-off">${n(t["mp.daily.off"])}</span>
        </div>
      </div>
      <div class="mp-metrics">
        <div class="mp-metric">
          <span>${n(t["mp.daily.keys"])}</span>
          <b>18,091</b>
        </div>
        <div class="mp-metric">
          <span>${n(t["mp.daily.clicks"])}</span>
          <b>2,030</b>
        </div>
      </div>
      <div class="mp-cat-wrap">
        <img
          class="mp-cat-img"
          src="${ke}"
          alt="经典 3D 胖橘"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-chart">
        <div class="mp-chart-title">${n(t["mp.daily.curve"])}</div>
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
      <div class="mp-quote">${n(t["mp.daily.quote"])}</div>
    </div>
  `}function Bn(e=!0){const t=F(),a=e?"252px":"268px";return`
    <div class="mini-poster mini-poster-cafe">
      <div class="mp-top mp-cafe-top">
        <span class="mp-brand mp-cafe-brand">
          <img src="${fe}" alt="赵财猫值班" width="24" height="24" />
          <span>赵财猫值班咖啡</span>
        </span>
        <span>${n(t["mp.cafe.sub"])}</span>
      </div>
      <div class="mp-head mp-cafe-head">
        <strong>${n(t["mp.cafe.title"])}</strong>
        <div class="mp-pills">
          <span class="mp-cafe-pill-gold">${n(t["mp.cafe.p1"])}</span>
          <span class="mp-cafe-pill-warm">${n(t["mp.cafe.p2"])}</span>
        </div>
      </div>
      <div class="mp-cafe-stage-wrap">
        <img
          class="mp-cafe-img"
          src="${fn}"
          alt="赵财猫值班 3D 咖啡师"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-cafe-arts">
        <span>🐾</span><span>🐈‍⬛</span><span>💗</span><span>🌷</span><span>🌙</span>
        <em>${n(t["mp.cafe.foot"])}</em>
      </div>
    </div>
  `}function _n(e=!0){const t=F(),a=e?"174px":"190px";return`
    <div class="mini-poster mini-poster-salary">
      <div class="mp-top mp-sal-top">
        <span class="mp-brand mp-sal-brand">
          <span class="mp-sal-dot" aria-hidden="true"></span>
          <span>${n(t["mp.sal.title"])}</span>
        </span>
        <span class="mp-sal-badge">${n(t["mp.sal.badge"])}</span>
      </div>
      <div class="mp-sal-stage">
        <div class="mp-sal-poses">
          <span class="is-on">${n(t["mp.sal.now"])}</span>
          <span>${n(t["mp.sal.happy"])}</span>
          <span>${n(t["mp.sal.tired"])}</span>
        </div>
        <img
          class="mp-cat-img"
          src="${ke}"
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
        <div><span>${n(t["mp.sal.hourly"])}</span><b>¥18.39</b></div>
        <div><span>${n(t["mp.sal.month"])}</span><b>¥1,037.53</b></div>
      </div>
      <div class="mp-sal-wish">${n(t["mp.sal.wish"])}</div>
    </div>
  `}function Nn(e=!0){const t=F(),a=e?"148px":"168px";return`
    <div class="mini-poster mini-poster-water">
      <div class="mp-top mp-wat-top">
        <span class="mp-brand mp-wat-brand">
          <img src="${fe}" alt="赵财猫值班" width="24" height="24" />
          <span>${n(t["mp.wat.title"])}</span>
        </span>
        <span class="mp-wat-streak">${n(t["mp.wat.streak"])}</span>
      </div>
      <div class="mp-wat-stage">
        <div class="mp-wat-cat-box">
          <img
            class="mp-cat-img"
            src="${ke}"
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
        <span class="mp-wat-btn-main">${n(t["mp.wat.cup"])}</span>
        <span class="mp-wat-btn-sub">${n(t["mp.wat.sip"])}</span>
      </div>
      <div class="mp-wat-quote">${n(t["mp.wat.quote"])}</div>
    </div>
  `}function Kn(e=!0){const t=F(),a=e?"146px":"168px",i=[4,4,4,18,52,84,68,30,76,95,88,62,16,6].map((s,c)=>`<i style="height:${s}%" class="${c===9?"peak":s>10?"on":""}"></i>`).join("");return`
    <div class="mini-poster mini-poster-countdown">
      <div class="mp-top mp-cd-top">
        <span class="mp-brand mp-cd-brand">
          <span class="mp-cd-dot" aria-hidden="true"></span>
          <span>${n(t["mp.cd.title"])}</span>
        </span>
        <span class="mp-cd-badge">${n(t["mp.cd.badge"])}</span>
      </div>
      <div class="mp-cd-hero">
        <div class="mp-cd-label">${n(t["mp.cd.label"])}</div>
        <div class="mp-cd-time">01:24:18</div>
        <div class="mp-cd-bar"><i></i></div>
        <div class="mp-cd-meta">
          <span>${n(t["mp.cd.done"])}</span>
          <span>09:00 → 18:00</span>
        </div>
      </div>
      <div class="mp-cd-stage">
        <img
          class="mp-cat-img"
          src="${ke}"
          alt="赵财猫值班 Off-Work Countdown"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-cd-chart">
        <div class="mp-cd-chart-head">
          <span>${n(t["mp.cd.hourly"])}</span>
          <b>${n(t["mp.cd.keys"])}</b>
        </div>
        <div class="mp-cd-bars" aria-hidden="true">${i}</div>
      </div>
      <div class="mp-cd-foot">${n(t["mp.cd.foot"])}</div>
    </div>
  `}function Rn(e=!0){const t=F(),a=e?"136px":"156px",i=[["🌱",t["mp.bdg.b1"],!0],["⚡",t["mp.bdg.b2"],!0],["🔥",t["mp.bdg.b3"],!0],["👑",t["mp.bdg.b4"],!0],["🖱️",t["mp.bdg.b5"],!0],["📅",t["mp.bdg.b6"],!1]].map(([s,c,r])=>`<div class="mp-bdg-item ${r?"is-on":"is-lock"}"><i>${s}</i><span>${c}</span></div>`).join("");return`
    <div class="mini-poster mini-poster-badges">
      <div class="mp-top mp-bdg-top">
        <span class="mp-brand mp-bdg-brand">
          <img src="${fe}" alt="赵财猫值班" width="24" height="24" />
          <span>${n(t["mp.bdg.title"])}</span>
        </span>
        <span class="mp-bdg-pill">${n(t["mp.bdg.pill"])}</span>
      </div>
      <div class="mp-bdg-stage">
        <img
          class="mp-cat-img"
          src="${ke}"
          alt="赵财猫值班 Typing Badge Wall"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-bdg-grid">${i}</div>
      <div class="mp-bdg-foot">${n(t["mp.bdg.foot"])}</div>
    </div>
  `}function zn(e=!0){const t=F(),a=e?"132px":"152px";return`
    <div class="mini-poster mini-poster-tomato">
      <div class="mp-top mp-tom-top">
        <span class="mp-brand mp-tom-brand">
          <img src="${fe}" alt="赵财猫值班" width="24" height="24" />
          <span>${n(t["mp.tom.title"])}</span>
        </span>
        <span class="mp-tom-pill">${n(t["mp.tom.pill"])}</span>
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
            src="${ke}"
            alt="赵财猫值班 Pomodoro"
            style="width:${a}"
            loading="eager"
            decoding="async"
          />
        </div>
        <div class="mp-tom-timer">18:42</div>
      </div>
      <div class="mp-tom-stats">
        <div><span>${n(t["mp.tom.rounds"])}</span><b>4</b></div>
        <div><span>${n(t["mp.tom.mins"])}</span><b>100</b></div>
        <div><span>${n(t["mp.tom.streak"])}</span><b>5</b></div>
      </div>
      <div class="mp-tom-foot">${n(t["mp.tom.foot"])}</div>
    </div>
  `}function On(e=!0){const t=F(),a=e?"142px":"162px";return`
    <div class="mini-poster mini-poster-slack">
      <div class="mp-top mp-slk-top">
        <span class="mp-brand mp-slk-brand">
          <span class="mp-slk-dot" aria-hidden="true"></span>
          <span>${n(t["mp.slk.title"])}</span>
        </span>
        <span class="mp-slk-badge">${n(t["mp.slk.badge"])}</span>
      </div>
      <div class="mp-slk-dual">
        <div class="mp-slk-box">
          <span>${n(t["mp.slk.off"])}</span>
          <b>01:38:12</b>
        </div>
        <div class="mp-slk-box is-pay">
          <span>${n(t["mp.slk.earned"])}</span>
          <b>¥246.85</b>
        </div>
      </div>
      <div class="mp-slk-stage">
        <img
          class="mp-cat-img"
          src="${ke}"
          alt="赵财猫值班 Slack Countdown"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-slk-meter">
        <div class="mp-slk-meter-head">
          <span>${n(t["mp.slk.prog"])}</span>
          <span>${n(t["mp.slk.cap"])}</span>
        </div>
        <div class="mp-slk-bar"><i></i></div>
      </div>
      <div class="mp-slk-foot">${n(t["mp.slk.foot"])}</div>
    </div>
  `}function Un(e=!0){const t=F(),a=e?"138px":"158px",i=[t["mp.hy2.d1"],t["mp.hy2.d2"],t["mp.hy2.d3"],t["mp.hy2.d4"],t["mp.hy2.d5"],"+15"].map((s,c)=>`<span class="${c===0?"on":""}">${s}</span>`).join("");return`
    <div class="mini-poster mini-poster-hydrate20">
      <div class="mp-top mp-hy2-top">
        <span class="mp-brand mp-hy2-brand">
          <span class="mp-hy2-dot" aria-hidden="true"></span>
          <span>${n(t["mp.hy2.title"])}</span>
        </span>
        <span class="mp-hy2-badge">${n(t["mp.hy2.badge"])}</span>
      </div>
      <div class="mp-hy2-stage">
        <img
          class="mp-cat-img"
          src="${ke}"
          alt="赵财猫值班 Hydrate & Sit-Stand"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-hy2-prog">
        <div class="mp-hy2-prog-head">
          <span>${n(t["mp.hy2.today"])}</span>
          <b>88%</b>
        </div>
        <div class="mp-hy2-bar"><i></i></div>
      </div>
      <div class="mp-hy2-chips">${i}</div>
      <div class="mp-hy2-timers">
        <div><span>${n(t["mp.hy2.nextSip"])}</span><b>18:20</b></div>
        <div><span>${n(t["mp.hy2.standUp"])}</span><b>12:05</b></div>
      </div>
    </div>
  `}function Fn(e=!0){const t=F(),a=e?"128px":"148px";return`
    <div class="mini-poster mini-poster-pinball">
      <div class="mp-top mp-pin-top">
        <span class="mp-brand mp-pin-brand">
          <span class="mp-pin-dot" aria-hidden="true"></span>
          <span>${n(t["mp.pin.title"])}</span>
        </span>
        <span class="mp-pin-badge">${n(t["mp.pin.badge"])}</span>
      </div>
      <div class="mp-pin-scorebar">
        <div><span>${n(t["mp.pin.score"])}</span><b>${n(t["mp.pin.scoreVal"])}</b></div>
        <div><span>${n(t["mp.pin.board"])}</span><b>${n(t["mp.pin.boardVal"])}</b></div>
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
            src="${ke}"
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
          <span>${n(t["mp.pin.charge"])}</span>
          <b>3 / 3</b>
        </div>
        <div class="mp-pin-bar"><i></i></div>
      </div>
    </div>
  `}function Mn(e=!0){const t=F(),a=e?"124px":"142px";return`
    <div class="mini-poster mini-poster-travel">
      <div class="mp-top mp-trv-top">
        <span class="mp-brand mp-trv-brand">
          <span class="mp-trv-dot" aria-hidden="true"></span>
          <span>${n(t["mp.trv.title"])}</span>
        </span>
        <span class="mp-trv-stamp">${n(t["mp.trv.stamp"])}</span>
      </div>
      <div class="mp-trv-polaroid">
        <div class="mp-trv-sky">
          <span class="mp-trv-sun" aria-hidden="true"></span>
          <span class="mp-trv-city-tag">${n(t["mp.trv.city"])}</span>
          <svg class="mp-trv-hills" viewBox="0 0 220 52" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 52 L0 30 Q36 12 72 28 T146 24 T220 30 L220 52 Z" fill="rgba(78, 108, 128, 0.34)" />
            <path d="M0 52 L0 38 Q50 24 102 36 T220 34 L220 52 Z" fill="rgba(48, 72, 92, 0.48)" />
          </svg>
          <img
            class="mp-cat-img mp-trv-cat"
            src="${ke}"
            alt="赵财猫值班 Travel Postcard"
            style="width:${a}"
            loading="eager"
            decoding="async"
          />
        </div>
        <div class="mp-trv-caption">
          <span>${n(t["mp.trv.cap"])}</span>
          <b>${n(t["mp.trv.pal"])}</b>
        </div>
      </div>
      <div class="mp-trv-meta">
        <div><span>${n(t["mp.trv.album"])}</span><b>14 / 31</b></div>
        <div><span>${n(t["mp.trv.ret"])}</span><b>24:18</b></div>
        <div><span>${n(t["mp.trv.boost"])}</span><b>⚡ ×6</b></div>
      </div>
    </div>
  `}function jn(e=!0){const t=F(),a=e?"96px":"114px";return`
    <div class="mini-poster mini-poster-vitals">
      <div class="mp-top mp-vit-top">
        <span class="mp-brand mp-vit-brand">
          <span class="mp-vit-dot" aria-hidden="true"></span>
          <span>${n(t["mp.vit.title"])}</span>
        </span>
        <span class="mp-vit-pill">${n(t["mp.vit.pill"])}</span>
      </div>
      <div class="mp-vit-hero">
        <div class="mp-vit-bars">
          <div class="mp-vit-bar-row">
            <span class="mp-vit-lbl"><i class="dot-hun"></i>${n(t["mp.vit.hunger"])}</span>
            <div class="mp-vit-track"><div class="mp-vit-fill fill-hun" style="width:94%"></div></div>
            <b>94</b>
          </div>
          <div class="mp-vit-bar-row">
            <span class="mp-vit-lbl"><i class="dot-mood"></i>${n(t["mp.vit.mood"])}</span>
            <div class="mp-vit-track"><div class="mp-vit-fill fill-mood" style="width:98%"></div></div>
            <b>98</b>
          </div>
          <div class="mp-vit-bar-row">
            <span class="mp-vit-lbl"><i class="dot-eng"></i>${n(t["mp.vit.energy"])}</span>
            <div class="mp-vit-track"><div class="mp-vit-fill fill-eng" style="width:88%"></div></div>
            <b>88</b>
          </div>
        </div>
        <img
          class="mp-cat-img mp-vit-cat"
          src="${ke}"
          alt="赵财猫值班 Vitals"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-vit-chart">
        <div class="mp-vit-chart-hd">
          <span>${n(t["mp.vit.curve"])}</span>
          <span>${n(t["mp.vit.hourly"])}</span>
        </div>
        <svg viewBox="0 0 210 42" width="100%" height="42" aria-hidden="true">
          <polyline fill="none" stroke="#f0a25a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="4,12 34,15 64,21 94,14 124,18 154,11 184,13 206,10" />
          <polyline fill="none" stroke="#e46e8e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="4,9 34,10 64,12 94,8 124,9 154,7 184,8 206,6" />
          <polyline fill="none" stroke="#6aaee0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="4,14 34,18 64,24 94,20 124,16 154,19 184,15 206,12" />
        </svg>
      </div>
      <div class="mp-vit-actions">
        <span>${n(t["mp.vit.fish"])}</span>
        <span>${n(t["mp.vit.can"])}</span>
        <span>${n(t["mp.vit.pudding"])}</span>
        <span class="mp-vit-pet">${n(t["mp.vit.pet"])}</span>
      </div>
    </div>
  `}const ro=["mp-com-emerald","mp-com-amber","mp-com-sky","mp-com-violet","mp-com-rose","mp-com-teal"];function qn(e){let t=0;for(let a=0;a<e.length;a+=1)t=t*31+e.charCodeAt(a)>>>0;return ro[t%ro.length]}function Hn(e){const t=(e||"").trim();return t.startsWith("<svg")&&t.endsWith("</svg>")&&!/<script\b/i.test(t)&&!/\bon[a-z]+\s*=/i.test(t)&&!/<foreignObject\b/i.test(t)&&!/javascript:/i.test(t)?`<span class="mp-com-svg" aria-hidden="true">${t}</span>`:`<img src="${fe}" alt="赵财猫值班" width="22" height="22" />`}function Oo(e){const t=F(),a=new Set(e.permissions||[]),o=[];return a.has("visit.coop")?o.push(t["comTag.coop"]):a.has("pet.stage")||a.has("pet.pose")?o.push(t["comTag.stageToy"]):e.apiVersion>=3?o.push(t["comTag.apiV3"]):e.apiVersion>=2?o.push(t["comTag.apiV2"]):e.category==="productivity"?o.push(t["comTag.productivity"]):e.category==="game"||e.category==="entertainment"?o.push(t["comTag.miniGame"]):o.push(t["comTag.companion"]),a.has("pet.react")?o.push(t["comTag.petReact"]):a.has("pet.reminder")?o.push(t["comTag.reminders"]):a.has("activity.daily_stats")?o.push(t["comTag.typingSync"]):a.has("pet.snapshot")?o.push(t["comTag.liveCat"]):o.push(t["comTag.offline"]),a.has("image.export")&&o.length<3?o.push(t["comTag.pngCard"]):a.has("file.local")&&o.length<3?o.push(t["comTag.localFiles"]):a.has("pet.snapshot")&&!o.includes(t["comTag.liveCat"])?o.push(t["comTag.liveCat"]):o.push(t["comTag.mitOpen"]),o.slice(0,3)}function Wn(e,t=!0){const a=F(),o=t?"132px":"150px",i=qn(e.id),s=le(e,"name",e.code),c=le(e,"tagline",le(e,"description","")),r=new Set(e.permissions||[]),l=e.apiVersion>=3?r.has("visit.coop")?a["comBadge.coop"]:r.has("pet.stage")||r.has("pet.pose")?a["comBadge.toy"]:"API v3 · v5.2.7+":e.apiVersion>=2?"API v2 · v5.2.5+":a["comBadge.offline"],m=Oo(e).map(u=>`<span>${n(u)}</span>`).join("");return`
    <div class="mini-poster mini-poster-community ${i}">
      <div class="mp-top mp-com-top">
        <span class="mp-brand mp-com-brand">
          ${Hn(e.iconSvg)}
          <span class="mp-com-title">${n(s)}</span>
        </span>
        <span class="mp-com-pill">${n(l)}</span>
      </div>
      <div class="mp-com-stage">
        <span class="mp-com-code">${n(e.code)}</span>
        <img
          class="mp-cat-img"
          src="${ke}"
          alt="${n(s)}"
          style="width:${o}"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div class="mp-com-card">
        <p>${n(c)}</p>
        <div class="mp-com-meta">
          <span>by ${n(e.author)}</span>
          <b>v${n(e.version)}</b>
        </div>
      </div>
      <div class="mp-com-chips">${m}</div>
    </div>
  `}const Vn=new Set(["cat-2048","cat-aquarium","cat-band","cat-bianzhong","cat-billiards","cat-box-gp","cat-card-gacha","cat-catch-duck","cat-christmas-tree","cat-cook-pot","cat-divination","cat-doudizhu","cat-farm","cat-gomoku","cat-guandan","cat-gym","cat-loaf-puzzle","cat-mahjong","cat-memo","cat-profile-card","cat-racing","cat-rock-paper-scissors","cat-sticky-notes","cat-tail-bartender","cat-tetris","cat-todo","clock-out-ritual","cyber-wooden-fish","duck-ask-catch","fidget-spinner","fish-pond","idle-cat-quest","ielts-cat","kitty-memo","live-typing-speed","luck-draw-poetry","lucky-paw","meow-french","mimi-garden","pay-ticker","pixel-ball-breaker","potty-buddy","salary-ticker","skyweave-isles","smoke-log","toilet-slack-bot","typing-mouse-hunt","wooden-fish","word-tower"]);function Gn(e,t=!0){const a=le(e,"name",e.code),o=t?"mini-poster mini-poster-shot":"mini-poster mini-poster-shot is-modal",i=We.has(e.id)||ns.has(e.id)?"eager":"lazy";return`
    <div class="${o}">
      <img
        class="mp-shot-img"
        src="./skills/previews/${encodeURIComponent(e.id)}.webp"
        alt="${n(a)}"
        width="286"
        height="434"
        loading="${i}"
        decoding="async"
      />
    </div>
  `}function Jn(e=!0){const t=F(),a=e?"260px":"292px";return`
    <div class="mini-poster mini-poster-gomoku">
      <div class="mp-top mp-gomoku-top">
        <span class="mp-brand mp-gomoku-brand">
          <img src="${fe}" alt="赵财猫值班" width="24" height="24" />
          <span>${n(t["mp.gomoku.title"])}</span>
        </span>
        <span class="mp-gomoku-live">${n(t["mp.gomoku.live"])}</span>
      </div>
      <div class="mp-head mp-gomoku-head">
        <strong>${n(t["mp.gomoku.title"])}</strong>
        <div class="mp-pills">
          <span class="mp-gomoku-pill-gold">${n(t["mp.gomoku.p1"])}</span>
          <span class="mp-gomoku-pill-warm">${n(t["mp.gomoku.p2"])}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img"
          src="${vn}"
          alt="赵财猫值班 ${n(t["mp.gomoku.title"])}"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts">
        <em>${n(t["mp.gomoku.foot"])}</em>
      </div>
    </div>
  `}function Yn(e=!0){const t=F(),a=e?"260px":"292px";return`
    <div class="mini-poster mini-poster-gomoku mini-poster-sketch">
      <div class="mp-top mp-gomoku-top">
        <span class="mp-brand mp-gomoku-brand">
          <img src="${fe}" alt="赵财猫值班" width="24" height="24" />
          <span>${n(t["mp.sketch.title"])}</span>
        </span>
        <span class="mp-gomoku-live">${n(t["mp.sketch.live"])}</span>
      </div>
      <div class="mp-head mp-gomoku-head">
        <strong>${n(t["mp.sketch.title"])}</strong>
        <div class="mp-pills">
          <span class="mp-gomoku-pill-gold">${n(t["mp.sketch.p1"])}</span>
          <span class="mp-gomoku-pill-warm">${n(t["mp.sketch.p2"])}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img"
          src="${bn}"
          alt="赵财猫值班 ${n(t["mp.sketch.title"])}"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts">
        <em>${n(t["mp.sketch.foot"])}</em>
      </div>
    </div>
  `}function Zn(e=!0){const t=F(),a=e?"260px":"292px";return`
    <div class="mini-poster mini-poster-gomoku mini-poster-billiards">
      <div class="mp-top mp-gomoku-top mp-billiards-top">
        <span class="mp-brand mp-gomoku-brand mp-billiards-brand">
          <img src="${fe}" alt="赵财猫值班" width="24" height="24" />
          <span>${n(t["mp.billiards.title"])}</span>
        </span>
        <span class="mp-gomoku-live">${n(t["mp.gomoku.live"])}</span>
      </div>
      <div class="mp-head mp-gomoku-head mp-billiards-head">
        <strong>${n(t["mp.billiards.title"])}</strong>
        <div class="mp-pills">
          <span class="mp-billiards-pill-main">${n(t["mp.billiards.p1"])}</span>
          <span class="mp-billiards-pill-sub">${n(t["mp.billiards.p2"])}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img mp-billiards-img"
          src="${yn}"
          alt="赵财猫值班 ${n(t["mp.billiards.title"])}"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts mp-billiards-arts">
        <em>${n(t["mp.billiards.foot"])}</em>
      </div>
    </div>
  `}function Qn(e=!0){const t=F(),a=e?"260px":"292px";return`
    <div class="mini-poster mini-poster-gomoku mini-poster-xiangqi">
      <div class="mp-top mp-gomoku-top mp-xiangqi-top">
        <span class="mp-brand mp-gomoku-brand mp-xiangqi-brand">
          <img src="${fe}" alt="赵财猫值班" width="24" height="24" />
          <span>${n(t["mp.xiangqi.title"])}</span>
        </span>
        <span class="mp-gomoku-live">${n(t["mp.xiangqi.live"])}</span>
      </div>
      <div class="mp-head mp-gomoku-head mp-xiangqi-head">
        <strong>${n(t["mp.xiangqi.title"])}</strong>
        <div class="mp-pills">
          <span class="mp-xiangqi-pill-red">${n(t["mp.xiangqi.p1"])}</span>
          <span class="mp-xiangqi-pill-ink">${n(t["mp.xiangqi.p2"])}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img mp-xiangqi-img"
          src="${kn}"
          alt="赵财猫值班 ${n(t["mp.xiangqi.title"])}"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts mp-xiangqi-arts">
        <em>${n(t["mp.xiangqi.foot"])}</em>
      </div>
    </div>
  `}function Xn(e=!0){const t=F(),a=e?"260px":"292px";return`
    <div class="mini-poster mini-poster-gomoku mini-poster-chess">
      <div class="mp-top mp-gomoku-top mp-chess-top">
        <span class="mp-brand mp-gomoku-brand mp-chess-brand">
          <img src="${fe}" alt="赵财猫值班" width="24" height="24" />
          <span>${n(t["mp.chess.title"])}</span>
        </span>
        <span class="mp-gomoku-live">${n(t["mp.xiangqi.live"])}</span>
      </div>
      <div class="mp-head mp-gomoku-head mp-chess-head">
        <strong>${n(t["mp.chess.title"])}</strong>
        <div class="mp-pills">
          <span class="mp-chess-pill-royal">${n(t["mp.chess.p1"])}</span>
          <span class="mp-chess-pill-skill">${n(t["mp.chess.p2"])}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img mp-chess-img"
          src="${wn}"
          alt="赵财猫值班 ${n(t["mp.chess.title"])}"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts mp-chess-arts">
        <em>${n(t["mp.chess.foot"])}</em>
      </div>
    </div>
  `}function es(e=!0){const t=F(),a=e?"260px":"292px";return`
    <div class="mini-poster mini-poster-gomoku mini-poster-snowman">
      <div class="mp-top mp-gomoku-top mp-snowman-top">
        <span class="mp-brand mp-gomoku-brand mp-snowman-brand">
          <img src="${fe}" alt="赵财猫值班" width="24" height="24" />
          <span>${n(t["mp.snowman.short"])}</span>
        </span>
        <span class="mp-gomoku-live">${n(t["mp.gomoku.live"])}</span>
      </div>
      <div class="mp-head mp-gomoku-head mp-snowman-head">
        <strong>${n(t["mp.snowman.title"])}</strong>
        <div class="mp-pills">
          <span class="mp-snowman-pill-ice">${n(t["mp.snowman.p1"])}</span>
          <span class="mp-snowman-pill-paw">${n(t["mp.snowman.p2"])}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img mp-snowman-img"
          src="${Sn}"
          alt="赵财猫值班 ${n(t["mp.snowman.title"])}"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts mp-snowman-arts">
        <em>${n(t["mp.snowman.foot"])}</em>
      </div>
    </div>
  `}function ts(e=!0){const t=F(),a=e?"260px":"292px";return`
    <div class="mini-poster mini-poster-gomoku mini-poster-jungle">
      <div class="mp-top mp-gomoku-top mp-jungle-top">
        <span class="mp-brand mp-gomoku-brand mp-jungle-brand">
          <img src="${fe}" alt="赵财猫值班" width="24" height="24" />
          <span>${n(t["mp.jungle.short"])}</span>
        </span>
        <span class="mp-gomoku-live">${n(t["mp.xiangqi.live"])}</span>
      </div>
      <div class="mp-head mp-gomoku-head mp-jungle-head">
        <strong>${n(t["mp.jungle.title"])}</strong>
        <div class="mp-pills">
          <span class="mp-jungle-pill-leaf">${n(t["mp.jungle.p1"])}</span>
          <span class="mp-jungle-pill-amber">${n(t["mp.jungle.p2"])}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img mp-jungle-img"
          src="${Cn}"
          alt="赵财猫值班 ${n(t["mp.jungle.title"])}"
          style="width:${a}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts mp-jungle-arts">
        <em>${n(t["mp.jungle.foot"])}</em>
      </div>
    </div>
  `}function Bt(e,t=!0){return e.id==="snowman-guard"?es(t):e.id==="dual-jungle-chess"?ts(t):e.id==="dual-gomoku"?Jn(t):e.id==="dual-sketch"?Yn(t):e.id==="dual-billiards"?Zn(t):e.id==="dual-xiangqi"?Qn(t):e.id==="dual-chess"?Xn(t):e.id==="daily-typing-report"?xn(t):e.id==="cat-cafe"?Bn(t):e.id==="salary-report"?_n(t):e.id==="water-reminder"?Nn(t):e.id==="work-countdown"?Kn(t):e.id==="key-badges"?Rn(t):e.id==="tomato-clock"?zn(t):e.id==="slack-countdown"?On(t):e.id==="hydration-reminder"?Un(t):e.id==="starlight-pinball"?Fn(t):e.id==="travel-cat"?Mn(t):e.id==="cat-vitals"?jn(t):Vn.has(e.id)?Gn(e,t):Wn(e,t)}function ze(e,t=!1,a,o){var j,E;const i=document.getElementById("detail-modal"),s=document.getElementById("modal-title"),c=document.getElementById("modal-body");if(!i||!s||!c)return;const r=i.querySelector(".modal-card");ce=e,Le==null||Le(),Le=null;const l=F();if(e.id===G){const I=o!=null?o:Ze==="coop";Lo=I,r==null||r.classList.add("is-ice-modal"),Le=Ji({titleEl:s,bodyEl:c,locale:X,preferCoop:I,isLiked:re.has(G),likeCount:ge(G),downloadCount:ue(G),downloadsLabel:l.downloadsLabel,downloadsTip:l.downloadsTip,likeLabel:l.likeLabel,heartSvgHtml:$t(),initialGallery:a,onLike:K=>{xt(Ee,K)},onMountComments:(K,x)=>Ga(K,{targetType:"skill",targetId:G,targetTitle:le(Ee,"name","Aurora Ice Fishing"),autoScroll:x}),focusComments:t,onToast:De}),i.hidden=!1;return}r==null||r.classList.remove("is-ice-modal");const m=!!e.comingSoonVersion,u=Ct(X);if(m){const I=le(e,"name",e.id);s.textContent=`${I} · ${u.codePill}`;const K=e.permissions.map(J=>`<li><strong><code>${n(J)}</code></strong> — ${n(l.permDesc[J]||J)}</li>`).join(""),x=pa(e);c.innerHTML=`
      <div class="detail-split">
        <div class="detail-col" style="align-items:center;">
          ${Bt(e,!1)}
          <span class="stage-user-cat-note">${n(u.statsLabel)}</span>
        </div>
        <div class="detail-col">
          <div class="detail-meta-bar">
            <span>by <strong>${n(e.author)}</strong> · ${n(u.codePill)} · API v${n(String(e.apiVersion||3))}${x?`<span class="detail-cap-badges">${x}</span>`:""}</span>
          </div>
          <div class="audit-block upcoming-modal-banner">
            <h4>${n(u.modalBannerTitle)}</h4>
            <p class="card-desc">${n(u.modalBannerBody)}</p>
          </div>
          <div class="audit-block">
            <h4>${n(u.modalIntroTitle)}</h4>
            <p class="card-desc">${n(le(e,"description",""))}</p>
          </div>
          <div class="audit-block">
            <h4>${l.modalPrivacy}</h4>
            <p class="card-desc">${n(le(e,"privacyNote",""))}</p>
          </div>
          <div class="audit-block">
            <h4>${l.modalPerms}</h4>
            <ul class="perm-list">${K}</ul>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:4px;">
            <span class="btn btn-upcoming btn-pill" aria-disabled="true">⏳ ${n(u.actionSupport)}</span>
          </div>
        </div>
      </div>
    `,i.hidden=!1;return}s.textContent=`${le(e,"name",e.code)} · ${e.code}`;const p=e.permissions.map(I=>`<li><strong><code>${n(I)}</code></strong> — ${n(l.permDesc[I]||I)}</li>`).join(""),k=re.has(e.id),w=ge(e.id),P=ue(e.id),_=pa(e);c.innerHTML=`
    <div class="detail-split">
      <div class="detail-col" style="align-items:center;">
        ${Bt(e,!1)}
        <span class="stage-user-cat-note">${e.id==="cat-cafe"?l.cafeScaleNote:l.stageUserCatNote}</span>
      </div>
      <div class="detail-col">
        <div class="detail-meta-bar">
          <span>by <strong>${n(e.author)}</strong> · v${n(e.version)} · API v${n(String(e.apiVersion||1))}${_?`<span class="detail-cap-badges">${_}</span>`:""}</span>
          <div class="detail-meta-stats">
            <span title="${l.downloadsTip}">${l.downloadsLabel} <strong data-skill-dl-num="${e.id}">${P.toLocaleString()}</strong></span>
            <button type="button" class="like-btn modal-like-btn ${k?"liked":""}" id="modal-like-btn" data-skill-like="${e.id}" title="${l.likeLabel}" aria-pressed="${k}">
              ${$t()}<span>${l.likeLabel}</span><span data-like-num>${w.toLocaleString()}</span>
            </button>
          </div>
        </div>
        ${e.id==="cat-cafe"?`<div class="audit-block"><h4>☕ ${n(l.cafeScaleModalTitle)}</h4><p class="card-desc">${n(l.cafeScaleModalNote)}</p></div>`:""}
        <div class="audit-block">
          <h4>${l.modalPrivacy}</h4>
          <p class="card-desc">${n(le(e,"privacyNote",""))}</p>
        </div>
        <div class="audit-block">
          <h4>${l.modalPerms}</h4>
          <ul class="perm-list">${p}</ul>
        </div>
        <div class="audit-block">
          <h4>${l.modalSha}</h4>
          <code class="sha-code">${n(e.packSha256)}</code>
        </div>
        <div class="audit-block">
          <h4>${l.modalMirrors}</h4>
          <ul class="perm-list">
            <li><strong>${n(l["modal.mirror1"])}</strong>: <code>wuzihan1599.github.io/skills-cdn/${n(e.packFile)}</code></li>
            <li><strong>${n(l["modal.mirror2"])}</strong>: <code>github.com/wuzihan1599/wumao-duty/-/git/raw/main/dist/${n(e.packFile)}</code></li>
            <li><strong>${n(l["modal.mirror3"])}</strong>: <code>raw.githubusercontent.com/wuzihan1599/wumao-duty/main/dist/${n(e.packFile)}</code></li>
          </ul>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:4px;">
          <button type="button" class="btn btn-primary btn-pill" id="modal-copy-btn">${l.copyBtn} · ${n(e.code)}</button>
          <a class="btn btn-secondary btn-pill" href="${n(Fo(e))}" target="_blank" rel="noopener noreferrer">${l.sourceBtn}</a>
        </div>
      </div>
    </div>
    <div id="skill-modal-comments-host"></div>
  `,(j=document.getElementById("modal-like-btn"))==null||j.addEventListener("click",I=>{xt(e,I.currentTarget)}),(E=document.getElementById("modal-copy-btn"))==null||E.addEventListener("click",()=>{_t(e.code).then(I=>{I&&(De(l.toastCopied.replace("{code}",e.code).replace("{ver}",e.minClientVersion||"5.2.3")),Ro(e))})}),i.hidden=!1;const B=document.getElementById("skill-modal-comments-host");B&&(Le=Ga(B,{targetType:"skill",targetId:e.id,targetTitle:`${le(e,"name",e.code)} (${e.code})`,autoScroll:t}))}function Xt(){var k,w,P,_,B,j;const e=F();document.documentElement.lang=nn[X],document.title=e.docTitle;const t=rn(X),a=document.getElementById("brand-home");a&&(a.href=t,a.title=e["nav.homeTitle"],a.setAttribute("aria-label",e["nav.homeTitle"]));const o=document.getElementById("footer-home-link");o&&(o.href=t);const i=document.getElementById("nav-skins-link");i&&(i.href=ln(X));const s=cn(X);document.querySelectorAll("[data-download-link]").forEach(E=>{E.href=s}),(k=document.querySelector(".nav-tabs"))==null||k.setAttribute("aria-label",e["nav.ariaMain"]),(w=document.getElementById("theme-switcher"))==null||w.setAttribute("aria-label",e["nav.themeAria"]),(P=document.querySelector('[data-theme-set="light"]'))==null||P.setAttribute("title",e["nav.themeLightTitle"]),(_=document.querySelector('[data-theme-set="dark"]'))==null||_.setAttribute("title",e["nav.themeDarkTitle"]);const c=document.getElementById("btn-banner-dismiss");c&&(c.title=e["banner.dismissTitle"],c.setAttribute("aria-label",e["banner.dismissTitle"]));const r=document.getElementById("btn-dismiss-support-author");r&&(r.title=e["support.closeTitle"],r.setAttribute("aria-label",e["support.closeTitle"])),(B=document.getElementById("btn-modal-close"))==null||B.setAttribute("aria-label",e["modal.closeAria"]),(j=document.getElementById("btn-howto-close"))==null||j.setAttribute("aria-label",e["modal.closeAria"]),document.querySelectorAll("[data-i18n]").forEach(E=>{const I=E.dataset.i18n;I&&typeof e[I]=="string"&&(E.textContent=e[I])}),document.querySelectorAll("[data-i18n-html]").forEach(E=>{const I=E.dataset.i18nHtml;I&&typeof e[I]=="string"&&(E.innerHTML=e[I])});const l=document.getElementById("skill-search");l&&(l.placeholder=e.searchPh);const m=document.getElementById("coop-search");m&&(m.placeholder=e.coopSearchPh);const u=document.getElementById("skill-sort");if(u){const E={featured:e["sort.featured"],newest:e["sort.newest"],downloads:e["sort.downloads"],likes:e["sort.likes"]};u.setAttribute("aria-label",e["sort.aria"]);for(const I of Array.from(u.options))E[I.value]&&(I.textContent=E[I.value])}const p=document.getElementById("lang-current-label");p&&(p.textContent=on[X]),document.querySelectorAll("#lang-menu .lang-btn").forEach(E=>{const I=pt(E.dataset.lang)===X;E.classList.toggle("active",I),E.setAttribute("aria-current",I?"true":"false")}),it()}const as=new Set(["pet.stage","pet.pose","pet.overlay","pet.rhythm"]),Uo=new Set(["all","stage_v3","productivity","companion","games","lifestyle","coop"]);function ht(e){return e.category==="coop"||Array.isArray(e.permissions)&&e.permissions.includes("visit.coop")}function ka(e){return(Number(e.apiVersion)||1)>=3&&Array.isArray(e.permissions)&&e.permissions.some(t=>as.has(t))}function Fo(e){const t=(e.sourceUrl||"").trim();return t||`https://github.com/wuzihan1599/wumao-duty/tree/main/skills/${encodeURIComponent(e.id)}`}function pa(e){const t=F(),a=[];if(e.comingSoonVersion){const o=Ct(X);return ht(e)?a.push(`<span class="badge badge-coop">${n(t.badgeCoop)}</span>`):e.id==="cat-box-gp"&&a.push(`<span class="badge badge-coop">${n(o.raceCapBadge)}</span>`),a.push(`<span class="badge badge-upcoming-cap">⏳ ${n(o.codePill)}</span>`),a.join("")}if(e.id==="cat-box-gp"){const o=Ct(X),i=ca(e.id);return a.push(`<span class="badge badge-coop">${n(o.raceCapBadge)}</span>`),a.push(`<span class="badge badge-coop">${n(t.badgeCoop)}</span>`),a.push(`<span class="badge badge-coop-live" data-coop-live-rooms="${n(e.id)}"${i>0?"":" hidden"}>${i>0?`<i class="live-room-dot" aria-hidden="true"></i><span>${n(da(i))}</span>`:""}</span>`),a.join("")}if(ht(e)){const o=ca(e.id);a.push(`<span class="badge badge-coop">${n(t.badgeCoop)}</span>`),a.push(`<span class="badge badge-coop-live" data-coop-live-rooms="${n(e.id)}"${o>0?"":" hidden"}>${o>0?`<i class="live-room-dot" aria-hidden="true"></i><span>${n(da(o))}</span>`:""}</span>`),a.push(`<span class="badge badge-blindbox">${n(t.badgeBlindbox)}</span>`)}return ka(e)&&a.push(`<span class="badge badge-stage-v3">${n(t.badgeStageV3)}</span>`),a.join("")}function os(e){const t=Number(e)||0;return t>=1024*1024?`${(t/(1024*1024)).toFixed(2)} MB`:`${Math.max(1,Math.round(t/1024))} KB`}function lo(e,t=!0){const a=e.trim().toLowerCase();if(a==="coop"){Ke("coop");return}Fe=Uo.has(a)?a:"all",me=1,document.querySelectorAll("#skill-cat-pills .pill").forEach(o=>{o.classList.toggle("active",o.dataset.cat===Fe)}),t&&he()}const is=[G,"cat-todo","cat-box-gp","cat-doudizhu","cat-mahjong","cat-guandan"],We=new Map(is.map((e,t)=>[e,t])),Mo=["ielts-cat"],ns=new Set(Mo);function jo(){const e=ut.skills.filter(o=>!o.unlisted),t=new Set(e.map(o=>o.id)),a=ki.filter(o=>!t.has(o.id));return[...e,...a]}function wa(){return[Ee,...jo().filter(e=>e.id!==G&&(We.has(e.id)||!ht(e)))]}function qo(){return[Ee,...jo().filter(e=>e.id!==G&&ht(e))]}const Ho=[{id:"cat-todo",launchedAt:"2026-12-28"},{id:"cat-box-gp",launchedAt:"2026-12-27"},{id:"cat-doudizhu",launchedAt:"2026-12-27"},{id:"cat-mahjong",launchedAt:"2026-12-27"},{id:"cat-guandan",launchedAt:"2026-12-27"},{id:"ielts-cat",launchedAt:"2026-12-27"},{id:"snowman-guard",launchedAt:"2026-12-23"},{id:"dual-jungle-chess",launchedAt:"2026-12-23"},{id:"cat-loaf-puzzle",launchedAt:"2026-12-23"},{id:"cat-tetris",launchedAt:"2026-12-23"},{id:"meow-french",launchedAt:"2026-12-23"},{id:"dual-chess",launchedAt:"2026-12-21"},{id:"cat-2048",launchedAt:"2026-12-21"},{id:"dual-xiangqi",launchedAt:"2026-12-21"},{id:"dual-billiards",launchedAt:"2026-12-21"},{id:"dual-sketch",launchedAt:"2026-12-21"},{id:"cat-christmas-tree",launchedAt:"2026-12-16"},{id:"skyweave-isles",launchedAt:"2026-12-16"},{id:"potty-buddy",launchedAt:"2026-12-16"},{id:"cat-bianzhong",launchedAt:"2026-12-16"},{id:"word-tower",launchedAt:"2026-12-16"},{id:"cat-profile-card",launchedAt:"2026-12-16"},{id:"live-typing-speed",launchedAt:"2026-12-16"},{id:"cat-memo",launchedAt:"2026-12-16"},{id:"cat-band",launchedAt:"2026-12-16"},{id:"clock-out-ritual",launchedAt:"2026-12-16"},{id:"cat-aquarium",launchedAt:"2026-12-16"},{id:"cat-racing",launchedAt:"2026-12-16"},{id:"travel-cat",launchedAt:"2026-12-15"},{id:"cat-vitals",launchedAt:"2026-12-15"}],ss=14,rs=2,ls=4,ua=["cat-cafe","daily-typing-report","travel-cat","cat-vitals","salary-report","hydration-reminder","work-countdown","starlight-pinball","key-badges","water-reminder","slack-countdown","tomato-clock"];function St(e,t=Date.now()){const a=Ho.find(o=>o.id===e.id);if(a){const o=Date.parse(`${a.launchedAt}T00:00:00Z`);return Number.isFinite(o)?(t-o)/864e5<=ss:!0}return e.official?!1:!ua.includes(e.id)}function bt(e){const t=Ho.findIndex(a=>a.id===e.id);return t>=0?t:9999}function Re(e){return ue(e)+ge(e)*5}function Wo(e){const t=(e||"productivity").trim().toLowerCase();return t==="productivity"?"productivity":t==="game"||t==="games"||t==="entertainment"||t==="fun"||t==="coop"?"games":t==="lifestyle"||t==="health"?"lifestyle":"companion"}function cs(e,t,a=4){const o=Je==="featured"||Je==="newest",i=o?e.filter(S=>We.has(S.id)).sort((S,L)=>{var A,O;return((A=We.get(S.id))!=null?A:9999)-((O=We.get(L.id))!=null?O:9999)}):[],s=new Set(i.map(S=>S.id)),r=o&&Fe==="all"&&!ba.trim()?Mo.map(S=>e.find(L=>L.id===S&&!s.has(L.id))).filter(S=>!!S):[],l=new Set(r.map(S=>S.id)),m=s.size>0||l.size>0?e.filter(S=>!s.has(S.id)&&!l.has(S.id)):e,u=S=>{if(r.length===0)return S;const L=Math.max(1,Math.floor(a)||1),A=Math.min(S.length,Math.max(i.length,L*2)),O=S.slice();return O.splice(A,0,...r),O};if(Je==="downloads")return m.slice().sort((S,L)=>ue(L.id)-ue(S.id)||ge(L.id)-ge(S.id)||S.id.localeCompare(L.id));if(Je==="likes")return m.slice().sort((S,L)=>ge(L.id)-ge(S.id)||ue(L.id)-ue(S.id)||S.id.localeCompare(L.id));if(Je==="newest"){const S=m.slice().sort((L,A)=>{const O=St(L)?1:0,ee=St(A)?1:0;if(O!==ee)return ee-O;const q=bt(L)-bt(A);return q!==0?q:Re(A.id)-Re(L.id)});return u([...i,...S])}const p=Date.now(),k=[],w=[];for(const S of m)St(S,p)?k.push(S):w.push(S);k.sort((S,L)=>{const A=bt(S)-bt(L);return A!==0?A:Re(L.id)-Re(S.id)});const P=Math.min(k.length,Math.max(ls,Math.min(8,Math.floor(t/3)))),_=k.slice(0,Math.min(2,P)),B=k.slice(_.length),j=Math.max(0,P-_.length),E=[];if(j>0&&B.length>0){const L=Math.floor(p/36e5)*Math.max(1,j)%B.length;for(let A=0;A<j&&A<B.length;A+=1)E.push(B[(L+A)%B.length])}const I=[..._,...E],K=new Set(I.map(S=>S.id));for(const S of k)K.has(S.id)||w.push(S);w.sort((S,L)=>{if(rt){const ee=Re(L.id)-Re(S.id);if(ee!==0)return ee;const q=ue(L.id)-ue(S.id);if(q!==0)return q;const Y=ge(L.id)-ge(S.id);if(Y!==0)return Y}const A=ua.indexOf(S.id),O=ua.indexOf(L.id);return A!==-1||O!==-1?(A===-1?9999:A)-(O===-1?9999:O):S.official!==L.official?S.official?-1:1:S.id.localeCompare(L.id)});const x=w.slice(),J=Math.min(rs,x.length);return x.splice(J,0,...I),u([...i,...x])}function ds(e,t){if(t<=7)return Array.from({length:t},(s,c)=>c+1);const a=[1],o=Math.max(2,e-1),i=Math.min(t-1,e+1);o>2&&a.push("ellipsis");for(let s=o;s<=i;s+=1)a.push(s);return i<t-1&&a.push("ellipsis"),a.push(t),a}function co(e,t,a,o,i){const s=document.getElementById(e);if(!s)return;if(a<=1||o<=0){s.hidden=!0,s.innerHTML="";return}const c=F(),l=ds(t,a).map(u=>u==="ellipsis"?'<span class="plaza-page-ellipsis" aria-hidden="true">…</span>':`<button type="button" class="plaza-page-btn ${u===t?"active":""}" data-page="${u}" ${u===t?'aria-current="page"':""}>${u}</button>`).join(""),m=c.pageMeta.replace("{page}",String(t)).replace("{totalPages}",String(a)).replace("{total}",String(o));s.hidden=!1,s.innerHTML=`
    <div class="plaza-page-controls" role="navigation" aria-label="Pagination">
      <button type="button" class="plaza-page-btn plaza-page-nav" data-page="${t-1}" ${t<=1?"disabled":""}>${c.pagePrev}</button>
      <div class="plaza-page-nums">${l}</div>
      <button type="button" class="plaza-page-btn plaza-page-nav" data-page="${t+1}" ${t>=a?"disabled":""}>${c.pageNext}</button>
    </div>
    <span class="plaza-page-meta">${n(m)}</span>
  `,s.querySelectorAll("button[data-page]").forEach(u=>{u.addEventListener("click",()=>{const p=Number(u.dataset.page);!Number.isFinite(p)||p<1||p>a||p===t||(Go(),i(p))})})}function ps(e,t=4){const a=ba.trim().toLowerCase(),o=wa().filter(i=>{if(i.id===G)return Wi(Fe)&&vo(a);if(Fe==="stage_v3"){if(!ka(i))return!1}else if(Fe!=="all"&&Wo(i.category)!==Fe)return!1;return a?[i.id,i.code,i.author,le(i,"name",""),le(i,"tagline",""),...Object.values(i.name||{}),...Object.values(i.tagline||{})].join(" ").toLowerCase().includes(a):!0});return cs(o,e,t)}function us(){const e=$o.trim().toLowerCase();return qo().filter(a=>a.id===G?vo(e):e?[a.id,a.code,a.author,le(a,"name",""),le(a,"tagline",""),...Object.values(a.name||{}),...Object.values(a.tagline||{})].join(" ").toLowerCase().includes(e):!0).slice().sort((a,o)=>{var c,r;const i=(c=We.get(a.id))!=null?c:9999,s=(r=We.get(o.id))!=null?r:9999;return i!==s?i-s:+!!a.comingSoonVersion-+!!o.comingSoonVersion||Re(o.id)-Re(a.id)||ue(o.id)-ue(a.id)||a.id.localeCompare(o.id)})}function ms(){const e=wa(),t={all:e.length,stage_v3:0,productivity:0,companion:0,games:0,lifestyle:0};for(const i of e){ka(i)&&(t.stage_v3+=1);const s=Wo(i.category);t[s]=(t[s]||0)+1}const a=F(),o={all:a["catPill.all"],stage_v3:a["catPill.stage_v3"],productivity:a["catPill.productivity"],companion:a["catPill.companion"],games:a["catPill.games"],lifestyle:a["catPill.lifestyle"]};document.querySelectorAll("#skill-cat-pills .pill").forEach(i=>{var l;const s=i.dataset.cat||"all",c=o[s]||i.textContent||"",r=(l=t[s])!=null?l:0;i.textContent=`${c} (${r})`})}function po(e,t=!1){var K;const a=F();if(e.id===G)return Gi({locale:X,preferCoop:t,isLiked:re.has(G),likeCount:ge(G),downloadCount:ue(G),downloadsLabel:a.downloadsLabel,downloadsTip:a.downloadsTip,likeLabel:a.likeLabel,heartSvgHtml:$t(),commentChipHtml:Va("skill",G),onLike:x=>{xt(Ee,x)},onOpenDetail:(x=!1,J,S=t)=>{ze(Ee,x,J,S)}});const o=!!e.comingSoonVersion,i=Ct(X),s=document.createElement("article");s.className=["skin-card",ht(e)?"is-coop-card":"",o?"is-upcoming-card":""].filter(Boolean).join(" ");const c=os(e.packBytes),r=e.platforms.map(x=>x==="windows"?"Win / Win7":x==="macos"?"macOS":x==="android"?"Android":"Linux").join(" · "),l=`by ${e.author}`,m=a.copyBtn,u=wi(e.id,X),k=(o?i.skillTags[e.id]||[i.actionSupport]:u||(e.id==="dual-gomoku"?a.gomokuTags:e.id==="dual-sketch"?a.sketchTags:e.id==="dual-billiards"?a.billiardsTags:e.id==="dual-xiangqi"?a.xiangqiTags:e.id==="dual-chess"?a.chessTags:e.id==="daily-typing-report"?a.tags:e.id==="cat-cafe"?a.cafeTags:e.id==="salary-report"?a.salaryTags:e.id==="water-reminder"?a.waterTags:e.id==="work-countdown"?a.countdownTags:e.id==="key-badges"?a.badgeTags:e.id==="tomato-clock"?a.tomatoTags:e.id==="slack-countdown"?a.slackTags:e.id==="hydration-reminder"?a.hydrate20Tags:e.id==="starlight-pinball"?a.pinballTags:e.id==="travel-cat"?a.travelTags:e.id==="cat-vitals"?a.vitalsTags:Oo(e))).map(x=>`<span class="card-tag">${n(x)}</span>`).join(""),w=pa(e),P=re.has(e.id),_=St(e),B=ge(e.id),j=ue(e.id);if(o)return s.innerHTML=`
      <div class="card-stage" data-open-detail="${n(e.id)}">
        <div class="card-badges-tl">
          <span class="badge badge-featured">${a.badgeOfficial}</span>
          <span class="badge badge-upcoming">${n(i.badgeSoon)}</span>
        </div>
        <div class="card-badges-tr">
          <span class="badge badge-upcoming-ver">v${n(e.comingSoonVersion||"5.2.8")}</span>
        </div>
        <div class="stage-poster-wrap">${Bt(e,!0)}</div>
        <span class="stage-user-cat-note">${n(i.statsLabel)}</span>
        ${w?`<div class="card-badges-bl">${w}</div>`:""}
        <span class="card-stage-upcoming-pill">${n(i.stagePill)}</span>
      </div>

      <div class="card-body">
        <div class="card-title-row">
          <h3>${n(le(e,"name",e.id))}</h3>
          <span class="card-code-pill is-upcoming">${n(i.codePill)}</span>
        </div>
        <div class="card-author-row">
          <span class="card-author-name" title="by ${n(e.author)} · ${n(r)}">${n(l)}</span>
          <div class="card-stats">
            <span class="card-upcoming-meta">${n(i.statsLabel)}</span>
          </div>
        </div>
        <p class="card-desc">${n(le(e,"tagline",""))}</p>
        <div class="card-tags">${k}</div>
        <div class="card-actions">
          <button type="button" class="btn btn-upcoming btn-sm btn-pill" data-open-detail="${n(e.id)}">
            ⏳ ${n(i.actionSupport)}
          </button>
          <button type="button" class="btn btn-secondary btn-sm btn-pill" data-open-detail="${n(e.id)}">
            ${n(i.previewBtn)}
          </button>
        </div>
      </div>
    `,s.querySelectorAll("[data-open-detail]").forEach(x=>{x.addEventListener("click",()=>ze(e))}),s;s.innerHTML=`
      <div class="card-stage" data-open-detail="${n(e.id)}">
        <div class="card-badges-tl">
          ${e.official?`<span class="badge badge-featured">${a.badgeOfficial}</span>`:`<span class="badge badge-community">${a.badgeCommunity}</span>`}
          ${_?`<span class="badge badge-fresh">${a.badgeFresh}</span>`:e.offlineOnly?`<span class="badge badge-new">${a.badgeOffline}</span>`:""}
        </div>
        <div class="card-badges-tr">
          <span class="badge">v${n(e.version)}</span>
          <span class="badge">${c}</span>
        </div>
        <div class="stage-poster-wrap">${Bt(e,!0)}</div>
        <span class="stage-user-cat-note">${e.id==="cat-cafe"?a.cafeScaleNote:a.stageUserCatNote}</span>
        ${w?`<div class="card-badges-bl">${w}</div>`:""}
        <button type="button" class="like-btn card-stage-like-btn ${P?"liked":""}" data-skill-like="${n(e.id)}" title="${a.likeLabel}" aria-pressed="${P}">
          ${$t()}<span data-like-num>${B.toLocaleString()}</span>
        </button>
      </div>

      <div class="card-body">
        <div class="card-title-row">
          <h3>${n(le(e,"name",e.code))}</h3>
          <span class="card-code-pill">${n(e.code)}</span>
        </div>
        <div class="card-author-row">
          <span class="card-author-name" title="by ${n(e.author)} · ${n(r)}">${n(l)}</span>
          <div class="card-stats">
            <span data-skill-dl="${n(e.id)}" title="${a.downloadsTip}">${a.downloadsLabel} ${j.toLocaleString()}</span>
            ${Va("skill",e.id)}
          </div>
        </div>
        <p class="card-desc">${n(le(e,"tagline",""))}</p>
        <div class="card-tags">${k}</div>
        <div class="card-actions">
          <button type="button" class="btn btn-primary btn-sm btn-pill" data-copy-code="${n(e.code)}">
            ${n(m)}
          </button>
          <button type="button" class="btn btn-secondary btn-sm btn-pill" data-open-detail="${n(e.id)}">
            ${a.detailBtn}
          </button>
          <a class="btn btn-ghost btn-sm btn-pill" href="${n(Fo(e))}" target="_blank" rel="noopener noreferrer">
            ${a.sourceBtn}
          </a>
        </div>
      </div>
    `,s.querySelectorAll("[data-open-detail]").forEach(x=>{x.addEventListener("click",()=>ze(e))}),(K=s.querySelector("[data-open-comments]"))==null||K.addEventListener("click",x=>{x.stopPropagation(),ze(e,!0)});const E=s.querySelector("[data-skill-like]");E==null||E.addEventListener("click",x=>{x.stopPropagation(),xt(e,E)});const I=s.querySelector("[data-copy-code]");return I==null||I.addEventListener("click",x=>{x.stopPropagation(),_t(e.code).then(J=>{J&&I&&(I.textContent=a.copiedBtn,De(a.toastCopied.replace("{code}",e.code).replace("{ver}",e.minClientVersion||"5.2.3")),Ro(e),window.setTimeout(()=>{I.textContent=F().copyBtn},2200))})}),s}function he(){const e=document.getElementById("skills-grid"),t=document.getElementById("skills-empty"),a=document.getElementById("cnt-skills"),o=document.getElementById("coop-skills-grid"),i=document.getElementById("coop-skills-empty"),s=document.getElementById("cnt-coop");if(a&&(a.textContent=String(wa().length)),s&&(s.textContent=String(qo().length)),ms(),e&&t){const c=oa(e);oo&&c.slots!==Me.slots&&(me=en(me,Me.slots,c.slots)),Me=c,oo=!0;const r=c.slots,l=ps(r,c.cols),m=Math.max(1,Math.ceil(l.length/r));me>m&&(me=m),me<1&&(me=1);const u=(me-1)*r,p=l.slice(u,u+r),k=w=>{me=w,he();const P=document.querySelector(".toolbar, #skills-pagination-top, #skills-grid");P==null||P.scrollIntoView({behavior:"smooth",block:"start"})};co("skills-pagination-top",me,m,l.length,k),co("skills-pagination",me,m,l.length,k),e.innerHTML="",t.hidden=l.length>0;for(const w of p)e.appendChild(po(w,!1))}if(o&&i){const c=us();o.innerHTML="",i.hidden=c.length>0;for(const r of c)o.appendChild(po(r,!0))}ya()}function Ke(e){var t,a,o;Ze=e,document.querySelectorAll(".nav-tab[data-tab]").forEach(i=>{i.classList.toggle("active",i.dataset.tab===e)}),(t=document.getElementById("view-skills"))==null||t.classList.toggle("active",e==="skills"),(a=document.getElementById("view-coop"))==null||a.classList.toggle("active",e==="coop"),(o=document.getElementById("view-guide"))==null||o.classList.toggle("active",e==="guide"),(e==="skills"||e==="coop")&&Go(),Pe==null||Pe.notifyContextChanged(e,X)}const Vo="zhaocaimao_skills_registry_cache_v2";function hs(){try{const e=window.localStorage.getItem(Vo);if(!e)return;const t=JSON.parse(e);t&&t.schemaVersion===1&&Array.isArray(t.skills)&&t.skills.length>=ut.skills.length&&(ut=t)}catch{}}function gs(e){try{const t={...e,skills:e.skills.filter(a=>a&&!a.unlisted)};window.localStorage.setItem(Vo,JSON.stringify(t))}catch{}}async function uo(e,t,a,o){const i=typeof AbortController!="undefined"?new AbortController:null,s=()=>i==null?void 0:i.abort();if(o){if(o.aborted)return null;o.addEventListener("abort",s,{once:!0})}const c=i?window.setTimeout(()=>i.abort(),t):0;try{const r=await fetch(e,{cache:a,signal:i==null?void 0:i.signal});if(!r.ok)return null;const l=await r.json();return l&&l.schemaVersion===1&&Array.isArray(l.skills)&&l.skills.length>0?l:null}catch{return null}finally{c&&window.clearTimeout(c),o&&o.removeEventListener("abort",s)}}async function fs(){const e=typeof AbortController!="undefined"?new AbortController:null,t="/skills-cdn/public-index.json",a=["registry.json","https://wumao.vip.cpolar.cn/registry.json"],o=await new Promise(i=>{let s=!1,c=1,r=!1;const l=p=>{s||(s=!0,window.clearTimeout(u),e==null||e.abort(),i(p))},m=()=>{if(!(s||r)){r=!0,c+=a.length;for(const p of a)uo(p,6500,"default",e==null?void 0:e.signal).then(k=>{k?l(k):(c-=1,c<=0&&l(null))})}},u=window.setTimeout(m,1500);uo(t,6500,"default",e==null?void 0:e.signal).then(p=>{p?l(p):(c-=1,r?c<=0&&l(null):m())})});o&&(ut=o,gs(o),he())}function vs(){var l,m;const e="zhaocaimao_theme_v1",t=()=>document.documentElement.getAttribute("data-theme")==="light"?"light":"dark",a=()=>{try{return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}catch{return"dark"}},o=()=>{try{const u=new URLSearchParams(window.location.search).get("theme");return u==="light"||u==="dark"?u:null}catch{return null}},i=()=>{try{const u=window.localStorage.getItem(e);return u==="light"||u==="dark"?u:null}catch{return null}};let s=null;const c=(u,p,k)=>{const w=t();k&&w!==u&&(document.documentElement.classList.add("theme-switching"),s!==null&&window.clearTimeout(s),s=window.setTimeout(()=>{document.documentElement.classList.remove("theme-switching"),s=null},240)),document.documentElement.setAttribute("data-theme",u),document.querySelectorAll("[data-theme-set]").forEach(_=>{const B=_.dataset.themeSet===u;_.classList.toggle("active",B),_.setAttribute("aria-pressed",String(B))});const P=document.querySelector('meta[name="theme-color"]');if(P&&P.setAttribute("content",u==="light"?"#f5f6f8":"#06070a"),p)try{window.localStorage.setItem(e,u)}catch{}},r=(m=(l=o())!=null?l:i())!=null?m:a();if(c(r,!1,!1),document.querySelectorAll("[data-theme-set]").forEach(u=>{u.addEventListener("click",()=>{c(u.dataset.themeSet==="light"?"light":"dark",!0,!0)})}),window.addEventListener("storage",u=>{u.key===e&&(u.newValue==="light"||u.newValue==="dark"?c(u.newValue,!1,!0):u.newValue===null&&!o()&&c(a(),!1,!0))}),typeof window.matchMedia=="function"){const u=window.matchMedia("(prefers-color-scheme: light)"),p=k=>{o()||i()||c(k.matches?"light":"dark",!1,!0)};typeof u.addEventListener=="function"?u.addEventListener("change",p):typeof u.addListener=="function"&&u.addListener(p)}}function bs(){var j,E,I,K,x,J,S,L,A,O,ee,q,Y,Q,U,Ce,C,z;vs(),hs(),Xt(),X!=="zh"&&to(X,!1).then(h=>{h&&(X=eo(),Xt(),he(),Pe==null||Pe.notifyContextChanged(Ze,X))});try{if(window.localStorage.getItem(ao)==="1"){const h=document.getElementById("skills-open-banner");h&&(h.hidden=!0)}}catch{}const e=new URLSearchParams(window.location.search),t=((j=e.get("tab"))==null?void 0:j.trim().toLowerCase())||"",a=((E=e.get("cat"))==null?void 0:E.trim().toLowerCase())||"";t==="submit"||t==="guide"?(Ke("guide"),Ve(((I=e.get("sub"))==null?void 0:I.trim().toLowerCase())==="rules"?"rules":"start")):t==="coop"||a==="coop"?Ke("coop"):a&&Uo.has(a)&&(Ke("skills"),lo(a,!1)),he(),document.querySelectorAll(".nav-tab[data-tab]").forEach(h=>{h.addEventListener("click",()=>{const D=h.dataset.tab,M=D==="guide"?"guide":D==="coop"?"coop":"skills";if(Ke(M),M==="skills"){const V=document.getElementById("skills-grid");if(V&&V.clientWidth>0){const ae=oa(V);(ae.slots!==Me.slots||ae.cols!==Me.cols)&&he()}}})});const o=document.getElementById("lang-dropdown"),i=document.getElementById("lang-trigger"),s=document.getElementById("lang-menu"),c=Ao(),r=s==null?void 0:s.querySelector(`.lang-btn[data-lang="${c}"]`);s&&r&&s.prepend(r),i==null||i.addEventListener("click",h=>{var M;h.stopPropagation();const D=(M=o==null?void 0:o.classList.toggle("open"))!=null?M:!1;i.setAttribute("aria-expanded",D?"true":"false")}),document.addEventListener("click",()=>{o==null||o.classList.remove("open"),i==null||i.setAttribute("aria-expanded","false")}),document.querySelectorAll("#lang-menu .lang-btn").forEach(h=>{h.addEventListener("click",()=>{const D=pt(h.dataset.lang);D&&(o==null||o.classList.remove("open"),i==null||i.setAttribute("aria-expanded","false"),to(D,!0).then(M=>{var V;M&&(X=eo(),Xt(),he(),ce&&!((V=document.getElementById("detail-modal"))!=null&&V.hidden)&&ze(ce,!1,void 0,ce.id===G?Lo:void 0),Pe==null||Pe.notifyContextChanged(Ze,X))}))})}),(K=document.getElementById("btn-hero-goto-submit"))==null||K.addEventListener("click",()=>{Ke("guide"),Ve("start"),window.scrollTo({top:0,behavior:"smooth"})}),(x=document.getElementById("btn-banner-goto-guide"))==null||x.addEventListener("click",()=>{$e="stage",Ke("guide"),Ve("start"),it(),window.scrollTo({top:0,behavior:"smooth"})}),(J=document.getElementById("btn-banner-dismiss"))==null||J.addEventListener("click",()=>{const h=document.getElementById("skills-open-banner");h&&(h.hidden=!0);try{window.localStorage.setItem(ao,"1")}catch{}}),(S=document.getElementById("btn-coop-hero-submit"))==null||S.addEventListener("click",()=>{$e="coop",Ke("guide"),Ve("start"),it(),window.scrollTo({top:0,behavior:"smooth"})}),(L=document.getElementById("btn-coop-hero-howto"))==null||L.addEventListener("click",()=>{const h=document.getElementById("howto-modal");h&&(h.hidden=!1)}),(A=document.getElementById("coop-search"))==null||A.addEventListener("input",h=>{$o=h.target.value||"",he()}),document.querySelectorAll("#submit-template-pills .pill").forEach(h=>{h.addEventListener("click",()=>{const D=h.dataset.tpl;$e=D==="coop"||D==="stage"||D==="panel"?D:"all",it()})}),document.querySelectorAll("#skill-submit-subnav .api-subtab").forEach(h=>{h.addEventListener("click",()=>{Ve(h.dataset.sub==="rules"?"rules":"start")})}),(O=document.getElementById("btn-goto-rules"))==null||O.addEventListener("click",()=>{Ve("rules"),window.scrollTo({top:0,behavior:"smooth"})}),document.querySelectorAll("#submit-channel-seg .seg-btn").forEach(h=>{h.addEventListener("click",()=>{st=h.dataset.channel==="github"?"github":"cnb",it()})});const l=()=>{const h=zo(st);_t(h).then(D=>{if(!D)return;const M=F();De(M["submit.toastPromptCopied"]);const V=document.getElementById("btn-skill-copy-prompt-mini"),ae=document.getElementById("lbl-mini-copy-prompt"),oe=document.getElementById("lbl-main-copy-prompt");V==null||V.classList.add("is-copied"),ae&&(ae.textContent=M["submit.miniCopied"]),oe&&(oe.textContent=M["submit.mainCopiedBtn"]),window.setTimeout(()=>{const we=F();V==null||V.classList.remove("is-copied"),ae&&(ae.textContent=we["submit.miniCopy"]),oe&&(oe.textContent=we["submit.mainCopyBtn"])},2200)})};(ee=document.getElementById("btn-skill-copy-prompt"))==null||ee.addEventListener("click",l),(q=document.getElementById("btn-skill-copy-prompt-mini"))==null||q.addEventListener("click",l),(Y=document.getElementById("skill-search"))==null||Y.addEventListener("input",h=>{ba=h.target.value||"",me=1,he()}),(Q=document.getElementById("skill-sort"))==null||Q.addEventListener("change",h=>{const D=h.target.value;Je=D==="newest"||D==="downloads"||D==="likes"?D:"featured",me=1,he()}),document.querySelectorAll("#skill-cat-pills .pill").forEach(h=>{h.addEventListener("click",()=>{lo(h.dataset.cat||"all",!0)})});const m=()=>{window.clearTimeout(Yt),Yt=window.setTimeout(()=>{if(Yt=0,Ze!=="skills")return;const h=document.getElementById("skills-grid");if(!h||h.clientWidth<=0)return;const D=oa(h);(D.slots!==Me.slots||D.cols!==Me.cols)&&he()},100)};if(typeof ResizeObserver!="undefined"){const h=new ResizeObserver(()=>m()),D=document.getElementById("skills-grid");D&&h.observe(D)}window.addEventListener("resize",m);const u=document.getElementById("detail-modal");let p=!1;const k=()=>{var h;p=!1,Le==null||Le(),Le=null,ce=null,(h=u==null?void 0:u.querySelector(".modal-card"))==null||h.classList.remove("is-ice-modal"),u&&(u.hidden=!0)};(U=document.getElementById("btn-modal-close"))==null||U.addEventListener("click",k),u==null||u.addEventListener("pointerdown",h=>{p=h.target===u}),u==null||u.addEventListener("click",h=>{const D=p;p=!1,D&&h.target===u&&k()}),document.addEventListener("keydown",h=>{h.key==="Escape"&&u&&!u.hidden&&k()});const w=document.getElementById("howto-modal");let P=!1;(Ce=document.getElementById("btn-howto-open"))==null||Ce.addEventListener("click",()=>{w&&(w.hidden=!1)}),(C=document.getElementById("btn-howto-close"))==null||C.addEventListener("click",()=>{w&&(w.hidden=!0)}),(z=document.getElementById("btn-howto-ok"))==null||z.addEventListener("click",()=>{w&&(w.hidden=!0)}),w==null||w.addEventListener("pointerdown",h=>{P=h.target===w}),w==null||w.addEventListener("click",h=>{const D=P;P=!1,D&&h.target===w&&(w.hidden=!0)}),qi(()=>{he(),No()});const _=h=>h.hasCallback?(h.reopenIceModal&&(ce==null?void 0:ce.id)!==G&&ze(Ee,!1),h.promise.then(D=>{D&&(D.ok?(De(ji(X)),ja()):D.error&&(ce==null?void 0:ce.id)!==G&&De(D.error))}),!0):!1,B=Fa(X);_(B)||ja(),qa()&&(ce==null?void 0:ce.id)!==G&&ze(Ee,!1),window.addEventListener("hashchange",()=>{const h=Fa(X);_(h)||qa()&&(ce==null?void 0:ce.id)!==G&&ze(Ee,!1)}),fs(),Dn(),kt(),Pe=yi(()=>Ze,()=>X),ys(),ks()}function ys(){var c;const e=document.getElementById("support-author");(c=document.getElementById("btn-dismiss-support-author"))==null||c.addEventListener("click",()=>{e&&(e.hidden=!0)});const t=document.getElementById("support-author-card"),a=document.getElementById("btn-toggle-support-douyin"),o=document.getElementById("btn-collapse-support-douyin"),i=document.getElementById("support-douyin-drawer"),s=a==null?void 0:a.querySelector("[data-douyin-toggle-label]");if(t&&a&&i){const r=l=>{t.classList.toggle("is-douyin-open",l),a.setAttribute("aria-expanded",String(l)),i.hidden=!l,l?i.removeAttribute("inert"):i.setAttribute("inert",""),s&&(s.textContent=l?"收起":"关注 / 商务联系")};a.addEventListener("click",()=>{r(!t.classList.contains("is-douyin-open"))}),o==null||o.addEventListener("click",()=>r(!1))}document.querySelectorAll("[data-copy-douyin]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.copyDouyin||"846359441";_t(l).then(u=>{u&&De(`已复制抖音号 ${l}`)});const m=r.textContent||`📋 复制抖音号 ${l}`;r.textContent=`✓ 已复制抖音号 ${l}`,window.setTimeout(()=>{r.textContent=m},1600)})})}function Go(){const e=document.getElementById("aliyun-edge-drawer");e&&(e.removeAttribute("data-dismissed"),e.hidden=!1)}function ks(){const e=document.getElementById("aliyun-edge-drawer"),t=document.getElementById("btn-aliyun-edge-close");if(!e||!t)return;const a=document.getElementById("edge-tab-btn-ali"),o=document.getElementById("edge-tab-btn-wj"),i=document.getElementById("edge-tab-pane-ali"),s=document.getElementById("edge-tab-pane-wj"),c=document.getElementById("rail-seg-ali"),r=document.getElementById("rail-seg-wj"),l=m=>{const u=m==="ali",p=m==="wj";e.setAttribute("data-active-tab",m),a==null||a.classList.toggle("is-active",u),a==null||a.setAttribute("aria-selected",String(u)),o==null||o.classList.toggle("is-active",p),o==null||o.setAttribute("aria-selected",String(p)),i==null||i.classList.toggle("is-active",u),s==null||s.classList.toggle("is-active",p)};a==null||a.addEventListener("click",()=>l("ali")),o==null||o.addEventListener("click",()=>l("wj")),c==null||c.addEventListener("mouseenter",()=>l("ali")),r==null||r.addEventListener("mouseenter",()=>l("wj")),e.addEventListener("mouseleave",()=>{document.activeElement instanceof HTMLElement&&e.contains(document.activeElement)&&document.activeElement.blur()});try{window.localStorage.removeItem("zhaocaimao_aliyun_drawer_dismissed_at")}catch{}t.addEventListener("click",m=>{m.preventDefault(),e.setAttribute("data-dismissed","1"),e.hidden=!0})}bs();
