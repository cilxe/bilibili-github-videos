
/* ============================================================
   视频数据：倒序排列，最新一期在最上面。
   以后做新一期，把新条目加到数组最前面即可，期数自动更新。
   字段：project 项目名 / title 视频标题 / cover 封面图 /
         repo 项目名称（纯文本） / stars 星数说法 / cat 分类 /
         desc 简介 / tags 标签
   ============================================================ */
var SPACE_URL = "https://space.bilibili.com/3707042908867025";
var VIDEOS = [
  {
    project: "Agent-Reach",
    bv: "BV1CT2KzREMN",
    title: "给AI装上眼睛？一条命令读B站小红书推特，近12万星的Agent-Reach",
    cover: "covers/agent-reach.svg",
    repo: "Panniantong/Agent-Reach",
    stars: "近 12 万星",
    cat: "AI 工具",
    desc: "一条命令让 AI 助手读搜 B站、小红书、推特、GitHub 等 14 个渠道，不只搜标题还能读评论拉字幕。但不是全都免登录，小红书和 B站字幕要登录，官方建议用小号；PyPI 同名包不是官方的，别装错。本期没实际安装，画面是 GitHub 项目页真实截图。",
    tags: ["AI Agent", "小红书", "命令行工具", "AI助手"]
  },
  {
    project: "agent-sprite-forge",
    bv: "BV1MT2WzUEic",
    title: "一句话做个能玩的2D游戏？这个开源技能包 4 天初创涨近 1 万星",
    cover: "covers/agent-sprite-forge.svg",
    repo: "0x0funky/agent-sprite-forge",
    stars: "4 天涨近 1 万星",
    cat: "游戏开发",
    desc: "给 AI 编程助手装的技能包，一句话生成角色、整套动作和地图，还能拼成浏览器里能玩的小游戏。但它自己不会画画，要靠你已有的 AI 订阅，生成花额度，手和脸还得自己盯，MIT 也不覆盖生成图片。",
    tags: ["2D游戏", "独立游戏", "游戏美术", "AI生成"]
  },
  {
    project: "Smooth",
    bv: "BV1Ea25z6ExG",
    title: "Win11任务栏被重做了？3天涨6000多星的玻璃悬浮条",
    cover: "covers/smooth.svg",
    repo: "fursonek/smooth",
    stars: "3 天涨 6000 多星",
    cat: "系统工具",
    desc: "Rust 写的 Windows 11 玻璃悬浮条，一个条替代任务栏、开始菜单、Alt+Tab 和快捷设置，中间胶囊展开是主页面板，还能盯 Claude Code/Codex 额度。才 v0.6.0 早期版、exe 未签名、仅 Win11 x64，有 --try 试用模式挨着原任务栏跑、不改系统。",
    tags: ["Windows 11", "任务栏", "Rust", "桌面美化"]
  },
  {
    project: "Orca",
    bv: "BV1yMS7zeEmR",
    title: "一个AI不够用？7天暴涨1.9万星的Orca，多agent一起干活",
    cover: "covers/orca.jpg",
    repo: "stablyai/orca",
    stars: "总星约 21.4 万",
    cat: "编程工具",
    desc: "用你自己的 Claude Code、Codex、OpenCode 订阅，同时跑一队编程 Agent 并行干活，手机还能远程盯进度。软件免费，但烧的是你自己的模型额度，没订阅就是空壳。",
    tags: ["AI Agent", "Claude Code", "Codex", "并行开发"]
  },
  {
    project: "Immich",
    bv: "BV1WrS3zmEWA",
    title: "Google相册不用了？12万星开源平替Immich",
    cover: "covers/immich.jpg",
    repo: "immich-app/immich",
    stars: "约 12 万星",
    cat: "自托管",
    desc: "自托管的照片视频管理工具，照片存在自己服务器，自动备份、人脸聚类、内容搜索都有，还不用给云相册交月费。",
    tags: ["Google相册平替", "NAS", "照片备份", "Docker"]
  },
  {
    project: "Argus",
    bv: "BV1ZvSWzgEDi",
    title: "Windows 任务管理器被重做了？7天暴涨1.1万星",
    cover: "covers/argus.jpg",
    repo: "Ray-lea/Argus",
    stars: "7 天涨 1.1 万星",
    cat: "系统工具",
    desc: "用 Rust 重写了 Windows 任务管理器，默认保留 30 天资源历史，文件被谁占用、端口被谁占了都能直接查，还能让本机 AI 通过 MCP 只读诊断。",
    tags: ["任务管理器", "Windows", "Rust", "MCP"]
  },
  {
    project: "RuView",
    bv: "BV1ERUDzEEbe",
    title: "不用穿戴设备，就能测呼吸心跳？11万星RuView",
    cover: "covers/ruview.jpg",
    repo: "ruvnet/RuView",
    stars: "超过 10.9 万星",
    cat: "智能家居",
    desc: "用 ESP32 板子采集 WiFi 信道状态信息（CSI），项目方说能感知屋里有没有人、估算呼吸和心率趋势，还能接入 Home Assistant。本期未实测硬件，心率呼吸未经医疗级验证。",
    tags: ["WiFi感知", "ESP32", "Home Assistant", "无摄像头"]
  },
  {
    project: "VoiceStudio",
    bv: "BV1FaU6zWEyB",
    title: "ElevenLabs不用订了？13万星AI配音，本地克隆声音",
    cover: "covers/voicestudio.jpg",
    repo: "debpalash/VoiceStudio",
    stars: "超过 13.3 万星",
    cat: "AI配音",
    desc: "可以在本地克隆声音、给视频配音和转录，无需账号，素材不用上传云端。这期看三件事：能做什么、电脑跑不跑得动、免费到底有没有坑。",
    tags: ["AI配音", "声音克隆", "本地AI", "开源平替"]
  },
  {
    project: "dsh-Go",
    bv: "BV1ToSczoEMx",
    title: "手机不用Root，也能跑DeepSeek Agent了？",
    cover: "covers/dsh-go.jpg",
    repo: "ccch1mneyyy/dsh-Go",
    stars: "一天涨 2025 星",
    cat: "AI Agent",
    desc: "可以在 Android 手机上本机运行 DeepSeek Harness，也能通过 SSH 切换到电脑或服务器上的实例。这期看本机怎么跑、SSH 切换怎么回事、安不安全值不值得装。",
    tags: ["DeepSeek", "Android", "SSH", "手机Agent"]
  },
  {
    project: "freefall",
    bv: "BV1gWUZzXEvV",
    title: "连鼠标都不用了？AI听你说话，直接操作电脑",
    cover: "covers/freefall.jpg",
    repo: "walidboulanouar/freefall",
    stars: "一天涨近 3000 星",
    cat: "AI Agent",
    desc: "可以听你说话、看你的屏幕，然后直接替你点击和输入。这期看它怎么工作、安不安全、现在值不值得装。Windows / Linux 仍是预览版。",
    tags: ["语音控制", "电脑自动化", "效率工具"]
  }
];

