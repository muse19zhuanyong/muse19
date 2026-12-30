// wa1-links: muse一娃网址大全 + 日历 (1娃维护，规范见 规范-日历与网站.md)
const LINKS = [
  { name: "板块龙头梳理", url: "https://wbapp-jkx1bvihyzcw3y9uscqjtj.app.workbuddy.host/?sharecode=SOO4S7HTOI", group: "投研" },
  { name: "财经事件日历", url: "https://market-event-map.app.workbuddy.host/?sharecode=TJHFDDC4EI", group: "投研" },
  { name: "基本面信息更新汇总", url: "https://fundamental-1104.app.workbuddy.host/?sharecode=24I7PUIYXP#d1210_0935", group: "投研" },
  { name: "小蜗游资板学跟踪", url: "https://youzi-board.pages.dev/", group: "投研" },
  { name: "十位游资选股看板", url: "https://wa1-links.muse19zhuanyong.workers.dev/youzi", group: "投研" },
  { name: "李淼的卖方观点巡逻", url: "https://stock-rec-calendar.app.workbuddy.host/?sharecode=AMK7UB6KY2", group: "投研" },
  { name: "fyman回购增持股息网站", url: "https://feyman-db-x7k2p9.pages.dev", group: "投研" },
  { name: "李淼出海链标的（春风/石头/极米/隆鑫/涛涛/九号/科沃斯）", url: "https://overseas-winners-board.app.workbuddy.host/?sharecode=7HNRIF3EQM&shareId=eeb08b29c41047edbfec37fbe3a776d8", group: "投研" },
  { name: "李淼的模型数据跟踪", url: "https://industry-chain-tracker.app.workbuddy.host/?sharecode=I6FVOXMQLK#s3", group: "投研" },
  { name: "cue01和9wa的机器人网站", url: "https://audiobook-listener.giant-coffee.workers.dev/robots", group: "投研" },
  { name: "吃喝玩乐活动安排", url: "https://cumen-shanghai.app.workbuddy.host/?sharecode=KG2MK3RRSK", group: "生活" },
  { name: "cue01听书空间", url: "https://audiobook-listener.giant-coffee.workers.dev/", group: "生活" },
  { name: "muse新窗听书", url: "https://museoutlook-sleep-window.pages.dev", group: "生活", keywords: "muse新窗听书 费曼书籍听书系列 muse6专区 muse6与费曼共用专区" },
  { name: "muse12小伴侣", url: "https://lousisliu647-gmail.github.io/muse12-companion/", group: "工具" },
];
// wa1 常用网站置顶框（主人 2026-12-14 派单；黄金、白银放最后）
const WA1_COMMON_LINKS = [
  { name: "muse文档汇总", url: "https://muse19-reports.pages.dev/", group: "常用网站" },
  { name: "qqmuse 在线朗读工作台", url: "https://qqmuse-reader.pages.dev/", group: "常用网站", keywords: "muse小窗听书" },
  { name: "muse6 的盘前计划", url: "https://muse6-premarket-plan.pages.dev/", group: "常用网站" },
  { name: "新浪原油期货", url: "https://finance.sina.com.cn/futures/quotes/CL.shtml", group: "常用网站" },
  { name: "健康小闹钟", url: "https://xiaonaozhong-eok.pages.dev/", group: "常用网站" },
  { name: "东财策略跟踪", url: "https://jinke.app.workbuddy.host/?sharecode=BS2PY5RXH6", group: "常用网站" },
  { name: "antigravity远程控制网站", url: "https://antigravity.google.com", group: "常用网站" },
  { name: "小蜗游资板学跟踪", url: "https://youzi-board.pages.dev/", group: "常用网站" },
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
<nav class="tabs"><a href="/" class="${tab === "links" ? "on" : ""}">网址大全</a><a href="/calendar" class="${tab === "cal" ? "on" : ""}">📅 日历</a><a href="/youzi" class="${tab === "youzi" ? "on" : ""}">🔥 十位游资选股看板</a><a href="/yuandian" class="${tab === "yuandian" ? "on" : ""}">📊 源点周报</a></nav>
${body}<footer>由 1娃 同步部署于 Cloudflare</footer></div></body></html>`;
}
function homePage() {
  const card = l => `<a class="card" href="${l.url}" target="_blank" rel="noopener" data-search="${l.keywords || ""}"><span class="tag">${l.group}</span><h2>${l.name}</h2><p>${new URL(l.url).hostname}</p></a>`;
  const commonCards = WA1_COMMON_LINKS.map(card).join("");
  const cards = LINKS.map(card).join("");
  return page("muse一娃网址大全", "links", `
<section class="wa1-common"><h2 class="wa1-common-title">⭐ 常用网站</h2><div class="grid">${commonCards}</div></section>
<input style="width:100%" placeholder="搜索网址…" oninput="document.querySelectorAll('.card').forEach(c=>c.style.display=(c.textContent+(c.dataset.search||'')).includes(this.value)?'':'none')">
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
// ---- 十位游资选股看板 /youzi（公开只读，主人 2026-12-17 授权；数据源为公开桶 JSON，前端 fetch，无任何密钥）----
function youziPage() {
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>十位游资选股看板 · muse一娃网址大全</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;background:#FFF4E8;background-image:radial-gradient(#FFD9B3 1.5px,transparent 1.5px);background-size:22px 22px;color:#5B3A1E}
.wrap{max-width:1180px;margin:0 auto;padding:28px 16px 60px}h1{font-size:32px;margin:0 0 6px}.sub{color:#B07A45;margin:0 0 16px;line-height:1.6}
.tabs{display:flex;gap:10px;margin:0 0 20px;flex-wrap:wrap}.tabs a{font-size:18px;padding:11px 22px;border-radius:999px;background:#fff;color:#B07A45;text-decoration:none;font-weight:600;box-shadow:0 3px 10px rgba(230,140,60,.15)}
.tabs a.on{background:#FF7A45;color:#fff}
.panel{background:#fff;border-radius:20px;padding:20px;margin:0 0 18px;box-shadow:0 4px 14px rgba(230,140,60,.15)}
.panel h2{margin:0 0 12px;font-size:24px;color:#E85D3F}.panel h3{margin:16px 0 8px;color:#2B8AE2}
select{max-width:100%;padding:11px 14px;border:2px solid #FFC79A;border-radius:14px;font-size:17px;background:#fff;color:#5B3A1E;outline:none}
select:focus{border-color:#0EA5E9}.row{display:flex;gap:12px;flex-wrap:wrap;align-items:center}
.up{color:#E85D3F;font-weight:700}.down{color:#2B8AE2;font-weight:700}.flat{color:#B07A45;font-weight:700}
.tag{display:inline-block;background:#E3F0FC;color:#2B8AE2;border-radius:999px;padding:2px 10px;font-size:12px;margin:2px 4px 2px 0}
.tag.hot{background:#FFE3D6;color:#E85D3F}
.scorewrap{display:flex;gap:18px;align-items:center;flex-wrap:wrap}.bigscore{font-size:56px;font-weight:800;color:#E85D3F;line-height:1}
.bar{flex:1;min-width:200px;height:18px;background:#E3F0FC;border-radius:999px;overflow:hidden}.bar i{display:block;height:100%;background:linear-gradient(90deg,#0EA5E9,#FF7A45,#E85D3F);border-radius:999px}
.stats{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin-top:14px}
.stat{background:#FFF4E8;border:1px solid #FFD9B3;border-radius:16px;padding:12px}.stat b{display:block;font-size:24px;color:#E85D3F}.stat span{font-size:13px;color:#B07A45}
.stat.blue b{color:#2B8AE2}
.idx{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}.idx div{background:#fff;border:2px solid #FFC79A;border-radius:14px;padding:8px 12px;font-size:15px}
.tablewrap{overflow-x:auto;-webkit-overflow-scrolling:touch}table{width:100%;border-collapse:collapse;min-width:860px;font-size:15px}
th{background:#FFE3D6;color:#E85D3F;text-align:left;padding:10px 8px;white-space:nowrap}td{padding:10px 8px;border-bottom:1px dashed #FFD9B3;vertical-align:top}
tr:hover td{background:#FFF9F2}.code{color:#B07A45;font-size:13px}.small{font-size:13px;color:#8A6A4A;line-height:1.55}
.switchbar{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 16px}
.switchbar button{padding:10px 16px;border:2px solid #FFC79A;border-radius:999px;background:#fff;color:#B07A45;font-size:16px;font-weight:600;cursor:pointer}
.switchbar button.on{background:#2B8AE2;border-color:#2B8AE2;color:#fff}
.persona{border-top:6px solid #FF7A45}.persona.alt{border-top-color:#0EA5E9}
.persona h2{color:#5B3A1E}.oneliner{font-size:17px;line-height:1.65;color:#8A5A2B}
details{margin:12px 0;background:#FFF9F2;border:1px solid #FFD9B3;border-radius:16px;padding:12px 16px}
summary{cursor:pointer;font-weight:700;color:#2B8AE2;font-size:17px}
details p,details li{line-height:1.7;font-size:15px}details h4{margin:14px 0 4px;color:#E85D3F}
.empty{padding:22px;text-align:center;color:#2B8AE2;background:#E3F0FC;border-radius:16px;font-size:17px}
#status{color:#E85D3F;min-height:22px}footer{text-align:center;color:#C99A68;margin-top:36px;font-size:13px;line-height:1.7}
.audiocard{background:linear-gradient(135deg,#FFF1E3,#EAF5FE);border:2px solid #FFC79A;border-radius:20px;padding:18px 20px;margin:0 0 18px;box-shadow:0 4px 14px rgba(230,140,60,.15)}
.audiocard.emptyaudio{padding:13px 20px;color:#B07A45;font-size:15px;text-align:center;background:#FFF9F2}
.audiohead{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:0 0 6px}
.audiohead h2{margin:0;font-size:24px;color:#E85D3F}
.voicebadge{display:inline-block;background:#2B8AE2;color:#fff;border-radius:999px;padding:5px 14px;font-size:15px;font-weight:700}
.audiometa{color:#8A5A2B;font-size:15px;line-height:1.6;margin:0 0 12px}
.playerrow{display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.playbtn{flex:0 0 auto;width:58px;height:58px;border:none;border-radius:50%;background:#FF7A45;color:#fff;font-size:24px;cursor:pointer;box-shadow:0 4px 12px rgba(232,93,63,.35)}
.playbtn:hover{background:#E85D3F}
.progresswrap{flex:1;min-width:180px}
.progresswrap input[type=range]{width:100%;accent-color:#FF7A45;height:28px;cursor:pointer}
.timelabel{font-size:14px;color:#2B8AE2;font-weight:700;white-space:nowrap}
.speedbar{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.speedbtn{padding:7px 12px;border:2px solid #FFC79A;border-radius:999px;background:#fff;color:#B07A45;font-size:14px;font-weight:700;cursor:pointer}
.speedbtn.on{background:#2B8AE2;border-color:#2B8AE2;color:#fff}
.dlbtn{display:inline-block;padding:8px 14px;border:2px solid #2B8AE2;border-radius:999px;background:#fff;color:#2B8AE2;font-size:14px;font-weight:700;text-decoration:none}
.dlbtn:hover{background:#E3F0FC}
.audioscript{white-space:pre-wrap;line-height:1.8;font-size:15px;color:#5B3A1E}
.audioerr{color:#E85D3F;font-size:14px;min-height:20px;margin:6px 0 0}
@media(max-width:640px){h1{font-size:26px}.bigscore{font-size:44px}.panel{padding:16px}table{min-width:760px}}
</style></head><body><div class="wrap">
<h1>🔥 十位游资选股看板</h1>
<p class="sub">公开只读 · 每日 <b>11:35 盘中</b> / <b>15:30 盘后</b> 两期 · 上涨用珊瑚红、下跌用天空蓝 · 仅供研究参考，不构成投资建议</p>
<nav class="tabs"><a href="/">网址大全</a><a href="/calendar">📅 日历</a><a href="/youzi" class="on">🔥 十位游资选股看板</a><a href="/yuandian">📊 源点周报</a></nav>
<div id="audioCard"><div class="audiocard emptyaudio">🎙️ 战报语音播报加载中…</div></div>
<div class="panel"><div class="row"><b>期次切换</b><select id="runSel" onchange="loadRun(this.value)"><option>加载中…</option></select></div>
<p id="meta" class="small"></p><p id="status"></p></div>
<div id="emotion"></div>
<div id="consensus"></div>
<h2 style="color:#E85D3F">十位游资 · 当期选股</h2>
<div class="switchbar" id="switchbar"></div>
<div id="personas"></div>
<footer>数据来自公开只读 JSON（personas / index / latest，含战报语音播报 MP3），页面前端实时拉取展示<br>由 1娃 同步部署于 Cloudflare · muse一娃网址大全</footer>
</div>
<script>
var BASE='https://wqynqyiwfafqylhnbgpt.supabase.co/storage/v1/object/public/youzi-dashboard/';
var PERSONAS=[],RUN=null,VIEW='all';
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function num(v,d){if(v==null||v===''||isNaN(Number(v)))return '—';return Number(v).toFixed(d==null?2:d)}
function pct(v){if(v==null||isNaN(Number(v)))return '<span class="flat">—</span>';var n=Number(v);var cls=n>0?'up':(n<0?'down':'flat');return '<span class="'+cls+'">'+(n>0?'+':'')+n.toFixed(2)+'%</span>'}
function tags(a,hot){return (a||[]).map(function(x){return '<span class="tag'+(hot?' hot':'')+'">'+esc(x)+'</span>'}).join('')}
function getJSON(u){return fetch(u,{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error(u+' HTTP '+r.status);return r.json()})}
function stat(label,val,blue){return '<div class="stat'+(blue?' blue':'')+'"><b>'+val+'</b><span>'+label+'</span></div>'}

var RATE=1;
function fmtTime(sec){sec=Math.max(0,Math.round(Number(sec)||0));var m=Math.floor(sec/60),ss=sec%60;return m+':'+(ss<10?'0':'')+ss}
function weekdayOf(a){if(a&&a.weekday)return a.weekday;if(!RUN||!RUN.date)return '';var d=new Date(RUN.date+'T00:00:00+08:00');return ['周日','周一','周二','周三','周四','周五','周六'][d.getDay()]||''}
function voiceBadge(a){
  if(a.voice_key==='news_male')return '🎙️ 新闻联播男声（潘涛）';
  if(a.voice_key==='news_female')return '🎙️ 新闻联播女声（央视播音）';
  if(a.voice_label)return '🎙️ '+a.voice_label;
  var wd=weekdayOf(a);
  if(wd==='周一'||wd==='周二'||wd==='周三')return '🎙️ 新闻联播男声（潘涛）';
  return '🎙️ 新闻联播女声（央视播音）';
}
function renderAudio(){
  var box=document.getElementById('audioCard');if(!box)return;
  var a=(RUN&&RUN.audio)||null;
  if(!a||!a.url||String(a.url).indexOf('https://')!==0){
    box.innerHTML='<div class="audiocard emptyaudio">🎧 该期暂无语音播报</div>';return;
  }
  var meta=[RUN.date||'',weekdayOf(a),RUN.mode_label||RUN.mode||''].filter(Boolean).join(' · ');
  var extra=[];
  if(a.unique_stocks!=null)extra.push('去重覆盖 '+a.unique_stocks+' 只标的');
  if(a.duration_est_sec)extra.push('预计时长约 '+fmtTime(a.duration_est_sec));
  if(a.chars)extra.push('播报稿 '+a.chars+' 字');
  var speeds=[1,1.25,1.5,2].map(function(r){return '<button type="button" class="speedbtn'+(RATE===r?' on':'')+'" data-rate="'+r+'">'+r+'x</button>'}).join('');
  box.innerHTML='<div class="audiocard"><div class="audiohead"><h2>🎙️ 战报语音播报</h2><span class="voicebadge">'+esc(voiceBadge(a))+'</span></div>'
  +'<p class="audiometa">'+esc(meta)+(extra.length?' · '+esc(extra.join(' · ')):'')+'</p>'
  +'<audio id="yzAudio" preload="metadata" src="'+esc(a.url)+'"></audio>'
  +'<div class="playerrow"><button type="button" class="playbtn" id="yzPlay" aria-label="播放或暂停战报语音">▶</button>'
  +'<div class="progresswrap"><input type="range" id="yzSeek" min="0" max="1000" value="0" aria-label="播放进度"></div>'
  +'<span class="timelabel"><span id="yzCur">0:00</span> / <span id="yzDur">'+(a.duration_est_sec?fmtTime(a.duration_est_sec):'--:--')+'</span></span>'
  +'<span class="speedbar">'+speeds+'</span>'
  +'<a class="dlbtn" href="'+esc(a.url)+'" download>⬇ 下载 MP3</a></div>'
  +'<p class="audioerr" id="yzErr"></p>'
  +(a.script?'<details><summary>查看完整播报稿</summary><div class="audioscript">'+esc(a.script)+'</div></details>':'')
  +'</div>';
  var audio=document.getElementById('yzAudio'),playBtn=document.getElementById('yzPlay'),
      seek=document.getElementById('yzSeek'),cur=document.getElementById('yzCur'),
      dur=document.getElementById('yzDur'),err=document.getElementById('yzErr'),seeking=false;
  audio.playbackRate=RATE;
  function syncPlay(){playBtn.textContent=audio.paused?'▶':'⏸';playBtn.setAttribute('aria-label',audio.paused?'播放战报语音':'暂停战报语音')}
  playBtn.addEventListener('click',function(){
    if(audio.paused){var pr=audio.play();if(pr&&pr.catch)pr.catch(function(){err.textContent='播放失败，请检查网络后重试，或点「下载 MP3」收听。'})}
    else audio.pause();
  });
  audio.addEventListener('play',syncPlay);audio.addEventListener('pause',syncPlay);
  audio.addEventListener('loadedmetadata',function(){if(isFinite(audio.duration)&&audio.duration>0)dur.textContent=fmtTime(audio.duration)});
  audio.addEventListener('timeupdate',function(){
    cur.textContent=fmtTime(audio.currentTime);
    if(!seeking&&isFinite(audio.duration)&&audio.duration>0)seek.value=Math.round(audio.currentTime/audio.duration*1000);
  });
  audio.addEventListener('ended',function(){seek.value=1000;syncPlay()});
  audio.addEventListener('error',function(){err.textContent='音频加载失败，请检查网络后刷新，或点「下载 MP3」收听。';syncPlay()});
  seek.addEventListener('input',function(){
    seeking=true;
    if(isFinite(audio.duration)&&audio.duration>0)cur.textContent=fmtTime(seek.value/1000*audio.duration);
  });
  seek.addEventListener('change',function(){
    if(isFinite(audio.duration)&&audio.duration>0)audio.currentTime=seek.value/1000*audio.duration;
    seeking=false;
  });
  Array.prototype.forEach.call(box.querySelectorAll('.speedbtn'),function(btn){
    btn.addEventListener('click',function(){
      RATE=Number(btn.getAttribute('data-rate'))||1;audio.playbackRate=RATE;
      Array.prototype.forEach.call(box.querySelectorAll('.speedbtn'),function(b){b.classList.toggle('on',Number(b.getAttribute('data-rate'))===RATE)});
    });
  });
  syncPlay();
}
function renderEmotion(){
  var e=RUN.emotion||{},b=e.breadth||{};
  var idx=(e.indices||[]).map(function(x){return '<div>'+esc(x.name)+' <b>'+num(x.price)+'</b> '+pct(x.change_pct)+'</div>'}).join('');
  var hot=(e.hot_industries||[]).map(function(x){return '<span class="tag hot">'+esc(x.name)+' 涨停'+esc(x.zt_count==null?'—':x.zt_count)+(x.change_pct==null?'':' '+num(x.change_pct)+'%')+'</span>'}).join('');
  document.getElementById('emotion').innerHTML='<div class="panel"><h2>🌡️ 市场情绪周期 · 全A温度计</h2>'
  +'<div class="scorewrap"><div><div class="bigscore">'+esc(e.emotion_score==null?'—':e.emotion_score)+'</div><div class="small">情绪分 / 100</div></div>'
  +'<div class="bar"><i style="width:'+Math.max(0,Math.min(100,Number(e.emotion_score)||0))+'%"></i></div>'
  +'<div><div style="font-size:24px;font-weight:800;color:#2B8AE2">'+esc(e.cycle_phase||'—')+'</div><div class="small">周期阶段</div></div></div>'
  +'<p><b>建议仓位：</b>'+esc(e.position_advice||'—')+'</p><p class="small"><b>战术提示：</b>'+esc(e.tactical_note||'—')+'</p>'
  +'<div class="idx">'+idx+'</div>'
  +'<div class="stats">'
  +stat('涨停总数',esc(e.zt_total==null?'—':e.zt_total))+stat('主板涨停',esc(e.zt_main==null?'—':e.zt_main))+stat('20cm涨停',esc(e.zt_20cm==null?'—':e.zt_20cm))
  +stat('炸板数',esc(e.broken_count==null?'—':e.broken_count),1)+stat('炸板率',e.broken_rate_pct==null?'—':num(e.broken_rate_pct,1)+'%',1)
  +stat('涨停/炸板比',e.zt_broken_ratio==null?'—':num(e.zt_broken_ratio),1)+stat('跌停总数',esc(e.dt_total==null?'—':e.dt_total),1)
  +stat('连板高度',esc(e.max_boards==null?'—':e.max_boards)+' 板')+stat('2板以上',esc(e.board_2plus==null?'—':e.board_2plus))+stat('3板以上',esc(e.board_3plus==null?'—':e.board_3plus))
  +stat('昨涨停今均涨',e.yesterday_zt_avg_pct==null?'—':num(e.yesterday_zt_avg_pct)+'%')
  +stat('上涨家数',esc(b.rise_count==null?'—':b.rise_count))+stat('下跌家数',esc(b.fall_count==null?'—':b.fall_count),1)
  +stat('涨跌比',b.rise_fall_ratio==null?'—':num(b.rise_fall_ratio),1)+stat('全A成交额',b.total_amount_yi==null?'—':num(b.total_amount_yi,0)+' 亿')
  +'</div><h3>主线行业</h3><div>'+(hot||'<span class="small">暂无</span>')+'</div></div>';
}
function renderConsensus(){
  var rows=(RUN.consensus||[]).filter(function(x){return Number(x.hit_count)>=2});
  var body=rows.length?rows.map(function(x){
    return '<tr><td><b>'+esc(x.name)+'</b><br><span class="code">'+esc(x.code)+' · '+esc(x.board_type||'')+'</span></td>'
    +'<td>'+esc(x.industry||'—')+'</td><td>'+num(x.price)+'<br>'+pct(x.change_pct)+'</td>'
    +'<td>'+num(x.amount_yi,1)+' 亿<br><span class="small">流通 '+num(x.float_mv_yi,0)+' 亿</span></td>'
    +'<td>'+(x.main_net_yi==null?'—':num(x.main_net_yi)+' 亿')+'</td>'
    +'<td>'+esc(x.continuous_boards==null?0:x.continuous_boards)+' 板</td>'
    +'<td><b class="up">'+esc(x.hit_count)+' 位共振</b><br>'+tags(x.youzi_names,1)+'</td>'
    +'<td>'+esc(x.pa_label||'—')+'<br><span class="small">均分 '+num(x.avg_score,1)+'</span></td></tr>';
  }).join(''):'<tr><td colspan="8">本期暂无 ≥2 位游资共同选中的标的。</td></tr>';
  document.getElementById('consensus').innerHTML='<div class="panel"><h2>🤝 多游资共振榜（≥2 位共同选中）</h2><div class="tablewrap"><table>'
  +'<thead><tr><th>标的</th><th>行业</th><th>现价/涨幅</th><th>成交/流通市值</th><th>主力净流入</th><th>连板</th><th>共振游资</th><th>价格行为结构</th></tr></thead><tbody>'
  +body+'</tbody></table></div></div>';
}
function methodHTML(p){
  if(!p)return '<p class="small">画像数据加载中…</p>';
  var q=(p.book_quotes||[]).map(function(x){return '<li>「'+esc(x.quote)+'」<span class="small">—— '+esc(x.source||'')+'</span></li>'}).join('');
  return '<h4>交易与投资方法形象</h4><p>'+esc(p.trading_image||'')+'</p>'
  +'<h4>投资逻辑</h4><p>'+esc(p.investment_logic||'')+'</p>'
  +'<h4>盘中买点（11:35）</h4><p>'+esc(p.entry_rules_intraday||'')+'</p>'
  +'<h4>盘后买点（15:30）</h4><p>'+esc(p.entry_rules_close||'')+'</p>'
  +'<h4>卖出与止损</h4><p>'+esc(p.exit_and_stop_rules||'')+'</p>'
  +'<h4>仓位规则</h4><p>'+esc(p.position_rules||'')+'</p>'
  +'<h4>最佳阶段</h4><p>'+tags(p.best_phases,1)+'</p><h4>回避阶段</h4><p>'+tags(p.avoid_phases)+'</p>'
  +'<h4>铁律禁忌</h4><p>'+tags(p.taboos,1)+'</p>'
  +(q?'<h4>心法摘录</h4><ul>'+q+'</ul>':'')
  +'<h4>量化摘要</h4><p>'+esc(p.quant_summary||'')+'</p>';
}
function picksHTML(picks){
  if(!picks||!picks.length)return '<div class="empty">🧊 本期空仓观望 — 该游资方法下暂无符合条件的标的，不硬凑。</div>';
  var rows=picks.map(function(x){
    return '<tr><td><b>'+esc(x.name)+'</b><br><span class="code">'+esc(x.code)+' · '+esc(x.board_type||'')+' · '+esc(x.industry||'')+'</span></td>'
    +'<td>'+num(x.price)+'<br>'+pct(x.change_pct)+'</td>'
    +'<td>'+num(x.amount_yi,1)+' 亿<br><span class="small">流通 '+num(x.float_mv_yi,0)+' 亿 · 换手 '+num(x.turnover_rate,1)+'%</span></td>'
    +'<td>'+(x.main_net_yi==null?'—':num(x.main_net_yi)+' 亿')+'</td>'
    +'<td>'+esc(x.continuous_boards==null?0:x.continuous_boards)+' 板<br><span class="small">'+esc(x.first_board_time||'')+'</span></td>'
    +'<td><b class="up">'+num(x.score,1)+'</b><br><span class="small">'+esc(x.pa_label||'')+'</span></td>'
    +'<td>'+tags(x.signals)+'<div class="small"><b>提示：</b>'+esc(x.action_tip||'')+'<br><b>风险线：</b>'+esc(x.risk_line||'')+'</div></td></tr>';
  }).join('');
  return '<div class="tablewrap"><table><thead><tr><th>标的</th><th>现价/涨幅</th><th>成交/流通/换手</th><th>主力净流入</th><th>连板/首板时间</th><th>评分/价格行为</th><th>信号与提示</th></tr></thead><tbody>'+rows+'</tbody></table></div>';
}
function renderPersonas(){
  var byId={};PERSONAS.forEach(function(p){byId[p.id]=p});
  var list=(RUN.personas_picks||[]).slice().sort(function(a,b){return (a.order||0)-(b.order||0)});
  var bar='<button class="'+(VIEW==='all'?'on':'')+'" onclick="setView(\\'all\\')">全部展开（10位）</button>'
    +list.map(function(x){return '<button class="'+(VIEW===x.persona_id?'on':'')+'" onclick="setView(\\''+esc(x.persona_id)+'\\')">'+esc(x.order)+'. '+esc(String(x.name||'').split('·')[0])+'</button>'}).join('');
  document.getElementById('switchbar').innerHTML=bar;
  var show=VIEW==='all'?list:list.filter(function(x){return x.persona_id===VIEW});
  document.getElementById('personas').innerHTML=show.map(function(x,i){
    var p=byId[x.persona_id]||{};
    return '<div class="panel persona'+(i%2?' alt':'')+'"><h2>'+esc(x.order)+'. '+esc(x.name)+' <span class="tag hot">'+esc(x.status||'')+'</span> <span class="tag">入选 '+((x.picks||[]).length)+' 只</span></h2>'
    +'<div>'+tags([x.style_tag].concat(x.archetypes||[]))+'</div>'
    +'<p class="oneliner">'+esc(x.one_liner||p.one_liner||'')+'</p>'
    +'<details><summary>展开完整交易与投资方法形象（心法 / 买点 / 卖出止损 / 仓位铁律）</summary>'+methodHTML(p)+'</details>'
    +picksHTML(x.picks)+'</div>';
  }).join('')||'<div class="panel"><div class="empty">本期暂无游资选股数据。</div></div>';
}
function setView(v){VIEW=v;renderPersonas()}
function renderRun(){
  document.getElementById('meta').textContent='本期：'+(RUN.date||'')+' '+(RUN.time||'')+' · '+(RUN.mode_label||RUN.mode||'')+' · 生成于 '+(RUN.generated_at||'')
    +' · 选股池：'+(RUN.universe_rule||'')+'（活跃 '+(RUN.active_universe_count==null?'—':RUN.active_universe_count)+' 只，扫描候选 '+(RUN.candidates_scanned==null?'—':RUN.candidates_scanned)+' 只）';
  renderAudio();renderEmotion();renderConsensus();renderPersonas();
}
function loadRun(file){
  if(!file)return;
  document.getElementById('status').textContent='正在拉取本期选股数据…';
  getJSON(BASE+file).then(function(d){RUN=d;document.getElementById('status').textContent='';renderRun()})
  .catch(function(e){document.getElementById('status').textContent='本期数据拉取失败：'+e.message});
}
Promise.all([getJSON(BASE+'personas.json'),getJSON(BASE+'index.json')]).then(function(r){
  PERSONAS=(r[0]||[]).slice().sort(function(a,b){return (a.order||0)-(b.order||0)});
  var idx=r[1]||[];
  var sel=document.getElementById('runSel');
  if(idx.length){
    sel.innerHTML=idx.map(function(x){return '<option value="'+esc(x.file)+'">'+esc(x.date)+' '+esc(x.time||'')+' · '+esc(x.mode_label||x.mode||'')+' · 情绪'+esc(x.emotion_score==null?'—':x.emotion_score)+' · '+esc(x.cycle_phase||'')+' · 涨停'+esc(x.zt_total==null?'—':x.zt_total)+(x.audio_url?' 🎧':'')+'</option>'}).join('');
    loadRun(idx[0].file);
  }else{
    sel.innerHTML='<option value="latest.json">最新期次</option>';loadRun('latest.json');
  }
}).catch(function(e){
  document.getElementById('status').textContent='数据源拉取失败：'+e.message+'，尝试直接加载最新期次…';
  getJSON(BASE+'personas.json').then(function(p){PERSONAS=p||[]}).catch(function(){});
  loadRun('latest.json');
});
</script></body></html>`;
}

// ---- 永安源点周报 /yuandian（1娃 2026-12-20；复用日历密码门禁，数据存 1wa_yuandian_report，按 batch_date 留档）----
function yuandianPage() {
  return page("源点周报 · muse一娃网址大全", "yuandian", `
<div id="lock" class="panel"><h2>🔒 输入密码</h2><p>源点周报与日历共用同一密码，正确后才能查看。</p>
<div class="row"><input id="pw" type="password" placeholder="密码" style="flex:1"><button onclick="unlock()">进入</button></div><p id="msg"></p></div>
<div id="app" style="display:none">
<div class="row" style="margin-bottom:12px"><label style="font-size:18px;font-weight:700">期次 batch_date：</label><select id="batch" onchange="loadReport(this.value)"></select>
<button class="ghost" onclick="logout()">退出登录</button><span id="msg2"></span></div>
<iframe id="report" title="源点周报" style="width:100%;border:none;border-radius:18px;background:#fff4e8;min-height:70vh"></iframe>
</div>
<script>
let PW=localStorage.getItem('wa1cal_pw')||'';
function api(path){return fetch(path,{headers:{'x-wa1-password':PW}})}
async function unlock(){PW=document.getElementById('pw').value;const r=await api('/api/yuandian/list');
if(r.status===401){document.getElementById('msg').textContent='密码不对，再试一次';return}
localStorage.setItem('wa1cal_pw',PW);show(await r.json())}
function logout(){localStorage.removeItem('wa1cal_pw');location.reload()}
async function show(data){
  if(!data){const r=await api('/api/yuandian/list');if(r.status===401){localStorage.removeItem('wa1cal_pw');return}data=await r.json()}
  document.getElementById('lock').style.display='none';document.getElementById('app').style.display='';
  const sel=document.getElementById('batch');sel.innerHTML='';
  (data.reports||[]).forEach(function(x){const o=document.createElement('option');o.value=x.batch_date;o.textContent=x.batch_date+' · '+x.title;sel.appendChild(o)});
  const want=new URLSearchParams(location.search).get('batch_date');
  const target=(data.reports||[]).some(function(x){return x.batch_date===want})?want:((data.reports||[])[0]||{}).batch_date;
  if(target){sel.value=target;loadReport(target)}else{document.getElementById('msg2').textContent='暂无期次'}
}
async function loadReport(d){
  const r=await api('/api/yuandian?batch_date='+encodeURIComponent(d));
  if(!r.ok){document.getElementById('msg2').textContent='加载失败（'+r.status+'）';return}
  const data=await r.json();const f=document.getElementById('report');
  f.onload=function(){try{f.style.height=(f.contentWindow.document.body.scrollHeight+40)+'px'}catch(e){}};
  f.srcdoc=data.html_content||'';
  history.replaceState(null,'','/yuandian?batch_date='+encodeURIComponent(d));
}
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
  if (p === "/api/yuandian/list" && req.method === "GET") {
    const reports = await sql(env, `select batch_date::text as batch_date, title, summary_md from public."1wa_yuandian_report" order by batch_date desc`);
    return json({ reports });
  }
  if (p === "/api/yuandian" && req.method === "GET") {
    const d = url.searchParams.get("batch_date");
    if (!isDate(d)) return json({ error: "bad batch_date" }, 400);
    const rows = await sql(env, `select batch_date::text as batch_date, title, summary_md, html_content from public."1wa_yuandian_report" where batch_date='${d}'`);
    if (!rows.length) return json({ error: "not found" }, 404);
    return json(rows[0]);
  }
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
      if (url.pathname === "/youzi" || url.pathname === "/youzi/") return new Response(youziPage(), { headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-store" } });
      if (url.pathname === "/calendar") return new Response(calendarPage(), { headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-store" } });
      if (url.pathname === "/yuandian" || url.pathname === "/yuandian/") return new Response(yuandianPage(), { headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-store" } });
      return new Response(homePage(), { headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-store" } });
    } catch (e) {
      return json({ error: String(e).slice(0, 300) }, 500);
    }
  },
};
