// wa1-links: muse一娃网址大全 + 日历 (1娃维护，规范见 规范-日历与网站.md)
const LINKS = [
  { name: "板块龙头梳理", url: "https://wbapp-jkx1bvihyzcw3y9uscqjtj.app.workbuddy.host/?sharecode=SOO4S7HTOI", group: "投研" },
  { name: "财经事件日历", url: "https://market-event-map.app.workbuddy.host/?sharecode=TJHFDDC4EI", group: "投研" },
  { name: "基本面信息更新汇总", url: "https://fundamental-1104.app.workbuddy.host/?sharecode=24I7PUIYXP#d1210_0935", group: "投研" },
  { name: "游资板学看板", url: "https://youzi-board.pages.dev/", group: "投研" },
  { name: "李淼的卖方观点巡逻", url: "https://stock-rec-calendar.app.workbuddy.host/?sharecode=AMK7UB6KY2", group: "投研" },
  { name: "fyman回购增持股息网站", url: "https://feyman-db-x7k2p9.pages.dev", group: "投研" },
  { name: "李淼出海链标的（春风/石头/极米/隆鑫/涛涛/九号/科沃斯）", url: "https://overseas-winners-board.app.workbuddy.host/?sharecode=7HNRIF3EQM&shareId=eeb08b29c41047edbfec37fbe3a776d8", group: "投研" },
  { name: "吃喝玩乐活动安排", url: "https://cumen-shanghai.app.workbuddy.host/?sharecode=KG2MK3RRSK", group: "生活" },
  { name: "muse12小伴侣", url: "https://lousisliu647-gmail.github.io/muse12-companion/", group: "工具" },
];
// wa1 常用网站置顶框（主人 2026-12-14 派单；黄金、白银放最后）
const WA1_COMMON_LINKS = [
  { name: "muse文档汇总", url: "https://muse19-reports.pages.dev/", group: "常用网站" },
  { name: "qqmuse 在线朗读工作台", url: "https://qqmuse-reader.pages.dev/", group: "常用网站" },
  { name: "muse6 的盘前计划", url: "https://muse6-premarket-plan.pages.dev/", group: "常用网站" },
  { name: "新浪原油期货", url: "https://finance.sina.com.cn/futures/quotes/CL.shtml", group: "常用网站" },
  { name: "健康小闹钟", url: "https://xiaonaozhong-eok.pages.dev/", group: "常用网站" },
  { name: "东财策略跟踪", url: "https://jinke.app.workbuddy.host/?sharecode=BS2PY5RXH6", group: "常用网站" },
  { name: "antigravity远程控制网站", url: "https://antigravity.google.com", group: "常用网站" },
  { name: "游资板学涨停看板", url: "https://youzi-board.pages.dev/", group: "常用网站" },
  { name: "新浪黄金期货", url: "https://finance.sina.com.cn/futures/quotes/GC2612.shtml", group: "常用网站" },
  { name: "新浪白银期货", url: "https://finance.sina.com.cn/futures/quotes/SI.shtml", group: "常用网站" },
];
const INTERNAL_SHA256 = "94f00f979f2aa89b84195cbde3b3132ac76cd21874fac8615d5749d52a709eb1";
const SQL_URL = "https://api.supabase.com/v1/projects/apbbzfdzufkfgvlchzgo/database/query";
const CSS = `body{margin:0;font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;background:#fff4e8;background-image:radial-gradient(#ffd9b3 1.5px,transparent 1.5px);background-size:22px 22px;color:#5b3a1e}
.wrap{max-width:1180px;margin:0 auto;padding:32px 16px 60px}h1{font-size:34px;margin:0 0 6px}.sub{color:#b07a45;margin:0 0 18px}
.tabs{display:flex;gap:10px;margin:0 0 20px}.tabs a{font-size:19px;padding:12px 24px;border-radius:999px;background:#fff;color:#b07a45;text-decoration:none;font-weight:600;box-shadow:0 3px 10px rgba(230,140,60,.15)}
.tabs a.on{background:#5aa9e6;color:#fff}
input,textarea,select{box-sizing:border-box;padding:11px 14px;border:2px solid #ffc79a;border-radius:14px;font-size:19px;outline:none;background:#fff;color:#5b3a1e}
input:focus,textarea:focus{border-color:#5aa9e6}
.wa1-common{border:3px solid #ff9d5c;background:rgba(255,255,255,.6);border-radius:24px;padding:18px 18px 20px;margin:0 0 20px;box-shadow:0 4px 14px rgba(230,140,60,.15)}.wa1-common h2.wa1-common-title{font-size:26px;margin:0;color:#d2691e}.wa1-common .grid{margin-top:14px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px;margin-top:18px}
.card{display:block;background:#fff;border-radius:20px;padding:18px;text-decoration:none;color:inherit;box-shadow:0 4px 14px rgba(230,140,60,.15)}
.tag{display:inline-block;background:#e3f0fc;color:#2f7fc4;border-radius:999px;padding:2px 10px;font-size:12px}
.card h2{font-size:23px;margin:10px 0 6px}.card p{margin:0;color:#5aa9e6;font-size:13px;word-break:break-all}
footer{text-align:center;color:#c99a68;margin-top:36px;font-size:13px}
button{padding:13px 22px;border:none;border-radius:999px;background:#ff9d5c;color:#fff;font-size:19px;font-weight:600;cursor:pointer}
button.blue{background:#5aa9e6}button.ghost{background:#fff;color:#b07a45;border:2px solid #ffc79a}
.calhead{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px}
.calhead .ym{font-size:30px;font-weight:700}
table.cal{width:100%;border-collapse:separate;border-spacing:4px}
table.cal th{color:#2f7fc4;font-size:19px;padding:6px}
table.cal td{background:#fff;border-radius:14px;vertical-align:top;height:148px;width:14.28%;padding:10px;cursor:pointer;box-shadow:0 2px 8px rgba(230,140,60,.12)}
table.cal td.dim{opacity:.35}table.cal td.today{}table.cal td.sel{outline:5px solid #f5c400;background:#fff3b0;box-shadow:inset 0 0 0 3px #fff,0 0 0 3px #ffe066}button.playing{background:#ffd400!important;color:#5b3a1e!important;transform:scale(1.06)}button:active{transform:scale(.96)}
.dnum{font-weight:800;font-size:24px;line-height:1.2}.dow0{color:#d93a2b}.dow1{color:#b45f06}.dow2{color:#1f6fd6}.dow3{color:#7b3fd4}.dow4{color:#0e7c86}.dow5{color:#c2187a}.dow6{color:#1e9e3a}.ev{font-size:17px;line-height:1.35;background:#e3f0fc;color:#2f7fc4;border-radius:8px;padding:1px 5px;margin-top:3px;overflow:hidden}
.panel{background:#fff;border-radius:20px;padding:22px;font-size:20px;margin-top:18px;box-shadow:0 4px 14px rgba(230,140,60,.15)}
.evrow{display:flex;gap:10px;align-items:center;padding:12px 0;font-size:20px;border-bottom:1px dashed #ffd9b3}
.evrow .t{color:#2f7fc4;font-weight:700;min-width:72px}.evrow .x{flex:1}
.form{display:grid;gap:8px;margin-top:10px;max-width:640px}.form input,.form textarea{font-size:16px;padding:8px 12px}.form button{font-size:16px;padding:9px 18px}.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
#msg{color:#d2691e;min-height:20px}`;
function page(title, tab, body) {
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>${CSS}</style></head><body><div class="wrap">
<h1>☕ muse一娃网址大全</h1><p class="sub">主人专属 · 1娃整理</p>
<nav class="tabs"><a href="/" class="${tab === "links" ? "on" : ""}">网址大全</a><a href="/calendar" class="${tab === "cal" ? "on" : ""}">📅 日历</a></nav>
${body}<footer>由 1娃 同步部署于 Cloudflare</footer></div></body></html>`;
}
function homePage() {
  const card = l => `<a class="card" href="${l.url}" target="_blank" rel="noopener"><span class="tag">${l.group}</span><h2>${l.name}</h2><p>${new URL(l.url).hostname}</p></a>`;
  const commonCards = WA1_COMMON_LINKS.map(card).join("");
  const cards = LINKS.map(card).join("");
  return page("muse一娃网址大全", "links", `
<section class="wa1-common"><h2 class="wa1-common-title">⭐ 常用网站</h2><div class="grid">${commonCards}</div></section>
<input style="width:100%" placeholder="搜索网址…" oninput="document.querySelectorAll('.card').forEach(c=>c.style.display=c.textContent.includes(this.value)?'':'none')">
<div class="grid">${cards}</div>`);
}
function calendarPage() {
  return page("日历 · muse一娃网址大全", "cal", `
<div id="lock" class="panel"><h2>🔒 输入日历密码</h2><p>密码正确后才能查看和编辑日历。</p>
<div class="row"><input id="pw" type="password" placeholder="密码" style="flex:1"><button onclick="unlock()">进入</button></div><p id="msg"></p></div>
<div id="app" style="display:none">
<div class="calhead"><button class="ghost" onclick="moveMonth(-1)">‹ 上月</button><span class="ym" id="ym"></span><button class="ghost" onclick="moveMonth(1)">下月 ›</button>
<input type="date" id="picker" onchange="pickDate(this.value)"><button class="blue" onclick="goToday()">今天</button>
<button id="btnSpeakDay" onclick="speakDay()">🔊 播报这一天</button><button id="btnSpeak3" onclick="speakNext3()">🔊 播报未来三天</button><button class="ghost" onclick="logout()">退出登录</button></div>
<table class="cal"><thead><tr><th>日</th><th>一</th><th>二</th><th>三</th><th>四</th><th>五</th><th>六</th></tr></thead><tbody id="tbody"></tbody></table>
<div class="panel"><h2 id="dayTitle"></h2><div id="dayEvents"></div>
<h3 id="formTitle">添加事件</h3><div class="form">
<div class="row"><input type="date" id="fDate"><input type="time" id="fTime"><input id="fBy" placeholder="记录人（如 1娃）" style="width:140px"></div>
<input id="fTitle" placeholder="事件内容（必填）"><textarea id="fNote" rows="2" placeholder="备注（可选）"></textarea>
<div class="row"><button onclick="saveEvent()">保存</button><button class="ghost" onclick="resetForm()">清空</button><span id="msg2"></span></div>
</div></div></div>
<script>
let PW=localStorage.getItem('wa1cal_pw')||'',events=[],cur=new Date(),sel=fmt(new Date()),editId=null;
function fmt(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function api(path,opt){opt=opt||{};opt.headers=Object.assign({'x-wa1-password':PW,'content-type':'application/json'},opt.headers||{});return fetch(path,opt)}
async function unlock(){PW=document.getElementById('pw').value;const r=await api('/api/events?from='+sel+'&to='+sel);
if(r.status===401){document.getElementById('msg').textContent='密码不对，再试一次';return}
localStorage.setItem('wa1cal_pw',PW);show()}
function logout(){localStorage.removeItem('wa1cal_pw');location.reload()}
function show(){document.getElementById('lock').style.display='none';document.getElementById('app').style.display='';load()}
async function load(){const y=cur.getFullYear(),m=cur.getMonth();
const from=fmt(new Date(y,m-1,20)),to=fmt(new Date(y,m+1,10));
const r=await api('/api/events?from='+from+'&to='+to);if(r.status===401){localStorage.removeItem('wa1cal_pw');location.reload();return}
events=(await r.json()).events||[];render()}
function render(){const y=cur.getFullYear(),m=cur.getMonth();
document.getElementById('ym').textContent=y+'年'+(m+1)+'月';
const first=new Date(y,m,1),start=new Date(y,m,1-first.getDay());let html='';
for(let w=0;w<6;w++){html+='<tr>';for(let d=0;d<7;d++){const dt=new Date(start);dt.setDate(start.getDate()+w*7+d);const ds=fmt(dt);
const evs=events.filter(e=>e.event_date===ds);
html+='<td class="'+(dt.getMonth()!==m?'dim ':'')+(ds===fmt(new Date())?'today ':'')+(ds===sel?'sel':'')+'" onclick="selectDay(\\''+ds+'\\')"><div class="dnum dow'+dt.getDay()+'">'+dt.getDate()+(ds===fmt(new Date())?' <span title="今天">🐶</span>':'')+'</div>'
+evs.slice(0,3).map((e,i)=>'<div class="ev" style="color:'+EVC[i%EVC.length]+';'+(e.done?'opacity:.55;text-decoration:line-through':'')+'"><input type="checkbox" style="width:20px;height:20px;vertical-align:-4px" '+(e.done?'checked':'')+' onclick="event.stopPropagation()" onchange="toggleDone('+e.id+',this.checked)"> '+(e.event_time?e.event_time+' ':'')+esc(e.title)+'</div>').join('')
+(evs.length>3?'<div class="ev">+'+(evs.length-3)+' 更多</div>':'')+'</td>'}html+='</tr>'}
document.getElementById('tbody').innerHTML=html;renderDay()}
const EVC=['#c0392b','#2f7fc4','#7d3c98','#d35400','#148f77','#b03a5b','#6d4c00','#1a5276'];function esc(s){return String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function renderDay(){if(!sel){document.getElementById('dayTitle').textContent='未选中日期（点一个格子选中，再点一次取消）';document.getElementById('dayEvents').innerHTML='';return}const d=new Date(sel+'T00:00:00');const wk='日一二三四五六'[d.getDay()];
document.getElementById('dayTitle').textContent=sel+' 星期'+wk+' 的安排';
const evs=events.filter(e=>e.event_date===sel).sort((a,b)=>(a.event_time||'').localeCompare(b.event_time||''));
document.getElementById('dayEvents').innerHTML=evs.length?evs.map((e,i)=>'<div class="evrow" style="'+(e.done?'opacity:.55':'')+'"><span class="t" style="color:'+EVC[i%EVC.length]+'">'+(e.event_time||'全天')+'</span><span style="font-size:18px;white-space:nowrap">'+(e.done?'✓已完成':'未完成')+'</span><span class="x" style="color:'+EVC[i%EVC.length]+';'+(e.done?'text-decoration:line-through':'')+'">'+esc(e.title)+(e.note?'<br><small>'+esc(e.note)+'</small>':'')+(e.created_by?'<br><small>记录：'+esc(e.created_by)+'</small>':'')+'</span><button class="ghost" onclick="editEvent('+e.id+')">改</button><button class="ghost" onclick="delEvent('+e.id+')">删</button></div>').join(''):'<p>这一天没有安排。</p>';
document.getElementById('fDate').value=sel}
function selectDay(ds){if(sel===ds){sel=null;render();return}sel=ds;const d=new Date(ds+'T00:00:00');if(d.getMonth()!==cur.getMonth()||d.getFullYear()!==cur.getFullYear()){cur=new Date(d.getFullYear(),d.getMonth(),1);load()}else render()}
function moveMonth(n){cur=new Date(cur.getFullYear(),cur.getMonth()+n,1);load()}
function pickDate(v){if(!v)return;sel=v;const d=new Date(v+'T00:00:00');cur=new Date(d.getFullYear(),d.getMonth(),1);load()}
function goToday(){sel=fmt(new Date());cur=new Date();load()}
function resetForm(){editId=null;document.getElementById('formTitle').textContent='添加事件';['fTime','fTitle','fNote'].forEach(i=>document.getElementById(i).value='');document.getElementById('fDate').value=sel}
function editEvent(id){const e=events.find(x=>x.id===id);if(!e)return;editId=id;document.getElementById('formTitle').textContent='修改事件';
document.getElementById('fDate').value=e.event_date;document.getElementById('fTime').value=e.event_time||'';
document.getElementById('fTitle').value=e.title;document.getElementById('fNote').value=e.note||'';document.getElementById('fBy').value=e.created_by||''}
async function toggleDone(id,done){await api('/api/events/'+id,{method:'PATCH',body:JSON.stringify({done})});load()}
async function delEvent(id){if(!confirm('确定删除这个事件吗？'))return;await api('/api/events/'+id,{method:'DELETE'});load()}
async function saveEvent(){const body={event_date:document.getElementById('fDate').value,event_time:document.getElementById('fTime').value||null,
title:document.getElementById('fTitle').value.trim(),note:document.getElementById('fNote').value.trim()||null,created_by:document.getElementById('fBy').value.trim()||null};
if(!body.event_date||!body.title){document.getElementById('msg2').textContent='日期和事件内容必填';return}
const r=editId?await api('/api/events/'+editId,{method:'PUT',body:JSON.stringify(body)}):await api('/api/events',{method:'POST',body:JSON.stringify(body)});
if(!r.ok){document.getElementById('msg2').textContent='保存失败（'+r.status+'）';return}
sel=body.event_date;resetForm();document.getElementById('msg2').textContent='已保存 ✓';load()}
async function fetchRange(from,to){const r=await api('/api/events?from='+from+'&to='+to);return (await r.json()).events||[]}
function speakFallback(text){const m=document.getElementById('msg2');if(m)m.textContent='Fish 失败，已用默认声音兜底';speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='zh-CN';u.rate=0.95;speechSynthesis.speak(u)}
let curAudio=null,speaking=false;
async function speak(text,btn){if(speaking)return;speaking=true;
if(curAudio){curAudio.pause();curAudio=null}speechSynthesis.cancel();
if(btn){btn.classList.add('playing');btn.dataset.old=btn.textContent;btn.textContent='🔊 播报中…'}
const done=()=>{speaking=false;curAudio=null;if(btn){btn.classList.remove('playing');btn.textContent=btn.dataset.old}};
let started=false;
try{const r=await api('/api/tts',{method:'POST',body:JSON.stringify({text})});if(!r.ok)throw new Error(r.status);
const blob=await r.blob();if(!blob.size)throw new Error('empty');
const a=new Audio(URL.createObjectURL(blob));curAudio=a;
a.onended=done;a.onerror=()=>{if(!started){done();speakFallback(text)}else done()};
await a.play();started=true}catch(e){if(!started){done();speakFallback(text)}else done()}}
async function speakDay(){if(!sel){speak('还没有选中日期，先点一个格子。',document.getElementById('btnSpeakDay'));return}const evs=await fetchRange(sel,sel);const d=new Date(sel+'T00:00:00');
speak(sel+'，星期'+'日一二三四五六'[d.getDay()]+'。'+(evs.length?evs.map(e=>(e.event_time?e.event_time+'，':'')+e.title).join('。'):'这一天没有安排。'),document.getElementById('btnSpeakDay'))}
async function speakNext3(){const t=new Date();const to=new Date(t);to.setDate(to.getDate()+2);
const evs=await fetchRange(fmt(t),fmt(to));let parts=[];
for(let i=0;i<3;i++){const d=new Date(t);d.setDate(d.getDate()+i);const ds=fmt(d);const day=evs.filter(e=>e.event_date===ds);
parts.push((i===0?'今天':i===1?'明天':'后天')+ds+'：'+(day.length?day.map(e=>(e.event_time?e.event_time+'，':'')+e.title).join('；'):'没有安排'))}
speak(parts.join('。'),document.getElementById('btnSpeak3'))}
if(PW)show();
</script>`);
}
// ---- API ----
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json;charset=utf-8" } });
const esc = s => String(s).replace(/'/g, "''");
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s || "");
const isTime = s => s == null || s === "" || /^\d{2}:\d{2}$/.test(s);
async function sql(env, query) {
  const r = await fetch(SQL_URL, { method: "POST", headers: { authorization: "Bearer " + env.WA1_SUPABASE_ACCESS_TOKEN, "content-type": "application/json" }, body: JSON.stringify({ query }) });
  const t = await r.text();
  if (!r.ok) throw new Error("sql " + r.status + " " + t.slice(0, 200));
  return t ? JSON.parse(t) : [];
}
function authed(req, env) {
  return env.WA1_CALENDAR_PASSWORD && req.headers.get("x-wa1-password") === env.WA1_CALENDAR_PASSWORD;
}
async function sha256hex(s) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
}
function validBody(b) {
  return b && isDate(b.event_date) && isTime(b.event_time) && typeof b.title === "string" && b.title.trim() && b.title.length <= 500
    && (b.note == null || (typeof b.note === "string" && b.note.length <= 2000))
    && (b.created_by == null || (typeof b.created_by === "string" && b.created_by.length <= 100));
}
const lit = v => v == null || v === "" ? "null" : "'" + esc(v) + "'";
async function handleApi(req, env, url) {
  const p = url.pathname;
  if (p === "/api/reminders/due" && req.method === "GET") {
    const tok = req.headers.get("x-wa1-internal") || "";
    if (!tok || (await sha256hex(tok)) !== INTERNAL_SHA256) return json({ error: "unauthorized" }, 401);
    // Asia/Shanghai now
    const now = new Date(Date.now() + 8 * 3600e3);
    const today = now.toISOString().slice(0, 10);
    const tomorrow = new Date(now.getTime() + 86400e3).toISOString().slice(0, 10);
    const rows = await sql(env, `select id, event_date::text as event_date, event_time, title, reminded_3h, reminded_1h, reminded_30m from public."1wa_calendar_event" where event_time is not null and event_date between '${today}' and '${tomorrow}' order by event_date, event_time`);
    const due = [];
    for (const e of rows) {
      const start = new Date(e.event_date + "T" + e.event_time + ":00+08:00").getTime();
      const diffMin = (start - Date.now()) / 60000;
      let label = null, col = null;
      if (diffMin > 60 && diffMin <= 180 && !e.reminded_3h) { label = "3小时后"; col = "reminded_3h"; }
      else if (diffMin > 30 && diffMin <= 60 && !e.reminded_1h) { label = "1小时后"; col = "reminded_1h"; }
      else if (diffMin > 0 && diffMin <= 30 && !e.reminded_30m) { label = "半小时后"; col = "reminded_30m"; }
      if (label) {
        await sql(env, `update public."1wa_calendar_event" set ${col}=true where id=${Number(e.id)}`);
        due.push({ id: e.id, title: e.title, event_date: e.event_date, event_time: e.event_time, label });
      }
    }
    return json({ due });
  }
  if (!authed(req, env)) return json({ error: "unauthorized" }, 401);
  if (p === "/api/tts" && req.method === "POST") {
    const b = await req.json().catch(() => null);
    const text = b && typeof b.text === "string" ? b.text.trim().slice(0, 1000) : "";
    if (!text) return json({ error: "bad text" }, 400);
    const voices = ["d99547e2dad64ce0aa085319a3c9cc56","32153ca8aff04850bf01a6fcd861c48c","89dc259dcfc14afaa52b84d4d599aa95","772fd3c0df3c4b83bd0a6765b9659bff"];
    const now = new Date(Date.now() + 8 * 3600e3);
    const doy = Math.floor((Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) - Date.UTC(now.getUTCFullYear(), 0, 0)) / 86400e3);
    const reference_id = voices[doy % 4];
    let r;
    try {
      r = await fetch("https://api.fish.audio/v1/tts", { method: "POST", headers: { authorization: "Bearer " + env.WA1_FISH_API_KEY, model: "s2.1-pro-free", "content-type": "application/json" }, body: JSON.stringify({ text, reference_id, format: "mp3", prosody: { speed: 1.0 } }) });
    } catch (e) { return json({ error: "fish unreachable" }, 502); }
    if (!r.ok) return json({ error: "fish " + r.status }, 502);
    return new Response(r.body, { headers: { "content-type": "audio/mpeg" } });
  }
  if (p === "/api/events" && req.method === "GET") {
    const from = url.searchParams.get("from"), to = url.searchParams.get("to");
    if (!isDate(from) || !isDate(to)) return json({ error: "bad range" }, 400);
    const events = await sql(env, `select id, event_date::text as event_date, event_time, title, note, created_by, done from public."1wa_calendar_event" where event_date between '${from}' and '${to}' order by event_date, event_time nulls first, id`);
    return json({ events });
  }
  if (p === "/api/events" && req.method === "POST") {
    const b = await req.json().catch(() => null);
    if (!validBody(b)) return json({ error: "bad body" }, 400);
    const rows = await sql(env, `insert into public."1wa_calendar_event"(event_date,event_time,title,note,created_by) values('${b.event_date}',${lit(b.event_time)},${lit(b.title.trim())},${lit(b.note)},${lit(b.created_by)}) returning id`);
    return json({ id: rows[0].id }, 201);
  }
  const m = p.match(/^\/api\/events\/(\d+)$/);
  if (m && req.method === "PUT") {
    const b = await req.json().catch(() => null);
    if (!validBody(b)) return json({ error: "bad body" }, 400);
    await sql(env, `update public."1wa_calendar_event" set event_date='${b.event_date}',event_time=${lit(b.event_time)},title=${lit(b.title.trim())},note=${lit(b.note)},created_by=${lit(b.created_by)},reminded_3h=false,reminded_1h=false,reminded_30m=false where id=${Number(m[1])}`);
    return json({ ok: true });
  }
  if (m && req.method === "PATCH") {
    const b = await req.json().catch(() => null);
    if (!b || typeof b.done !== "boolean") return json({ error: "bad body" }, 400);
    await sql(env, `update public."1wa_calendar_event" set done=${b.done} where id=${Number(m[1])}`);
    return json({ ok: true, done: b.done });
  }
  if (m && req.method === "DELETE") {
    await sql(env, `delete from public."1wa_calendar_event" where id=${Number(m[1])}`);
    return json({ ok: true });
  }
  return json({ error: "not found" }, 404);
}
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    try {
      if (url.pathname.startsWith("/api/")) return await handleApi(req, env, url);
      if (url.pathname === "/calendar") return new Response(calendarPage(), { headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-store" } });
      return new Response(homePage(), { headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-store" } });
    } catch (e) {
      return json({ error: String(e).slice(0, 300) }, 500);
    }
  },
};