var ICON = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  like: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 21h3V9H2v12zm19-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L12.17 1 5.59 7.59C5.22 7.95 5 8.45 5 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg>',
  coin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M15 9.2c-.6-.8-1.7-1.2-3-1.2-1.7 0-3 .9-3 2.1 0 2.9 6 1.5 6 4 0 1.2-1.3 2.1-3 2.1-1.3 0-2.4-.5-3-1.3" stroke-linecap="round"/></svg>',
  fav: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>',
  gh: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>'
};

function esc(s){
  return String(s).replace(/[&<>"']/g, function(c){
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
  });
}

var grid = document.getElementById("grid");
var emptyBox = document.getElementById("empty");
var countEl = document.getElementById("count");
var total = VIDEOS.length;

function cardHTML(v, idx){
  var videoUrl = "https://www.bilibili.com/video/" + v.bv + "/";
  var ep = total - idx;
  var isLatest = idx === 0;
  var tags = v.tags.map(function(t){ return '<span class="tag">' + esc(t) + "</span>"; }).join("");
  return '' +
  '<article class="card">' +
    '<a class="cover" href="' + videoUrl + '" target="_blank" rel="noopener" aria-label="去 B 站看《' + esc(v.title) + '》">' +
      '<img src="' + esc(v.cover) + '" alt="《' + esc(v.title) + '》视频封面" loading="' + (idx < 2 ? "eager" : "lazy") + '">' +
      '<span class="play" aria-hidden="true">' + ICON.play + "</span>" +
    "</a>" +
    '<div class="card-body">' +
      '<h3><a href="' + videoUrl + '" target="_blank" rel="noopener">' + esc(v.title) + "</a></h3>" +
      '<div class="meta"><span class="ep' + (isLatest ? " latest" : "") + '">第 ' + ep + " 期" + (isLatest ? " · 最新" : "") + '</span><span class="proj">' + esc(v.project) + '</span><span class="stars">★ ' + esc(v.stars) + "</span><span>" + esc(v.cat) + "</span></div>" +
      '<p class="desc">' + esc(v.desc) + "</p>" +
      '<div class="tags">' + tags + "</div>" +
      '<div class="actions">' +
        '<a class="btn-watch" href="' + videoUrl + '" target="_blank" rel="noopener">' + ICON.play + "去 B 站看</a>" +
        '<span class="repo-name">' + ICON.gh + esc(v.repo) + "</span>" +
        '<button class="btn-ghost copy-btn" type="button" data-url="' + videoUrl + '" aria-label="复制本期视频链接">' + ICON.copy + "复制视频链接</button>" +
        '<span class="mini-sl">' +
          '<a href="' + videoUrl + '" target="_blank" rel="noopener" aria-label="去视频页给这期点赞">' + ICON.like + "</a>" +
          '<a href="' + videoUrl + '" target="_blank" rel="noopener" aria-label="去视频页给这期投币">' + ICON.coin + "</a>" +
          '<a href="' + videoUrl + '" target="_blank" rel="noopener" aria-label="去视频页收藏这期">' + ICON.fav + "</a>" +
        "</span>" +
      "</div>" +
    "</div>" +
  "</article>";
}

