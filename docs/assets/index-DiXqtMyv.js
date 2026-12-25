(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const n of i.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function o(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(a){if(a.ep)return;a.ep=!0;const i=o(a);fetch(a.href,i)}})();const Et=45e3,Ie=1500;function Nt(t,e){const o=t==="guide"?"skills/guide":t==="coop"?"skills/coop":"skills";return e==="en"?`/en/${o}/`:`/${o}/`}function Kt(t){try{const e=document.referrer||"";if(e){const o=new URL(e),s=o.hostname.toLowerCase();if(s==="wuzihan1599.github.io"||s==="www.wuzihan1599.github.io"||s==="wumao.vip.cpolar.cn"||s==="www.wumao.vip.cpolar.cn"){const a=(o.pathname||"/").toLowerCase();return a==="/skills"||a.startsWith("./skills/")?"":a==="/skins"||a.startsWith("/skins/")||a==="/skin"||a==="/skin/"?"zhaocaimao-skins":"zhaocaimao-home"}if(s)return s.slice(0,32)}}catch{}try{const e=new URLSearchParams(t),o=(e.get("from")||e.get("src")||"").trim().toLowerCase();if(o==="client"||o==="app"||o==="desktop")return"zhaocaimao-client"}catch{}return""}function Bt(t){try{const e=new URLSearchParams(t),o=(e.get("utm_source")||e.get("from")||"").trim();if(!o)return"";const s=(e.get("utm_campaign")||"").trim();return(s?`${o}/${s}`:o).replace(/[^A-Za-z0-9._:/-]/g,"").slice(0,36)}catch{return""}}function Mt(t,e){const o={notifyContextChanged:()=>{}},s=window.location.hostname.toLowerCase();if(s!=="wuzihan1599.github.io"&&s!=="www.wuzihan1599.github.io")return o;const a=window.location.search||"",i=Kt(a),n=Bt(a),r=new Uint8Array(12);try{window.crypto.getRandomValues(r)}catch{for(let S=0;S<r.length;S+=1)r[S]=Math.floor(Math.random()*256)}const l=Array.from(r,S=>S.toString(16).padStart(2,"0")).join("");let v=t(),c=e(),p=0,h="",u=!1,d=!1,m=null;const b=()=>Nt(v,e()||c),w=(S,L)=>{const x=L||b(),f={s:l,p:x};S==="leave"?f.a="leave":d||(d=!0,i&&(f.r=i),n&&(f.u=n));const T=JSON.stringify(f);try{if(S==="leave"&&navigator.sendBeacon){navigator.sendBeacon("/api/online",new Blob([T],{type:"text/plain;charset=UTF-8"}));return}fetch("/api/online",{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:T,keepalive:!0,credentials:"omit"}).catch(()=>{})}catch{}},C=(S=!1)=>{if(document.hidden)return;const L=b(),x=Date.now(),T=!!(h&&L!==h)?Ie:15e3;!S&&x-p<T||(p=x,h=L,u=!1,w("ping",L))},K=S=>{m!==null&&window.clearTimeout(m),m=window.setTimeout(()=>{m=null,C(!0)},S)};return K(900),window.setInterval(()=>{document.hidden||C(!0)},Et),document.addEventListener("visibilitychange",()=>{document.hidden||C(!1)}),window.addEventListener("pagehide",()=>{u||(u=!0,w("leave",h||b()))}),{notifyContextChanged(S,L){if(v=S,L&&(c=L),b()===h||!h)return;const f=Date.now();f-p>=Ie?C(!0):K(Ie-(f-p)+50)}}}const _e="zhaocaimao_plaza_voter_v1",qe="zhaocaimao_comment_author_nick",ae={skin:{},accessory:{},skill:{}};let ot=0;function G(t){return String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function st(){return(document.documentElement.lang||"zh-CN").toLowerCase().startsWith("zh")}function me(){try{const t=window.localStorage.getItem(_e)||"";if(/^[a-zA-Z0-9_-]{8,64}$/.test(t))return t;const e=new Uint8Array(12);window.crypto.getRandomValues(e);const s=`kcv_${Array.from(e,a=>a.toString(16).padStart(2,"0")).join("")}`;return window.localStorage.setItem(_e,s),s}catch{return"kcv_anon_fallback"}}function ge(){return{"Content-Type":"application/json","X-Voter-Id":me()}}function zt(t,e){if(!t)return e?"刚刚":"just now";const o=Math.max(0,Math.floor(Date.now()/1e3)-t);return o<45?e?"刚刚":"just now":o<3600?e?`${Math.floor(o/60)} 分钟前`:`${Math.floor(o/60)}m ago`:o<86400?e?`${Math.floor(o/3600)} 小时前`:`${Math.floor(o/3600)}h ago`:e?`${Math.floor(o/86400)} 天前`:`${Math.floor(o/86400)}d ago`}function at(t,e){var o,s;return(s=(o=ae[t])==null?void 0:o[e])!=null?s:0}function Rt(t,e){const o=at(t,e),s=G(e),a=st()?"查看或发表评论":"View or post comments";return`<button type="button" class="kc-card-cmt-btn" data-open-comments="${s}" data-comment-count-key="${t}:${s}" title="${a}"><svg class="kc-card-cmt-ico" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><circle cx="8.5" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="10" r="1.2" fill="currentColor" stroke="none"/></svg><span data-cmt-num>${o}</span></button>`}function it(){document.querySelectorAll("[data-comment-count-key]").forEach(e=>{const o=e.dataset.commentCountKey||"",s=o.indexOf(":");if(s<=0)return;const a=o.slice(0,s),i=o.slice(s+1),n=e.querySelector("[data-cmt-num]");n&&(n.textContent=String(at(a,i)))});const t=document.getElementById("admin-comments-pending-num");t&&(t.textContent=String(ot))}async function Te(){try{const t=await fetch("/api/v1/comments/counts",{headers:ge(),credentials:"same-origin",cache:"no-store"});if(!t.ok)return;const e=await t.json();e&&e.ok&&e.counts&&(ae.skin=e.counts.skin||{},ae.accessory=e.counts.accessory||{},ae.skill=e.counts.skill||{},typeof e.pendingTotal=="number"&&(ot=Number(e.pendingTotal||0)),it())}catch{}}function Ut(t,e){let o=!1,s=null;const a=st(),i=(()=>{try{return window.localStorage.getItem(qe)||""}catch{return""}})();t.innerHTML=`
    <section class="kc-cmt-box" id="kc-comments-section">
      <div class="kc-cmt-head">
        <div class="kc-cmt-head-left">
          <h4 class="kc-cmt-title">${a?"💬 玩家评论":"💬 Comments"}</h4>
          <span class="kc-cmt-count-pill" data-kc-approved-cnt>0</span>
        </div>
        <span class="kc-cmt-policy-tag">${a?"文明交流 · 禁外链与广告":"Be respectful · No external links"}</span>
      </div>

      <form class="kc-cmt-form" data-kc-form>
        <div class="kc-cmt-form-top">
          <input
            type="text"
            class="kc-cmt-author-input"
            data-kc-author
            maxlength="20"
            placeholder="${a?"昵称（选填，默认匿名铲屎官）":"Nickname (optional)"}"
            value="${G(i)}"
          />
          <span class="kc-cmt-char-hint" data-kc-char-hint>0 / 280</span>
        </div>
        <div class="kc-cmt-input-row">
          <textarea
            class="kc-cmt-textarea"
            data-kc-content
            rows="2"
            maxlength="280"
            placeholder="${a?"聊聊使用体验或搭配灵感…":"Share your thoughts on this item…"}"
          ></textarea>
          <button type="submit" class="kc-cmt-submit-btn" data-kc-submit>${a?"发送":"Post"}</button>
        </div>
      </form>

      <div class="kc-cmt-feedback" data-kc-feedback hidden></div>
      <div class="kc-cmt-list" data-kc-list>
        <div class="kc-cmt-empty">${a?"正在加载评论…":"Loading comments…"}</div>
      </div>
    </section>
  `;const n=t.querySelector("#kc-comments-section"),r=t.querySelector("[data-kc-approved-cnt]"),l=t.querySelector("[data-kc-form]"),v=t.querySelector("[data-kc-author]"),c=t.querySelector("[data-kc-content]"),p=t.querySelector("[data-kc-char-hint]"),h=t.querySelector("[data-kc-submit]"),u=t.querySelector("[data-kc-feedback]"),d=t.querySelector("[data-kc-list]");c.addEventListener("input",()=>{p.textContent=`${c.value.length} / 280`});const m=(w,C)=>{u.className=`kc-cmt-feedback is-${w}`,u.textContent=C,u.hidden=!1},b=async()=>{try{const w=me(),C=new URLSearchParams({targetType:e.targetType,targetId:e.targetId,voterId:w}),S=await(await fetch(`/api/v1/comments?${C.toString()}`,{headers:ge(),credentials:"same-origin",cache:"no-store"})).json();if(o||!S||!S.ok)return;const L=Number(S.approvedCount||0);ae[e.targetType][e.targetId]=L,it(),r.textContent=a?`${L} 条`:String(L);const x=S.comments||[];if(x.length===0){d.innerHTML=`<div class="kc-cmt-empty">${a?"还没有评论，来留下一句体验吧~":"No comments yet. Be the first to share!"}</div>`;return}d.innerHTML=x.map(f=>{const T=(f.author||"猫").trim().slice(0,1).toUpperCase(),X=s===f.id,te=f.reportedByMe?a?"⚑ 已举报":"⚑ Reported":a?"⚑ 举报":"⚑ Report";return`
            <article class="kc-cmt-item ${f.isMinePending?"is-mine-pending":""}" data-cid="${f.id}">
              <div class="kc-cmt-item-top">
                <div class="kc-cmt-user">
                  <span class="kc-cmt-avatar">${G(T)}</span>
                  <span class="kc-cmt-author">${G(f.author)}</span>
                  <span class="kc-cmt-time">${G(zt(f.createdTs,a))}</span>
                  ${f.isMinePending?`<span class="kc-cmt-pending-badge">${a?"⏳ 待复核 · 仅自己可见":"⏳ Pending review"}</span>`:""}
                </div>
                ${f.status==="approved"?`<button type="button" class="kc-cmt-report-btn ${f.reportedByMe?"is-reported":""}" data-toggle-report="${f.id}" title="${a?"举报不当评论":"Report comment"}">${G(te)}</button>`:""}
              </div>
              <p class="kc-cmt-body">${G(f.content)}</p>
              ${f.status==="approved"?`<div class="kc-cmt-report-drawer" data-report-drawer="${f.id}" ${X?"":"hidden"}>
                      <div class="kc-cmt-report-reasons">
                        <span>${a?"选择举报原因：":"Report reason:"}</span>
                        <button type="button" class="kc-cmt-reason-chip" data-do-report="${f.id}" data-reason="porn">${a?"色情低俗":"NSFW"}</button>
                        <button type="button" class="kc-cmt-reason-chip" data-do-report="${f.id}" data-reason="politics">${a?"涉政敏感":"Politics"}</button>
                        <button type="button" class="kc-cmt-reason-chip" data-do-report="${f.id}" data-reason="violence">${a?"暴力辱骂":"Abuse"}</button>
                        <button type="button" class="kc-cmt-reason-chip" data-do-report="${f.id}" data-reason="spam">${a?"广告引流":"Spam"}</button>
                      </div>
                      <button type="button" class="kc-cmt-reason-chip" data-cancel-report="${f.id}">${a?"取消":"Cancel"}</button>
                    </div>`:""}
            </article>
          `}).join(""),d.querySelectorAll("[data-toggle-report]").forEach(f=>{f.addEventListener("click",()=>{const T=Number(f.dataset.toggleReport);s=s===T?null:T,b()})}),d.querySelectorAll("[data-cancel-report]").forEach(f=>{f.addEventListener("click",()=>{s=null,b()})}),d.querySelectorAll("[data-do-report]").forEach(f=>{f.addEventListener("click",async()=>{const T=Number(f.dataset.doReport),X=f.dataset.reason||"other";try{const g=await(await fetch("/api/v1/comments/report",{method:"POST",headers:ge(),credentials:"same-origin",body:JSON.stringify({commentId:T,reason:X,voterId:me()})})).json();if(s=null,!g||!g.ok){m("error",(g==null?void 0:g.error)||(a?"举报提交失败":"Failed to report"));return}m(g.autoHidden?"pending":"ok",g.message),await Te(),await b()}catch{m("error",a?"网络请求失败，请稍后重试":"Network error")}})})}catch{o||(d.innerHTML=`<div class="kc-cmt-empty">${a?"评论加载失败，请稍后重试":"Failed to load comments"}</div>`)}};return l.addEventListener("submit",async w=>{var S;w.preventDefault();const C=v.value.trim(),K=c.value.trim();if(!K){m("error",a?"请输入评论内容":"Please enter a comment"),c.focus();return}try{C&&window.localStorage.setItem(qe,C)}catch{}h.disabled=!0;try{const L=me(),x=await fetch("/api/v1/comments",{method:"POST",headers:ge(),credentials:"same-origin",body:JSON.stringify({targetType:e.targetType,targetId:e.targetId,targetTitle:e.targetTitle,author:C,content:K,voterId:L})}),f=await x.json();if(!x.ok||!(f!=null&&f.ok)){m("error",(f==null?void 0:f.error)||(a?"发送失败":"Failed to post"));return}c.value="",p.textContent="0 / 280",((S=f.comment)==null?void 0:S.status)==="pending"?m("pending",f.message):m("ok",f.message),await Te(),await b()}catch{m("error",a?"网络异常，请稍后重试":"Network error")}finally{h.disabled=!1}}),b(),e.autoScroll&&window.setTimeout(()=>{n.scrollIntoView({behavior:"smooth",block:"nearest"}),c.focus()},120),()=>{o=!0}}const nt=272,rt=16,Fe=446,Ot=48;function Le(t,e=nt,o=rt){return!Number.isFinite(t)||t<=0?4:Math.max(1,Math.floor((t+o)/(e+o)))}function _t(t,e=nt,o=rt){var n;if(typeof window=="undefined")return 4;if(t&&t.isConnected&&t.clientWidth>0){const r=window.getComputedStyle(t),l=(r.gridTemplateColumns||"").trim();if(l&&l!=="none"){const d=l.split(/\s+/).filter(Boolean);if(d.length>0&&d.every(m=>/^\d+(?:\.\d+)?px$/.test(m)))return d.length}const v=Number.parseFloat(r.paddingLeft||"0")||0,c=Number.parseFloat(r.paddingRight||"0")||0,p=Math.max(0,t.clientWidth-v-c),h=Number.parseFloat(r.columnGap||""),u=Number.isFinite(h)&&h>=0?h:o;return Le(p,e,u)}const s=typeof document!="undefined"?document.querySelector(".main-wrap"):null;if(s&&s.clientWidth>0){const r=window.getComputedStyle(s),l=Number.parseFloat(r.paddingLeft||"0")||0,v=Number.parseFloat(r.paddingRight||"0")||0,c=Math.max(0,s.clientWidth-l-v);if(c>0)return Le(c,e,o)}const a=typeof document!="undefined"&&((n=document.documentElement)==null?void 0:n.clientWidth)||window.innerWidth||1440,i=Math.min(32,Math.max(16,a*.02));return Le(Math.max(0,a-i*2),e,o)}function qt(t,e,o=Fe,s=Ot){const a=Math.max(1,Math.floor(Number.isFinite(t)?t:4)),i=Math.max(320,Number.isFinite(e)&&e>0?e:900),n=Math.max(220,Number.isFinite(o)&&o>0?o:Fe),l=Math.ceil((a===1?12:20)/a),v=Math.ceil(Math.max(n,i-96)/n),c=a>=5?3:2,p=Math.max(2,Math.floor(s/a)),h=Math.min(p,Math.max(c,l,v));return{cols:a,rows:h,slots:a*h}}function Pe(t){const e=_t(t),o=typeof window!="undefined"&&window.innerHeight||900;return qt(e,o)}function Ft(t,e,o){const s=Math.max(1,Math.floor(Number.isFinite(t)?t:1));if(s===1||e===o||e<=0||o<=0)return s;const a=(s-1)*e;return 1+Math.floor(a/o)}let D=null;const B="./assets/mascot.png",Vt="./skills/previews/cat-cafe.webp",Gt="./skills/previews/dual-gomoku.webp",Ht="./skills/previews/dual-sketch.webp",Wt="./skills/previews/dual-billiards.webp",jt="./skills/previews/dual-xiangqi.webp",Zt="./skills/previews/dual-chess.webp",Xt="./skills/previews/snowman-guard.webp",Yt="./skills/previews/dual-jungle-chess.webp",N="assets/brand-icon.png",Ve="zhaocaimao_skills_v527_notice_dismissed",Jt={schemaVersion:1,repoUrl:"https://github.com/wuzihan1599/wumao-duty",cnbMirrorUrl:"https://github.com/wuzihan1599/wumao-duty",skills:[{id:"cat-cafe",code:"KCS-CAT-CAFE",version:"1.0.1",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!0,category:"companion",platforms:["windows","macos","linux"],permissions:["pet.meta","pet.snapshot","storage.local"],offlineOnly:!0,name:{"zh-CN":"猫猫咖啡厅","en-US":"Cat Café Barista"},tagline:{"zh-CN":"无缝切入 3D 透明木质吧台挂机手冲，5 款招牌拉花可放大亲手画，右侧 3 杯点哪杯喝哪杯","en-US":"Seamless 3D desktop café counter: idle pour-over, 5 interactive zoomed latte arts & 3 clickable cups to sip"},description:{"zh-CN":"点击即可收起桌面键盘，让你当前正在养的 3D 猫咪戴上贝雷帽与猫爪围裙，站在透明木质吧台后自动慢享磨豆、手冲与拉花。包含 12 款特调与 5 款高辨识度招牌拉花，拉花期间点击可放大杯面亲手倒奶泡/雕花并直接印到 3D 杯子上；做好的咖啡自动摆到右侧木托盘（最多 3 杯），点哪一杯小猫就双爪端起来喝哪一杯，喝完继续做！","en-US":"Replaces your desktop keyboard with a transparent 3D wooden café counter where your active cat wears a beret & paw apron to autonomously grind, pour, and create latte art. Features 12 specialty drinks, 5 signature latte arts with an optional zoomed-in interactive studio, a right-side 3-cup tray (click any cup to sip!), and offline ambience."},privacyNote:{"zh-CN":"100% 纯本地离线运行：零网络请求，所有饮品图鉴与托盘进度仅保存在本地，输密码时自动隐藏保护隐私，绝不记录任何按键内容。","en-US":"100% local & offline: zero network requests, all drink counts & tray slots stay locally on your device, auto-pauses in password fields."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/cat-cafe@1.0.1.kcskill.json",packSha256:"5764c5814bcb4bda33f98ddab0a90975304015270e0ffe356ec28d5cd94786e7",packBytes:18207},{id:"daily-typing-report",code:"KCS-DAILY-STATS",version:"1.0.6",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!0,category:"productivity",platforms:["windows","macos","linux"],permissions:["activity.daily_stats","pet.snapshot","pet.meta","storage.local","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"今日打字战绩","en-US":"Daily Typing Report"},tagline:{"zh-CN":"24 小时效率曲线 + 你的专属猫咪战绩图，支持个人榜与下班打卡","en-US":"24h typing & click curve with your own cat poster, personal rank & clock-out"},description:{"zh-CN":"开启后持续在本地按小时统计按键与鼠标点击次数（跨天自动归档，无需每天重开）。随时打开查看今日效率曲线与个人历史排名，支持自定义下班时间自动提醒或一键手动下班打卡，并用你此刻正在养的猫咪（含捏脸、饰品与键盘）生成 1080×1440 高清战绩分享图。","en-US":"Once enabled, continuously tracks hourly keystroke and mouse click totals locally across days. View your live efficiency curve and personal history rank anytime, set an automatic clock-out reminder or punch out manually, and export a crisp 1080×1440 card featuring your exact active cat."},privacyNote:{"zh-CN":"100% 纯本地离线运行：仅统计每小时数字总次数，输密码自动暂停计数，绝不记录任何按键内容，零网络请求。","en-US":"100% local & offline: stores hourly numeric counts only, auto-pauses in password fields, never logs key contents, zero network access."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/daily-typing-report@1.0.6.kcskill.json",packSha256:"134dd84dcdbdaf202122f7264ae656e03c435c91c4cc0cc5e0dd0e9133f13cc8",packBytes:110721},{id:"salary-report",code:"KCS-SALARY",version:"2.6.0",apiVersion:2,minClientVersion:"5.2.5",author:"赵财猫值班",license:"MIT",official:!1,category:"productivity",platforms:["windows","macos","linux"],permissions:["pet.snapshot","pet.reminder","storage.local"],offlineOnly:!0,name:{"zh-CN":"今日工资","en-US":"Salary Meter"},tagline:{"zh-CN":"金额按秒滚动，顺手看看今天赚到了什么","en-US":"Watch today's pay tick up by the second, plus what you've already earned"},description:{"zh-CN":"在本地按秒计算今天已经赚到的工资：支持日薪/月薪、自定义上下班与午休、加班倍率、发薪日、心愿单进度与毒鸡汤。v2.6.0 支持关窗后宿主托管实时跳动金额、自动推进进度条、午休/下班/加班自动切态（dock.liveRate）与后台心愿/整点提醒（pet.reminder），顶部实时展示你正在养的猫。","en-US":"Counts your pay per second locally with custom hours, unpaid lunch, overtime multiplier, payday, and wishlist milestones. v2.6.0 adds host-managed closed-window live Dock ticking & stage transitions (dock.liveRate) plus background hourly/wishlist reminders (pet.reminder)."},privacyNote:{"zh-CN":"100% 本地离线：工资参数只写入技能自身的隔离存储，猫的截图只在面板内显示、不落盘也不上传。不联网、不读取任何按键或窗口信息。","en-US":"100% local and offline: salary settings live only in sandboxed storage, cat snapshots are never saved or uploaded, zero network access."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/salary-report@2.6.0.kcskill.json",packSha256:"961e26592a9ce2f6f4b1b6f95e13df901bbd7a2c58f473c374827f7f0c0bc777",packBytes:72001},{id:"water-reminder",code:"KCS-WATER-REMIND",version:"1.2.0",apiVersion:2,minClientVersion:"5.2.5",author:"赵财猫值班",license:"MIT",official:!1,category:"productivity",platforms:["windows","macos","linux"],permissions:["pet.snapshot","storage.local","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"猫猫催水","en-US":"Sip & Purr"},tagline:{"zh-CN":"猫咪守着你今天的水杯：记进度、算杯数，喝不够就隔一会儿来催一口","en-US":"Your cat keeps an eye on today’s cup: logs, cup counts, and a nudge when you fall behind"},description:{"zh-CN":"一张浅色补水卡：左边是你此刻正在养的猫，右边是今日饮水进度环、8 格水杯刻度与连续达标天数。v1.2.0 适配 本客户端 v5.2.5 Skill API v2，接入关窗后宿主托管续催（pet.reminder）、达标自动静默、贴猫 Dock 进度条、7/30/90 天趋势、12 枚猫猫徽章与 1080×1440 补水战绩卡导出。","en-US":"Light hydration card pairing your active cat with a live progress ring, 8-cup gauge, 7/30/90-day trend, 12 cat badges, weekend backfill, and 1080×1440 PNG export. v1.2.0 adds 本客户端 v5.2.5 host-managed reminders (even after closing the window), goal-reached quiet mode, and Skill Dock progress bar."},privacyNote:{"zh-CN":"100% 纯本地离线运行：不申请键鼠统计权限、不接触任何按键内容或窗口标题；饮水记录只存在技能隔离存储，零网络请求。","en-US":"100% local & offline: zero keystroke permissions, records stay in sandboxed storage with zero network requests."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/water-reminder@1.2.0.kcskill.json",packSha256:"8dd33422a544be3fd95856dc3310bf0fea3906626402b8e427412cf61add8c15",packBytes:161867},{id:"work-countdown",code:"KCS-WORK-COUNTDOWN",version:"1.1.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"productivity",platforms:["windows","macos","linux"],permissions:["activity.daily_stats","pet.reminder","storage.local","pet.meta"],offlineOnly:!0,name:{"zh-CN":"下班倒计时","en-US":"Off-Work Countdown"},tagline:{"zh-CN":"距离下班还有多久，一眼看清，关窗照常贴猫倒数并到点提醒你","en-US":"Live window-closed off-work countdown on your cat's dock, workday progress bar & clock-out bubble"},description:{"zh-CN":"自设上班与下班时间，v1.1.0 全面适配 本客户端 v5.2.5 底部 Skill Dock：关窗照常原生秒级倒数、显示工作日发光进度条并到点弹出「下班啦」气泡与绿标已下班（待上班→工作中自动衔接），保留 24 小时活跃柱状图与提前 30 分钟收工。","en-US":"Set your work hours for a live 3-state countdown. v1.1.0 adds 本客户端 v5.2.5 native window-closed Skill Dock countdowns, glowing workday progress bar, automatic clock-out bubble & Off-Work handoff, plus 24h anonymized activity bars."},privacyNote:{"zh-CN":"100% 本地离线：上下班时间与提醒开关只写入隔离存储；活跃数据仅读取内核脱敏后的每小时次数聚合，不接触按键字符或窗口标题。","en-US":"100% local & offline: settings stay in isolated storage; reads anonymized hourly totals only with zero network access."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/work-countdown@1.1.0.kcskill.json",packSha256:"e0c807fc96e85417723de49faa2c24f6a42d2e2474afbfda7e0d2d4ef3d786ef",packBytes:35971},{id:"key-badges",code:"KCS-KEY-BADGES",version:"2.1.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"productivity",platforms:["windows","macos","linux"],permissions:["activity.daily_stats","pet.snapshot","pet.meta","storage.local","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"敲键成就徽章墙","en-US":"Typing Badge Wall"},tagline:{"zh-CN":"铁铜银金传说五档 32 枚徽章，把每天的键鼠与连击挂满一整面墙","en-US":"32 tiered badges across Iron to Legend, plus 90-day streak calendar and live Dock progress"},description:{"zh-CN":"把本地统计的键鼠次数换成五档金属边框徽章墙：4 大系列 20 枚公开徽章 + 12 枚隐藏成就、90 天打卡日历与 1080×1440 海报导出。v2.1.0 接入贴猫 Skill Dock 进度条与银/金/传说解锁分色气泡。","en-US":"Turns local key/click totals into a 5-tier metallic badge wall: 20 public + 12 hidden achievements, 90-day calendar, and 1080×1440 PNG export. v2.1.0 adds cat-side Skill Dock progress & tiered unlock bubbles."},privacyNote:{"zh-CN":"100% 本地离线：只读取宿主统计的键鼠总次数，绝不记录按键内容，零网络请求。","en-US":"100% local & offline: reads aggregate counts only, zero keylogging, zero network requests."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/key-badges@2.1.0.kcskill.json",packSha256:"ca7213cb64c078b0a0a61cfe52d084f440eb7b0088b39be4da0728ee6b8be6d5",packBytes:86759},{id:"tomato-clock",code:"KCS-TOMATO-CLOCK",version:"1.2.0",apiVersion:2,minClientVersion:"5.2.5",author:"赵财猫值班",license:"MIT",official:!1,category:"productivity",platforms:["windows","macos","linux"],permissions:["pet.snapshot","pet.meta","pet.react","storage.local","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"猫咪番茄钟","en-US":"Cat Pomodoro"},tagline:{"zh-CN":"专注 25 分钟，关窗照常贴猫倒数；一轮结束猫猫欢呼冒泡，自动衔接 5 分钟休息","en-US":"25-minute focus that keeps ticking on your cat's dock even after closing the window, with live pet cheers & auto 5-min breaks"},description:{"zh-CN":"15 / 25 / 45 分钟三档番茄专注时长，全面适配 本客户端 v5.2.5 Skill API v2：关窗照常贴猫原生倒数并显示发光进度条与快捷暂停/继续按钮，一轮结束自动弹头顶气泡并衔接 5 分钟休息，同步触发 2D/3D 猫猫欢呼、伸懒腰与内置音效，可导出 720×900 战绩图。","en-US":"15 / 25 / 45 min Pomodoro upgraded for 本客户端 v5.2.5 Skill API v2: keeps counting down natively on your cat's Skill Dock after closing the window, adds a glowing progress bar & quick pause/resume controls, auto 5-min break handoff, live pet reactions + chimes, and 720×900 PNG export."},privacyNote:{"zh-CN":"100% 本地离线：不联网、不记录按键内容，只在隔离存储里保存专注计时与完成轮数。","en-US":"100% local & offline: stores Pomodoro timer state & round counts locally with zero network access."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/tomato-clock@1.2.0.kcskill.json",packSha256:"7b06e70032e9bcf6205d9dfd82aedab13167ed68c9f89aea4e6e1409bc23707f",packBytes:57259},{id:"slack-countdown",code:"KCS-SLACK-COUNTDOWN",version:"1.2.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"productivity",platforms:["windows","macos","linux"],permissions:["pet.snapshot","pet.meta","storage.local","activity.daily_stats","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"摸鱼倒计时","en-US":"Slack Countdown"},tagline:{"zh-CN":"距离下班还有多久？顺手算出今天已挣多少钱，关窗照常贴猫倒数","en-US":"Live window-closed off-work countdown with accrued daily pay & a 0–100 slack index"},description:{"zh-CN":"自定义上下班时间与日薪，秒级倒数下班并按秒累加今日已挣工资、计算 0–100 摸鱼指数与导出战报 PNG。v1.2.0 适配 本客户端 v5.2.5 底部 Skill Dock：关窗原生下班倒数、工时发光进度条、已挣金额徽章与到点收工气泡。","en-US":"Off-work timer, real-time daily pay ticker, 0–100 slack index & PNG export. v1.2.0 adds 本客户端 v5.2.5 native window-closed dock countdowns, glowing workday progress bar, accrued pay badge & clock-out bubble."},privacyNote:{"zh-CN":"100% 本地离线：只读键鼠汇总次数，日薪仅写在本机隔离存储，绝不上传。","en-US":"100% local & offline: salary settings stay strictly in isolated local storage."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/slack-countdown@1.2.0.kcskill.json",packSha256:"672a39475305f7a50820e0da3237b4e747e21049cd0061ab5b3d579d8a01106c",packBytes:56957},{id:"hydration-reminder",code:"KCS-HYDRATE",version:"1.1.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"companion",platforms:["windows","macos","linux"],permissions:["pet.snapshot","pet.meta","storage.local","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"喝水久坐提醒","en-US":"Hydrate & Sit-Stand"},tagline:{"zh-CN":"20 种饮品 + 喝水量记录 + 关窗免开窗 +1 记杯与后台喝水久坐双提醒","en-US":"20 drink types, window-closed +1 dock logging, background water & stretch reminders, dark/light themes"},description:{"zh-CN":"内置 20 种饮品与自定义容量、按体重估算饮水目标、深浅色与 6 款强调色及高清分享图导出。v1.1.0 适配 本客户端 v5.2.5 底部 Skill Dock 与后台托管提醒：猫旁发光进度条与免开窗 +1 记杯，关窗照常在工作时段内触发喝水与连续专注久坐起身双提醒。","en-US":"20 drink types, weight-based daily goals, dark/light themes & 1080×1440 share cards. v1.1.0 adds 本客户端 v5.2.5 Dock progress bar, window-closed +1 quick logging, and host-managed water & focus-streak stand-up reminders."},privacyNote:{"zh-CN":"100% 纯本地离线：仅保存提醒间隔、主题与今日饮水/起身数字，不联网、不读取任何按键或窗口信息。","en-US":"100% local & offline: zero network access, stores hydration and stand counts locally only."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/hydration-reminder@1.1.0.kcskill.json",packSha256:"7ba17fdad12c1aaedbefad96fd5b067acbe9a679c9276540f15244ed982d75d0",packBytes:93029},{id:"starlight-pinball",code:"KCS-STARLIGHT-PINBALL",version:"1.1.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"companion",platforms:["windows","macos","linux"],permissions:["activity.daily_stats","pet.meta","pet.snapshot","storage.local","image.export"],offlineOnly:!0,name:{"zh-CN":"星轨弹珠台 2.0","en-US":"Starlight Typing Pinball 2.0"},tagline:{"zh-CN":"键鼠活跃实时充能起珠 · 4大星盘 × 8件肉鸽遗物 × 实拍桌宠星环进化与战绩卡导出","en-US":"Typing & click powered pinball · 4 boards × 8 roguelike relics × live pet halo & trophy card export"},description:{"zh-CN":"将日常打字与鼠标点击化作璀璨星轨弹珠！支持「伴随挂机」与「手动瞄准」双玩法、「休闲」与「专注」双规则，内置 4 张特色星盘、8 件可升级肉鸽遗物、自动抓拍当前桌宠同色主题与星环进化、贴猫 Skill Dock 实时战绩与头顶里程碑气泡及 960×640 战绩卡 PNG 导出。","en-US":"Turn everyday typing and mouse clicks into a roguelike starlight pinball arena! Companion & Manual modes, 4 signature boards, 8 upgradeable relics, live pet halo & palette sync, cat-side Skill Dock & milestone bubbles, and 960×640 PNG trophy export."},privacyNote:{"zh-CN":"100% 纯本地离线运行：仅读取内核脱敏后的今日击键/点击汇总次数用于充能起珠，绝不记录任何按键字符、密码框或窗口标题。","en-US":"100% local & offline: reads only desensitized daily keystroke/click count aggregates, zero network access."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/starlight-pinball@1.1.0.kcskill.json",packSha256:"c0148371794560a87aa2be5c98e13b4a66861497bf449125465934b5cbc598ce",packBytes:199230},{id:"travel-cat",code:"KCS-TRAVEL-CAT",version:"1.4.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"lifestyle",platforms:["windows","macos","linux"],permissions:["pet.snapshot","pet.meta","storage.local","activity.daily_stats","image.export","pet.reminder"],offlineOnly:!0,name:{"zh-CN":"猫猫旅行记","en-US":"Cat Travel Notes"},tagline:{"zh-CN":"放它出去走一趟，目的地保密，回来时带回一张省会城市明信片，还能用打字能量加速回家","en-US":"Send your cat out—destination kept secret—and it comes back with a postcard from a Chinese provincial capital; type to boost it home"},description:{"zh-CN":"把《旅行青蛙》搬到桌面猫身上：送它去全国 31 个省会与直辖市游历，进度按真实时间推进，支持打字能量长按加速、四档稀有度拍立得明信片、31 城熟客台词、24 节气与农历节日彩蛋、小动物同伴升级「老朋友」及 v5.2.5 关窗原生倒数与回家冒泡提醒。","en-US":"Travel Frog for your desktop cat: send it across 31 Chinese provincial capitals on real timestamps, hold typing-energy boost, collect 4-rarity Polaroid canvas postcards, 24 solar term & festival easter eggs, companions that grow into old pals, and native v5.2.5 Dock countdown & arrival bubbles."},privacyNote:{"zh-CN":"100% 本地离线：明信片全部由 Canvas 现场绘制，零外链、零网络请求；只读今日汇总次数换加速额度，绝不记录按键内容。","en-US":"100% local & offline: every postcard is drawn locally on canvas with zero network access; only aggregate daily counts fund boosts."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/travel-cat@1.4.0.kcskill.json",packSha256:"ddec75e3d7f8d45cc27c5607ac4c6b7361334649357a5aeb6c9b28f7c26e62b3",packBytes:174576},{id:"cat-vitals",code:"KCS-CAT-VITALS",version:"1.0.0",apiVersion:1,minClientVersion:"5.2.3",author:"赵财猫值班",license:"MIT",official:!1,category:"companion",platforms:["windows","macos","linux"],permissions:["activity.daily_stats","pet.snapshot","pet.meta","storage.local","image.export"],offlineOnly:!0,name:{"zh-CN":"猫猫数值面板","en-US":"Cat Vitals"},tagline:{"zh-CN":"饱食、心情、精力三条命，打字会饿，歇一会就回血","en-US":"Hunger, mood and energy: typing makes it hungry, a short break restores stamina"},description:{"zh-CN":"给猫猫装上三条会呼吸的命：饱食、心情、精力。打字会消耗饱食、停手三分钟精力回升；可随时喂小鱼干、罐头、布丁或摸摸头即时反馈，每小时采样绘制三色状态曲线并导出 720×900 状态卡。","en-US":"Tracks live hunger, mood, and energy from local typing activity and rest breaks, with snack feeding, head petting, a 24h tri-color vitals curve, and 720×900 PNG status card export."},privacyNote:{"zh-CN":"100% 本地离线：只读取宿主统计的键鼠总次数，绝不记录按键内容，零网络请求。","en-US":"100% local & offline: reads aggregate counts only, zero keylogging, zero network requests."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/cat-vitals@1.0.0.kcskill.json",packSha256:"65a2ac59d538c1352d8b3a5957f9bf4836900c7acc89b5a728e90dad4b7d15f5",packBytes:43755},{id:"dual-gomoku",code:"KCS-DUAL-GOMOKU",version:"1.0.5",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.react","pet.meta","storage.local"],offlineOnly:!1,name:{"zh-CN":"双猫五子棋","en-US":"Dual-Cat Gomoku"},tagline:{"zh-CN":"社区 @YuanXia119 共创：15 路温润木纹棋盘、双方真实 2D/3D 猫头像与真实手臂 1:1 落子、支持盲盒直匹与对方一键代装","en-US":"Community craft by @YuanXia119: Kaya wood 15x15 board, live 2D/3D pet portraits & 1:1 real arm stone placement, blindbox match & 1-click peer install"},description:{"zh-CN":"由社区开发者 @YuanXia119（PR #323）贡献并深度适配 赵财猫值班 Skills API v3.1 的双猫实时对弈五子棋。内置温润木纹 15×15 棋盘、坐标/手数切换、可选黑方连珠禁手校验；自动抓取双方真实 2D/3D 猫咪与自定义皮肤头照和手臂贴图 1:1 伸手落子；支持 90ms 实时对手瞄准环、4 种合规猫语气泡、无死锁悔棋重开与单人 AI 陪练，钉到盲盒直匹或串门邀请对方一键安全代装直入。","en-US":"Real-time dual-cat Gomoku contributed by @YuanXia119 (PR #323) on 赵财猫值班 Skills API v3.1 (visit.coop). Warm Kaya wood 15x15 board, optional Renju forbidden-move rules, live 2D/3D portraits & 1:1 real arm stone placement, 90ms peer aim ring, 4 safe cat-speech bubbles, deadlock-free undo/rematch, solo AI sparring, blindbox matching & 1-click peer install."},privacyNote:{"zh-CN":"联机仅通过 赵财猫值班 宿主串门安全中继同步落子坐标与快捷气泡编号（≤4 KB / 20 Hz），陌生人/盲盒房严禁自由文本，绝不直连外部网络或记录按键内容。","en-US":"Multiplayer runs strictly over the host Visit relay (<=4 KB / 20 Hz) syncing coordinates and preset bubble IDs only; stranger rooms block free text; zero direct network access or keylogging."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/dual-gomoku@1.0.5.kcskill.json",packSha256:"e7b4978e9d40bd57c96cacdc02a73994e46703a86762658d675506944df229fc",packBytes:188777},{id:"dual-sketch",code:"KCS-DUAL-SKETCH",version:"2.0.2",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux","android"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"双猫你画我猜","en-US":"Dual-Cat Sketch & Guess"},tagline:{"zh-CN":"词库 12 选 1 + 好友自由画，3 回合双猫默契画册","en-US":"3-round co-op sketchbook with 180-word 12-choice quiz & friend free-draw."},description:{"zh-CN":"双猫你画我猜 3 回合联机画册（lvboy & 阿洋社区共创）。支持大厅一键切换「词库模式」与「自由模式」：词库模式内置 180 个精选具象词（6 大主题含猫猫桌面梗与脑洞成语），画手 3 选 1 挑词、猜词同类别 12 选 1（3 次机会）；互加好友可解锁自由模式，任意作画自填答案、打字猜词与画家判定。真实猫爪紧握彩色画笔同步跟手，支持快捷猫语气泡、单人 24 幅逐笔简笔画猜图与自由画板。","en-US":"A 3-round co-op drawing & guessing sketchbook (co-created by lvboy & 阿洋). Switch between Wordbank Mode (180 curated words across 6 themes, 3-pick artist prompt, same-category 12-choice guessing with 3 tries) and Friend Free-Draw Mode (draw anything, seal your own answer, judge typed guesses). Real cat paws hold a live color-matched pencil with reliable stroke sync, preset cat bubbles, 24 animated solo sketches, and a free drawing pad."},privacyNote:{"zh-CN":"纯本地零外网运行。visit.coop 仅经宿主安全中继同步邀请、数字笔迹与回合状态；陌生人房全程仅传纯数字（零自由文本），仅互加好友开启自由模式时发送主动提交的猜词与放弃后揭晓的答案。","en-US":"100% offline with zero direct network access. Stranger rooms transmit numbers only; friend free-draw mode only sends submitted guesses and revealed answers on surrender."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/dual-sketch@2.0.2.kcskill.json",packSha256:"a3df9a6740140deae6c6d899b7daf02cdbf376fbe9367ac84915d7671913f4af",packBytes:106323},{id:"dual-billiards",code:"KCS-DUAL-BILLIARDS",version:"1.0.2",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"双猫黑八","en-US":"Dual-Cat 8-Ball"},tagline:{"zh-CN":"又一冬出品：3D 动漫风球房，鼠标悬停瞄准、真猫爪握杆与实录台球撞击音效，支持盲盒直匹与单人 AI","en-US":"By 又一冬: 3D anime 8-ball room with hover-to-aim, real cat paw grip, authentic pool SFX, blindbox match & solo AI"},description:{"zh-CN":"由 又一冬 制作的 3D 可爱动漫风双猫联机黑八台球。温润木质球台、绒布猫爪暗纹、带高光的立体球与软阴影，双方真实 2D/3D 猫头像与猫爪/手臂贴图直接握杆出球；支持鼠标悬停实时瞄准 + 拉杆蓄力、实录台球碰撞/击球/碰库/落袋音效与完整黑八规则，内置单人 AI 陪练，全程零直连外网、陌生人房零自由文本。","en-US":"A 3D cute-anime dual-cat 8-ball pool table by 又一冬. Features hover-to-aim guides, real 2D/3D pet portraits & paw cue grip, authentic recorded pool ball/cue/cushion/pocket SFX, full 8-ball rules, blindbox matching & solo AI sparring. Zero direct network access or free text in stranger rooms."},privacyNote:{"zh-CN":"沙箱内零直连外网。仅经宿主安全中继同步击球参数、球位快照与预设气泡，陌生人房零自由文本；战绩仅存本机隔离存储。","en-US":"Zero direct network access in sandbox. Relays shot parameters, ball snapshots and preset bubble IDs strictly via the host with zero free text in stranger rooms."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/dual-billiards@1.0.2.kcskill.json",packSha256:"e2d23e60bc91d2706e655f584497f019bde53c93a3c481d42b31341442be15cd",packBytes:164262},{id:"dual-xiangqi",code:"KCS-DUAL-XIANGQI",version:"1.0.5",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"双猫象棋","en-US":"Dual-Cat Xiangqi"},tagline:{"zh-CN":"鹿台阁出品：标准 9×10 中国象棋，双方真实猫爪贴图在交叉点落子，串门一键邀请、悔棋求和与换先重开","en-US":"By Lutai Pavilion: full 9x10 Chinese chess where both cats drop pieces with real paw sprites, plus blindbox match, undo, draw & solo AI"},description:{"zh-CN":"由 鹿台阁 贡献的标准 9×10 中国象棋双猫联机技能。双方各坐一侧，用自己的真实 2D/3D 头像与猫爪手臂贴图自动镜像伸手落子；完整支持将帅对脸、将军/绝杀/困毙校验、悔棋求和与换先重开协商，内置单人 AI 陪练，陌生人房零自由文本。","en-US":"Standard 9x10 Chinese Chess (Xiangqi) co-op skill by Lutai Pavilion. Features mirrored real 2D/3D pet portraits & paw sprites dropping pieces, full rules (flying general, checkmate, stalemate), undo/draw/rematch negotiation, solo AI sparring & zero free text in stranger rooms."},privacyNote:{"zh-CN":"沙箱内零直连外网。联机仅经宿主安全中继同步走子坐标与短 ASCII 指令，陌生人房零自由文本；战绩仅存本机隔离存储。","en-US":"Zero direct network access. Only relays move coordinates and short ASCII actions via the host with zero free text in stranger rooms."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/dual-xiangqi@1.0.5.kcskill.json",packSha256:"bb0675f8cb55ce0c210ef64c53bbc27bbb71221ded38ecf7d61e75f21180d6f0",packBytes:126626},{id:"dual-chess",code:"KCS-DUAL-CHESS",version:"1.0.1",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"双猫国际象棋","en-US":"Dual-Cat Chess"},tagline:{"zh-CN":"正统 FIDE 国际象棋 × 猫咪技能：双方真实猫头像落座、真实猫爪按子、10 分钟 + 3 秒联机对弈","en-US":"Full FIDE chess with cat skills: real pet portraits at both seats, real paw placements, 10 min + 3 s online clocks"},description:{"zh-CN":"严格复刻 FIDE 国际象棋全部正统规则的 1V1 联机桌宠小游戏：王车易位、吃过路兵、兵升变、将死、逼和、三次重复、五十步、子力不足判和一律按官方标准执行，走法生成经过 perft 校验。在此之上叠加 5 选 3 的猫咪专属技能——隐身、毛球干扰、小鱼提速、罐头护盾、猫目透视，只做战术干扰、不篡改棋规、不影响将军判定；每方 10 分钟局时 + 每步 3 秒，超时判负；内置菜鸟幼猫到棋艺猫王的五级段位与 Elo 积分。通过 visit.coop 取双方真实 2D/3D 头像与手臂贴图，落子时对手的真实猫爪会按在格子上；邀请好友一键入座（未安装自动安全代装），也支持本地 AI 陪练。","en-US":"A 1v1 desktop-pet chess game that follows every FIDE rule exactly: castling, en passant, promotion, checkmate, stalemate, threefold repetition, the fifty-move rule and insufficient material all behave to the official standard, with move generation verified by perft. On top sit five cat skills drafted three at a time — Stealth, Yarn Tangle, Fish Rush, Can Shield and Cat Sight — which only distract and defend without bending rules or bypassing check. Each side gets 10 minutes plus 3 seconds per move with 5 Elo tiers, real 2D/3D pet portraits & paw placements, blindbox / 1-click peer install & solo AI sparring."},privacyNote:{"zh-CN":"沙箱内不发起任何网络请求。联机仅通过 赵财猫值班 宿主中继发送短 ASCII 走子坐标、技能编号与整数时钟；陌生人房间零自由文本，也不记录按键与聊天。段位与战绩只写入本地隔离存储，容量远低于 512KB。","en-US":"No network requests are made from the sandbox. Online play relays only short ASCII move coordinates, skill indices and integer clocks through the 赵财猫值班 host; stranger rooms carry zero free text and no keystrokes or chat are recorded. Rank and record live in local isolated storage, far below 512 KB."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/dual-chess@1.0.1.kcskill.json",packSha256:"5fa8b21383f0474f0ad78c8fac10cd3be285266d96018f4cdc8203392c28b2a5",packBytes:191637},{id:"snowman-guard",code:"KCS-SNOWMAN-GUARD",version:"1.0.0",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!1,name:{"zh-CN":"雪境双猫·雪人保卫战","en-US":"Snowfield Snowman Guard"},tagline:{"zh-CN":"雪境双猫雪仗：双方阵地各站三个雪人，蓄力一球砸掉 14%–30% 耐久，把对面三个雪人全砸塌才赢下这一局","en-US":"Snowfield duel: three snowmen guard each camp — charge a snowball for 14–30% durability a hit and flatten all three to take the round"},description:{"zh-CN":"一款完全跑在 赵财猫值班 本地沙箱里的双猫联机雪仗小游戏：极光雪原上双方阵地各站三只雪人（100% 耐久），按住蓄力松开抛雪球，每次命中砸掉 14%–30% 耐久并触发裂痕与缩水塌陷，三局两胜；贴有双方真实 2D/3D 猫咪头像与真实猫爪投掷手，支持串门房一键邀请（对方未装自动安全代装）与雪境 AI 陪练。","en-US":"A local sandbox co-op snowball duel for 赵财猫值班: three snowmen (100% durability each) guard each camp under an aurora sky. Hold to charge and release to throw snowballs dealing 14–30% damage with cracks and collapse, best of 3 rounds, featuring real 2D/3D pet portraits, real paw throws, 1-click visit room invite and solo Snowfield AI."},privacyNote:{"zh-CN":"100% 纯本地离线渲染，零外网请求、零外链素材。联机仅通过 赵财猫值班 宿主中继传输抛球角度/力度与预设猫语编号，陌生人房间零自由文本，绝不记录按键内容。","en-US":"100% local offline rendering with zero network requests or external assets. Online play relays only throw power/angle and preset emote codes via 赵财猫值班 host; zero free text in stranger rooms and never logs keystrokes."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/snowman-guard@1.0.0.kcskill.json",packSha256:"f88c7c1e859a0089c1a0092013dad34184165d21214789872b389eb14877e305",packBytes:116973},{id:"dual-jungle-chess",code:"KCS-DUAL-JUNGLE",version:"1.0.0",apiVersion:3,minClientVersion:"5.2.7",author:"赵财猫值班",license:"MIT",official:!1,category:"coop",platforms:["windows","macos","linux"],permissions:["visit.coop","pet.meta","pet.react","storage.local"],offlineOnly:!0,name:{"zh-CN":"双猫斗兽棋","en-US":"Dual-Cat Jungle Chess"},tagline:{"zh-CN":"经典 7×9 河流斗兽棋：鼠克象、鼠游泳、狮虎跳河、陷阱与兽穴，双方真猫爪落子联机对弈","en-US":"Classic 7x9 Jungle Chess: rat beats elephant & swims, lions & tigers leap rivers, traps & dens, real paw moves online"},description:{"zh-CN":"经典双猫联机斗兽棋：完整还原鼠、猫、狗、狼、豹、虎、狮、象八兽克制与河流、陷阱、兽穴规则——鼠可下水并反克大象，狮虎可纵横飞跃小河，敌方落入己方陷阱即刻失威。双方真实 2D/3D 猫咪头像与真实猫爪实时落子，支持悔棋申请、换先再战、串门一键邀请与单人 AI 练爪。","en-US":"Classic Jungle Chess (Dou Shou Qi) for two cats online: full 7x9 board with rat-beats-elephant, swimming rats, river-leaping lions & tigers, traps and dens. Features real 2D/3D pet portraits and real paw drops, undo requests, side-swap rematch, 1-click visit invites and solo AI."},privacyNote:{"zh-CN":"零外网：不发起任何网络请求，不使用外链脚本与样式。零自由文本：联机只传棋盘坐标与预设表情，不传聊天内容，也绝不记录按键。只读取本机保存的战绩与音效偏好，可随时清空。","en-US":"No internet at all: no network requests, no external scripts or styles. No free text either: online play only sends board coordinates and preset emotes, never chat, and keystrokes are never recorded. Only local win record and sound preference are stored."},sourceUrl:"https://github.com/wuzihan1599/wumao-duty",packFile:"packs/dual-jungle-chess@1.0.0.kcskill.json",packSha256:"3a530ac044caddb181c5bafb8d33ce46e424600f68eb7aa4c9cac28d493c326e",packBytes:131505}]},Qt={zh:{"nav.backHome":"返回主页","nav.skills":"技能广场","nav.coop":"联机技能","nav.guide":"技能投稿","nav.skins":"皮肤广场 ↗","nav.howto":"怎么安装","nav.themeLight":"浅色","nav.themeDark":"深色","hero.title":"开源技能广场","hero.sub":"在赵财猫值班里粘贴技能码即可安装：完全免费、离线沙箱运行、渲染你自己的桌面胖橘。","hero.totalDownloadsLabel":"技能累计下载","hero.mirrorLabel":"镜像源","hero.mirrorVal":"赵财猫值班 · GitHub","hero.verHint":"升级至 赵财猫值班 5.2.7+ 畅玩桌面互动与双猫联机","hero.verCta":"去更新 ↗","hero.repoBtn":"技能投稿（GitHub）→","banner.pill":"🚀 v5.2.7 能力全开放","banner.title":"本地技能全面放开 3D/2D 动作驱动、桌面透明叠加窗、自定义光标道具与实时交互权限","banner.desc":"输密码自动暂停计数 · 绝不记录按键内容 · 主源异常自动切换备用镜像","banner.guide":"✨ 去 AI 写一个新技能 →","banner.sandbox":"在线沙盒试跑 ↗","versionTip.badge":"🚀 v5.2.7 已升级 Skill API v3.1","versionTip.text":"全新开放 <strong>3D/2D 动作驱动（<code>pet.pose</code>）、桌面透明叠加窗（<code>stage-overlay</code>）、自定义光标道具（<code>pet.overlay</code>）与双猫联机共玩（<code>visit.coop</code>）</strong>，并完整保留关窗原生倒数、贴猫 Skill Dock、后台提醒与 200% 缩放；建议前往下载页或<strong>右键小猫检查更新</strong>至 v5.2.7+。","filter.all":"全部","cat.all":"全部技能","cat.stageV3":"🎮 桌面互动 (v3)","cat.productivity":"效率统计","cat.companion":"趣味陪伴","cat.games":"摸鱼小游戏","cat.lifestyle":"健康生活","coop.heroTitle":"联机技能广场","coop.heroSub":"装一个就能和好友或盲盒猫友同桌共玩——对方没装也能点邀请一键安全安装直入。自动同步双方真实 2D/3D 角色头像与手臂动作。","coop.statRelay":"盲盒定向匹配 · 对方未装一键代装直入","coop.verHint":"需 赵财猫值班 5.2.7+ 体验社区双猫联机与盲盒直匹","coop.heroSubmitBtn":"✨ 用 AI 写一个联机技能 →","coop.heroHowtoBtn":"怎么在盲盒里匹配？","coop.s1Title":"复制联机技能码","coop.s1Sub":"桌面右键「联机 → +导入」粘贴即可安装","coop.s2Title":"钉到盲盒或邀请好友","coop.s2Sub":"勾选「📌 显示在盲盒」或串门直接发邀请","coop.s3Title":"对方未装一键代装直入","coop.s3Sub":"对方点接受自动 SHA-256 校验安装，双方真猫共演","coop.listTitle":"已上架联机技能","coop.listPill":"支持盲盒匹配 · 陌生人防私聊","coop.emptyText":"没有找到匹配的联机技能，欢迎到「技能投稿」通过 GitHub 或GitHub 提交你的双猫联机玩法~","empty.text":"没有找到匹配的技能，欢迎到「技能投稿」通过 GitHub 提交你的技能~","guide.title":"任何桌宠技能，一句话让 AI 写完投稿。","guide.sub":"不用手动翻文档——复制指令发给 Cursor / Claude / Codex / DeepSeek / 豆包，AI 会按安全沙箱规范写好源码、跑通自检，并帮你在 GitHub 提 PR 或 Issue 完成投稿。","submit.tabStart":"三步投稿","submit.tabRules":"投稿规范","submit.st1Title":"选渠道复制指令","submit.st1Sub":"GitHub 仓库提 PR 或 Issue 均可","submit.st2Title":"发给任意 AI 开发","submit.st2Sub":"Cursor · Claude · Codex · DeepSeek · 豆包","submit.st3Title":"自检通过提 PR / Issue","submit.st3Sub":"合入后自动上架技能广场，署名显示你自己","submit.cardTitle":"复制给你的 AI","submit.compatTag":"Cursor · Claude · DeepSeek · 豆包等","submit.chCnb":"🐙 GitHub（提 PR）","submit.chGithub":"🐙 GitHub（提 Issue）","submit.tplLabel":"玩法模板","submit.tplAll":"📋 完整版（16 权限）","submit.tplCoop":"👥 双猫联机游戏","submit.tplStage":"✨ 桌面透明道具 / 动作玩法","submit.tplPanel":"🧩 效率统计 / 桌面面板","submit.promptBarLabel":"PROMPT · 粘贴给 AI 并补全末尾技能想法","submit.miniCopy":"复制","submit.miniCopied":"已复制 ✓","submit.linkCnbPr":"GitHub 提 PR ↗","submit.linkCnbIssue":"GitHub 提 Issue ↗","submit.linkGhPr":"GitHub 提 PR ↗","submit.linkApiV3":"API v3.1 完整文档 ↗","submit.linkSandbox":"在线沙盒试跑 ↗","submit.linkSample":"参考示例源码 ↗","submit.gotoRules":"投稿规范 →","submit.mainCopyBtn":"一键复制 AI 技能投稿指令","submit.mainCopiedBtn":"已复制 AI 投稿指令 ✓","submit.blurbCnb":"在本站 GitHub 仓库提 PR：AI 按规范生成 6 个静态文件并跑通校验，合并后自动上架技能广场。","submit.blurbGithub":"在本站 GitHub 仓库提 Issue：附上技能包与截图，维护者合入后同样自动上架。","submit.toastPromptCopied":"已复制 AI 技能投稿指令！粘贴给 Cursor / Claude / DeepSeek / 豆包并补全你的想法即可~","rules.redlineBadge":"一票否决","rules.structBadge":"格式与窗口","rules.permBadge":"API v3.1 · 16 项权限","rules.flowBadge":"3 层本地自测 · 4 步上架","rules.apiV3Link":"查看完整 API-V3.md 文档 ↗","rules.permGroupBase":"基础与 API v2 权限（10 项）","rules.permGroupV3":"API v3.1 桌面互动与双猫联机权限（6 项 · 需 v5.2.7+）","guide.c2Title":"1. 安全沙箱与隐私红线","guide.s1":"<strong>100% 开源可读</strong>：采用 MIT 等开源协议，禁止提交混淆、加密或压缩后的不可读代码，须包含清晰 <code>README.md</code> 隐私说明。","guide.s2":`<strong>严格零外网沙箱</strong>：运行于 <code>&lt;iframe sandbox="allow-scripts"&gt;</code>（无 <code>allow-same-origin</code>）及 <code>connect-src 'none'</code> CSP；自动拦截 <code>fetch</code> / <code>XMLHttpRequest</code> / <code>WebSocket</code> / <code>EventSource</code> / <code>sendBeacon</code> / 外链脚本样式。联机仅允许经宿主 <code>visit.coop</code> 安全中继（≤4 KB / ≤20 Hz，陌生人房拦截自由文本）。`,"guide.s3":"<strong>禁止高危 API</strong>：严禁使用 <code>eval</code>、<code>new Function</code>、<code>__TAURI__</code>、<code>document.cookie</code>、<code>localStorage</code> / <code>sessionStorage</code>；<code>icon.svg</code> 禁止包含 <code>&lt;script&gt;</code> 或 <code>on*</code> 内联事件。","guide.s4":"<strong>内容与合规底线</strong>：严禁记录按键内容、收集用户隐私、夹带广告推广、诱导打赏/付费或任何违规内容；密码框自动停发按键与轨道事件。","guide.c1Title":"2. 目录结构、3 种窗口模式与体积限制","rules.f1":"<strong>ID 与目录一致</strong>：目录 <code>skills/&lt;id&gt;/</code> 与 <code>manifest.id</code> 须完全一致，匹配 <code>^[a-z0-9][a-z0-9-]{2,48}$</code>。","rules.f2":"<strong>语义技能码唯一</strong>：<code>code</code> 须符合 <code>^KCS-[A-Z0-9-]{3,32}$</code>（如 <code>KCS-DUAL-GOMOKU</code>），不得与已有技能冲突。","rules.f3":'<strong>协议与体积上限</strong>：<code>schemaVersion: 1</code>、<code>apiVersion: 1 / 2 / 3</code>（v3 能力须配 <code>minClientVersion: "5.2.7"</code>）；单包上限 <strong>10 MB</strong>，本地隔离存储上限 <strong>512 KB</strong>，支持 <code>media-src data: blob:</code> 离线音效与同目录 <code>./*.js</code> / <code>./*.css</code> 内联。',"rules.f4":"<strong>3 种窗口模式（<code>window.mode</code>）</strong>：<code>panel</code>（标准面板，最低 <code>240×110</code>）、<code>interactive</code>（v3 置顶透明悬浮胶囊 + 宿主 <code>Esc 退出</code>）、<code>stage-overlay</code>（v3 透明桌面叠加窗，支持 <code>setOverlayBounds</code> 与 <code>setClickThrough</code> 鼠标穿透）。","rules.permTitle":"3. 白名单权限清单（16 项）与桥接 API","rules.permDesc":"仅可按需声明以下 16 项白名单权限（客户端详情页与安装确认将完整公示）；猫头顶气泡（KuroSkill.bubble）与贴猫挂件（KuroSkill.dock）免额外权限：","rules.p1":"<code>activity.daily_stats</code> — 脱敏每小时键鼠计数、实时手速/专注状态与打卡配置（<code>KuroSkill.activity.*</code>）","rules.p2":"<code>pet.snapshot</code> — 实拍用户当前 3D/2D 猫咪透明 PNG（<code>KuroSkill.pet.captureSnapshot()</code>）","rules.p3":"<code>pet.meta</code> — 当前猫咪名称、品种、渲染模式、语言及头像/猫爪图（<code>KuroSkill.pet.getMeta()</code>）","rules.p4":"<code>pet.memory</code> — 只读陪伴里程碑与成长档案（<code>KuroSkill.pet.getMemory()</code>）","rules.p5":"<code>storage.local</code> — 技能独立隔离存储，上限 <strong>512 KB</strong>（<code>KuroSkill.storage.get/set/remove/listKeys</code>）","rules.p6":"<code>image.export</code> — 复制或保存生成的 PNG 图片（<code>KuroSkill.image.copyPng/savePng</code>）","rules.p7":"<code>pet.reminder</code> — 宿主托管定时/间隔/久坐/发呆提醒（关窗照常运行，每技能最多 8 条，<code>KuroSkill.reminder.*</code>）","rules.p8":'<code>pet.react</code> <span class="perm-ver-tag">v2</span> — 14 种互动反应与 8 种内置轻音效（<code>KuroSkill.pet.react / playSfx</code>）',"rules.p9":'<code>system.status</code> <span class="perm-ver-tag">v2</span> — 脱敏系统状态：游戏/手柄/数位板、发呆秒数、电量与本地时间（<code>KuroSkill.system.getStatus()</code>）',"rules.p10":'<code>file.local</code> <span class="perm-ver-tag">v2</span> — 用户亲手选文件的纯文本导入/导出（<code>txt/md/json/csv</code> 等 ≤2 MB，<code>KuroSkill.file.*</code>）',"rules.p11":'<code>pet.stage</code> <span class="perm-ver-tag is-v3">v3</span> — 独占桌面舞台、查鼠标/窗口/屏幕坐标、平滑移动小猫与 <code>stage-overlay</code> 叠层边界/穿透控制（<code>Esc</code>/输密码秒退归位）',"rules.p12":'<code>pet.pose</code> <span class="perm-ver-tag is-v3">v3</span> — 驱动 2D + 3D（含社区皮肤）猫咪视线、朝向、10 种预设动作与连续程序化姿态（500ms 看门狗自动淡出）',"rules.p13":'<code>pet.overlay</code> <span class="perm-ver-tag is-v3">v3</span> — 透明安全层光标道具（5 款预设 <code>laser/feather/butterfly/yarn/fish</code> + <code>custom</code> PNG/WebP/SVG 与 Verlet 软绳/杆物理）与 8 种漫画特效，绝不隐藏系统光标',"rules.p14":'<code>pet.events</code> <span class="perm-ver-tag is-v3">v3</span> — 订阅脱敏敲键脉冲（仅左右手分区，零字符）、摸猫/喂零食事件与密码框隐私状态变化',"rules.p15":'<code>pet.rhythm</code> <span class="perm-ver-tag is-v3">v3.1</span> — 隐私安全 4K/6K 失焦轨道键位（<code>dfjk/arrows/sdfjkl</code>，仅发轨道编号 <code>0..3/0..5</code>，零字符、输密码自动停发，<code>KuroSkill.rhythm.*</code>）',"rules.p16":'<code>visit.coop</code> <span class="perm-ver-tag is-coop">联机</span> — 宿主串门通道双猫联机（20 Hz / 4 KB 中继、盲盒匹配、对方未装一键安全安装、对手姿态同步 <code>setPeerPose/playPeerMotion</code>、局内气泡 <code>sendBubble</code> 与好友申请 <code>requestFriend</code>）',"guide.c3Title":"4. 投稿自检流程与上架发布","rules.step1":"参考本站已有技能包的 manifest 与目录结构，严格对齐格式规范。","rules.step2":'<strong>三层免服务器本地调试工具链</strong>：① <code>npm run dev -- &lt;skill&gt;</code>（浏览器 Host/Guest 双开模拟器 + 虚拟桌面画布，或直达 <a href="./skills/dev/" target="_blank" rel="noopener">在线沙盒 ↗</a>）；② <code>赵财猫值班.exe --dev-skill &lt;dir&gt;</code>（客户端本地热重载 + 同进程「双开测试」回环）；③ 互加好友双方加载同名目录（自动分配 <code>dev:*</code> 前缀）跨机真实中继联调。',"rules.step3":'向 <strong>GitHub</strong>（<code>wuzihan1599/wumao-duty</code> PR / Issues）或 <strong>GitHub</strong>（<code>wuzihan1599/wumao-duty</code> PR / Issues）提交，附上功能简介、截图及权限说明；完整接口规范见 <a href="https://github.com/wuzihan1599/wumao-duty/blob/main/docs/API-V3.md" target="_blank" rel="noopener noreferrer">docs/API-V3.md ↗</a>。',"rules.step4":"维护者复审合入后自动生成 SHA-256 并上架本站技能广场，一键即可安装。","footer.note":"本站为赵财猫值班唯一官方站点 · 版权所有","support.pill":"☕ 请赵财猫值班喝奶茶","support.tag":"开源免费 · 自愿打赏","support.titleAccent":"小猫都会钓鱼、换装、咖啡拉花、打字统计…了，作者还没钓到晚饭","support.desc":"赵财猫值班完全免费。如果这只桌面胖橘陪你写代码、看店、剪视频时带来过好心情，可以微信扫一扫请我喝杯奶茶，帮胖橘续上更新动力！","support.bmcInline":"海外用户也可通过 Buy Me a Coffee 支持 ↗","support.qrCaption":"微信扫一扫赞赏","support.qrSub":"赵财猫值班的赞赏码","howto.title":"如何在赵财猫值班中安装技能","howto.s1":"确认桌面上的 <strong>赵财猫值班</strong> 已在运行（右键小猫 → 检查更新，保持最新版）。","howto.s2":"在技能广场或联机技能页点击「复制技能码」（例如 <code>KCS-DAILY-STATS</code> 或 <code>KCS-DUAL-GOMOKU</code>）。","howto.s3":"右键桌面小猫 → 切换到顶部 <strong>「互动」</strong>（或 <strong>「联机」</strong>）标签页 → 点击 <strong>「+ 添加技能」</strong>。","howto.s4":"粘贴技能码并点击安装，客户端自动校验 SHA-256 后立即启用！","howto.dlBtn":"下载最新版赵财猫值班 ↗","howto.okBtn":"我知道了",searchPh:"搜索技能名、作者或技能码 (KCS-)",coopSearchPh:"搜索联机技能名、作者或技能码 (KCS-)",badgeOfficial:"原创技能",badgeCommunity:"用户投稿",badgeOffline:"纯本地零联网",badgeFresh:"新上架",badgeCoop:"👥 联机",badgeCoopLive:"{n} 房热玩",coopHeroLiveRooms:"当前 {n} 房热玩中",badgeBlindbox:"🎲 盲盒直匹",badgeStageV3:"🎮 桌面互动",gomokuTags:["15路五子棋","真猫头像/手臂","盲盒直匹","一键代装"],sketchTags:["180词12选1","好友自由画","真猫爪握笔","3回合双模式"],billiardsTags:["完整黑八规则","悬停瞄准拉杆","实录撞球音","真猫爪握杆"],xiangqiTags:["9×10中国象棋","真猫爪落子","悔棋求和重开","单人AI陪练"],chessTags:["完整FIDE规则","5选3猫咪技能","Elo五段位","真猫爪落子"],pagePrev:"← 上一页",pageNext:"下一页 →",pageMeta:"第 {page} / {totalPages} 页 · 共 {total} 款技能",stageUserCatNote:"✨ 客户端生成时自动使用你正在养的猫",cafeScaleNote:"✨ 支持内置猫咪 & 3D 奶娃 · 任意尺寸适配",cafeScaleModalTitle:"支持角色与版本说明",cafeScaleModalNote:"支持全部内置猫咪与 3D 奶娃（2D 模式下点击会自动切入 3D 吧台；暂不支持纯 2D 大肥鱼及皮肤广场开放角色）。建议升级至 本客户端 v5.2.4+（前往下载页或右键小猫检查更新）：已彻底修复小尺寸桌宠放大拉花裁切、钓鱼防摸鱼模式点击无响应等问题，并新增 3D 奶娃咖啡师支持；如仍停留在 v5.2.3，请保持 100%+ 尺寸并关闭钓鱼防摸鱼模式。",copyBtn:"复制技能码",copiedBtn:"已复制 ✓",detailBtn:"详情 / 审计",sourceBtn:"源码 ↗",downloadsLabel:"下载",downloadsTip:"客户端安装 / 技能码复制次数",likeLabel:"喜欢",likeRateLimit:"操作太频繁，请稍后再试",likeFail:"点赞同步失败，请稍后重试",toastCopied:"已复制 {code}！打开 本客户端 v{ver}+ 右键「互动」→「+ 添加技能」粘贴下载",tags:["实拍你的专属猫咪","24h 效率曲线","个人历史榜","下班打卡 & 定时提醒","1080×1440 高清导出"],cafeTags:["3D 透明吧台","12 款挂机特调","5 款招牌拉花","放大亲手画拉花","右侧 3 杯点哪杯喝哪杯"],salaryTags:["按秒跳动工资","实拍你的猫咪","心愿单进度","午休 / 加班倍率","3 套主题配色"],waterTags:["实拍猫咪 + 水位杯","整杯 / 半杯 / 撤销","6 组随机催水文案","深夜自动静音","1080×1350 海报导出"],countdownTags:["三态秒级倒数","工作日进度条","24h 活跃柱状图","提前 30 分钟收工","到点小猫提醒"],badgeTags:["五档 32 枚徽章","90 天打卡日历","贴猫 Dock 进度","银金传说气泡","1080×1440 海报"],tomatoTags:["关窗原生倒数","自动 5m 休息","桌宠动作 + 音效","发光进度条","720×900 战绩图"],slackTags:["下班秒级倒数","日薪按秒精确到分","0–100 摸鱼指数","到点收工轻提醒","摸鱼战报 PNG"],hydrate20Tags:["20 种矢量饮品图标","喝水 + 久坐双提醒","按体重估算目标","深浅色 + 6 款强调色","1080×1440 分享图"],pinballTags:["伴随 / 手动双模式","4 套星轨盘面","8 件肉鸽遗物","实拍猫咪星环进化","960×640 战绩卡"],travelTags:["31 省会明信片","打字加速回家","24 节气彩蛋","老朋友成长线","关窗原生倒数"],vitalsTags:["饱食 / 心情 / 精力","喂小鱼干 & 摸头","24h 三色状态曲线","停手自动回血","720×900 状态卡"],modalPerms:"声明的最小权限清单",modalSha:"包体 SHA-256 完整性指纹（客户端强校验）",modalMirrors:"多源容灾下载链路",modalPrivacy:"隐私与离线说明",permDesc:{"activity.daily_stats":"读取本地脱敏的每小时按键/点击数字总数与实时手速/专注时长（不含按键内容、输密码自动暂停）","pet.snapshot":"抓取当前桌面猫咪（含捏脸、饰品与键盘）的透明 PNG 图像","pet.meta":"读取当前猫咪名称、品种、渲染模式、语言与头像/猫爪图","pet.memory":"只读获取陪伴天数、连续活跃与里程碑快照","pet.react":"触发桌面 2D/3D 猫咪互动动作（欢呼/眨眼/伸懒腰等）与内置提示音（遵守静音与隐私避让）","pet.stage":"（API v3）申请独占桌面舞台、读取鼠标/窗口/屏幕坐标、平滑移动桌宠及控制 stage-overlay 透明叠层（按 Esc 或输密码秒退归位）","pet.pose":"（API v3）连续驱动 2D/3D 及皮肤广场任意角色的眼神、朝向、10 种预设动作与程序化姿态（500ms 无心跳自动归零）","pet.overlay":"（API v3）在宿主透明安全层投射光标道具（5 款预设 + 自定义 PNG/WebP/SVG 与软绳/杆物理）与 8 种漫画特效（绝不隐藏系统光标）","pet.events":"（API v3）订阅脱敏敲键节奏脉冲（仅左右手分区，绝不含字符）、摸猫/喂零食与密码隐私状态变化","pet.rhythm":"（API v3.1）监听隐私安全的 4K/6K 失焦轨道键位（仅发轨道编号 0..3/0..5，绝不泄露字符，输密码自动停发）","visit.coop":"（API v3）通过宿主安全中继与串门好友或盲盒猫友双人联机互动（≤4 KB/20 Hz，陌生人房禁用自由文本，支持对方一键安装加入）","storage.local":"保存本技能独立的进度与偏好设置（隔离存储，上限 512 KB）","image.export":"将生成的战绩海报或明信片复制到剪贴板或保存为本地 PNG","pet.reminder":"宿主托管后台定时/专注/空闲提醒或到点轻提醒（每技能最多 8 条，关窗照常运行）","system.status":"读取脱敏系统状态（是否打游戏、电量/充电状态、发呆秒数与本地时分）","file.local":"通过系统原生文件框由用户亲选导入或导出纯文本文件（≤ 2 MB，不暴露路径）"}},en:{"nav.backHome":"Home","nav.skills":"Skills Plaza","nav.coop":"Co-op Skills","nav.guide":"Submit Skill","nav.skins":"Skin Plaza ↗","nav.howto":"How to Install","nav.themeLight":"Light","nav.themeDark":"Dark","hero.title":"Open Skills Plaza","hero.sub":"Copy a skill code and paste it in Zhaocaimao Duty under Interact → + Add Skill. Free, offline sandboxed, renders your own desktop cat.","hero.totalDownloadsLabel":"Total Skill Downloads","hero.mirrorLabel":"Mirror","hero.mirrorVal":"Zhaocaimao Duty · GitHub","hero.verHint":"Update to 本客户端 v5.2.7+ for Stage v3 & Co-op","hero.verCta":"Update ↗","hero.repoBtn":"Submit Skill (GitHub) →","banner.pill":"🚀 v5.2.7 Open API","banner.title":"Local Skills Now Unlock 3D/2D Pose Control, Desktop Transparent Overlays & Custom Props","banner.desc":"Auto-pauses on passwords · Zero keylogging · Automatic fallback to a backup mirror","banner.guide":"✨ Build a Skill with AI →","banner.sandbox":"Online Sandbox ↗","versionTip.badge":"🚀 Skill API v3.1 in v5.2.7","versionTip.text":"Unlocks <strong>3D/2D pose control (<code>pet.pose</code>), transparent desktop overlays (<code>stage-overlay</code>), custom cursor props (<code>pet.overlay</code>) & 2-cat co-op multiplayer (<code>visit.coop</code>)</strong> alongside window-closed native Dock countdowns, background reminders & 200% scaling. Update via download page or <strong>right-click cat → Check Update</strong>.","filter.all":"All","cat.all":"All Skills","cat.stageV3":"🎮 Desktop Stage (v3)","cat.productivity":"Productivity","cat.companion":"Companion","cat.games":"Mini Games","cat.lifestyle":"Lifestyle","coop.heroTitle":"Co-op Skills Plaza","coop.heroSub":"Install one co-op skill to play with friends or blindbox matches—even if your friend has not installed it, clicking Accept installs & joins in one click with real 2D/3D pet portraits & arms.","coop.statRelay":"Blindbox Match · 1-Click Peer Install","coop.verHint":"Requires 本客户端 v5.2.7+ for Community Co-op & Blindbox Match","coop.heroSubmitBtn":"✨ Build a Co-op Skill with AI →","coop.heroHowtoBtn":"How does Blindbox match work?","coop.s1Title":"Copy Co-op Code","coop.s1Sub":"Right-click cat → Visit → + Import to install","coop.s2Title":"Pin to Blindbox or Invite","coop.s2Sub":"Toggle Pin to Blindbox or invite your visiting friend","coop.s3Title":"1-Click Peer Install & Play","coop.s3Sub":"Peer accepts → auto SHA-256 install → live dual-cat play","coop.listTitle":"Published Co-op Skills","coop.listPill":"Blindbox Ready · Stranger Safe","coop.emptyText":"No matching co-op skills found. Submit your 2-cat co-op skill via GitHub or GitHub!","empty.text":"No matching skills found. Submit your skill via GitHub!","guide.title":"Build & submit any pet skill in one prompt.","guide.sub":"No manual boilerplate—paste this prompt into Cursor, Claude, Codex, DeepSeek, or Doubao. Your AI builds a sandboxed offline skill, passes the security audit, and opens a PR/Issue on GitHub.","submit.tabStart":"3-Step Submit","submit.tabRules":"Guidelines","submit.st1Title":"Pick Channel & Copy Prompt","submit.st1Sub":"PR or Issue on GitHub","submit.st2Title":"Send to Your AI","submit.st2Sub":"Cursor · Claude · Codex · DeepSeek","submit.st3Title":"Audit & Submit PR / Issue","submit.st3Sub":"Goes live on the plaza under your own name","submit.cardTitle":"Copy to Your AI","submit.compatTag":"Cursor · Claude · Codex · DeepSeek","submit.chCnb":"🐙 GitHub (PR)","submit.chGithub":"🐙 GitHub (Issue)","submit.tplLabel":"Template","submit.tplAll":"📋 Full Spec (16 Perms)","submit.tplCoop":"👥 2-Cat Co-op Game","submit.tplStage":"✨ Desktop Overlay / Pet Pose","submit.tplPanel":"🧩 Productivity / Desktop Panel","submit.promptBarLabel":"PROMPT · Paste to AI & fill in your skill idea at the bottom","submit.miniCopy":"Copy","submit.miniCopied":"Copied ✓","submit.linkCnbPr":"GitHub PR ↗","submit.linkCnbIssue":"GitHub Issue ↗","submit.linkGhPr":"GitHub PR ↗","submit.linkApiV3":"API v3.1 Docs ↗","submit.linkSandbox":"Online Sandbox ↗","submit.linkSample":"Sample Skill ↗","submit.gotoRules":"Guidelines →","submit.mainCopyBtn":"Copy AI Skill Submission Prompt","submit.mainCopiedBtn":"Prompt Copied ✓","submit.blurbCnb":"Open a PR on our GitHub repo: AI builds the 6 static files, passes local audit, and it goes live here after merge.","submit.blurbGithub":"Open an Issue on our GitHub repo with the pack and screenshots; it goes live here after review.","submit.toastPromptCopied":"Copied AI skill prompt! Paste it into Cursor / Claude / DeepSeek and describe your idea.","rules.redlineBadge":"Strict Redline","rules.structBadge":"Format & Modes","rules.permBadge":"API v3.1 · 16 Permissions","rules.flowBadge":"3-Tier Debug · 4-Step Publish","rules.apiV3Link":"Read Full API-V3.md Docs ↗","rules.permGroupBase":"Base & API v2 Permissions (10)","rules.permGroupV3":"API v3.1 Desktop Stage & Co-op Permissions (6 · v5.2.7+)","guide.c2Title":"1. Security Sandbox & Privacy Redlines","guide.s1":"<strong>100% Open & Readable Source</strong>: Use an open-source license such as MIT. Obfuscated, encrypted, or minified unreadable code is rejected; include a clear privacy note in <code>README.md</code>.","guide.s2":`<strong>Zero-Network Sandbox</strong>: Runs inside <code>&lt;iframe sandbox="allow-scripts"&gt;</code> (no <code>allow-same-origin</code>) with <code>connect-src 'none'</code> CSP. Blocks <code>fetch</code>, <code>XMLHttpRequest</code>, <code>WebSocket</code>, <code>EventSource</code>, <code>sendBeacon</code>, and external links. Co-op routes strictly through the host <code>visit.coop</code> relay (≤4 KB / ≤20 Hz, stranger free-text blocked).`,"guide.s3":"<strong>No Dangerous APIs</strong>: Blocks <code>eval</code>, <code>new Function</code>, <code>__TAURI__</code>, <code>document.cookie</code>, and <code>localStorage</code> / <code>sessionStorage</code>. <code>icon.svg</code> must contain no <code>&lt;script&gt;</code> or <code>on*</code> handlers.","guide.s4":"<strong>Content & Privacy Baseline</strong>: Never log key contents, harvest user data, embed ads, solicit payments/donations, or include abusive content; key and lane events pause automatically in password fields.","guide.c1Title":"2. Layout, 3 Window Modes & Size Limits","rules.f1":"<strong>ID Matches Folder</strong>: <code>skills/&lt;id&gt;/</code> must match <code>manifest.id</code> and satisfy <code>^[a-z0-9][a-z0-9-]{2,48}$</code>.","rules.f2":"<strong>Unique Semantic Code</strong>: <code>code</code> must match <code>^KCS-[A-Z0-9-]{3,32}$</code> (e.g. <code>KCS-DUAL-GOMOKU</code>) with no collisions.","rules.f3":'<strong>Schema & Caps</strong>: <code>schemaVersion: 1</code>, <code>apiVersion: 1 / 2 / 3</code> (v3 features require <code>minClientVersion: "5.2.7"</code>); max bundle <strong>10 MB</strong>, isolated storage <strong>512 KB</strong>, supports <code>media-src data: blob:</code> offline audio & local <code>./*.js</code> / <code>./*.css</code> inlining.',"rules.f4":"<strong>3 Window Modes (<code>window.mode</code>)</strong>: <code>panel</code> (standard card, min <code>240×110</code>), <code>interactive</code> (v3 floating top-most capsule with host <code>Esc</code> exit), and <code>stage-overlay</code> (v3 transparent desktop overlay with <code>setOverlayBounds</code> & <code>setClickThrough</code>).","rules.permTitle":"3. Whitelisted Permissions (16) & Bridge API","rules.permDesc":"Declare only the permissions you need from the 16 whitelisted entries below (shown transparently before install); overhead bubbles (KuroSkill.bubble) & pet-side dock widgets (KuroSkill.dock) need no extra permission:","rules.p1":"<code>activity.daily_stats</code> — Anonymized hourly key/click totals, live CPM/focus state & clock-out config (<code>KuroSkill.activity.*</code>)","rules.p2":"<code>pet.snapshot</code> — Transparent PNG capture of the user's active 3D/2D cat (<code>KuroSkill.pet.captureSnapshot()</code>)","rules.p3":"<code>pet.meta</code> — Active cat name, breed, render mode, locale & avatar/paw sprites (<code>KuroSkill.pet.getMeta()</code>)","rules.p4":"<code>pet.memory</code> — Read-only companionship milestones & growth memory (<code>KuroSkill.pet.getMemory()</code>)","rules.p5":"<code>storage.local</code> — Isolated per-skill storage up to <strong>512 KB</strong> (<code>KuroSkill.storage.get/set/remove/listKeys</code>)","rules.p6":"<code>image.export</code> — Copy or save exported PNG posters locally (<code>KuroSkill.image.copyPng/savePng</code>)","rules.p7":"<code>pet.reminder</code> — Host-managed interval/daily/focus/idle reminders (up to 8 per skill, runs when closed, <code>KuroSkill.reminder.*</code>)","rules.p8":'<code>pet.react</code> <span class="perm-ver-tag">v2</span> — 14 cat reactions & 8 built-in SFX with rate limits (<code>KuroSkill.pet.react / playSfx</code>)',"rules.p9":'<code>system.status</code> <span class="perm-ver-tag">v2</span> — Anonymized status: gaming/gamepad/tablet, idle secs, battery & local clock (<code>KuroSkill.system.getStatus()</code>)',"rules.p10":'<code>file.local</code> <span class="perm-ver-tag">v2</span> — User-picked plain-text import/export (<code>txt/md/json/csv</code> etc. ≤2 MB, no full paths, <code>KuroSkill.file.*</code>)',"rules.p11":'<code>pet.stage</code> <span class="perm-ver-tag is-v3">v3</span> — Exclusive desktop stage, cursor/window/screen coords, smooth pet movement & <code>stage-overlay</code> bounds/click-through (<code>Esc</code>/password auto-restores)',"rules.p12":'<code>pet.pose</code> <span class="perm-ver-tag is-v3">v3</span> — Drive 2D + 3D (including community skins) gaze, facing, 10 motion presets & procedural pose channels (500ms watchdog decay)',"rules.p13":'<code>pet.overlay</code> <span class="perm-ver-tag is-v3">v3</span> — Safe transparent cursor props (5 presets <code>laser/feather/butterfly/yarn/fish</code> + <code>custom</code> PNG/WebP/SVG & Verlet rope/rod physics) + 8 comic VFX; never hides system cursor',"rules.p14":'<code>pet.events</code> <span class="perm-ver-tag is-v3">v3</span> — Subscribe to privacy-safe key rhythm pulses (L/R zones only, zero chars), pet/treat interactions & password privacy changes',"rules.p15":'<code>pet.rhythm</code> <span class="perm-ver-tag is-v3">v3.1</span> — Privacy-safe 4K/6K unfocused lane inputs (<code>dfjk/arrows/sdfjkl</code> emitting lane indices <code>0..3/0..5</code> only, auto-pauses on passwords, <code>KuroSkill.rhythm.*</code>)',"rules.p16":'<code>visit.coop</code> <span class="perm-ver-tag is-coop">Co-op</span> — 2-cat multiplayer via host visit relay (20 Hz / 4 KB, blindbox matching, 1-click peer install, <code>setPeerPose/playPeerMotion</code>, in-game bubbles <code>sendBubble</code> & <code>requestFriend</code>)',"guide.c3Title":"4. Self-check & publishing","rules.step1":"Follow the manifest format and folder structure of existing skills on this plaza.","rules.step2":'<strong>3-Tier Zero-Server Local Debug Toolchain</strong>: (1) <code>npm run dev -- &lt;skill&gt;</code> browser Host/Guest dual-window & virtual desktop simulator (or <a href="./skills/dev/" target="_blank" rel="noopener">Online Sandbox ↗</a>); (2) <code>赵财猫值班.exe --dev-skill &lt;dir&gt;</code> live sideload + in-app dual loopback test; (3) cross-PC friend testing via mutual friend room (auto <code>dev:*</code> relay prefix).',"rules.step3":'Submit a PR or Issue on <strong>GitHub</strong> or <strong>GitHub</strong> with a short description, screenshots, and permission reasons; see full spec at <a href="https://github.com/wuzihan1599/wumao-duty/blob/main/docs/API-V3.md" target="_blank" rel="noopener noreferrer">docs/API-V3.md ↗</a>.',"rules.step4":"Once merged, SHA-256 hashes are generated and the skill goes live on this plaza for 1-click install.","footer.note":"Official site of Zhaocaimao Duty only","support.pill":"☕ SUPPORT ZHAOCAIMAO","support.tag":"Free & Open Source · Optional Tip","support.titleAccent":"Your cat can already go fishing, dress up, pour latte art, track typing stats… and the author still hasn't caught dinner","support.desc":"Zhaocaimao Duty is free. If this little orange cat brightened your coding, working, or streaming day, buying me a coffee helps fuel new features and late-night updates!","support.bmcInline":"Support on Buy Me a Coffee ↗","support.qrCaption":"Scan with WeChat to tip","support.qrSub":"Zhaocaimao Duty reward code","howto.title":"How to Install Skills in Zhaocaimao Duty","howto.s1":"Make sure <strong>Zhaocaimao Duty</strong> is running (right-click the cat → Check Update to stay current).","howto.s2":'Click "Copy Code" on any skill card here (e.g. <code>KCS-DAILY-STATS</code> or <code>KCS-DUAL-GOMOKU</code>).',"howto.s3":"Right-click your desktop cat → open the <strong>Interact</strong> (or <strong>Visit / Co-op</strong>) tab → click <strong>+ Add Skill</strong>.","howto.s4":"Paste the skill code and click Install. The client verifies SHA-256 and enables it right away!","howto.dlBtn":"Download latest Zhaocaimao Duty ↗","howto.okBtn":"Got it",searchPh:"Search skill name, author, or code (KCS-)",coopSearchPh:"Search co-op skill name, author, or code (KCS-)",badgeOfficial:"Original",badgeCommunity:"Community",badgeOffline:"100% Offline",badgeFresh:"NEW",badgeCoop:"👥 Co-op",badgeCoopLive:"{n} live",coopHeroLiveRooms:"{n} rooms live now",badgeBlindbox:"🎲 Blindbox",badgeStageV3:"🎮 Stage v3",gomokuTags:["15x15 Gomoku","Real Pet Portraits/Arms","Blindbox Match","1-Click Install"],sketchTags:["180-Word 12-Choice","Friend Free-Draw","Real Paw Pencil","3-Round Co-op"],billiardsTags:["Full 8-Ball Rules","Hover Aim & Pull","Real Pool SFX","Real Paw Cue"],xiangqiTags:["9×10 Xiangqi","Real Paw Moves","Undo & Draw","Solo AI"],chessTags:["Full FIDE Rules","Cat Skills Mode","Elo 5 Ranks","Real Paw Drops"],pagePrev:"← Prev",pageNext:"Next →",pageMeta:"Page {page} / {totalPages} · {total} skills",stageUserCatNote:"✨ Uses your own active desktop cat in app",cafeScaleNote:"✨ Built-in Cats & 3D Naiwa · Fits any scale",cafeScaleModalTitle:"Supported Characters & Version Notes",cafeScaleModalNote:"Supports all built-in Cats and 3D Naiwa (automatically switches into the 3D café counter when launched from 2D mode; 2D-only BigFish and open skin characters are not supported yet). Update to 本客户端 v5.2.4+ (via the download page or right-click cat → Check Update) for full small-scale latte studio support, 3D Naiwa Barista, and the Focus Fishing click fix (v5.2.3 users need 100%+ scale and Casual fishing mode).",copyBtn:"Copy Code",copiedBtn:"Copied ✓",detailBtn:"Details / Audit",sourceBtn:"Source ↗",downloadsLabel:"Downloads",downloadsTip:"Client installs & code copies",likeLabel:"Like",likeRateLimit:"Too fast, please try again in a moment",likeFail:"Could not save like right now, please retry",toastCopied:"Copied {code}! Open 本客户端 v{ver}+ → Interact → + Add Skill to install",tags:["Your own active cat","24h efficiency curve","Local personal rank","Clock-out timer","1080×1440 HD export"],cafeTags:["3D Transparent Counter","12 Idle Brews","5 Latte Arts","Zoomed Hand-Draw Studio","3 Click-to-Sip Cups"],salaryTags:["Per-Second Pay Ticker","Live Active Cat","Wishlist Milestones","Lunch & Overtime Rules","3 Built-in Themes"],waterTags:["Live Cat + Water Cup","Full / Half / Undo","6 Random Nag Groups","Night Auto-Mute","1080×1350 Poster"],countdownTags:["3-State Live Timer","Workday Progress Bar","24h Activity Bars","Leave 30m Early","Clock-Out Cat Alert"],badgeTags:["32 Tiered Badges","90-Day Calendar","Dock Progress Bar","Tiered Unlock Bubbles","1080×1440 Poster"],tomatoTags:["Live Closed Countdown","Auto 5m Break Loop","Cat React + Chimes","Dock Progress Bar","720×900 PNG Card"],slackTags:["Off-Work Countdown","Per-Second Daily Pay","0–100 Slack Index","Clock-Out Alert","Slack Report PNG"],hydrate20Tags:["20 Drink Icons","Water + Stand Timers","Weight-Based Goal","Dark/Light + 6 Accents","1080×1440 Share Card"],pinballTags:["Companion & Manual","4 Starlight Boards","8 Upgrade Relics","Pet Halo & Palette","960×640 Trophy PNG"],travelTags:["31 Capital Postcards","Typing Boost Home","24 Solar Terms","Old Pal Companions","Live Dock Countdown"],vitalsTags:["Hunger / Mood / Energy","Feed Treats & Pet","24h Tri-Color Curve","Rest Recovery","720×900 Status Card"],modalPerms:"Declared Minimal Permissions",modalSha:"Package SHA-256 Fingerprint (Enforced by Client)",modalMirrors:"Failover Download Mirrors",modalPrivacy:"Privacy & Offline Guarantee",permDesc:{"activity.daily_stats":"Read locally aggregated hourly key/click totals & live CPM/focus streak (zero keylogging, pauses on passwords)","pet.snapshot":"Capture a transparent PNG of your active desktop cat, accessories, and keyboard","pet.meta":"Read active cat name, breed, render mode, UI locale & avatar/paw sprites","pet.memory":"Read companion days, streak, and milestone snapshots (read-only)","pet.react":"Trigger synced 2D/3D desktop cat animations and built-in chimes (respects mute & privacy mode)","pet.stage":"(API v3) Claim exclusive desktop stage, read cursor/monitor bounds, smoothly move pet & control stage-overlay bounds/click-through (Esc/password auto-restores)","pet.pose":"(API v3) Drive gaze, facing, 10 motion presets & procedural pose channels on all 2D/3D & community skins (500ms watchdog)","pet.overlay":"(API v3) Project hosted cursor props (5 presets + custom PNG/WebP/SVG with Verlet rope/rod physics) & 8 comic VFX without hiding OS cursors","pet.events":"(API v3) Subscribe to redacted typing pulses (hand/zone only, zero keylogging), pet interactions & privacy status","pet.rhythm":"(API v3.1) Listen to privacy-safe 4K/6K unfocused lane inputs (lane indices 0..3/0..5 only, zero chars, auto-pauses on passwords)","visit.coop":"(API v3) Play real-time 2-player co-op over the host Visit relay (<=4 KB/20 Hz, stranger free-text guard, blindbox match & 1-click peer install)","storage.local":"Store isolated skill progress & preferences (max 512 KB)","image.export":"Copy or save generated PNG posters or postcards locally","pet.reminder":"Host-managed background reminders (interval, daily, focus streak, idle, up to 8 per skill, runs even when closed)","system.status":"Read desensitized system status (gaming flag, battery/charging, idle seconds, local clock)","file.local":"User-initiated native file picker to import/export plain text (≤ 2 MB, never exposes disk paths)"}}};let k=(()=>{var e;const t=(e=new URLSearchParams(window.location.search).get("lang"))==null?void 0:e.trim().toLowerCase();return t==="zh"||t==="zh-cn"||t==="zh-tw"?"zh":t?"en":navigator.language.toLowerCase().startsWith("zh")?"zh":"en"})(),ce=Jt,lt="",ct="",ie="all",he="featured",P=1,H={cols:6,slots:24},Ge=!1,$e=0,ne="cnb",U="all",ve="skills",W=null,Ae=null;const He="zhaocaimao_plaza_voter_id_v1",dt="zhaocaimao_plaza_liked_skills_v1";function eo(){var t;try{const e=((t=window.localStorage.getItem(He))==null?void 0:t.trim())||"";if(/^[a-zA-Z0-9_-]{8,64}$/.test(e))return e;const o=new Uint8Array(12);if(typeof crypto!="undefined"&&typeof crypto.getRandomValues=="function")crypto.getRandomValues(o);else for(let a=0;a<o.length;a++)o[a]=Math.floor(Math.random()*256);const s=`v_${Array.from(o,a=>a.toString(16).padStart(2,"0")).join("")}`;return window.localStorage.setItem(He,s),s}catch{return`v_${Date.now().toString(36)}${Math.random().toString(36).slice(2,10)}`}}function to(){const t=new Set;try{const e=window.localStorage.getItem(dt);if(!e)return t;const o=JSON.parse(e);if(Array.isArray(o))for(const s of o)typeof s=="string"&&s.trim()&&t.add(s.trim())}catch{}return t}function oe(){try{window.localStorage.setItem(dt,JSON.stringify([...$]))}catch{}}const ke=eo(),$=to(),j=new Map,de=new Map,Q=new Set,pt=6e3,We=[12e3,2e4,3e4],oo=1800;let re=!1,le=null,xe=!1,Z=0,ut=0,De=!1,be=null;const je=new WeakMap;function y(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function mt(){return`<svg class="heart-svg" viewBox="0 0 24 24" aria-hidden="true">
    <path class="heart-path" d="M12 20.4c-.35 0-.7-.12-.98-.36C7.1 16.65 3.5 13.45 3.5 9.3 3.5 6.45 5.72 4.3 8.5 4.3c1.6 0 3.08.76 3.5 1.98.42-1.22 1.9-1.98 3.5-1.98 2.78 0 5 2.15 5 5 0 4.15-3.6 7.35-7.52 10.74-.28.24-.63.36-.98.36z"/>
  </svg>`}function so(t){t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop");const e=t.classList.contains("card-stage-like-btn"),o=e?[-172,-148,-124,-100,-76,-138]:[-150,-110,-70,-30,25,155];for(let s=0;s<o.length;s++){const a=o[s]*Math.PI/180,i=(e?24:20)+s%3*6,n=document.createElement("span");n.className="like-spark",n.style.setProperty("--dx",`${(Math.cos(a)*i).toFixed(1)}px`),n.style.setProperty("--dy",`${(Math.sin(a)*i).toFixed(1)}px`),t.appendChild(n),window.setTimeout(()=>n.remove(),500)}}function z(t){return Math.max(0,j.get(t)||0)}function E(t){return Math.max(0,de.get(t)||0)}function Ee(t,e,o){if(!t||e<=0)return;const s=document.createElement("span");s.className=`stat-delta-float stat-delta-${o}`,s.textContent=`+${e}`,s.setAttribute("aria-hidden","true"),t.appendChild(s),window.setTimeout(()=>s.remove(),950)}function J(t,e,o=0){const s=$.has(t),a=z(t).toLocaleString();document.querySelectorAll(`[data-skill-like="${t}"]`).forEach(i=>{i.classList.toggle("liked",s),i.setAttribute("aria-pressed",String(s));const n=i.querySelector("[data-like-num]");n&&(n.textContent=a,o>0&&(n.classList.remove("stat-bump"),n.offsetWidth,n.classList.add("stat-bump"))),s&&i===e?so(i):o>0&&(i.classList.remove("live-like-pulse"),i.offsetWidth,i.classList.add("live-like-pulse"),Ee(i,o,"like"))})}function Me(t,e=!1,o=0){const a=E(t).toLocaleString(),i=A().downloadsLabel;document.querySelectorAll(`[data-skill-dl="${t}"]`).forEach(n=>{n.textContent=`${i} ${a}`,e&&(n.classList.remove("stat-bump"),n.offsetWidth,n.classList.add("stat-bump"),o>0&&Ee(n.parentElement,o,"dl"))}),document.querySelectorAll(`[data-skill-dl-num="${t}"]`).forEach(n=>{n.textContent=a,e&&(n.classList.remove("stat-bump"),n.offsetWidth,n.classList.add("stat-bump"),o>0&&Ee(n.parentElement,o,"dl"))})}function gt(){let t=0;for(const e of de.values())Number.isFinite(e)&&e>0&&(t+=Math.floor(e));return t}function ht(t,e=!0){if(!Number.isFinite(t)||t<0)return;const o=Math.floor(t),s=be,a=s!==null&&o>s?o-s:0,i=o.toLocaleString();document.querySelectorAll("[data-skills-total-downloads]").forEach(n=>{n.textContent=i}),e&&a>0&&document.querySelectorAll("[data-skills-dl-pill]").forEach(n=>{n.classList.remove("plaza-dl-bumped"),n.offsetWidth,n.classList.add("plaza-dl-bumped"),n.querySelectorAll(".plaza-delta-bubble").forEach(c=>c.remove());const r=je.get(n);r&&window.clearTimeout(r);const l=document.createElement("span");l.className="plaza-delta-bubble",l.textContent=`+${a.toLocaleString()}`,n.appendChild(l);const v=window.setTimeout(()=>{l.remove(),n.classList.remove("plaza-dl-bumped")},2250);je.set(n,v)}),be=o}const Ne=new Map;let Ke=0;function vt(t){return Ne.get(t.toLowerCase())||0}function ft(t){return A().badgeCoopLive.replace("{n}",t.toLocaleString())}function ze(){const t=document.getElementById("coop-hero-live-rooms");t&&(Ke>0?(t.hidden=!1,t.innerHTML=`<i class="live-room-dot" aria-hidden="true"></i><span>${y(A().coopHeroLiveRooms.replace("{n}",Ke.toLocaleString()))}</span>`):t.hidden=!0),document.querySelectorAll("[data-coop-live-rooms]").forEach(e=>{const o=(e.dataset.coopLiveRooms||"").trim().toLowerCase(),s=o?vt(o):0;s>0?(e.hidden=!1,e.innerHTML=`<i class="live-room-dot" aria-hidden="true"></i><span>${y(ft(s))}</span>`):e.hidden=!0})}async function ao(){const t=typeof AbortController!="undefined"?new AbortController:null,e=t?window.setTimeout(()=>t.abort(),6e3):0;try{const o=await fetch("/api/v1/skills/live-rooms",{cache:"default",signal:t==null?void 0:t.signal});if(!o.ok)return;const s=await o.json().catch(()=>null);if(!(s!=null&&s.ok))return;Ne.clear();let a=0;if(s.by_id&&typeof s.by_id=="object")for(const[i,n]of Object.entries(s.by_id)){const r=Math.max(0,Math.floor(Number(n)||0));i&&r>0&&(Ne.set(i.toLowerCase(),r),a+=r)}Ke=Number.isFinite(Number(s.total_coop_rooms))?Math.max(a,Math.floor(Number(s.total_coop_rooms))):a,ze()}catch{}finally{e&&window.clearTimeout(e)}}function io(){for(const t of ce.skills)J(t.id),Me(t.id,!1);ze()}function we(){le!==null&&(window.clearTimeout(le),le=null)}function no(){if(Z<=0)return pt;const t=Math.min(Z-1,We.length-1);return We[t]}function yt(t){if(we(),!De||document.hidden)return;const e=Math.max(1e3,t!=null?t:no());le=window.setTimeout(()=>{le=null,fe(!1)},e)}async function fe(t=!1){if(!t&&document.hidden){we();return}if(xe)return;xe=!0,we(),ao();const e=new AbortController,o=window.setTimeout(()=>e.abort(),7e3);try{const s=await fetch(`/api/v1/skills/stats?voterId=${encodeURIComponent(ke)}`,{credentials:"same-origin",cache:"no-store",headers:{"X-Voter-Id":ke},signal:e.signal});if(!s.ok){Z+=1;return}const a=await s.json().catch(()=>null);if(!(a!=null&&a.ok)){Z+=1;return}Z=0,ut=Date.now();const i=re,n=[],r=[];if(a.downloads&&typeof a.downloads=="object")for(const[p,h]of Object.entries(a.downloads)){const u=Number(h);if(!Number.isFinite(u)||u<0)continue;const d=de.get(p);if(d!==u){de.set(p,u);const m=i&&d!==void 0&&u>d?u-d:0;n.push({id:p,delta:m})}}const l=new Set;if(Array.isArray(a.liked)){const p=new Set;for(const u of a.liked)typeof u=="string"&&u.trim()&&p.add(u.trim());let h=!1;for(const u of[...$])Q.has(u)||p.has(u)||($.delete(u),l.add(u),h=!0);for(const u of p)Q.has(u)||$.has(u)||($.add(u),l.add(u),h=!0);h&&oe()}if(a.likes&&typeof a.likes=="object")for(const[p,h]of Object.entries(a.likes)){if(Q.has(p))continue;const u=Number(h);if(!Number.isFinite(u)||u<0)continue;const d=j.get(p);if(d!==u||l.has(p)){j.set(p,u);const m=i&&d!==void 0&&u>d?u-d:0;r.push({id:p,delta:m}),l.delete(p)}}for(const p of l)r.push({id:p,delta:0});const v=Number(a.totalDownloads),c=Number.isFinite(v)&&v>=0?v:gt();if(ht(c,i),!re)re=!0,M(),io();else{for(const p of n)Me(p.id,p.delta>0,p.delta);for(const p of r)J(p.id,null,p.delta)}}catch(s){(s==null?void 0:s.name)!=="AbortError"&&(Z+=1)}finally{window.clearTimeout(o),xe=!1,yt()}}function ro(){if(De)return;De=!0;const t=()=>{if(document.hidden){we();return}const e=Date.now()-ut;e>=oo?fe(!1):yt(Math.max(1200,pt-e))};document.addEventListener("visibilitychange",t),window.addEventListener("focus",t),window.addEventListener("online",()=>{Z=0,document.hidden||fe(!1)}),fe(!0)}async function kt(t,e){if(Q.has(t.id))return;Q.add(t.id);const o=$.has(t.id),s=z(t.id),a=!o;a?$.add(t.id):$.delete(t.id),j.set(t.id,Math.max(0,s+(a?1:-1))),oe(),J(t.id,a?e:null);try{const i=async()=>{const l=await fetch("/api/v1/likes",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json","X-Voter-Id":ke},body:JSON.stringify({targetType:"skill",targetId:t.id,action:a?"like":"unlike",voterId:ke})}),v=await l.json().catch(()=>null);return{r:l,d:v}};let{r:n,d:r}=await i();if(!n.ok&&((r==null?void 0:r.code)==="VOTER_SESSION_REQUIRED"||(r==null?void 0:r.code)==="VOTER_SESSION_WARMUP")&&(await new Promise(l=>window.setTimeout(l,2150)),{r:n,d:r}=await i()),!n.ok||!(r!=null&&r.ok)){o?$.add(t.id):$.delete(t.id),j.set(t.id,s),oe(),J(t.id),ee(n.status===429?A().likeRateLimit:(r==null?void 0:r.error)||A().likeFail);return}typeof r.liked=="boolean"&&(r.liked?$.add(t.id):$.delete(t.id)),typeof r.likes=="number"&&Number.isFinite(r.likes)&&j.set(t.id,Math.max(0,r.likes)),oe(),J(t.id)}catch{o?$.add(t.id):$.delete(t.id),j.set(t.id,s),oe(),J(t.id),ee(A().likeFail)}finally{Q.delete(t.id)}}function bt(t){fetch("/api/v1/adopts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({targetType:"skill",id:t.id,shortCode:t.code})}).then(e=>e.ok?e.json():null).then(e=>{var s;if(!(e!=null&&e.ok))return;const o=Number((s=e.downloads)!=null?s:e.adopts);if(Number.isFinite(o)&&o>=0){const a=E(t.id);if(de.set(t.id,o),Me(t.id,!!e.counted||o>a),re&&o>a){const i=be!==null?be+(o-a):gt();ht(i,!0)}}}).catch(()=>{})}function wt(t){const e=t==="cnb";if(U!=="all"){const a=k==="en"?e?"GitHub: https://github.com/wuzihan1599/wumao-duty":"GitHub: https://github.com/wuzihan1599/wumao-duty":e?"GitHub：https://github.com/wuzihan1599/wumao-duty":"GitHub 国际主仓：https://github.com/wuzihan1599/wumao-duty",i={coop:{zhName:"双猫联机共玩技能",enName:"2-Cat Co-op Multiplayer Skill",modeZh:'`window.mode: "panel"`（或 `"stage-overlay"`）',modeEn:'`window.mode: "panel"` (or `"stage-overlay"`)',perms:'["visit.coop", "pet.meta", "pet.react", "storage.local"]',sample:"skills/dual-gomoku/",focusZh:"调用 `KuroSkill.visit.getRoom()` 获取双方真实 2D/3D 头像（`avatarDataUrl`）与手臂贴图（`pawDataUrl`），用 `visit.invite()` 发起邀请（对方未装自动一键安全安装），`visit.send()` 同步对局（≤4 KB / ≤20 Hz，陌生人房严禁自由文本），并可按需接入 `visit.setPeerPose()`、`visit.sendBubble()` 与 `visit.requestFriend()`。",focusEn:"Call `KuroSkill.visit.getRoom()` for both cats' real 2D/3D `avatarDataUrl` & `pawDataUrl`, use `visit.invite()` (supports 1-click peer install), `visit.send()` (≤4 KB / ≤20 Hz; strictly no free text when `freeChatUnlocked === false`), plus optional `visit.setPeerPose()`, `visit.sendBubble()`, and `visit.requestFriend()`."},stage:{zhName:"桌面透明道具 / 动作玩法",enName:"Desktop Transparent Overlay / Pet Pose Skill",modeZh:'`window.mode: "stage-overlay"`（透明无边框叠加窗）或 `"interactive"`（置顶透明胶囊）',modeEn:'`window.mode: "stage-overlay"` (transparent borderless desktop overlay) or `"interactive"` (floating capsule)',perms:'["pet.stage", "pet.pose", "pet.overlay", "pet.events", "storage.local"]',sample:"docs/API-V3.md",focusZh:'可打造桌面敲木鱼、透明桌搭小挂件、互动桌宠小玩具或自定义光标道具：通过 `stage.acquire()` / `stage.setOverlayBounds()` / `stage.setClickThrough()` 在桌面贴合小猫绘制透明交互叠层，用 `pet.playMotion()` / `pet.setPose()` / `pet.setLookAt()` 驱动 3D/2D 与社区皮肤动作，用 `overlay.setCursorProp({ style: "custom", ... })` 投射自定义光标道具与漫画特效（绝不隐藏系统光标），结合 `pet.events` 响应敲键脉冲/摸猫，并监听 `stageReleased` 与 `privacyChanged` 自动归位清理。',focusEn:"Build desktop wooden-fish knockers, transparent desk props, interactive pet toys, or custom cursor props: use `stage.acquire()` / `stage.setOverlayBounds()` / `stage.setClickThrough()` for transparent overlays around the pet, drive 3D/2D & community skin poses via `pet.playMotion()` / `pet.setPose()` / `pet.setLookAt()`, project custom cursor props & comic VFX via `overlay.setCursorProp()` (never hides OS cursor), subscribe to redacted `pet.events`, and clean up on `stageReleased` / `privacyChanged`."},panel:{zhName:"效率统计 / 桌面面板技能",enName:"Productivity / Desktop Panel Skill",modeZh:'`window.mode: "panel"`（标准面板，最低 240×110）',modeEn:'`window.mode: "panel"` (standard window, min 240×110)',perms:'["activity.daily_stats", "pet.meta", "storage.local", "image.export"]',sample:"skills/daily-typing-report/",focusZh:"构建高颜值效率统计/工具面板，用 `storage.local`（≤512 KB）本地存数据，免权限直接调用 `KuroSkill.dock.set()` 贴猫实时进度条/关窗原生倒计时与 `KuroSkill.bubble.show()` 头顶气泡，并用 `image.export` 导出分享 PNG 海报。",focusEn:"Build a clean productivity/stats card using `storage.local` (≤512 KB), permission-free `KuroSkill.dock.set()` live pet-side counters & window-closed countdowns, `KuroSkill.bubble.show()` bubbles, plus `image.export` PNG posters."}}[U];if(k==="en"){const r=U==="stage"?`- Skill idea: (e.g., Desktop Wooden-Fish Knocker / Transparent Desk Toy / Interactive Pet Prop)
`:`- Skill idea: (describe your ${i.enName} idea)
`;return`Please help me build an open-source 本客户端 v5.2.7+ (Skills API v3.1) [${i.enName}] (MIT license, zero-network offline sandbox).

Repo & Docs:
- ${a}
- Full API v3.1 Docs: https://github.com/wuzihan1599/wumao-duty/blob/main/docs/API-V3.md
- Online Sandbox: https://github.com/wuzihan1599/wumao-duty/
- Reference Sample: \`${i.sample}\`

Focused Specs:
1. Manifest: \`schemaVersion: 1\`, \`apiVersion: 3\`, \`minClientVersion: "5.2.7"\`, ${i.modeEn}, bundle <= 10 MB, storage <= 512 KB;
2. Minimal Permissions: \`${i.perms}\`${U==="coop"?' (set `"category": "coop"`)':""};
3. Implementation Focus: ${i.focusEn}
4. Security Redlines: strictly NO fetch / WebSocket / eval / localStorage / external script or link; zero keylogging; no free text in stranger co-op rooms;
5. Local Verification: test with \`npm run dev -- <skill-id>\` (or https://github.com/wuzihan1599/wumao-duty/ ) & \`赵财猫值班.exe --dev-skill <dir>\`, then run \`node scripts/build-skills.mjs --check\` until 0 errors.

My skill:
`+r+"- Author handle & visual style: (your name + preferred aesthetic)"}const n=U==="stage"?`- 技能名称与玩法：（例如：桌面透明敲木鱼 / 互动桌搭小挂件 / 自定义光标桌宠小玩具）
`:`- 技能名称与玩法：（填写你想做的${i.zhName}点子）
`;return`请帮我为开源桌宠 本客户端 v5.2.7+（Skills API v3.1）开发一个【${i.zhName}】（MIT 开源协议，纯本地零外网沙箱运行）。

仓库与官方文档：
- ${a}
- API v3.1 完整开发文档：https://github.com/wuzihan1599/wumao-duty/blob/main/docs/API-V3.md
- 在线网页沙盒：https://github.com/wuzihan1599/wumao-duty/
- 优先参考范例：\`${i.sample}\`

本场景精简开发规范：
1. 协议与窗口：\`schemaVersion: 1\`、\`apiVersion: 3\`、\`minClientVersion: "5.2.7"\`、${i.modeZh}、单包 ≤ 10 MB、本地存储 ≤ 512 KB；
2. 最小权限声明：\`${i.perms}\`${U==="coop"?'（`manifest.category` 设为 `"coop"` 即可自动进入联机技能广场）':""}；
3. 核心写法：${i.focusZh}
4. 安全红线：严禁 fetch / WebSocket / eval / localStorage / 外链脚本样式；严禁记录按键内容；联机陌生人房严禁发自由文本；
5. 本地自测：用 \`npm run dev -- <skill-id>\`（或 https://github.com/wuzihan1599/wumao-duty/ ）与 \`赵财猫值班.exe --dev-skill <dir>\` 秒测，最后跑 \`node scripts/build-skills.mjs --check\` 与 \`npm run build\` 确保 0 报错。

我想做的技能：
`+n+"- 作者署名与风格：（填你的昵称 + 视觉风格）"}return k==="en"?`Please help me build and submit an open-source skill for the 赵财猫值班 desktop pet (MIT license, Skills API v3.1 for 本客户端 v5.2.7+, zero-network sandbox).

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
- 作者昵称与风格：（随便起个署名 + 期望视觉风格）`}function se(){const t=A(),e=document.getElementById("skill-prompt-preview"),o=document.getElementById("submit-channel-blurb");e&&(e.textContent=wt(ne)),o&&(o.textContent=ne==="cnb"?t["submit.blurbCnb"]:t["submit.blurbGithub"]),document.querySelectorAll("#submit-channel-seg .seg-btn").forEach(s=>{s.classList.toggle("active",s.dataset.channel===ne)}),document.querySelectorAll("#submit-template-pills .pill").forEach(s=>{s.classList.toggle("active",s.dataset.tpl===U)})}function Y(t){var e,o;document.querySelectorAll("#skill-submit-subnav .api-subtab").forEach(s=>{s.classList.toggle("active",s.dataset.sub===t)}),(e=document.getElementById("submit-pane-start"))==null||e.classList.toggle("active",t==="start"),(o=document.getElementById("submit-pane-rules"))==null||o.classList.toggle("active",t==="rules")}function A(){return Qt[k]}function _(t,e){return t?k==="zh"?t["zh-CN"]||t["en-US"]||e:t["en-US"]||t["zh-CN"]||e:e}function ee(t){const e=document.getElementById("toast");e&&(e.textContent=t,e.hidden=!1,Ae!==null&&window.clearTimeout(Ae),Ae=window.setTimeout(()=>{e.hidden=!0},3600))}async function Se(t){try{if(navigator.clipboard&&navigator.clipboard.writeText)return await navigator.clipboard.writeText(t),!0}catch{}const e=document.createElement("textarea");e.value=t,e.style.position="fixed",e.style.opacity="0",document.body.appendChild(e),e.select();const o=document.execCommand("copy");return document.body.removeChild(e),o}function lo(t=!0){const e=k==="zh";return`
    <div class="mini-poster">
      <div class="mp-top">
        <span class="mp-brand">
          <img src="${N}" alt="赵财猫值班" width="24" height="24" />
          <span>赵财猫值班</span>
        </span>
        <span>2026-12-09</span>
      </div>
      <div class="mp-head">
        <strong>${e?"今日打字战绩":"Daily Typing Report"}</strong>
        <div class="mp-pills">
          <span class="mp-rank">${e?"第 1 名":"Rank #1"}</span>
          <span class="mp-off">${e?"已下班 18:00":"Off 18:00"}</span>
        </div>
      </div>
      <div class="mp-metrics">
        <div class="mp-metric">
          <span>${e?"按键次数":"Keystrokes"}</span>
          <b>18,091</b>
        </div>
        <div class="mp-metric">
          <span>${e?"鼠标点击":"Clicks"}</span>
          <b>2,030</b>
        </div>
      </div>
      <div class="mp-cat-wrap">
        <img
          class="mp-cat-img"
          src="${B}"
          alt="经典 3D 胖橘"
          style="width:${t?"176px":"212px"}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-chart">
        <div class="mp-chart-title">${e?"效率曲线 · 每小时":"Efficiency Curve · Hourly"}</div>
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
      <div class="mp-quote">${e?"键盘还撑得住，猫咪先累瘫了。":"The keyboard survived, your cat is wiped out."}</div>
    </div>
  `}function co(t=!0){const e=k==="zh";return`
    <div class="mini-poster mini-poster-cafe">
      <div class="mp-top mp-cafe-top">
        <span class="mp-brand mp-cafe-brand">
          <img src="${N}" alt="赵财猫值班" width="24" height="24" />
          <span>赵财猫值班咖啡</span>
        </span>
        <span>${e?"3D 透明吧台":"3D Counter"}</span>
      </div>
      <div class="mp-head mp-cafe-head">
        <strong>${e?"猫猫咖啡厅":"Cat Café Barista"}</strong>
        <div class="mp-pills">
          <span class="mp-cafe-pill-gold">${e?"🎨 5 款交互拉花":"🎨 5 Latte Arts"}</span>
          <span class="mp-cafe-pill-warm">${e?"😋 3 杯点喝":"😋 3 Click-to-Sip"}</span>
        </div>
      </div>
      <div class="mp-cafe-stage-wrap">
        <img
          class="mp-cafe-img"
          src="${Vt}"
          alt="赵财猫值班 3D 咖啡师"
          style="width:${t?"252px":"268px"}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-cafe-arts">
        <span>🐾</span><span>🐈‍⬛</span><span>💗</span><span>🌷</span><span>🌙</span>
        <em>${e?"不介入自动拉花 · 点击可放大亲手画":"Auto latte art · Click to draw zoomed"}</em>
      </div>
    </div>
  `}function po(t=!0){const e=k==="zh";return`
    <div class="mini-poster mini-poster-salary">
      <div class="mp-top mp-sal-top">
        <span class="mp-brand mp-sal-brand">
          <span class="mp-sal-dot" aria-hidden="true"></span>
          <span>${e?"今日工资":"Salary Meter"}</span>
        </span>
        <span class="mp-sal-badge">${e?"上班中 · 03:42":"Working · 03:42"}</span>
      </div>
      <div class="mp-sal-stage">
        <div class="mp-sal-poses">
          <span class="is-on">${e?"当前":"Now"}</span>
          <span>${e?"开心":"Happy"}</span>
          <span>${e?"累瘫":"Tired"}</span>
        </div>
        <img
          class="mp-cat-img"
          src="${B}"
          alt="赵财猫值班 Salary Meter"
          style="width:${t?"174px":"190px"}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-sal-hero">
        <div class="mp-sal-amt"><em>¥</em><b>147.13280</b></div>
        <div class="mp-sal-bar"><i></i></div>
      </div>
      <div class="mp-sal-grid">
        <div><span>${e?"时薪":"Hourly"}</span><b>¥18.39</b></div>
        <div><span>${e?"本月累计":"Month"}</span><b>¥1,037.53</b></div>
      </div>
      <div class="mp-sal-wish">${e?"再过 1 分钟，一个煎饼果子就赚回来了。":"1 min left until you earn a fresh pancake!"}</div>
    </div>
  `}function uo(t=!0){const e=k==="zh";return`
    <div class="mini-poster mini-poster-water">
      <div class="mp-top mp-wat-top">
        <span class="mp-brand mp-wat-brand">
          <img src="${N}" alt="赵财猫值班" width="24" height="24" />
          <span>${e?"今日补水战绩":"Hydration Card"}</span>
        </span>
        <span class="mp-wat-streak">${e?"💧 连喝 6 天":"💧 6-Day Streak"}</span>
      </div>
      <div class="mp-wat-stage">
        <div class="mp-wat-cat-box">
          <img
            class="mp-cat-img"
            src="${B}"
            alt="赵财猫值班 Water Reminder"
            style="width:${t?"148px":"168px"}"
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
        <span class="mp-wat-btn-main">${e?"💧 干了一杯 250 ml":"💧 +250 ml Cup"}</span>
        <span class="mp-wat-btn-sub">${e?"只抿一口":"Half Sip"}</span>
      </div>
      <div class="mp-wat-quote">${e?"“杯子从早上坐到现在，比猫还稳。”":'"Your cup sat still longer than the cat."'}</div>
    </div>
  `}function mo(t=!0){const e=k==="zh",o=t?"146px":"168px",a=[4,4,4,18,52,84,68,30,76,95,88,62,16,6].map((i,n)=>`<i style="height:${i}%" class="${n===9?"peak":i>10?"on":""}"></i>`).join("");return`
    <div class="mini-poster mini-poster-countdown">
      <div class="mp-top mp-cd-top">
        <span class="mp-brand mp-cd-brand">
          <span class="mp-cd-dot" aria-hidden="true"></span>
          <span>${e?"下班倒计时":"Off-Work Timer"}</span>
        </span>
        <span class="mp-cd-badge">${e?"工作中 · 18:00 收工":"Working · 18:00"}</span>
      </div>
      <div class="mp-cd-hero">
        <div class="mp-cd-label">${e?"距下班还有":"TIME UNTIL OFF-WORK"}</div>
        <div class="mp-cd-time">01:24:18</div>
        <div class="mp-cd-bar"><i></i></div>
        <div class="mp-cd-meta">
          <span>${e?"已完成今天的 82%":"82% of workday done"}</span>
          <span>09:00 → 18:00</span>
        </div>
      </div>
      <div class="mp-cd-stage">
        <img
          class="mp-cat-img"
          src="${B}"
          alt="赵财猫值班 Off-Work Countdown"
          style="width:${o}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-cd-chart">
        <div class="mp-cd-chart-head">
          <span>${e?"每小时活跃":"Hourly Activity"}</span>
          <b>${e?"今日 14,280 键":"14,280 keys"}</b>
        </div>
        <div class="mp-cd-bars" aria-hidden="true">${a}</div>
      </div>
      <div class="mp-cd-foot">${e?"⚡ 提前 30 分钟收工 · 🔔 到点小猫提醒":"⚡ Leave 30m early · 🔔 Clock-out cat alert"}</div>
    </div>
  `}function go(t=!0){const e=k==="zh",o=t?"136px":"156px",a=(e?[["🌱","百键起步",!0],["⚡","千键手速",!0],["🔥","五千耐力",!0],["👑","万键之王",!0],["🖱️","鼠标狂人",!0],["📅","七日连击",!1]]:[["🌱","100 Keys",!0],["⚡","1K Speed",!0],["🔥","5K Grit",!0],["👑","10K King",!0],["🖱️","Clicker",!0],["📅","7-Day",!1]]).map(([i,n,r])=>`<div class="mp-bdg-item ${r?"is-on":"is-lock"}"><i>${i}</i><span>${n}</span></div>`).join("");return`
    <div class="mini-poster mini-poster-badges">
      <div class="mp-top mp-bdg-top">
        <span class="mp-brand mp-bdg-brand">
          <img src="${N}" alt="赵财猫值班" width="24" height="24" />
          <span>${e?"敲键成就徽章墙":"Badge Wall"}</span>
        </span>
        <span class="mp-bdg-pill">${e?"🏅 已解锁 6/8":"🏅 6/8 Unlocked"}</span>
      </div>
      <div class="mp-bdg-stage">
        <img
          class="mp-cat-img"
          src="${B}"
          alt="赵财猫值班 Typing Badge Wall"
          style="width:${o}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-bdg-grid">${a}</div>
      <div class="mp-bdg-foot">${e?"今天的每一次敲击，都算一枚勋章。":"Every keystroke counts toward a new medal."}</div>
    </div>
  `}function ho(t=!0){const e=k==="zh";return`
    <div class="mini-poster mini-poster-tomato">
      <div class="mp-top mp-tom-top">
        <span class="mp-brand mp-tom-brand">
          <img src="${N}" alt="赵财猫值班" width="24" height="24" />
          <span>${e?"猫咪番茄钟":"Cat Pomodoro"}</span>
        </span>
        <span class="mp-tom-pill">${e?"🍅 专注中 · 25m":"🍅 Focus · 25m"}</span>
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
            src="${B}"
            alt="赵财猫值班 Pomodoro"
            style="width:${t?"132px":"152px"}"
            loading="eager"
            decoding="async"
          />
        </div>
        <div class="mp-tom-timer">18:42</div>
      </div>
      <div class="mp-tom-stats">
        <div><span>${e?"今日完成":"Rounds"}</span><b>4</b></div>
        <div><span>${e?"专注分钟":"Minutes"}</span><b>100</b></div>
        <div><span>${e?"连续天数":"Streak"}</span><b>5</b></div>
      </div>
      <div class="mp-tom-foot">${e?"专注一轮它陪一轮 · 结束自动切 5 分钟休息":"Focus together · Auto 5-min break reminder"}</div>
    </div>
  `}function vo(t=!0){const e=k==="zh";return`
    <div class="mini-poster mini-poster-slack">
      <div class="mp-top mp-slk-top">
        <span class="mp-brand mp-slk-brand">
          <span class="mp-slk-dot" aria-hidden="true"></span>
          <span>${e?"摸鱼倒计时":"Slack Timer"}</span>
        </span>
        <span class="mp-slk-badge">${e?"摸鱼指数 76 · 稳中带摸":"Slack 76 · Chill"}</span>
      </div>
      <div class="mp-slk-dual">
        <div class="mp-slk-box">
          <span>${e?"距离下班":"Off-Work In"}</span>
          <b>01:38:12</b>
        </div>
        <div class="mp-slk-box is-pay">
          <span>${e?"今天已挣":"Earned Today"}</span>
          <b>¥246.85</b>
        </div>
      </div>
      <div class="mp-slk-stage">
        <img
          class="mp-cat-img"
          src="${B}"
          alt="赵财猫值班 Slack Countdown"
          style="width:${t?"142px":"162px"}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-slk-meter">
        <div class="mp-slk-meter-head">
          <span>${e?"今日工时进度 80%":"Workday 80%"}</span>
          <span>${e?"日薪 ¥300 · 到点封顶":"Cap ¥300"}</span>
        </div>
        <div class="mp-slk-bar"><i></i></div>
      </div>
      <div class="mp-slk-foot">${e?"“它还在这陪你，你就再摸十分钟。”":'"Your cat is still here—chill 10 more mins."'}</div>
    </div>
  `}function fo(t=!0){const e=k==="zh",o=t?"138px":"158px",a=(e?["💧白水","🍋柠檬","☕咖啡","🧋奶茶","🥥椰水","+15"]:["💧Water","🍋Lemon","☕Coffee","🧋Tea","🥥Coco","+15"]).map((i,n)=>`<span class="${n===0?"on":""}">${i}</span>`).join("");return`
    <div class="mini-poster mini-poster-hydrate20">
      <div class="mp-top mp-hy2-top">
        <span class="mp-brand mp-hy2-brand">
          <span class="mp-hy2-dot" aria-hidden="true"></span>
          <span>${e?"喝水久坐提醒":"Hydrate & Stand"}</span>
        </span>
        <span class="mp-hy2-badge">${e?"🌙 深浅色 · 20 种饮品":"🌙 20 Drinks"}</span>
      </div>
      <div class="mp-hy2-stage">
        <img
          class="mp-cat-img"
          src="${B}"
          alt="赵财猫值班 Hydrate & Sit-Stand"
          style="width:${o}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-hy2-prog">
        <div class="mp-hy2-prog-head">
          <span>${e?"今日饮水 1,750 / 2,000 ml":"Today 1,750 / 2,000 ml"}</span>
          <b>88%</b>
        </div>
        <div class="mp-hy2-bar"><i></i></div>
      </div>
      <div class="mp-hy2-chips">${a}</div>
      <div class="mp-hy2-timers">
        <div><span>${e?"💧 下次喝水":"💧 Next Sip"}</span><b>18:20</b></div>
        <div><span>${e?"🚶 下次起身":"🚶 Stand Up"}</span><b>12:05</b></div>
      </div>
    </div>
  `}function yo(t=!0){const e=k==="zh";return`
    <div class="mini-poster mini-poster-pinball">
      <div class="mp-top mp-pin-top">
        <span class="mp-brand mp-pin-brand">
          <span class="mp-pin-dot" aria-hidden="true"></span>
          <span>${e?"星轨弹珠台 2.0":"Starlight Pinball"}</span>
        </span>
        <span class="mp-pin-badge">${e?"⚡ 连击 ×24 · 狂热":"⚡ Combo ×24"}</span>
      </div>
      <div class="mp-pin-scorebar">
        <div><span>${e?"本局星辉":"Score"}</span><b>128.6万</b></div>
        <div><span>${e?"星轨盘面":"Board"}</span><b>${e?"皇冠金库 ×2":"Crown ×2"}</b></div>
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
            src="${B}"
            alt="赵财猫值班 Starlight Pinball"
            style="width:${t?"128px":"148px"}"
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
          <span>${e?"⌨️ 键鼠伴随充能 · 黄金珠已就绪":"⌨️ Typing Charge · Gold Ready"}</span>
          <b>3 / 3</b>
        </div>
        <div class="mp-pin-bar"><i></i></div>
      </div>
    </div>
  `}function ko(t=!0){const e=k==="zh";return`
    <div class="mini-poster mini-poster-travel">
      <div class="mp-top mp-trv-top">
        <span class="mp-brand mp-trv-brand">
          <span class="mp-trv-dot" aria-hidden="true"></span>
          <span>${e?"猫猫旅行记":"Cat Travel Notes"}</span>
        </span>
        <span class="mp-trv-stamp">${e?"★ 稀有 · 杭州":"★ Rare · Hangzhou"}</span>
      </div>
      <div class="mp-trv-polaroid">
        <div class="mp-trv-sky">
          <span class="mp-trv-sun" aria-hidden="true"></span>
          <span class="mp-trv-city-tag">${e?"西湖十景 · 第 3 张":"West Lake · #3"}</span>
          <svg class="mp-trv-hills" viewBox="0 0 220 52" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 52 L0 30 Q36 12 72 28 T146 24 T220 30 L220 52 Z" fill="rgba(78, 108, 128, 0.34)" />
            <path d="M0 52 L0 38 Q50 24 102 36 T220 34 L220 52 Z" fill="rgba(48, 72, 92, 0.48)" />
          </svg>
          <img
            class="mp-cat-img mp-trv-cat"
            src="${B}"
            alt="赵财猫值班 Travel Postcard"
            style="width:${t?"124px":"142px"}"
            loading="eager"
            decoding="async"
          />
        </div>
        <div class="mp-trv-caption">
          <span>${e?"“面馆老板还记得它，多给了一勺浇头”":'"The noodle shop kept its favorite chair"'}</span>
          <b>${e?"🤝 白鹭·老朋友":"🤝 Old Pal"}</b>
        </div>
      </div>
      <div class="mp-trv-meta">
        <div><span>${e?"省会相册":"Album"}</span><b>14 / 31</b></div>
        <div><span>${e?"返程倒数":"Return"}</span><b>24:18</b></div>
        <div><span>${e?"打字加速":"Boost"}</span><b>⚡ ×6</b></div>
      </div>
    </div>
  `}function bo(t=!0){const e=k==="zh";return`
    <div class="mini-poster mini-poster-vitals">
      <div class="mp-top mp-vit-top">
        <span class="mp-brand mp-vit-brand">
          <span class="mp-vit-dot" aria-hidden="true"></span>
          <span>${e?"猫猫数值面板":"Cat Vitals"}</span>
        </span>
        <span class="mp-vit-pill">${e?"状态很满足":"Happy & Cozy"}</span>
      </div>
      <div class="mp-vit-hero">
        <div class="mp-vit-bars">
          <div class="mp-vit-bar-row">
            <span class="mp-vit-lbl"><i class="dot-hun"></i>${e?"饱食":"Hunger"}</span>
            <div class="mp-vit-track"><div class="mp-vit-fill fill-hun" style="width:94%"></div></div>
            <b>94</b>
          </div>
          <div class="mp-vit-bar-row">
            <span class="mp-vit-lbl"><i class="dot-mood"></i>${e?"心情":"Mood"}</span>
            <div class="mp-vit-track"><div class="mp-vit-fill fill-mood" style="width:98%"></div></div>
            <b>98</b>
          </div>
          <div class="mp-vit-bar-row">
            <span class="mp-vit-lbl"><i class="dot-eng"></i>${e?"精力":"Energy"}</span>
            <div class="mp-vit-track"><div class="mp-vit-fill fill-eng" style="width:88%"></div></div>
            <b>88</b>
          </div>
        </div>
        <img
          class="mp-cat-img mp-vit-cat"
          src="${B}"
          alt="赵财猫值班 Vitals"
          style="width:${t?"96px":"114px"}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-vit-chart">
        <div class="mp-vit-chart-hd">
          <span>${e?"24h 三色状态曲线":"24h Vitals Curve"}</span>
          <span>${e?"每小时采样":"Hourly"}</span>
        </div>
        <svg viewBox="0 0 210 42" width="100%" height="42" aria-hidden="true">
          <polyline fill="none" stroke="#f0a25a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="4,12 34,15 64,21 94,14 124,18 154,11 184,13 206,10" />
          <polyline fill="none" stroke="#e46e8e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="4,9 34,10 64,12 94,8 124,9 154,7 184,8 206,6" />
          <polyline fill="none" stroke="#6aaee0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="4,14 34,18 64,24 94,20 124,16 154,19 184,15 206,12" />
        </svg>
      </div>
      <div class="mp-vit-actions">
        <span>${e?"🐟 小鱼干":"🐟 Fish"}</span>
        <span>${e?"🥫 罐头":"🥫 Can"}</span>
        <span>${e?"🍮 布丁":"🍮 Pudding"}</span>
        <span class="mp-vit-pet">${e?"🐾 摸摸头":"🐾 Pet"}</span>
      </div>
    </div>
  `}const Ze=["mp-com-emerald","mp-com-amber","mp-com-sky","mp-com-violet","mp-com-rose","mp-com-teal"];function wo(t){let e=0;for(let o=0;o<t.length;o+=1)e=e*31+t.charCodeAt(o)>>>0;return Ze[e%Ze.length]}function So(t){const e=(t||"").trim();return e.startsWith("<svg")&&e.endsWith("</svg>")&&!/<script\b/i.test(e)&&!/\bon[a-z]+\s*=/i.test(e)&&!/<foreignObject\b/i.test(e)&&!/javascript:/i.test(e)?`<span class="mp-com-svg" aria-hidden="true">${e}</span>`:`<img src="${N}" alt="赵财猫值班" width="22" height="22" />`}function St(t){const e=k==="zh",o=new Set(t.permissions||[]),s=[];return o.has("visit.coop")?s.push(e?"🤝 支持联机":"🤝 Co-op"):o.has("pet.stage")||o.has("pet.pose")?s.push(e?"🎮 桌面互动":"🎮 Desktop Toy"):t.apiVersion>=3?s.push(e?"API v3 生态":"API v3"):t.apiVersion>=2?s.push(e?"API v2 联动":"API v2"):t.category==="productivity"?s.push(e?"效率工具":"Productivity"):t.category==="game"||t.category==="entertainment"?s.push(e?"桌面小游戏":"Mini-Game"):s.push(e?"桌面互动":"Companion"),o.has("pet.react")?s.push(e?"桌宠动作":"Pet React"):o.has("pet.reminder")?s.push(e?"关窗提醒":"Reminders"):o.has("activity.daily_stats")?s.push(e?"打字联动":"Typing Sync"):o.has("pet.snapshot")?s.push(e?"实拍当前猫":"Live Cat"):s.push(e?"纯本地离线":"100% Offline"),o.has("image.export")&&s.length<3?s.push(e?"海报导出":"PNG Card"):o.has("file.local")&&s.length<3?s.push(e?"本地导入":"Local Files"):o.has("pet.snapshot")&&!s.includes(e?"实拍当前猫":"Live Cat")?s.push(e?"实拍当前猫":"Live Cat"):s.push(e?"MIT 开源":"MIT Open"),s.slice(0,3)}function Co(t,e=!0){const o=k==="zh",s=e?"132px":"150px",a=wo(t.id),i=_(t.name,t.code),n=_(t.tagline,_(t.description,"")),r=new Set(t.permissions||[]),l=t.apiVersion>=3?r.has("visit.coop")?o?"API v3 · 联机共玩":"API v3 · Co-op":r.has("pet.stage")||r.has("pet.pose")?o?"API v3 · 桌面互动":"API v3 · Toy":"API v3 · v5.2.7+":t.apiVersion>=2?"API v2 · v5.2.5+":o?"MIT · 纯离线":"MIT · Offline",v=St(t).map(c=>`<span>${y(c)}</span>`).join("");return`
    <div class="mini-poster mini-poster-community ${a}">
      <div class="mp-top mp-com-top">
        <span class="mp-brand mp-com-brand">
          ${So(t.iconSvg)}
          <span class="mp-com-title">${y(i)}</span>
        </span>
        <span class="mp-com-pill">${y(l)}</span>
      </div>
      <div class="mp-com-stage">
        <span class="mp-com-code">${y(t.code)}</span>
        <img
          class="mp-cat-img"
          src="${B}"
          alt="${y(i)}"
          style="width:${s}"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div class="mp-com-card">
        <p>${y(n)}</p>
        <div class="mp-com-meta">
          <span>by ${y(t.author)}</span>
          <b>v${y(t.version)}</b>
        </div>
      </div>
      <div class="mp-com-chips">${v}</div>
    </div>
  `}const Io=new Set(["cat-2048","cat-aquarium","cat-band","cat-bianzhong","cat-billiards","cat-card-gacha","cat-catch-duck","cat-christmas-tree","cat-cook-pot","cat-divination","cat-farm","cat-gomoku","cat-gym","cat-loaf-puzzle","cat-memo","cat-profile-card","cat-racing","cat-rock-paper-scissors","cat-sticky-notes","cat-tail-bartender","cat-tetris","clock-out-ritual","cyber-wooden-fish","duck-ask-catch","fidget-spinner","fish-pond","idle-cat-quest","kitty-memo","live-typing-speed","luck-draw-poetry","lucky-paw","meow-french","mimi-garden","pay-ticker","pixel-ball-breaker","potty-buddy","salary-ticker","skyweave-isles","smoke-log","toilet-slack-bot","typing-mouse-hunt","wooden-fish","word-tower"]);function Lo(t,e=!0){const o=_(t.name,t.code);return`
    <div class="${e?"mini-poster mini-poster-shot":"mini-poster mini-poster-shot is-modal"}">
      <img
        class="mp-shot-img"
        src="./skills/previews/${encodeURIComponent(t.id)}.webp"
        alt="${y(o)}"
        width="286"
        height="434"
        loading="lazy"
        decoding="async"
      />
    </div>
  `}function $o(t=!0){const e=k==="zh";return`
    <div class="mini-poster mini-poster-gomoku">
      <div class="mp-top mp-gomoku-top">
        <span class="mp-brand mp-gomoku-brand">
          <img src="${N}" alt="赵财猫值班" width="24" height="24" />
          <span>${e?"双猫五子棋":"Dual-Cat Gomoku"}</span>
        </span>
        <span class="mp-gomoku-live">${e?"● 联机对战":"● Live Co-op"}</span>
      </div>
      <div class="mp-head mp-gomoku-head">
        <strong>${e?"双猫五子棋":"Dual-Cat Gomoku"}</strong>
        <div class="mp-pills">
          <span class="mp-gomoku-pill-gold">${e?"👥 盲盒/好友直匹":"👥 Blindbox & Friends"}</span>
          <span class="mp-gomoku-pill-warm">${e?"🐾 2D/3D 真手落子":"🐾 Real 2D/3D Paws"}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img"
          src="${Gt}"
          alt="${e?"赵财猫值班 双猫五子棋实机联机对战截图":"赵财猫值班 Dual-Cat Gomoku live co-op screenshot"}"
          style="width:${t?"260px":"292px"}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts">
        <em>${e?"15×15 禁手 · 真实自定义皮肤头像 · 单人 AI 陪练":"15×15 Renju · Real Custom Avatars · Solo AI"}</em>
      </div>
    </div>
  `}function Ao(t=!0){const e=k==="zh";return`
    <div class="mini-poster mini-poster-gomoku mini-poster-sketch">
      <div class="mp-top mp-gomoku-top">
        <span class="mp-brand mp-gomoku-brand">
          <img src="${N}" alt="赵财猫值班" width="24" height="24" />
          <span>${e?"双猫你画我猜":"Dual-Cat Sketch & Guess"}</span>
        </span>
        <span class="mp-gomoku-live">${e?"● 联机共玩":"● Live Co-op"}</span>
      </div>
      <div class="mp-head mp-gomoku-head">
        <strong>${e?"双猫你画我猜":"Dual-Cat Sketch & Guess"}</strong>
        <div class="mp-pills">
          <span class="mp-gomoku-pill-gold">${e?"🎲 180词 12选1":"🎲 180 Words · 12-Pick"}</span>
          <span class="mp-gomoku-pill-warm">${e?"✏️ 好友自由画":"✏️ Friend Free-Draw"}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img"
          src="${Ht}"
          alt="${e?"赵财猫值班 双猫你画我猜实机联机画册截图":"赵财猫值班 Dual-Cat Sketch & Guess live co-op screenshot"}"
          style="width:${t?"260px":"292px"}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts">
        <em>${e?"3 回合轮流执笔 · 真猫爪握笔 · 24 幅单人简笔画":"3-Round Sketchbook · Real Cat Paws · 24 Solo Sketches"}</em>
      </div>
    </div>
  `}function xo(t=!0){const e=k==="zh";return`
    <div class="mini-poster mini-poster-gomoku mini-poster-billiards">
      <div class="mp-top mp-gomoku-top mp-billiards-top">
        <span class="mp-brand mp-gomoku-brand mp-billiards-brand">
          <img src="${N}" alt="赵财猫值班" width="24" height="24" />
          <span>${e?"双猫黑八":"Dual-Cat 8-Ball"}</span>
        </span>
        <span class="mp-gomoku-live">${e?"● 联机对战":"● Live Co-op"}</span>
      </div>
      <div class="mp-head mp-gomoku-head mp-billiards-head">
        <strong>${e?"双猫黑八":"Dual-Cat 8-Ball"}</strong>
        <div class="mp-pills">
          <span class="mp-billiards-pill-main">${e?"🎯 悬停瞄准拉杆":"🎯 Hover Aim & Pull"}</span>
          <span class="mp-billiards-pill-sub">${e?"🔊 实录真撞球音":"🔊 Real Pool SFX"}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img mp-billiards-img"
          src="${Wt}"
          alt="${e?"赵财猫值班 双猫黑八实机联机台球截图":"赵财猫值班 Dual-Cat 8-Ball live co-op screenshot"}"
          style="width:${t?"260px":"292px"}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts mp-billiards-arts">
        <em>${e?"完整黑八规则 · 真实猫爪握杆 · 单人 AI 陪练":"Full 8-Ball Rules · Real Cat Paws · Solo AI"}</em>
      </div>
    </div>
  `}function To(t=!0){const e=k==="zh";return`
    <div class="mini-poster mini-poster-gomoku mini-poster-xiangqi">
      <div class="mp-top mp-gomoku-top mp-xiangqi-top">
        <span class="mp-brand mp-gomoku-brand mp-xiangqi-brand">
          <img src="${N}" alt="赵财猫值班" width="24" height="24" />
          <span>${e?"双猫象棋":"Dual-Cat Xiangqi"}</span>
        </span>
        <span class="mp-gomoku-live">${e?"● 联机对弈":"● Live Co-op"}</span>
      </div>
      <div class="mp-head mp-gomoku-head mp-xiangqi-head">
        <strong>${e?"双猫象棋":"Dual-Cat Xiangqi"}</strong>
        <div class="mp-pills">
          <span class="mp-xiangqi-pill-red">${e?"♟️ 9×10 楚河汉界":"♟️ 9×10 Xiangqi"}</span>
          <span class="mp-xiangqi-pill-ink">${e?"🐾 镜像真爪落子":"🐾 Real Paw Drops"}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img mp-xiangqi-img"
          src="${jt}"
          alt="${e?"赵财猫值班 双猫象棋实机联机对弈截图":"赵财猫值班 Dual-Cat Xiangqi live co-op screenshot"}"
          style="width:${t?"260px":"292px"}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts mp-xiangqi-arts">
        <em>${e?"将帅对脸 · 悔棋求和换先 · 单人 AI 陪练":"Full Rules · Undo & Draw · Solo AI"}</em>
      </div>
    </div>
  `}function Po(t=!0){const e=k==="zh";return`
    <div class="mini-poster mini-poster-gomoku mini-poster-chess">
      <div class="mp-top mp-gomoku-top mp-chess-top">
        <span class="mp-brand mp-gomoku-brand mp-chess-brand">
          <img src="${N}" alt="赵财猫值班" width="24" height="24" />
          <span>${e?"双猫国际象棋":"Dual-Cat Chess"}</span>
        </span>
        <span class="mp-gomoku-live">${e?"● 联机对弈":"● Live Co-op"}</span>
      </div>
      <div class="mp-head mp-gomoku-head mp-chess-head">
        <strong>${e?"双猫国际象棋":"Dual-Cat Chess"}</strong>
        <div class="mp-pills">
          <span class="mp-chess-pill-royal">${e?"♔ 完整 FIDE 棋规":"♔ Full FIDE Rules"}</span>
          <span class="mp-chess-pill-skill">${e?"✨ 5 选 3 猫咪技能":"✨ Cat Skills"}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img mp-chess-img"
          src="${Zt}"
          alt="${e?"赵财猫值班 双猫国际象棋实机联机对弈截图":"赵财猫值班 Dual-Cat Chess live co-op screenshot"}"
          style="width:${t?"260px":"292px"}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts mp-chess-arts">
        <em>${e?"10m+3s 计时 · Elo 五段位 · 单人 AI 陪练":"10m+3s Clock · 5 Elo Ranks · Solo AI"}</em>
      </div>
    </div>
  `}function Do(t=!0){const e=k==="zh";return`
    <div class="mini-poster mini-poster-gomoku mini-poster-snowman">
      <div class="mp-top mp-gomoku-top mp-snowman-top">
        <span class="mp-brand mp-gomoku-brand mp-snowman-brand">
          <img src="${N}" alt="赵财猫值班" width="24" height="24" />
          <span>${e?"雪人保卫战":"Snowman Guard"}</span>
        </span>
        <span class="mp-gomoku-live">${e?"● 联机对战":"● Live Co-op"}</span>
      </div>
      <div class="mp-head mp-gomoku-head mp-snowman-head">
        <strong>${e?"雪境双猫·雪人保卫战":"Snowfield Snowman Guard"}</strong>
        <div class="mp-pills">
          <span class="mp-snowman-pill-ice">${e?"❄️ 蓄力抛雪球":"❄️ Snowball Duel"}</span>
          <span class="mp-snowman-pill-paw">${e?"🐾 真猫爪投掷":"🐾 Real Paw Throws"}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img mp-snowman-img"
          src="${Xt}"
          alt="${e?"赵财猫值班 雪境双猫·雪人保卫战实机联机雪仗截图":"赵财猫值班 Snowfield Snowman Guard live co-op screenshot"}"
          style="width:${t?"260px":"292px"}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts mp-snowman-arts">
        <em>${e?"3只雪人耐久裂痕 · 三局两胜 · 雪境 AI 陪练":"3 Snowmen Durability · Best of 3 · Solo AI"}</em>
      </div>
    </div>
  `}function Eo(t=!0){const e=k==="zh";return`
    <div class="mini-poster mini-poster-gomoku mini-poster-jungle">
      <div class="mp-top mp-gomoku-top mp-jungle-top">
        <span class="mp-brand mp-gomoku-brand mp-jungle-brand">
          <img src="${N}" alt="赵财猫值班" width="24" height="24" />
          <span>${e?"双猫斗兽棋":"Dual-Cat Jungle"}</span>
        </span>
        <span class="mp-gomoku-live">${e?"● 联机对弈":"● Live Co-op"}</span>
      </div>
      <div class="mp-head mp-gomoku-head mp-jungle-head">
        <strong>${e?"双猫斗兽棋":"Dual-Cat Jungle Chess"}</strong>
        <div class="mp-pills">
          <span class="mp-jungle-pill-leaf">${e?"🦁 7×9 河流斗兽":"🦁 7×9 Jungle Board"}</span>
          <span class="mp-jungle-pill-amber">${e?"🐾 鼠克象狮跳河":"🐾 Swim & Leap Rules"}</span>
        </div>
      </div>
      <div class="mp-gomoku-shot-wrap">
        <img
          class="mp-gomoku-img mp-jungle-img"
          src="${Yt}"
          alt="${e?"赵财猫值班 双猫斗兽棋实机联机对弈截图":"赵财猫值班 Dual-Cat Jungle Chess live co-op screenshot"}"
          style="width:${t?"260px":"292px"}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="mp-gomoku-arts mp-jungle-arts">
        <em>${e?"陷阱兽穴 · 真猫爪落子 · 单人 AI 练爪":"Traps & Dens · Real Paw Drops · Solo AI"}</em>
      </div>
    </div>
  `}function Ct(t,e=!0){return t.id==="snowman-guard"?Do(e):t.id==="dual-jungle-chess"?Eo(e):t.id==="dual-gomoku"?$o(e):t.id==="dual-sketch"?Ao(e):t.id==="dual-billiards"?xo(e):t.id==="dual-xiangqi"?To(e):t.id==="dual-chess"?Po(e):t.id==="daily-typing-report"?lo(e):t.id==="cat-cafe"?co(e):t.id==="salary-report"?po(e):t.id==="water-reminder"?uo(e):t.id==="work-countdown"?mo(e):t.id==="key-badges"?go(e):t.id==="tomato-clock"?ho(e):t.id==="slack-countdown"?vo(e):t.id==="hydration-reminder"?fo(e):t.id==="starlight-pinball"?yo(e):t.id==="travel-cat"?ko(e):t.id==="cat-vitals"?bo(e):Io.has(t.id)?Lo(t,e):Co(t,e)}function Xe(t,e=!1){var h,u;const o=document.getElementById("detail-modal"),s=document.getElementById("modal-title"),a=document.getElementById("modal-body");if(!o||!s||!a)return;D==null||D(),D=null;const i=A();s.textContent=`${_(t.name,t.code)} · ${t.code}`;const n=t.permissions.map(d=>`<li><strong><code>${y(d)}</code></strong> — ${y(i.permDesc[d]||d)}</li>`).join(""),r=$.has(t.id),l=z(t.id),v=E(t.id),c=Lt(t);a.innerHTML=`
    <div class="detail-split">
      <div class="detail-col" style="align-items:center;">
        ${Ct(t,!1)}
        <span class="stage-user-cat-note">${t.id==="cat-cafe"?i.cafeScaleNote:i.stageUserCatNote}</span>
      </div>
      <div class="detail-col">
        <div class="detail-meta-bar">
          <span>by <strong>${y(t.author)}</strong> · v${y(t.version)} · API v${y(String(t.apiVersion||1))}${c?`<span class="detail-cap-badges">${c}</span>`:""}</span>
          <div class="detail-meta-stats">
            <span title="${i.downloadsTip}">${i.downloadsLabel} <strong data-skill-dl-num="${t.id}">${v.toLocaleString()}</strong></span>
            <button type="button" class="like-btn modal-like-btn ${r?"liked":""}" id="modal-like-btn" data-skill-like="${t.id}" title="${i.likeLabel}" aria-pressed="${r}">
              ${mt()}<span>${i.likeLabel}</span><span data-like-num>${l.toLocaleString()}</span>
            </button>
          </div>
        </div>
        ${t.id==="cat-cafe"?`<div class="audit-block"><h4>☕ ${y(i.cafeScaleModalTitle)}</h4><p class="card-desc">${y(i.cafeScaleModalNote)}</p></div>`:""}
        <div class="audit-block">
          <h4>${i.modalPrivacy}</h4>
          <p class="card-desc">${y(_(t.privacyNote,""))}</p>
        </div>
        <div class="audit-block">
          <h4>${i.modalPerms}</h4>
          <ul class="perm-list">${n}</ul>
        </div>
        <div class="audit-block">
          <h4>${i.modalSha}</h4>
          <code class="sha-code">${y(t.packSha256)}</code>
        </div>
        <div class="audit-block">
          <h4>${i.modalMirrors}</h4>
          <ul class="perm-list"><li><strong>下载源</strong>: <code>https://wuzihan1599.github.io/wumao-duty/${z0(n.packFile)}</code></li></ul>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:4px;">
          <button type="button" class="btn btn-primary btn-pill" id="modal-copy-btn">${i.copyBtn} · ${y(t.code)}</button>
          <a class="btn btn-secondary btn-pill" href="${y(t.sourceUrl)}" target="_blank" rel="noopener noreferrer">${i.sourceBtn}</a>
        </div>
      </div>
    </div>
    <div id="skill-modal-comments-host"></div>
  `,(h=document.getElementById("modal-like-btn"))==null||h.addEventListener("click",d=>{kt(t,d.currentTarget)}),(u=document.getElementById("modal-copy-btn"))==null||u.addEventListener("click",()=>{Se(t.code).then(d=>{d&&(ee(i.toastCopied.replace("{code}",t.code).replace("{ver}",t.minClientVersion||"5.2.3")),bt(t))})}),o.hidden=!1;const p=document.getElementById("skill-modal-comments-host");p&&(D=Ut(p,{targetType:"skill",targetId:t.id,targetTitle:`${_(t.name,t.code)} (${t.code})`,autoScroll:e}))}function Ye(){const t=A();document.documentElement.lang=k==="zh"?"zh-CN":"en",document.querySelectorAll("[data-i18n]").forEach(i=>{const n=i.dataset.i18n;n&&typeof t[n]=="string"&&(i.textContent=t[n])}),document.querySelectorAll("[data-i18n-html]").forEach(i=>{const n=i.dataset.i18nHtml;n&&typeof t[n]=="string"&&(i.innerHTML=t[n])});const e=document.getElementById("skill-search");e&&(e.placeholder=t.searchPh);const o=document.getElementById("coop-search");o&&(o.placeholder=t.coopSearchPh);const s=document.getElementById("skill-sort");if(s){const i=k==="en"?{featured:"Featured (New Rotation)",newest:"Newest First",downloads:"Most Downloaded",likes:"Most Liked"}:{featured:"精选热门（新品轮播）",newest:"最新发布",downloads:"最多下载",likes:"最多喜欢"};s.setAttribute("aria-label",k==="en"?"Sort skills":"排序方式");for(const n of Array.from(s.options))i[n.value]&&(n.textContent=i[n.value])}const a=document.getElementById("lang-current-label");a&&(a.textContent=k==="zh"?"中文":"English"),document.querySelectorAll("#lang-menu .lang-btn").forEach(i=>{i.classList.toggle("active",i.dataset.lang===k)}),se()}const No=new Set(["pet.stage","pet.pose","pet.overlay","pet.rhythm"]),It=new Set(["all","stage_v3","productivity","companion","games","lifestyle","coop"]);function Ce(t){return t.category==="coop"||Array.isArray(t.permissions)&&t.permissions.includes("visit.coop")}function Re(t){return(Number(t.apiVersion)||1)>=3&&Array.isArray(t.permissions)&&t.permissions.some(e=>No.has(e))}function Lt(t){const e=A(),o=[];if(Ce(t)){const s=vt(t.id);o.push(`<span class="badge badge-coop">${y(e.badgeCoop)}</span>`),o.push(`<span class="badge badge-coop-live" data-coop-live-rooms="${y(t.id)}"${s>0?"":" hidden"}>${s>0?`<i class="live-room-dot" aria-hidden="true"></i><span>${y(ft(s))}</span>`:""}</span>`),o.push(`<span class="badge badge-blindbox">${y(e.badgeBlindbox)}</span>`)}return Re(t)&&o.push(`<span class="badge badge-stage-v3">${y(e.badgeStageV3)}</span>`),o.join("")}function Ko(t){const e=Number(t)||0;return e>=1024*1024?`${(e/(1024*1024)).toFixed(2)} MB`:`${Math.max(1,Math.round(e/1024))} KB`}function Je(t,e=!0){const o=t.trim().toLowerCase();if(o==="coop"){q("coop");return}ie=It.has(o)?o:"all",P=1,document.querySelectorAll("#skill-cat-pills .pill").forEach(s=>{s.classList.toggle("active",s.dataset.cat===ie)}),e&&M()}function $t(){return ce.skills.filter(t=>!t.unlisted)}function Ue(){return $t().filter(t=>!Ce(t))}function At(){return $t().filter(t=>Ce(t))}const xt=[{id:"snowman-guard",launchedAt:"2026-12-23"},{id:"dual-jungle-chess",launchedAt:"2026-12-23"},{id:"cat-loaf-puzzle",launchedAt:"2026-12-23"},{id:"cat-tetris",launchedAt:"2026-12-23"},{id:"meow-french",launchedAt:"2026-12-23"},{id:"dual-chess",launchedAt:"2026-12-21"},{id:"cat-2048",launchedAt:"2026-12-21"},{id:"dual-xiangqi",launchedAt:"2026-12-21"},{id:"dual-billiards",launchedAt:"2026-12-21"},{id:"dual-sketch",launchedAt:"2026-12-21"},{id:"cat-christmas-tree",launchedAt:"2026-12-16"},{id:"skyweave-isles",launchedAt:"2026-12-16"},{id:"potty-buddy",launchedAt:"2026-12-16"},{id:"cat-bianzhong",launchedAt:"2026-12-16"},{id:"word-tower",launchedAt:"2026-12-16"},{id:"cat-profile-card",launchedAt:"2026-12-16"},{id:"live-typing-speed",launchedAt:"2026-12-16"},{id:"cat-memo",launchedAt:"2026-12-16"},{id:"cat-band",launchedAt:"2026-12-16"},{id:"clock-out-ritual",launchedAt:"2026-12-16"},{id:"cat-aquarium",launchedAt:"2026-12-16"},{id:"cat-racing",launchedAt:"2026-12-16"},{id:"travel-cat",launchedAt:"2026-12-15"},{id:"cat-vitals",launchedAt:"2026-12-15"}],Bo=14,Mo=2,zo=4,Be=["cat-cafe","daily-typing-report","travel-cat","cat-vitals","salary-report","hydration-reminder","work-countdown","starlight-pinball","key-badges","water-reminder","slack-countdown","tomato-clock"];function ye(t,e=Date.now()){const o=xt.find(s=>s.id===t.id);if(o){const s=Date.parse(`${o.launchedAt}T00:00:00Z`);return Number.isFinite(s)?(e-s)/864e5<=Bo:!0}return t.official?!1:!Be.includes(t.id)}function ue(t){const e=xt.findIndex(o=>o.id===t.id);return e>=0?e:9999}function F(t){return E(t)+z(t)*5}function Tt(t){const e=(t||"productivity").trim().toLowerCase();return e==="productivity"?"productivity":e==="game"||e==="games"||e==="entertainment"||e==="fun"?"games":e==="lifestyle"||e==="health"?"lifestyle":"companion"}function Ro(t,e){if(he==="downloads")return t.slice().sort((d,m)=>E(m.id)-E(d.id)||z(m.id)-z(d.id)||d.id.localeCompare(m.id));if(he==="likes")return t.slice().sort((d,m)=>z(m.id)-z(d.id)||E(m.id)-E(d.id)||d.id.localeCompare(m.id));if(he==="newest")return t.slice().sort((d,m)=>{const b=ye(d)?1:0,w=ye(m)?1:0;if(b!==w)return w-b;const C=ue(d)-ue(m);return C!==0?C:F(m.id)-F(d.id)});const o=Date.now(),s=[],a=[];for(const d of t)ye(d,o)?s.push(d):a.push(d);s.sort((d,m)=>{const b=ue(d)-ue(m);return b!==0?b:F(m.id)-F(d.id)});const i=Math.min(s.length,Math.max(zo,Math.min(8,Math.floor(e/3)))),n=s.slice(0,Math.min(2,i)),r=s.slice(n.length),l=Math.max(0,i-n.length),v=[];if(l>0&&r.length>0){const m=Math.floor(o/36e5)*Math.max(1,l)%r.length;for(let b=0;b<l&&b<r.length;b+=1)v.push(r[(m+b)%r.length])}const c=[...n,...v],p=new Set(c.map(d=>d.id));for(const d of s)p.has(d.id)||a.push(d);a.sort((d,m)=>{if(re){const C=F(m.id)-F(d.id);if(C!==0)return C;const K=E(m.id)-E(d.id);if(K!==0)return K;const S=z(m.id)-z(d.id);if(S!==0)return S}const b=Be.indexOf(d.id),w=Be.indexOf(m.id);return b!==-1||w!==-1?(b===-1?9999:b)-(w===-1?9999:w):d.official!==m.official?d.official?-1:1:d.id.localeCompare(m.id)});const h=a.slice(),u=Math.min(Mo,h.length);return h.splice(u,0,...c),h}function Uo(t,e){if(e<=7)return Array.from({length:e},(i,n)=>n+1);const o=[1],s=Math.max(2,t-1),a=Math.min(e-1,t+1);s>2&&o.push("ellipsis");for(let i=s;i<=a;i+=1)o.push(i);return a<e-1&&o.push("ellipsis"),o.push(e),o}function Qe(t,e,o,s,a){const i=document.getElementById(t);if(!i)return;if(o<=1||s<=0){i.hidden=!0,i.innerHTML="";return}const n=A(),l=Uo(e,o).map(c=>c==="ellipsis"?'<span class="plaza-page-ellipsis" aria-hidden="true">…</span>':`<button type="button" class="plaza-page-btn ${c===e?"active":""}" data-page="${c}" ${c===e?'aria-current="page"':""}>${c}</button>`).join(""),v=n.pageMeta.replace("{page}",String(e)).replace("{totalPages}",String(o)).replace("{total}",String(s));i.hidden=!1,i.innerHTML=`
    <div class="plaza-page-controls" role="navigation" aria-label="Pagination">
      <button type="button" class="plaza-page-btn plaza-page-nav" data-page="${e-1}" ${e<=1?"disabled":""}>${n.pagePrev}</button>
      <div class="plaza-page-nums">${l}</div>
      <button type="button" class="plaza-page-btn plaza-page-nav" data-page="${e+1}" ${e>=o?"disabled":""}>${n.pageNext}</button>
    </div>
    <span class="plaza-page-meta">${y(v)}</span>
  `,i.querySelectorAll("button[data-page]").forEach(c=>{c.addEventListener("click",()=>{const p=Number(c.dataset.page);!Number.isFinite(p)||p<1||p>o||p===e||(Dt(),a(p))})})}function Oo(t){const e=lt.trim().toLowerCase(),o=Ue().filter(s=>{if(ie==="stage_v3"){if(!Re(s))return!1}else if(ie!=="all"&&Tt(s.category)!==ie)return!1;return e?[s.id,s.code,s.author,...Object.values(s.name||{}),...Object.values(s.tagline||{})].join(" ").toLowerCase().includes(e):!0});return Ro(o,t)}function _o(){const t=ct.trim().toLowerCase();return At().filter(o=>t?[o.id,o.code,o.author,...Object.values(o.name||{}),...Object.values(o.tagline||{})].join(" ").toLowerCase().includes(t):!0).slice().sort((o,s)=>F(s.id)-F(o.id)||E(s.id)-E(o.id)||o.id.localeCompare(s.id))}function qo(){const t=Ue(),e={all:t.length,stage_v3:0,productivity:0,companion:0,games:0,lifestyle:0};for(const s of t){Re(s)&&(e.stage_v3+=1);const a=Tt(s.category);e[a]=(e[a]||0)+1}const o=k==="en"?{all:"All",stage_v3:"🎮 Desktop Stage (v3)",productivity:"Productivity",companion:"Companion",games:"Mini Games",lifestyle:"Lifestyle"}:{all:"全部技能",stage_v3:"🎮 桌面互动 (v3)",productivity:"效率统计",companion:"趣味陪伴",games:"摸鱼小游戏",lifestyle:"健康生活"};document.querySelectorAll("#skill-cat-pills .pill").forEach(s=>{var r;const a=s.dataset.cat||"all",i=o[a]||s.textContent||"",n=(r=e[a])!=null?r:0;s.textContent=`${i} (${n})`})}function et(t){var b;const e=A(),o=document.createElement("article");o.className=Ce(t)?"skin-card is-coop-card":"skin-card";const s=Ko(t.packBytes),a=t.platforms.map(w=>w==="windows"?"Win / Win7":w==="macos"?"macOS":w==="android"?"Android":"Linux").join(" · "),i=`by ${t.author}`,n=e.copyBtn,l=(t.id==="dual-gomoku"?e.gomokuTags:t.id==="dual-sketch"?e.sketchTags:t.id==="dual-billiards"?e.billiardsTags:t.id==="dual-xiangqi"?e.xiangqiTags:t.id==="dual-chess"?e.chessTags:t.id==="daily-typing-report"?e.tags:t.id==="cat-cafe"?e.cafeTags:t.id==="salary-report"?e.salaryTags:t.id==="water-reminder"?e.waterTags:t.id==="work-countdown"?e.countdownTags:t.id==="key-badges"?e.badgeTags:t.id==="tomato-clock"?e.tomatoTags:t.id==="slack-countdown"?e.slackTags:t.id==="hydration-reminder"?e.hydrate20Tags:t.id==="starlight-pinball"?e.pinballTags:t.id==="travel-cat"?e.travelTags:t.id==="cat-vitals"?e.vitalsTags:St(t)).map(w=>`<span class="card-tag">${y(w)}</span>`).join(""),v=Lt(t),c=$.has(t.id),p=ye(t),h=z(t.id),u=E(t.id);o.innerHTML=`
      <div class="card-stage" data-open-detail="${y(t.id)}">
        <div class="card-badges-tl">
          ${t.official?`<span class="badge badge-featured">${e.badgeOfficial}</span>`:`<span class="badge badge-community">${e.badgeCommunity}</span>`}
          ${p?`<span class="badge badge-fresh">${e.badgeFresh}</span>`:t.offlineOnly?`<span class="badge badge-new">${e.badgeOffline}</span>`:""}
        </div>
        <div class="card-badges-tr">
          <span class="badge">v${y(t.version)}</span>
          <span class="badge">${s}</span>
        </div>
        <div class="stage-poster-wrap">${Ct(t,!0)}</div>
        <span class="stage-user-cat-note">${t.id==="cat-cafe"?e.cafeScaleNote:e.stageUserCatNote}</span>
        ${v?`<div class="card-badges-bl">${v}</div>`:""}
        <button type="button" class="like-btn card-stage-like-btn ${c?"liked":""}" data-skill-like="${y(t.id)}" title="${e.likeLabel}" aria-pressed="${c}">
          ${mt()}<span data-like-num>${h.toLocaleString()}</span>
        </button>
      </div>

      <div class="card-body">
        <div class="card-title-row">
          <h3>${y(_(t.name,t.code))}</h3>
          <span class="card-code-pill">${y(t.code)}</span>
        </div>
        <div class="card-author-row">
          <span class="card-author-name" title="by ${y(t.author)} · ${y(a)}">${y(i)}</span>
          <div class="card-stats">
            <span data-skill-dl="${y(t.id)}" title="${e.downloadsTip}">${e.downloadsLabel} ${u.toLocaleString()}</span>
            ${Rt("skill",t.id)}
          </div>
        </div>
        <p class="card-desc">${y(_(t.tagline,""))}</p>
        <div class="card-tags">${l}</div>
        <div class="card-actions">
          <button type="button" class="btn btn-primary btn-sm btn-pill" data-copy-code="${y(t.code)}">
            ${y(n)}
          </button>
          <button type="button" class="btn btn-secondary btn-sm btn-pill" data-open-detail="${y(t.id)}">
            ${e.detailBtn}
          </button>
          <a class="btn btn-ghost btn-sm btn-pill" href="${y(t.sourceUrl)}" target="_blank" rel="noopener noreferrer">
            ${e.sourceBtn}
          </a>
        </div>
      </div>
    `,o.querySelectorAll("[data-open-detail]").forEach(w=>{w.addEventListener("click",()=>Xe(t))}),(b=o.querySelector("[data-open-comments]"))==null||b.addEventListener("click",w=>{w.stopPropagation(),Xe(t,!0)});const d=o.querySelector("[data-skill-like]");d==null||d.addEventListener("click",w=>{w.stopPropagation(),kt(t,d)});const m=o.querySelector("[data-copy-code]");return m==null||m.addEventListener("click",w=>{w.stopPropagation(),Se(t.code).then(C=>{C&&m&&(m.textContent=e.copiedBtn,ee(e.toastCopied.replace("{code}",t.code).replace("{ver}",t.minClientVersion||"5.2.3")),bt(t),window.setTimeout(()=>{m.textContent=A().copyBtn},2200))})}),o}function M(){const t=document.getElementById("skills-grid"),e=document.getElementById("skills-empty"),o=document.getElementById("cnt-skills"),s=document.getElementById("coop-skills-grid"),a=document.getElementById("coop-skills-empty"),i=document.getElementById("cnt-coop");if(o&&(o.textContent=String(Ue().length)),i&&(i.textContent=String(At().length)),qo(),t&&e){const n=Pe(t);Ge&&n.slots!==H.slots&&(P=Ft(P,H.slots,n.slots)),H=n,Ge=!0;const r=n.slots,l=Oo(r),v=Math.max(1,Math.ceil(l.length/r));P>v&&(P=v),P<1&&(P=1);const c=(P-1)*r,p=l.slice(c,c+r),h=u=>{P=u,M();const d=document.querySelector(".toolbar, #skills-pagination-top, #skills-grid");d==null||d.scrollIntoView({behavior:"smooth",block:"start"})};Qe("skills-pagination-top",P,v,l.length,h),Qe("skills-pagination",P,v,l.length,h),t.innerHTML="",e.hidden=l.length>0;for(const u of p)t.appendChild(et(u))}if(s&&a){const n=_o();s.innerHTML="",a.hidden=n.length>0;for(const r of n)s.appendChild(et(r))}ze()}function q(t){var e,o,s;ve=t,document.querySelectorAll(".nav-tab[data-tab]").forEach(a=>{a.classList.toggle("active",a.dataset.tab===t)}),(e=document.getElementById("view-skills"))==null||e.classList.toggle("active",t==="skills"),(o=document.getElementById("view-coop"))==null||o.classList.toggle("active",t==="coop"),(s=document.getElementById("view-guide"))==null||s.classList.toggle("active",t==="guide"),(t==="skills"||t==="coop")&&Dt(),W==null||W.notifyContextChanged(t,k)}const Pt="zhaocaimao_skills_registry_cache_v1";function Fo(){try{const t=window.localStorage.getItem(Pt);if(!t)return;const e=JSON.parse(t);e&&e.schemaVersion===1&&Array.isArray(e.skills)&&e.skills.length>=ce.skills.length&&(ce=e)}catch{}}function Vo(t){try{const e={...t,skills:t.skills.filter(o=>o&&!o.unlisted)};window.localStorage.setItem(Pt,JSON.stringify(e))}catch{}}async function tt(t,e,o,s){const a=typeof AbortController!="undefined"?new AbortController:null,i=()=>a==null?void 0:a.abort();if(s){if(s.aborted)return null;s.addEventListener("abort",i,{once:!0})}const n=a?window.setTimeout(()=>a.abort(),e):0;try{const r=await fetch(t,{cache:o,signal:a==null?void 0:a.signal});if(!r.ok)return null;const l=await r.json();return l&&l.schemaVersion===1&&Array.isArray(l.skills)&&l.skills.length>0?l:null}catch{return null}finally{n&&window.clearTimeout(n),s&&s.removeEventListener("abort",i)}}async function Go(){const t=typeof AbortController!="undefined"?new AbortController:null,e="/skills-cdn/public-index.json",o=["registry.json","https://wumao.vip.cpolar.cn/registry.json"],s=await new Promise(a=>{let i=!1,n=1,r=!1;const l=p=>{i||(i=!0,window.clearTimeout(c),t==null||t.abort(),a(p))},v=()=>{if(!(i||r)){r=!0,n+=o.length;for(const p of o)tt(p,6500,"default",t==null?void 0:t.signal).then(h=>{h?l(h):(n-=1,n<=0&&l(null))})}},c=window.setTimeout(v,1500);tt(e,6500,"default",t==null?void 0:t.signal).then(p=>{p?l(p):(n-=1,r?n<=0&&l(null):v())})});s&&(ce=s,Vo(s),M())}function Ho(){var l,v;const t="zhaocaimao_theme_v1",e=()=>document.documentElement.getAttribute("data-theme")==="light"?"light":"dark",o=()=>{try{return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}catch{return"dark"}},s=()=>{try{const c=new URLSearchParams(window.location.search).get("theme");return c==="light"||c==="dark"?c:null}catch{return null}},a=()=>{try{const c=window.localStorage.getItem(t);return c==="light"||c==="dark"?c:null}catch{return null}};let i=null;const n=(c,p,h)=>{const u=e();h&&u!==c&&(document.documentElement.classList.add("theme-switching"),i!==null&&window.clearTimeout(i),i=window.setTimeout(()=>{document.documentElement.classList.remove("theme-switching"),i=null},240)),document.documentElement.setAttribute("data-theme",c),document.querySelectorAll("[data-theme-set]").forEach(m=>{const b=m.dataset.themeSet===c;m.classList.toggle("active",b),m.setAttribute("aria-pressed",String(b))});const d=document.querySelector('meta[name="theme-color"]');if(d&&d.setAttribute("content",c==="light"?"#f5f6f8":"#06070a"),p)try{window.localStorage.setItem(t,c)}catch{}},r=(v=(l=s())!=null?l:a())!=null?v:o();if(n(r,!1,!1),document.querySelectorAll("[data-theme-set]").forEach(c=>{c.addEventListener("click",()=>{n(c.dataset.themeSet==="light"?"light":"dark",!0,!0)})}),window.addEventListener("storage",c=>{c.key===t&&(c.newValue==="light"||c.newValue==="dark"?n(c.newValue,!1,!0):c.newValue===null&&!s()&&n(o(),!1,!0))}),typeof window.matchMedia=="function"){const c=window.matchMedia("(prefers-color-scheme: light)"),p=h=>{s()||a()||n(h.matches?"light":"dark",!1,!0)};typeof c.addEventListener=="function"?c.addEventListener("change",p):typeof c.addListener=="function"&&c.addListener(p)}}function Wo(){var v,c,p,h,u,d,m,b,w,C,K,S,L,x,f,T,X,te;Ho(),Fo(),Ye();try{if(window.localStorage.getItem(Ve)==="1"){const g=document.getElementById("skills-open-banner");g&&(g.hidden=!0)}}catch{}const t=new URLSearchParams(window.location.search),e=((v=t.get("tab"))==null?void 0:v.trim().toLowerCase())||"",o=((c=t.get("cat"))==null?void 0:c.trim().toLowerCase())||"";e==="submit"||e==="guide"?(q("guide"),Y(((p=t.get("sub"))==null?void 0:p.trim().toLowerCase())==="rules"?"rules":"start")):e==="coop"||o==="coop"?q("coop"):o&&It.has(o)&&(q("skills"),Je(o,!1)),M(),document.querySelectorAll(".nav-tab[data-tab]").forEach(g=>{g.addEventListener("click",()=>{const I=g.dataset.tab,O=I==="guide"?"guide":I==="coop"?"coop":"skills";if(q(O),O==="skills"){const R=document.getElementById("skills-grid");if(R&&R.clientWidth>0){const V=Pe(R);(V.slots!==H.slots||V.cols!==H.cols)&&M()}}})});const s=document.getElementById("lang-dropdown"),a=document.getElementById("lang-trigger");a==null||a.addEventListener("click",g=>{var O;g.stopPropagation();const I=(O=s==null?void 0:s.classList.toggle("open"))!=null?O:!1;a.setAttribute("aria-expanded",I?"true":"false")}),document.addEventListener("click",()=>{s==null||s.classList.remove("open"),a==null||a.setAttribute("aria-expanded","false")}),document.querySelectorAll("#lang-menu .lang-btn").forEach(g=>{g.addEventListener("click",()=>{k=g.dataset.lang==="en"?"en":"zh",s==null||s.classList.remove("open"),Ye(),M(),W==null||W.notifyContextChanged(ve,k)})}),(h=document.getElementById("btn-hero-goto-submit"))==null||h.addEventListener("click",()=>{q("guide"),Y("start"),window.scrollTo({top:0,behavior:"smooth"})}),(u=document.getElementById("btn-banner-goto-guide"))==null||u.addEventListener("click",()=>{U="stage",q("guide"),Y("start"),se(),window.scrollTo({top:0,behavior:"smooth"})}),(d=document.getElementById("btn-banner-dismiss"))==null||d.addEventListener("click",()=>{const g=document.getElementById("skills-open-banner");g&&(g.hidden=!0);try{window.localStorage.setItem(Ve,"1")}catch{}}),(m=document.getElementById("btn-coop-hero-submit"))==null||m.addEventListener("click",()=>{U="coop",q("guide"),Y("start"),se(),window.scrollTo({top:0,behavior:"smooth"})}),(b=document.getElementById("btn-coop-hero-howto"))==null||b.addEventListener("click",()=>{const g=document.getElementById("howto-modal");g&&(g.hidden=!1)}),(w=document.getElementById("coop-search"))==null||w.addEventListener("input",g=>{ct=g.target.value||"",M()}),document.querySelectorAll("#submit-template-pills .pill").forEach(g=>{g.addEventListener("click",()=>{const I=g.dataset.tpl;U=I==="coop"||I==="stage"||I==="panel"?I:"all",se()})}),document.querySelectorAll("#skill-submit-subnav .api-subtab").forEach(g=>{g.addEventListener("click",()=>{Y(g.dataset.sub==="rules"?"rules":"start")})}),(C=document.getElementById("btn-goto-rules"))==null||C.addEventListener("click",()=>{Y("rules"),window.scrollTo({top:0,behavior:"smooth"})}),document.querySelectorAll("#submit-channel-seg .seg-btn").forEach(g=>{g.addEventListener("click",()=>{ne=g.dataset.channel==="github"?"github":"cnb",se()})});const i=()=>{const g=wt(ne);Se(g).then(I=>{if(!I)return;const O=A();ee(O["submit.toastPromptCopied"]);const R=document.getElementById("btn-skill-copy-prompt-mini"),V=document.getElementById("lbl-mini-copy-prompt"),pe=document.getElementById("lbl-main-copy-prompt");R==null||R.classList.add("is-copied"),V&&(V.textContent=O["submit.miniCopied"]),pe&&(pe.textContent=O["submit.mainCopiedBtn"]),window.setTimeout(()=>{const Oe=A();R==null||R.classList.remove("is-copied"),V&&(V.textContent=Oe["submit.miniCopy"]),pe&&(pe.textContent=Oe["submit.mainCopyBtn"])},2200)})};(K=document.getElementById("btn-skill-copy-prompt"))==null||K.addEventListener("click",i),(S=document.getElementById("btn-skill-copy-prompt-mini"))==null||S.addEventListener("click",i),(L=document.getElementById("skill-search"))==null||L.addEventListener("input",g=>{lt=g.target.value||"",P=1,M()}),(x=document.getElementById("skill-sort"))==null||x.addEventListener("change",g=>{const I=g.target.value;he=I==="newest"||I==="downloads"||I==="likes"?I:"featured",P=1,M()}),document.querySelectorAll("#skill-cat-pills .pill").forEach(g=>{g.addEventListener("click",()=>{Je(g.dataset.cat||"all",!0)})});const n=()=>{window.clearTimeout($e),$e=window.setTimeout(()=>{if($e=0,ve!=="skills")return;const g=document.getElementById("skills-grid");if(!g||g.clientWidth<=0)return;const I=Pe(g);(I.slots!==H.slots||I.cols!==H.cols)&&M()},100)};if(typeof ResizeObserver!="undefined"){const g=new ResizeObserver(()=>n()),I=document.getElementById("skills-grid");I&&g.observe(I)}window.addEventListener("resize",n);const r=document.getElementById("detail-modal");(f=document.getElementById("btn-modal-close"))==null||f.addEventListener("click",()=>{D==null||D(),D=null,r&&(r.hidden=!0)}),r==null||r.addEventListener("click",g=>{g.target===r&&(D==null||D(),D=null,r.hidden=!0)});const l=document.getElementById("howto-modal");(T=document.getElementById("btn-howto-open"))==null||T.addEventListener("click",()=>{l&&(l.hidden=!1)}),(X=document.getElementById("btn-howto-close"))==null||X.addEventListener("click",()=>{l&&(l.hidden=!0)}),(te=document.getElementById("btn-howto-ok"))==null||te.addEventListener("click",()=>{l&&(l.hidden=!0)}),l==null||l.addEventListener("click",g=>{g.target===l&&(l.hidden=!0)}),Go(),ro(),Te(),W=Mt(()=>ve,()=>k),jo(),Zo()}function jo(){var n;const t=document.getElementById("support-author");(n=document.getElementById("btn-dismiss-support-author"))==null||n.addEventListener("click",()=>{t&&(t.hidden=!0)});const e=document.getElementById("support-author-card"),o=document.getElementById("btn-toggle-support-douyin"),s=document.getElementById("btn-collapse-support-douyin"),a=document.getElementById("support-douyin-drawer"),i=o==null?void 0:o.querySelector("[data-douyin-toggle-label]");if(e&&o&&a){const r=l=>{e.classList.toggle("is-douyin-open",l),o.setAttribute("aria-expanded",String(l)),a.setAttribute("aria-hidden",String(!l)),i&&(i.textContent=l?"收起":"关注 / 商务联系")};o.addEventListener("click",()=>{r(!e.classList.contains("is-douyin-open"))}),s==null||s.addEventListener("click",()=>r(!1))}document.querySelectorAll("[data-copy-douyin]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.copyDouyin||"846359441";Se(l).then(c=>{c&&ee(`已复制抖音号 ${l}`)});const v=r.textContent||`📋 复制抖音号 ${l}`;r.textContent=`✓ 已复制抖音号 ${l}`,window.setTimeout(()=>{r.textContent=v},1600)})})}function Dt(){document.querySelectorAll("[data-wjdl-bar]").forEach(e=>{e.hidden=!1});const t=document.getElementById("aliyun-edge-drawer");t&&(t.removeAttribute("data-dismissed"),t.hidden=!1)}function Zo(){document.querySelectorAll("[data-dismiss-wjdl-bar]").forEach(p=>{p.addEventListener("click",h=>{h.preventDefault();const u=p.closest("[data-wjdl-bar]");u&&(u.hidden=!0)})});const t=document.getElementById("aliyun-edge-drawer"),e=document.getElementById("btn-aliyun-edge-close");if(!t||!e)return;const o=document.getElementById("edge-tab-btn-qw"),s=document.getElementById("edge-tab-btn-ali"),a=document.getElementById("edge-tab-btn-wj"),i=document.getElementById("edge-tab-pane-qw"),n=document.getElementById("edge-tab-pane-ali"),r=document.getElementById("edge-tab-pane-wj"),l=document.getElementById("rail-seg-qw"),v=document.getElementById("rail-seg-wj"),c=p=>{const h=p==="qw",u=p==="ali",d=p==="wj";t.setAttribute("data-active-tab",p),o==null||o.classList.toggle("is-active",h),o==null||o.setAttribute("aria-selected",String(h)),s==null||s.classList.toggle("is-active",u),s==null||s.setAttribute("aria-selected",String(u)),a==null||a.classList.toggle("is-active",d),a==null||a.setAttribute("aria-selected",String(d)),i==null||i.classList.toggle("is-active",h),n==null||n.classList.toggle("is-active",u),r==null||r.classList.toggle("is-active",d)};o==null||o.addEventListener("click",()=>c("qw")),s==null||s.addEventListener("click",()=>c("ali")),a==null||a.addEventListener("click",()=>c("wj")),l==null||l.addEventListener("mouseenter",()=>{t.getAttribute("data-active-tab")==="wj"&&c("qw")}),v==null||v.addEventListener("mouseenter",()=>c("wj")),t.addEventListener("mouseleave",()=>{document.activeElement instanceof HTMLElement&&t.contains(document.activeElement)&&document.activeElement.blur()});try{window.localStorage.removeItem("zhaocaimao_aliyun_drawer_dismissed_at")}catch{}e.addEventListener("click",p=>{p.preventDefault(),t.setAttribute("data-dismissed","1"),t.hidden=!0})}Wo();
