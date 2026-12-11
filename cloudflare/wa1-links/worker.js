const LINKS = [
  { name: "板块龙头梳理", url: "https://wbapp-jkx1bvihyzcw3y9uscqjtj.app.workbuddy.host/?sharecode=SOO4S7HTOI", group: "投研" },
  { name: "财经事件日历", url: "https://market-event-map.app.workbuddy.host/?sharecode=TJHFDDC4EI", group: "投研" },
  { name: "基本面信息更新汇总", url: "https://fundamental-1104.app.workbuddy.host/?sharecode=24I7PUIYXP#d1210_0935", group: "投研" },
  { name: "吃喝玩乐活动安排", url: "https://cumen-shanghai.app.workbuddy.host/?sharecode=KG2MK3RRSK", group: "生活" },
  { name: "muse12小伴侣", url: "https://lousisliu647-gmail.github.io/muse12-companion/", group: "工具" },
];
export default {
  async fetch() {
    const cards = LINKS.map(l => `<a class="card" href="${l.url}" target="_blank" rel="noopener"><span class="tag">${l.group}</span><h2>${l.name}</h2><p>${new URL(l.url).hostname}</p></a>`).join("");
    const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>muse一娃网址大全</title><style>
body{margin:0;font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;background:#fff4e8;background-image:radial-gradient(#ffd9b3 1.5px,transparent 1.5px);background-size:22px 22px;color:#5b3a1e}
.wrap{max-width:760px;margin:0 auto;padding:36px 18px 60px}
h1{font-size:30px;margin:0 0 6px}.sub{color:#b07a45;margin:0 0 24px}
input{width:100%;box-sizing:border-box;padding:13px 16px;border:2px solid #ffc79a;border-radius:16px;font-size:16px;outline:none;background:#fff}
input:focus{border-color:#5aa9e6}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px;margin-top:20px}
.card{display:block;background:#fff;border-radius:20px;padding:18px;text-decoration:none;color:inherit;box-shadow:0 4px 14px rgba(230,140,60,.15);transition:transform .15s}
.card:hover{transform:translateY(-3px)}
.tag{display:inline-block;background:#e3f0fc;color:#2f7fc4;border-radius:999px;padding:2px 10px;font-size:12px}
h2{font-size:19px;margin:10px 0 6px}p{margin:0;color:#5aa9e6;font-size:13px;word-break:break-all}
footer{text-align:center;color:#c99a68;margin-top:36px;font-size:13px}
</style></head><body><div class="wrap">
<h1>☕ muse一娃网址大全</h1><p class="sub">主人专属 · 1娃整理</p>
<input id="q" placeholder="搜索网址…" oninput="document.querySelectorAll('.card').forEach(c=>c.style.display=c.textContent.includes(this.value)?'':'none')">
<div class="grid">${cards}</div>
<footer>由 1娃 同步部署于 Cloudflare</footer></div></body></html>`;
    return new Response(html, { headers: { "content-type": "text/html;charset=utf-8" } });
  },
};