/* 分类 chips：全部 + 数据里出现过的分类（保持倒序出现顺序） */
var cats = ["全部"];
VIDEOS.forEach(function(v){ if (cats.indexOf(v.cat) === -1) cats.push(v.cat); });
var chipsEl = document.getElementById("chips");
var activeCat = "全部";
cats.forEach(function(c){
  var b = document.createElement("button");
  b.type = "button";
  b.className = "chip";
  b.textContent = c;
  b.setAttribute("aria-pressed", c === activeCat ? "true" : "false");
  b.addEventListener("click", function(){
    activeCat = c;
    Array.prototype.forEach.call(chipsEl.children, function(el){
      el.setAttribute("aria-pressed", el.textContent === c ? "true" : "false");
    });
    render();
  });
  chipsEl.appendChild(b);
});

var searchInput = document.getElementById("searchInput");
var searchBox = document.getElementById("searchBox");
searchInput.addEventListener("input", function(){
  searchBox.classList.toggle("has-text", searchInput.value.trim() !== "");
  render();
});
document.getElementById("clearBtn").addEventListener("click", function(){
  searchInput.value = "";
  searchBox.classList.remove("has-text");
  render();
  searchInput.focus();
});
document.getElementById("resetBtn").addEventListener("click", function(){
  searchInput.value = "";
  searchBox.classList.remove("has-text");
  activeCat = "全部";
  Array.prototype.forEach.call(chipsEl.children, function(el){
    el.setAttribute("aria-pressed", el.textContent === "全部" ? "true" : "false");
  });
  render();
});

function render(){
  var q = searchInput.value.trim().toLowerCase();
  var shown = [];
  VIDEOS.forEach(function(v, idx){
    if (activeCat !== "全部" && v.cat !== activeCat) return;
    if (q) {
      var hay = (v.project + " " + v.title + " " + v.cat + " " + v.desc + " " + v.tags.join(" ")).toLowerCase();
      if (hay.indexOf(q) === -1) return;
    }
    shown.push({ v: v, idx: idx });
  });
  grid.innerHTML = shown.map(function(s){ return cardHTML(s.v, s.idx); }).join("");
  emptyBox.classList.toggle("show", shown.length === 0);
  if (shown.length === total) {
    countEl.innerHTML = "共 <b>" + total + "</b> 期视频 · 最新一期在最上面";
  } else {
    countEl.innerHTML = "找到 <b>" + shown.length + "</b> 期（共 " + total + " 期）· 最新在最上面";
  }
}
render();

/* 复制 B 站主页链接 */
var toast = document.getElementById("toast");
var toastTimer = null;
function showToast(msg){
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toast.classList.remove("show"); }, 2200);
}
grid.addEventListener("click", function(e){
  var btn = e.target.closest ? e.target.closest(".copy-btn") : null;
  if (!btn) return;
  var url = btn.getAttribute("data-url");
  function done(){ showToast("已复制视频链接：" + url); }
  function fail(){ showToast("复制失败，链接是：" + url); }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(done, fail);
  } else {
    var ta = document.createElement("textarea");
    ta.value = url;
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy") ? done() : fail(); }
    catch (err) { fail(); }
    document.body.removeChild(ta);
  }
});

/* 长按一键三连 */
var holdBtn = document.getElementById("holdBtn");
var holdFill = document.getElementById("holdFill");
var holdLabel = document.getElementById("holdLabel");
var holdNote = document.getElementById("holdNote");
var burst = document.getElementById("burst");
var HOLD_MS = 900;
var holdStart = null, holdRAF = null, holdDone = false;

function burstHearts(){
  burst.innerHTML = "";
  var glyphs = ["♥", "★", "●", "♥", "★", "♥"];
  var colors = ["#fb7299", "#f5b83d", "#00a1d6", "#fb7299", "#ffe9a8", "#e85d87"];
  glyphs.forEach(function(g, i){
    var el = document.createElement("i");
    el.textContent = g;
    el.style.color = colors[i];
    el.style.setProperty("--dx", ((i - 2.5) * 26) + "px");
    el.style.setProperty("--rot", ((i - 2.5) * 14) + "deg");
    el.style.animationDelay = (i * 60) + "ms";
    burst.appendChild(el);
  });
  burst.classList.remove("go");
  void burst.offsetWidth;
  burst.classList.add("go");
}

function holdStep(ts){
  if (holdStart === null) holdStart = ts;
  var p = Math.min(1, (ts - holdStart) / HOLD_MS);
  holdFill.style.width = (p * 100) + "%";
  if (p >= 1) {
    holdDone = true;
    holdBtn.classList.add("done");
    holdLabel.textContent = "三连成功 ♥ 去主页完成";
    holdNote.innerHTML = '手感对了！真正的点赞、投币、收藏请到视频页完成：<a href="' + SPACE_URL + '" target="_blank" rel="noopener">去我的 B 站主页</a>，最新一期就在最上面。';
    burstHearts();
    if (navigator.vibrate) navigator.vibrate(40);
    holdRAF = null;
    return;
  }
  holdRAF = requestAnimationFrame(holdStep);
}
function holdBegin(e){
  if (holdDone) {
    window.open(SPACE_URL, "_blank", "noopener");
    return;
  }
  e.preventDefault();
  holdStart = null;
  holdLabel.textContent = "别松手…";
  if (holdRAF) cancelAnimationFrame(holdRAF);
  holdRAF = requestAnimationFrame(holdStep);
}
function holdCancel(){
  if (holdDone) return;
  if (holdRAF) cancelAnimationFrame(holdRAF);
  holdRAF = null; holdStart = null;
  holdFill.style.width = "0";
  holdLabel.textContent = "长按一键三连";
}
holdBtn.addEventListener("pointerdown", holdBegin);
holdBtn.addEventListener("pointerup", holdCancel);
holdBtn.addEventListener("pointerleave", holdCancel);
holdBtn.addEventListener("pointercancel", holdCancel);
holdBtn.addEventListener("contextmenu", function(e){ e.preventDefault(); });
holdBtn.addEventListener("keydown", function(e){
  if ((e.key === "Enter" || e.key === " ") && !e.repeat) holdBegin(e);
});
holdBtn.addEventListener("keyup", function(e){
  if (e.key === "Enter" || e.key === " ") holdCancel();
});
