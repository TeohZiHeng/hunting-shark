/* =====================================================================
   SAMPLE PORTFOLIO + ADD-ON STUDIO
   Everything you may want to change lives in the CONFIG block below.
   ===================================================================== */

// ----------------------------- CONFIG ---------------------------------
// Prices, packages and contact details live in ../pricing.js (shared with the business site).
const PET_COLORS = { Orange: "#ffb86b", Cream: "#f6e3c4", Grey: "#b9b6c9", Black: "#4a4458", Pink: "#ffb3c6", White: "#ffffff" };

// ----------------------------- STATE ----------------------------------
const SHOWCASE = ADDONS.filter(a => !["revision", "rush"].includes(a.id)).map(a => a.id);   // the full demo: every feature you can see on the page
const state = {
  on: new Set(SHOWCASE),                // showcase everything by default; clicking a package resets to just that package
  pkg: "pro",
  langs: 3,                             // languages picked (1–3)
  lang: "en",
  petType: "cat", petColor: "#ffb86b", petName: "Mochi",
  fallingType: "snow",
  festiveMode: "auto",
  showTags: true,
};

// ----------------------------- HELPERS --------------------------------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const rand = (a, b) => a + Math.random() * (b - a);
const included = (id, pkg = state.pkg) => PACKAGES[pkg].includes.includes(id);
const isOn = id => state.on.has(id) || included(id);
const showcase = () => SHOWCASE.every(id => state.on.has(id));
const rm = n => `RM${n.toLocaleString("en-MY")}`;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer: fine)").matches;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
};

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

function shade(hex, p) {
  const n = parseInt(hex.slice(1), 16);
  const f = v => Math.max(0, Math.min(255, Math.round(v + (p < 0 ? v : 255 - v) * p)));
  return "#" + [n >> 16, (n >> 8) & 255, n & 255].map(f).map(v => v.toString(16).padStart(2, "0")).join("");
}

// ----------------------------- I18N -----------------------------------
const I18N = {
  en: {
    roles: ["Frontend Developer", "UI Designer", "Fresh Graduate", "Coffee Lover ☕"],
    "nav.about": "About", "nav.projects": "Projects", "nav.journey": "Journey", "nav.blog": "Blog", "nav.contact": "Contact",
    "hero.hello": "Hi there, I'm", "hero.iam": "I'm a",
    "hero.sub": "Fresh Computer Science grad (2026) who loves building friendly, colourful web apps.",
    "hero.cta1": "See my projects", "hero.cta2": "Download resume", "hero.cta3": "Say hello", "hero.visitors": "visitors so far",
    "about.title": "About me",
    "about.p1": "I'm a Computer Science graduate from Kuala Lumpur who enjoys turning messy ideas into apps people actually like using. During my internship I shipped features used by 3,000+ customers, and I still get excited every time a button animation feels just right.",
    "about.p2": "Right now I'm looking for a junior frontend or UI developer role where I can keep learning, work with a kind team and build things that matter.",
    "about.open": "Open to work", "skills.title": "Skills", "projects.title": "Projects",
    "projects.p1": "A queue & pre-order app for campus cafés. Cut lunch-hour waiting time by ~40% in a 2-week pilot.",
    "projects.p2": "A map of recycling drop-off points with a points-and-badges system to keep neighbours motivated.",
    "projects.p3": "A Telegram bot that builds a revision timetable from your exam dates and nudges you to stay on track.",
    "journey.title": "My journey", "certs.title": "Certificates", "certs.sub": "Click any certificate to zoom in.",
    "testi.title": "Kind words", "blog.title": "Blog",
    "toolkit.title": "Job-hunt toolkit", "toolkit.sub": "These work behind the scenes. Here's what they look like in real life.",
    "toolkit.qr": "QR code for your resume", "toolkit.qrSub": "Print it on your resume or name card for job fairs.",
    "toolkit.preview": "Link preview on WhatsApp", "toolkit.google": "Show up on Google", "toolkit.banner": "Matching LinkedIn banner",
    "toolkit.links": "Link-in-bio page", "toolkit.linksSub": "One link for your Instagram / TikTok bio with all your links.",
    "contact.title": "Let's talk", "contact.name": "Your name", "contact.email": "Email", "contact.msg": "Message", "contact.send": "Send message 🚀",
    "footer.made": "Made with",
  },
  ms: {
    roles: ["Pembangun Frontend", "Pereka UI", "Graduan Baharu", "Peminat Kopi ☕"],
    "nav.about": "Tentang", "nav.projects": "Projek", "nav.journey": "Perjalanan", "nav.blog": "Blog", "nav.contact": "Hubungi",
    "hero.hello": "Hai, saya", "hero.iam": "Saya seorang",
    "hero.sub": "Graduan Sains Komputer (2026) yang suka membina aplikasi web yang mesra dan berwarna-warni.",
    "hero.cta1": "Lihat projek saya", "hero.cta2": "Muat turun resume", "hero.cta3": "Tegur saya", "hero.visitors": "pelawat setakat ini",
    "about.title": "Tentang saya",
    "about.p1": "Saya graduan Sains Komputer dari Kuala Lumpur yang gemar mengubah idea yang bersepah menjadi aplikasi yang orang suka guna. Semasa latihan industri, saya membangunkan ciri yang digunakan oleh lebih 3,000 pelanggan, dan saya masih teruja setiap kali animasi butang terasa tepat.",
    "about.p2": "Kini saya mencari jawatan pembangun frontend atau UI peringkat permulaan, di mana saya boleh terus belajar, bekerja dengan pasukan yang baik dan membina sesuatu yang bermakna.",
    "about.open": "Sedia bekerja", "skills.title": "Kemahiran", "projects.title": "Projek",
    "projects.p1": "Aplikasi giliran & pra-pesanan untuk kafe kampus. Mengurangkan masa menunggu waktu makan tengah hari ~40% dalam perintis 2 minggu.",
    "projects.p2": "Peta lokasi kitar semula dengan sistem mata dan lencana untuk memotivasikan jiran.",
    "projects.p3": "Bot Telegram yang menyusun jadual ulang kaji berdasarkan tarikh peperiksaan dan mengingatkan anda.",
    "journey.title": "Perjalanan saya", "certs.title": "Sijil", "certs.sub": "Klik mana-mana sijil untuk zum.",
    "testi.title": "Kata-kata mereka", "blog.title": "Blog",
    "toolkit.title": "Kit mencari kerja", "toolkit.sub": "Ciri-ciri ini berfungsi di belakang tabir. Inilah rupanya dalam dunia sebenar.",
    "toolkit.qr": "Kod QR untuk resume", "toolkit.qrSub": "Cetak pada resume atau kad nama untuk pameran kerjaya.",
    "toolkit.preview": "Pratonton pautan di WhatsApp", "toolkit.google": "Muncul di Google", "toolkit.banner": "Sepanduk LinkedIn sepadan",
    "toolkit.links": "Halaman link-in-bio", "toolkit.linksSub": "Satu pautan untuk bio Instagram / TikTok dengan semua pautan anda.",
    "contact.title": "Jom berbual", "contact.name": "Nama anda", "contact.email": "E-mel", "contact.msg": "Mesej", "contact.send": "Hantar mesej 🚀",
    "footer.made": "Dibuat dengan",
  },
  zh: {
    roles: ["前端开发者", "UI 设计师", "应届毕业生", "咖啡爱好者 ☕"],
    "nav.about": "关于", "nav.projects": "作品", "nav.journey": "历程", "nav.blog": "博客", "nav.contact": "联系",
    "hero.hello": "你好，我是", "hero.iam": "我是一名",
    "hero.sub": "2026 年计算机科学应届毕业生，喜欢打造友好又多彩的网页应用。",
    "hero.cta1": "看看我的作品", "hero.cta2": "下载简历", "hero.cta3": "打个招呼", "hero.visitors": "位访客",
    "about.title": "关于我",
    "about.p1": "我是来自吉隆坡的计算机科学毕业生，喜欢把零散的想法变成大家爱用的应用。实习期间，我开发的功能服务了 3,000 多位用户。每当按钮动画恰到好处时，我依然会很兴奋。",
    "about.p2": "我正在寻找初级前端或 UI 开发职位，希望能持续学习、与友善的团队合作，做有意义的产品。",
    "about.open": "求职中", "skills.title": "技能", "projects.title": "作品",
    "projects.p1": "校园咖啡馆排队与预点餐应用。两周试行中，午餐高峰等待时间减少约 40%。",
    "projects.p2": "回收点地图，配有积分与徽章系统，鼓励邻居一起环保。",
    "projects.p3": "根据考试日期生成复习时间表并按时提醒你的 Telegram 机器人。",
    "journey.title": "我的历程", "certs.title": "证书", "certs.sub": "点击证书即可放大查看。",
    "testi.title": "他人评价", "blog.title": "博客",
    "toolkit.title": "求职工具包", "toolkit.sub": "这些功能在幕后运作，这是它们的实际效果。",
    "toolkit.qr": "简历二维码", "toolkit.qrSub": "印在简历或名片上，招聘会必备。",
    "toolkit.preview": "WhatsApp 链接预览", "toolkit.google": "出现在 Google 搜索", "toolkit.banner": "配套 LinkedIn 横幅",
    "toolkit.links": "Link-in-bio 链接页", "toolkit.linksSub": "一个链接放进 Instagram / TikTok 简介，汇总所有链接。",
    "contact.title": "聊聊吧", "contact.name": "你的名字", "contact.email": "邮箱", "contact.msg": "留言", "contact.send": "发送 🚀",
    "footer.made": "用心制作",
  },
};

function setLang(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  $$("[data-i18n]").forEach(el => {
    const v = dict[el.dataset.i18n];
    if (v) el.textContent = v;
  });
  $$(".lang-switch button").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  if (isOn("typing")) startTyping(); else stopTyping();
}

// ----------------------------- TYPING ---------------------------------
let typeTimer;
function startTyping() {
  clearTimeout(typeTimer);
  const el = $("#typed");
  const phrases = I18N[state.lang].roles;
  let pi = 0, ci = 0, deleting = false;
  (function tick() {
    const p = [...phrases[pi]];
    if (!deleting) {
      el.textContent = p.slice(0, ++ci).join("");
      if (ci >= p.length) { deleting = true; typeTimer = setTimeout(tick, 1500); return; }
    } else {
      el.textContent = p.slice(0, --ci).join("");
      if (ci <= 0) { deleting = false; pi = (pi + 1) % phrases.length; }
    }
    typeTimer = setTimeout(tick, deleting ? 40 : 85);
  })();
}
function stopTyping() {
  clearTimeout(typeTimer);
  $("#typed").textContent = I18N[state.lang].roles[0];
}

// ----------------------------- INTRO ----------------------------------
function playIntro() {
  const intro = $("#intro");
  $("#intro-name").innerHTML = [..."Aira Lim"].map((c, i) =>
    `<span style="animation-delay:${i * 0.07}s">${c === " " ? "&nbsp;" : c}</span>`).join("");
  const bar = $(".intro-bar span");
  bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = "";
  intro.classList.remove("done");
  setTimeout(() => intro.classList.add("done"), 1800);
}

// ----------------------------- PARTICLES ------------------------------
const cv = $("#particles");
const ctx = cv.getContext("2d");
let W = 0, H = 0, parts = [], ptype = null, praf = null;
const CONFETTI = ["#ff7a9c", "#ffd166", "#2ec4a0", "#4cc9f0", "#7b61ff"];

function resizeCanvas() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function newParticle(init) {
  const p = { x: rand(0, W), y: init ? rand(-H, H) : rand(-60, -10), rot: rand(0, 6.28), vr: rand(-.03, .03), ph: rand(0, 6.28) };
  switch (ptype) {
    case "snow": Object.assign(p, { s: rand(2, 5), vy: rand(.5, 1.4), vx: rand(-.3, .3) }); break;
    case "sakura": Object.assign(p, { s: rand(5, 9), vy: rand(.8, 1.6), vx: rand(.2, .9), c: Math.random() < .5 ? "#ffb7c5" : "#ffd1dc" }); break;
    case "stars": Object.assign(p, { s: rand(4, 9), vy: rand(.3, .8), vx: 0, c: Math.random() < .7 ? "#ffd166" : "#ffffff" }); break;
    case "confetti": Object.assign(p, { s: rand(5, 9), vy: rand(1.2, 2.4), vx: rand(-.6, .6), c: CONFETTI[(Math.random() * 5) | 0], vr: rand(-.12, .12) }); break;
    case "ketupat": Object.assign(p, { s: rand(9, 14), vy: rand(.6, 1.2), vx: rand(-.3, .3), vr: rand(-.02, .02) }); break;
    case "cny": Object.assign(p, { s: rand(6, 10), vy: rand(.8, 1.6), vx: rand(-.4, .4), c: Math.random() < .55 ? "#e63946" : "#ffc300", vr: rand(-.06, .06) }); break;
    case "diya": Object.assign(p, { s: rand(2, 4), vy: rand(.4, 1), vx: rand(-.3, .3), c: Math.random() < .5 ? "#ffb703" : "#fb8500" }); break;
  }
  return p;
}
function drawStar(x, y, r) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * .45 : r;
    ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  ctx.closePath(); ctx.fill();
}
function drawParticle(p, t) {
  ctx.save();
  ctx.translate(p.x, p.y); ctx.rotate(p.rot);
  switch (ptype) {
    case "snow":
      ctx.fillStyle = "rgba(255,255,255,.95)"; ctx.shadowColor = "rgba(120,160,220,.8)"; ctx.shadowBlur = 4;
      ctx.beginPath(); ctx.arc(0, 0, p.s, 0, 6.28); ctx.fill(); break;
    case "sakura":
      ctx.fillStyle = p.c; ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * .55, 0, 0, 6.28); ctx.fill(); break;
    case "stars":
      ctx.globalAlpha = .55 + .45 * Math.sin(t / 300 + p.ph); ctx.fillStyle = p.c;
      ctx.shadowColor = "#ffd166"; ctx.shadowBlur = 6; drawStar(0, 0, p.s); break;
    case "confetti":
      ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); break;
    case "ketupat":
      ctx.rotate(Math.PI / 4); ctx.fillStyle = "#8bc34a"; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s);
      ctx.strokeStyle = "#f2dd6e"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(-p.s / 2, 0); ctx.lineTo(p.s / 2, 0); ctx.moveTo(0, -p.s / 2); ctx.lineTo(0, p.s / 2); ctx.stroke(); break;
    case "cny":
      ctx.fillStyle = p.c;
      if (p.c === "#e63946") { ctx.fillRect(-p.s / 2, -p.s * .7, p.s, p.s * 1.4); ctx.fillStyle = "#ffc300"; ctx.fillRect(-p.s / 4, -p.s * .2, p.s / 2, p.s * .4); }
      else { ctx.beginPath(); ctx.arc(0, 0, p.s / 2, 0, 6.28); ctx.fill(); }
      break;
    case "diya":
      ctx.globalAlpha = .6 + .4 * Math.sin(t / 200 + p.ph); ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(0, 0, p.s, 0, 6.28); ctx.fill(); break;
  }
  ctx.restore();
}
function particleLoop(t) {
  ctx.clearRect(0, 0, W, H);
  for (const p of parts) {
    p.y += p.vy; p.x += p.vx + Math.sin(t / 1000 + p.ph) * .3; p.rot += p.vr;
    if (p.y > H + 20 || p.x < -30 || p.x > W + 30) Object.assign(p, newParticle(false));
    drawParticle(p, t);
  }
  praf = requestAnimationFrame(particleLoop);
}
function setParticles(type) {
  if (type === ptype) return;
  ptype = type;
  cancelAnimationFrame(praf); praf = null;
  ctx.clearRect(0, 0, W, H);
  if (!type || reduceMotion) { parts = []; return; }
  const n = W < 700 ? 35 : 70;
  parts = Array.from({ length: n }, () => newParticle(true));
  praf = requestAnimationFrame(particleLoop);
}

// ----------------------------- FESTIVE --------------------------------
const FESTIVALS = {
  raya:      { label: "Hari Raya",  greet: "🌙 Selamat Hari Raya Aidilfitri!", particle: "ketupat", deco: "ketupat" },
  cny:       { label: "Chinese New Year", greet: "🧧 Gong Xi Fa Cai! 新年快乐!", particle: "cny", deco: "lantern" },
  deepavali: { label: "Deepavali",  greet: "🪔 Happy Deepavali!", particle: "diya", deco: "warm" },
  christmas: { label: "Christmas",  greet: "🎄 Merry Christmas!", particle: "snow", deco: "lights" },
};
// Rough month ranges for the demo. On a client site, use that year's exact dates (Raya, CNY and Deepavali move every year).
function autoFestival(d = new Date()) {
  const m = d.getMonth() + 1;
  if (m === 12) return "christmas";
  if (m === 1 || m === 2) return "cny";
  if (m === 3 || m === 4) return "raya";
  if (m === 10 || m === 11) return "deepavali";
  return null;
}
function currentFestival() {
  if (!isOn("festive")) return null;
  return state.festiveMode === "auto" ? autoFestival() : state.festiveMode;
}
const lanternSVG = () => `<svg width="34" height="76" viewBox="0 0 34 76"><line x1="17" y1="0" x2="17" y2="18" stroke="#c9a227" stroke-width="2"/><rect x="10" y="16" width="14" height="5" rx="1" fill="#c9a227"/><ellipse cx="17" cy="38" rx="15" ry="18" fill="#e63946"/><path d="M17 20v36M9 23q-5 15 0 30M25 23q5 15 0 30" stroke="#b5172a" stroke-width="1.5" fill="none"/><rect x="10" y="55" width="14" height="5" rx="1" fill="#c9a227"/><path d="M13 60v13M17 60v15M21 60v13" stroke="#ffc300" stroke-width="2"/></svg>`;
const ketupatSVG = () => `<svg width="36" height="78" viewBox="0 0 36 78"><line x1="18" y1="0" x2="18" y2="24" stroke="#7a5c2e" stroke-width="2"/><g transform="rotate(45 18 40)"><rect x="7" y="29" width="22" height="22" fill="#8bc34a" stroke="#4e7d1e" stroke-width="2"/><path d="M7 36h22M7 44h22M14 29v22M22 29v22" stroke="#f2dd6e" stroke-width="3"/></g><path d="M18 56q-5 9-2 18M18 56q5 9 2 18" stroke="#8bc34a" stroke-width="3" fill="none"/></svg>`;
function lightsHTML(warm) {
  const cols = warm ? ["#ffb703", "#ffd166", "#fb8500", "#ffe8a3"] : ["#ff595e", "#ffca3a", "#8ac926", "#1982c4", "#6a4c93"];
  let d = "M0 4";
  let bulbs = "";
  for (let k = 0; k < 10; k++) {
    d += ` Q ${k * 100 + 50} 30 ${k * 100 + 100} 4`;
    const c = cols[k % cols.length];
    bulbs += `<i class="bulb glow" style="left:${(k * 100 + 50) / 10}%;background:${c};box-shadow:0 0 14px 3px ${c};animation-delay:${(k % 3) * .4}s"></i>`;
  }
  return `<svg viewBox="0 0 1000 40" preserveAspectRatio="none" style="height:40px"><path d="${d}" stroke="#4a4458" stroke-width="2" fill="none" vector-effect="non-scaling-stroke"/></svg>${bulbs}`;
}
function renderFestive() {
  const key = currentFestival();
  const deco = $("#festive-deco"), ribbon = $("#festive-ribbon");
  if (!key) { deco.innerHTML = ""; ribbon.hidden = true; return; }
  const f = FESTIVALS[key];
  if (f.deco === "lantern" || f.deco === "ketupat") {
    const svg = f.deco === "lantern" ? lanternSVG() : ketupatSVG();
    deco.innerHTML = [4, 30, 70, 96].map((x, i) =>
      `<div class="hang swing" style="left:${x}%;animation-delay:${-i * .7}s">${svg}</div>`).join("");
  } else {
    deco.innerHTML = lightsHTML(f.deco === "warm");
  }
  // hang decorations from the bottom edge of the nav bar
  deco.style.top = ($(".demo-banner").offsetHeight + $(".nav").offsetHeight - 2) + "px";
  ribbon.textContent = f.greet;
  ribbon.hidden = false;
}

// ----------------------------- CURSOR ---------------------------------
let lastSpark = 0;
document.addEventListener("pointermove", e => {
  if (!isOn("cursor") || e.pointerType !== "mouse" || reduceMotion) return;
  const now = performance.now();
  if (now - lastSpark < 45) return;
  lastSpark = now;
  const s = document.createElement("span");
  s.className = "spark";
  s.textContent = ["✨", "⭐", "💖", "✦"][(Math.random() * 4) | 0];
  s.style.left = e.clientX + "px"; s.style.top = e.clientY + "px";
  s.style.setProperty("--dx", rand(-20, 20) + "px"); s.style.setProperty("--dy", rand(10, 34) + "px");
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 800);
});

// ----------------------------- DARK MODE ------------------------------
function setDark(on) {
  document.documentElement.classList.toggle("dark", on);
  $("#theme-btn").textContent = on ? "☀️" : "🌙";
}
$("#theme-btn").addEventListener("click", () => setDark(!document.documentElement.classList.contains("dark")));

// ----------------------------- MUSIC (generated, no copyright) --------
let actx, musicTimer = null;
const NOTES = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46, 523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 523.25];
function startMusic() {
  actx = actx || new (window.AudioContext || window.webkitAudioContext)();
  actx.resume();
  let i = 0;
  const step = () => {
    const t = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
    o.type = "triangle"; o.frequency.value = NOTES[i++ % NOTES.length];
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(.05, t + .02);
    g.gain.exponentialRampToValueAtTime(.0001, t + .35);
    o.connect(g).connect(actx.destination); o.start(t); o.stop(t + .4);
  };
  step(); musicTimer = setInterval(step, 260);
  $("#music-btn").classList.add("on");
}
function stopMusic() {
  clearInterval(musicTimer); musicTimer = null;
  $("#music-btn").classList.remove("on");
}
$("#music-btn").addEventListener("click", () => musicTimer ? stopMusic() : startMusic());

// ----------------------------- PET ------------------------------------
function petSVG(type, color) {
  const ink = "#2b2140", dark = shade(color, -0.2);
  const st = `stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"`;
  let tail = "", earsBack = "", earsFront = "";
  if (type === "cat") {
    tail = `<g class="tail"><path d="M30 74 C10 68 6 46 18 36" fill="none" stroke="${ink}" stroke-width="11" stroke-linecap="round"/><path d="M30 74 C10 68 6 46 18 36" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"/></g>`;
    earsBack = `<path d="M57 40 L60 12 L76 25 Z" fill="${color}" ${st}/><path d="M103 40 L100 12 L84 25 Z" fill="${color}" ${st}/><path d="M61 31 L62 19 L70 26Z" fill="#ff9bb3"/><path d="M99 31 L98 19 L90 26Z" fill="#ff9bb3"/>`;
  } else if (type === "dog") {
    tail = `<g class="tail"><path d="M30 70 Q12 62 16 44" fill="none" stroke="${ink}" stroke-width="11" stroke-linecap="round"/><path d="M30 70 Q12 62 16 44" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"/></g>`;
    earsFront = `<ellipse cx="57" cy="46" rx="9" ry="18" transform="rotate(22 57 46)" fill="${dark}" ${st}/><ellipse cx="103" cy="46" rx="9" ry="18" transform="rotate(-22 103 46)" fill="${dark}" ${st}/>`;
  } else {
    tail = `<g class="tail"><circle cx="24" cy="70" r="9" fill="#fff" ${st}/></g>`;
    earsBack = `<ellipse cx="70" cy="14" rx="7" ry="20" transform="rotate(-10 70 14)" fill="${color}" ${st}/><ellipse cx="90" cy="14" rx="7" ry="20" transform="rotate(10 90 14)" fill="${color}" ${st}/><ellipse cx="70" cy="15" rx="3" ry="13" transform="rotate(-10 70 15)" fill="#ff9bb3"/><ellipse cx="90" cy="15" rx="3" ry="13" transform="rotate(10 90 15)" fill="#ff9bb3"/>`;
  }
  const leg = (x, cls) => `<rect class="${cls}" x="${x}" y="84" width="11" height="17" rx="5.5" fill="${color}" ${st}/>`;
  return `<g class="pet-body-g">
    ${tail}
    ${leg(32, "leg-a")}${leg(46, "leg-b")}${leg(64, "leg-a")}${leg(78, "leg-b")}
    <ellipse cx="56" cy="76" rx="34" ry="21" fill="${color}" ${st}/>
    ${earsBack}
    <circle cx="80" cy="46" r="26" fill="${color}" ${st}/>
    ${earsFront}
    <ellipse class="eye" cx="71" cy="45" rx="3.6" ry="4.6" fill="${ink}"/>
    <ellipse class="eye" cx="89" cy="45" rx="3.6" ry="4.6" fill="${ink}"/>
    <circle cx="72.3" cy="43.4" r="1.3" fill="#fff"/><circle cx="90.3" cy="43.4" r="1.3" fill="#fff"/>
    <circle cx="64" cy="54" r="5" fill="#ff9bb3" opacity=".6"/><circle cx="96" cy="54" r="5" fill="#ff9bb3" opacity=".6"/>
    <path d="M77.5 51.5 h5 l-2.5 3 z" fill="${ink}"/>
    <path d="M74 57 q3 4 6 0 q3 4 6 0" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>
  </g>`;
}
const pet = { el: $("#pet"), x: 40, tx: 40, dir: 1, raf: null, lastMove: 0, clicks: 0, bubbleTimer: null };
function renderPet() { $("#pet-svg").innerHTML = petSVG(state.petType, state.petColor); }
function petBounds() {
  const w = pet.el.offsetWidth || 96;
  const btn = $("#studio-btn").offsetWidth + 28;
  return [0, Math.max(0, innerWidth - w - btn)];
}
function petLoop(t) {
  const [lo, hi] = petBounds();
  if (t - pet.lastMove > 4000) { pet.tx = rand(lo, hi); pet.lastMove = t - rand(0, 1500); }
  pet.tx = Math.max(lo, Math.min(hi, pet.tx));
  const dx = pet.tx - pet.x;
  const step = Math.max(-2.6, Math.min(2.6, dx * .05));
  pet.x += step;
  const walking = Math.abs(dx) > 3;
  pet.el.classList.toggle("walking", walking);
  if (walking) pet.dir = dx > 0 ? 1 : -1;
  pet.el.style.transform = `translateX(${pet.x}px)`;
  $("#pet-svg").style.transform = `scaleX(${pet.dir})`;
  pet.raf = requestAnimationFrame(petLoop);
}
function startPet() { if (!pet.raf) { renderPet(); pet.raf = requestAnimationFrame(petLoop); } }
function stopPet() { cancelAnimationFrame(pet.raf); pet.raf = null; }
document.addEventListener("pointermove", e => {
  if (!pet.raf || e.pointerType !== "mouse") return;
  if (e.clientY > innerHeight * .55) { pet.tx = e.clientX - (pet.el.offsetWidth / 2); pet.lastMove = performance.now(); }
});
function petSay(msg) {
  const b = $("#pet-bubble");
  b.textContent = msg; b.classList.add("show");
  clearTimeout(pet.bubbleTimer);
  pet.bubbleTimer = setTimeout(() => b.classList.remove("show"), 1800);
}
pet.el.addEventListener("click", e => {
  pet.el.classList.remove("happy"); void pet.el.offsetWidth; pet.el.classList.add("happy");
  setTimeout(() => pet.el.classList.remove("happy"), 520);
  for (let i = 0; i < 3; i++) {
    const h = document.createElement("span");
    h.className = "heart"; h.textContent = ["💖", "💕", "✨"][i];
    h.style.left = e.clientX + rand(-24, 24) + "px"; h.style.top = e.clientY - 20 + "px";
    h.style.animationDelay = i * .08 + "s";
    document.body.appendChild(h); setTimeout(() => h.remove(), 1200);
  }
  pet.clicks++;
  const sound = { cat: "Meow~ 🐾", dog: "Woof woof! 🐶", bunny: "*nose wiggle* 🐰" }[state.petType];
  const lines = [`I'm ${state.petName}! 🐾`, sound, "Hire my human! 💼", "Pat pat ✨", "Have you seen the projects? 👀"];
  if (isOn("easter") && pet.clicks >= 10) { pet.clicks = 0; petSay("You found the secret! 🎮"); setTimeout(startGame, 600); return; }
  if (isOn("easter") && pet.clicks === 6) { petSay("Keep clicking… 👀"); return; }
  petSay(lines[(Math.random() * lines.length) | 0]);
});

// ----------------------------- MINI GAME ------------------------------
const game = { spawn: null, clock: null, score: 0, time: 12 };
function startGame() {
  const g = $("#game"), field = $("#game-field"), msg = $("#game-msg");
  field.innerHTML = ""; game.score = 0; game.time = 12;
  $("#game-score").textContent = 0; $("#game-time").textContent = 12;
  msg.innerHTML = "Catch the falling stars! ⭐<small>12 seconds. Go!</small>";
  g.hidden = false;
  setTimeout(() => { if (game.time > 0) msg.innerHTML = ""; }, 1300);
  game.spawn = setInterval(() => {
    const s = document.createElement("button");
    s.className = "game-star"; s.textContent = Math.random() < .15 ? "🌟" : "⭐";
    s.style.left = rand(4, 90) + "%";
    s.style.animationDuration = rand(2.4, 4) + "s";
    s.addEventListener("pointerdown", () => {
      if (s.classList.contains("got")) return;
      game.score += s.textContent === "🌟" ? 3 : 1;
      $("#game-score").textContent = game.score;
      s.classList.add("got"); setTimeout(() => s.remove(), 250);
    });
    s.addEventListener("animationend", () => s.remove());
    field.appendChild(s);
  }, 420);
  game.clock = setInterval(() => {
    $("#game-time").textContent = --game.time;
    if (game.time <= 0) endGame();
  }, 1000);
}
function endGame() {
  clearInterval(game.spawn); clearInterval(game.clock);
  $("#game-field").innerHTML = "";
  $("#game-msg").innerHTML = `You caught ${game.score} stars! 🌟<small>Secret games like this are an add-on (RM${priceOf("easter")}).</small>`;
}
function closeGame() { clearInterval(game.spawn); clearInterval(game.clock); game.time = 0; $("#game").hidden = true; }
$("#game-close").addEventListener("click", closeGame);

// ----------------------------- QR + COUNTER ---------------------------
let qrDone = false;
function renderQR() {
  if (qrDone) return;
  const el = $("#qr");
  if (window.QRCode) {
    new QRCode(el, { text: location.href.split("#")[0], width: 150, height: 150, colorDark: "#2b2140", colorLight: "#ffffff" });
  } else {
    el.innerHTML = "<p class='muted'>QR code needs internet to load.</p>";
  }
  qrDone = true;
}
function renderCounter() {
  const visits = (parseInt(store.get("demo-visits") || "0", 10) || 0) + 1;
  store.set("demo-visits", String(visits));
  $("#visitor-num").textContent = (1283 + visits).toLocaleString("en-MY");
}

// ----------------------------- MISC UI --------------------------------
$$(".demo-link").forEach(a => a.addEventListener("click", e => {
  e.preventDefault();
  toast(`Demo only: on a real site this opens Aira's ${a.dataset.kind}.`);
}));
$("#contact-form").addEventListener("submit", e => {
  e.preventDefault();
  toast("Message sent! 🎉 (Demo: on a real site it goes straight to the client's email.)");
  e.target.reset();
});
$$(".cert").forEach(c => c.addEventListener("click", () => {
  $("#lb-cert").innerHTML = `<span class="lb-seal">${c.querySelector(".seal").textContent}</span><small>Certificate of achievement</small><h3>${c.dataset.title}</h3><p>Awarded to <b>Aira Lim</b></p><small>${c.dataset.org} · ${c.dataset.year}</small>`;
  $("#lightbox").hidden = false;
}));
$("#lightbox").addEventListener("click", () => { $("#lightbox").hidden = true; });
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  $("#lightbox").hidden = true;
  if (!$("#game").hidden) closeGame();
  $("#studio").hidden = true;
});
$("#menu-btn").addEventListener("click", () => $("#nav-links").classList.toggle("open"));
$$("#nav-links a").forEach(a => a.addEventListener("click", () => $("#nav-links").classList.remove("open")));
$$(".lang-switch button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
$$(".brand-name").forEach(el => { el.textContent = BRAND; });
$(".hero-text").prepend($("#festive-ribbon"));

const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
}), { threshold: .3 });
io.observe($(".skills-card"));

// ----------------------------- APPLY ADD-ONS --------------------------
const addonById = id => ADDONS.find(a => a.id === id);
const priceOf = id => addonById(id).price;
const langCount = (pkg = state.pkg) => Math.min(MAX_LANGS, Math.max(state.langs, PACKAGES[pkg].langs));

function apply() {
  const pkg = PACKAGES[state.pkg];
  ADDONS.forEach(a => {
    $$(`[data-addon="${a.id}"]`).forEach(el => el.classList.toggle("addon-off", !isOn(a.id)));
    $$(`[data-tag="${a.id}"]`).forEach(el => {
      const inc = included(a.id);
      el.textContent = inc ? `Included in ${pkg.name}` : `Add-on · RM${a.price}`;
      el.classList.toggle("pkg", inc);
    });
  });
  // Starter still has a plain skills list; the add-on turns it into animated bars
  $(".skills-card").classList.toggle("plain", !isOn("skills"));

  // languages: 1 = no switcher, 2 = EN + BM, 3 = EN + BM + 中文
  const L = langCount();
  $(".lang-switch").classList.toggle("addon-off", L < 2);
  $('.lang-switch [data-lang="zh"]').classList.toggle("addon-off", L < 3);
  if ((L < 2 && state.lang !== "en") || (L < 3 && state.lang === "zh")) setLang("en");

  // hide the toolkit section if every tool in it is off
  const tools = $$(".tool");
  $(".toolkit").classList.toggle("addon-off", tools.every(t => t.classList.contains("addon-off")));

  document.body.classList.toggle("no-tags", !state.showTags);
  document.body.classList.toggle("sparkle-cursor", isOn("cursor") && finePointer);

  isOn("pet") ? startPet() : stopPet();
  if (isOn("pet")) renderPet();
  if (isOn("typing")) { if (!typeTimer) startTyping(); } else { stopTyping(); typeTimer = null; }
  if (!isOn("darkmode")) setDark(false);
  if (!isOn("music") && musicTimer) stopMusic();
  if (isOn("qr")) renderQR();

  renderFestive();
  const fest = currentFestival();
  setParticles(fest ? FESTIVALS[fest].particle : (isOn("falling") ? state.fallingType : null));
  updateTotal();
}

// ----------------------------- ORDER MATHS ----------------------------
function calcOrder(pkgKey = state.pkg) {
  const pkg = PACKAGES[pkgKey];
  const paid = id => state.on.has(id) && !included(id, pkgKey);
  const picked = ADDONS.filter(a => paid(a.id));
  const bundles = [];
  const inBundle = new Set();
  let saved = 0;
  BUNDLES.forEach(b => {
    if (b.items.every(paid)) {
      const full = b.items.reduce((s, id) => s + priceOf(id), 0);
      bundles.push({ ...b, full });
      saved += full - b.price;
      b.items.forEach(id => inBundle.add(id));
    }
  });
  const sum = picked.reduce((s, a) => s + a.price, 0);
  const langs = langCount(pkgKey);
  const extraLangs = Math.max(0, langs - pkg.langs);
  const langCost = Math.max(0, langPrice(langs) - langPrice(pkg.langs));
  const total = pkg.price + sum - saved + langCost;
  return {
    pkgKey, pkg, picked, bundles, inBundle, sum, saved, langs, extraLangs, langCost, total,
    inc: ADDONS.filter(a => included(a.id, pkgKey)),
    domain: state.on.has("domain") || included("domain", pkgKey),
    revisions: pkg.revisions + (paid("revision") ? 1 : 0),
    rush: state.on.has("rush"),
  };
}
// a bigger package that costs the same or less for the same picks
function betterPackage(order) {
  const keys = Object.keys(PACKAGES);
  const higher = keys.slice(keys.indexOf(order.pkgKey) + 1).reverse();
  for (const k of higher) {
    const o = calcOrder(k);
    if (o.total <= order.total) return o;
  }
  return null;
}

// ----------------------------- STUDIO ---------------------------------
const infoBtn = id => `<button class="info-btn" data-info="${id}" type="button" aria-label="What is this?" title="What is this?">i</button>`;
const infoBox = (id, text) => `<div class="st-info" data-info-for="${id}" hidden>${text}</div>`;
function optionsHTML(opts, current) {
  return opts.map(([v, l, dis]) => `<option value="${v}" ${String(v) === String(current) ? "selected" : ""} ${dis ? "disabled" : ""}>${l}</option>`).join("");
}
function rowHTML(a) {
  const inc = included(a.id);
  return `<div class="st-row${inc ? " inc" : ""}">
      <label class="switch"><input type="checkbox" data-toggle="${a.id}" ${isOn(a.id) ? "checked" : ""} ${inc ? "disabled" : ""} aria-label="${a.label}"><span></span></label>
      <span class="st-label">${a.label}${a.info ? infoBtn(a.id) : ""}${a.sub ? `<small>${a.sub}</small>` : ""}</span>
      <span class="st-price${inc ? " inc" : ""}">${inc ? "Included" : rm(a.price)}</span>
    </div>${a.info ? infoBox(a.id, a.info) : ""}`;
}
function hintHTML() {
  return showcase()
    ? `<p class="pkg-hint">👀 You're seeing <b>every feature</b> switched on. Tap a package to see only what it includes.</p>`
    : `<p class="pkg-hint">Showing <b>${PACKAGES[state.pkg].name}</b>${state.on.size ? " + the extras you switched on" : " only"}. Switch on extras below. <button type="button" data-act="showall">✨ Show everything</button></p>`;
}
function renderStudio() {
  const pkg = PACKAGES[state.pkg];
  const auto = autoFestival();
  const extras = {
    pet: `<div class="st-row st-sub"><span class="st-label"><small>Pet type · colour</small></span>
            <select data-opt="petType">${optionsHTML([["cat", "🐱 Cat"], ["dog", "🐶 Dog"], ["bunny", "🐰 Bunny"]], state.petType)}</select>
            <select data-opt="petColor">${optionsHTML(Object.entries(PET_COLORS).map(([n, c]) => [c, n]), state.petColor)}</select></div>
          <div class="st-row st-sub"><span class="st-label"><small>Pet name</small></span><input type="text" data-opt="petName" value="${state.petName}" maxlength="14"></div>`,
    falling: `<div class="st-row st-sub"><span class="st-label"><small>Effect</small></span>
            <select data-opt="fallingType">${optionsHTML([["snow", "❄️ Snow"], ["sakura", "🌸 Sakura"], ["stars", "⭐ Stars"], ["confetti", "🎊 Confetti"]], state.fallingType)}</select></div>`,
    festive: `<div class="st-row st-sub"><span class="st-label"><small>Festival</small></span>
            <select data-opt="festiveMode">${optionsHTML([["auto", `Auto (now: ${auto ? FESTIVALS[auto].label : "none"})`], ["raya", "🌙 Hari Raya"], ["cny", "🧧 CNY"], ["deepavali", "🪔 Deepavali"], ["christmas", "🎄 Christmas"]], state.festiveMode)}</select></div>`,
  };

  // package picker
  let html = `<div class="studio-group"><h4>Package</h4><div class="pkg-pick">${Object.entries(PACKAGES).map(([k, p]) =>
    `<button data-pkg="${k}" class="${k === state.pkg ? "active" : ""}" type="button">
       ${p.popular ? `<em class="pop">⭐ Popular</em>` : ""}${p.name}
       <small>${p.was ? `<s>${rm(p.was)}</s> ` : ""}${rm(p.price)}</small>
       ${p.was ? `<em class="launch">Opening sale</em>` : ""}
     </button>`).join("")}</div>
    ${hintHTML()}
    <p class="pkg-inc"><b>${pkg.name} includes:</b> ${EVERY_PACKAGE.join(", ")}${pkg.includes.length ? `, plus ${pkg.includes.map(id => addonById(id).label).join(", ")}` : ""} · ${pkg.langs} language${pkg.langs > 1 ? "s" : ""} · ${pkg.revisions} revision${pkg.revisions > 1 ? "s" : ""} · ${pkg.editDays} days of free edits</p></div>`;

  // bundles (tap again to remove)
  html += `<div class="studio-group"><h4>Bundles <small>· tap again to remove</small></h4><div class="bundles">${BUNDLES.map(b => {
    const full = b.items.reduce((s, id) => s + priceOf(id), 0);
    const allIncluded = b.items.every(id => included(id));
    return `<button class="bundle${allIncluded ? " inc" : ""}" data-bundle="${b.id}" type="button" ${allIncluded ? "disabled" : ""}>
      <b>${b.name} · ${allIncluded ? `Included in ${pkg.name}` : rm(b.price)}</b> ${allIncluded ? "" : `<s>${rm(full)}</s>`}<span class="bundle-state"></span><br>
      <small>${b.items.map(id => addonById(id).label).join(", ")}</small></button>`;
  }).join("")}</div></div>`;

  // add-on groups
  for (const g of Object.keys(GROUP_NAMES)) {
    html += `<div class="studio-group"><h4>${GROUP_NAMES[g]}</h4>`;
    if (g === "service") {
      const opts = [1, 2, 3].map(n => {
        return [n, `${n} language${n > 1 ? "s" : ""}${n <= pkg.langs ? " (included)" : ` (+${rm(langPrice(n) - langPrice(pkg.langs))})`}`, n < pkg.langs];
      });
      html += `<div class="st-row"><span class="st-label">Languages${infoBtn("langs")}<small>2 languages ${rm(langPrice(2))} · 3 languages ${rm(langPrice(3))}</small></span>
        <select data-opt="langs">${optionsHTML(opts, langCount())}</select></div>
        ${infoBox("langs", "Your site in up to 3 languages, e.g. English, Bahasa Melayu and 中文. Visitors switch with one tap at the top of the page.")}`;
    }
    ADDONS.filter(a => a.g === g).forEach(a => {
      html += rowHTML(a);
      if (extras[a.id] && isOn(a.id)) html += extras[a.id];
    });
    html += `</div>`;
  }
  html += `<div class="studio-group"><h4>Display</h4>
    <div class="st-row"><label class="switch"><input type="checkbox" data-toggle="__tags" ${state.showTags ? "checked" : ""} aria-label="Show price tags"><span></span></label><span class="st-label">Show price tags on the page</span></div>
    <div class="st-actions"><button data-act="showall" type="button">✨ Show everything</button><button data-act="intro" type="button">Replay intro</button></div></div>`;
  $("#studio-body").innerHTML = html;
  updateTotal();
}

function updateTotal() {
  const o = calcOrder();
  $("#studio-total").textContent = rm(o.total);
  $("#studio-total-mini").textContent = rm(o.total);
  $("#studio-breakdown").textContent =
    `${o.pkg.name} ${rm(o.pkg.price)} + ${o.picked.length} add-on${o.picked.length === 1 ? "" : "s"} ${rm(o.sum)}` +
    (o.langCost ? ` + languages ${rm(o.langCost)}` : "") +
    (o.saved ? ` − bundle savings ${rm(o.saved)}` : "") +
    (o.domain ? " · domain fee at cost" : "");
  BUNDLES.forEach(b => {
    const btn = $(`[data-bundle="${b.id}"]`);
    if (!btn) return;
    const on = o.bundles.some(x => x.id === b.id);
    btn.classList.toggle("applied", on);
    btn.querySelector(".bundle-state").textContent = on ? " ✓ Added" : "";
  });
}

// ----------------------------- ORDER NOTE -----------------------------
const noteLine = (l, r, cls = "") => `<div class="n-line ${cls}"><span>${l}</span><i></i><b>${r}</b></div>`;
function renderNote() {
  const o = calcOrder();
  const better = betterPackage(o);
  const deposit = Math.ceil(o.total / 2);
  const date = new Date().toLocaleDateString("en-MY", { day: "numeric", month: "short", year: "numeric" });
  const loose = o.picked.filter(a => !o.inBundle.has(a.id));

  let h = `<h3 id="note-title">My portfolio order 📝</h3><small class="n-date">${date}</small>`;
  h += `<h4>Package</h4>`;
  h += noteLine(`${o.pkg.name}${o.pkg.was ? " <em>opening sale</em>" : ""}`, `${o.pkg.was ? `<s>${rm(o.pkg.was)}</s> ` : ""}${rm(o.pkg.price)}`);
  if (o.pkg.normal) h += `<p class="n-inc">Opening sale until ${PROMO_END}. Normal price ${rm(o.pkg.normal)}.</p>`;
  h += `<p class="n-inc">Includes ${EVERY_PACKAGE.join(", ").toLowerCase()}${o.inc.length ? `, plus ${o.inc.map(a => a.label).join(", ")}` : ""}.</p>`;

  h += `<h4>Add-ons</h4>`;
  if (!o.bundles.length && !loose.length && !o.extraLangs) h += `<p class="n-empty">No add-ons, just the package.</p>`;
  o.bundles.forEach(b => {
    h += noteLine(`${b.name} <em>save ${rm(b.full - b.price)}</em>`, rm(b.price));
    h += `<p class="n-sub">${b.items.map(id => addonById(id).label).join(", ")}</p>`;
  });
  loose.forEach(a => { h += noteLine(a.label, rm(a.price)); });
  if (o.extraLangs) h += noteLine(`${o.langs} languages`, rm(o.langCost));
  if (o.domain) h += noteLine("Domain name (yearly)", "at cost*");

  h += `<div class="n-rule"></div>`;
  h += noteLine("Total", rm(o.total), "n-total");
  h += noteLine("Deposit to start (50%)", rm(deposit));
  h += noteLine("Balance before launch", rm(o.total - deposit));
  h += `<p class="n-meta">🗓 ${o.rush ? "3–4 days (rush)" : "7–10 days"} · ✏️ ${o.revisions} revision round${o.revisions > 1 ? "s" : ""} · 🛠 ${o.pkg.editDays} days of free edits · 🌐 ${o.langs} language${o.langs > 1 ? "s" : ""}</p>`;

  if (better) {
    const diff = o.total - better.total;
    h += `<div class="n-tip">💡 <b>${better.pkg.name}</b> costs ${rm(better.total)} for the same picks${diff ? `, ${rm(diff)} less` : ""}, and includes more revisions and free edits.
      <button type="button" data-switch="${better.pkgKey}">Switch to ${better.pkg.name}</button></div>`;
  }
  h += `<small class="n-foot">${o.domain ? "* The domain fee depends on the name you pick. We quote it before buying. " : ""}Prices are confirmed on WhatsApp before we start. The deposit is non-refundable once building starts.</small>`;
  $("#note-body").innerHTML = h;
}
function orderText() {
  const o = calcOrder();
  const deposit = Math.ceil(o.total / 2);
  const lines = [`Hi ${BRAND}! Here's my portfolio website order 📝`, "", `Package: ${o.pkg.name}: ${rm(o.pkg.price)}${o.pkg.was ? " (opening sale)" : ""}`];
  const loose = o.picked.filter(a => !o.inBundle.has(a.id));
  if (o.bundles.length || loose.length || o.extraLangs) lines.push("Add-ons:");
  o.bundles.forEach(b => lines.push(`- ${b.name}: ${rm(b.price)} (${b.items.map(id => addonById(id).label).join(", ")})`));
  loose.forEach(a => lines.push(`- ${a.label}: ${rm(a.price)}`));
  if (o.extraLangs) lines.push(`- ${o.langs} languages: ${rm(o.langCost)}`);
  if (o.domain) lines.push("- Domain name: at cost (please quote)");
  lines.push("", `Total: ${rm(o.total)}`, `Deposit (50%): ${rm(deposit)}`, `Delivery: ${o.rush ? "3–4 days (rush)" : "7–10 days"}`);
  return lines.join("\n");
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* fall back below */ }
  const ta = document.createElement("textarea");
  ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch { ok = false; }
  ta.remove();
  return ok;
}
function openNote() { renderNote(); $("#order").hidden = false; $("#studio").hidden = true; }
function closeNote() { $("#order").hidden = true; }
$("#confirm-btn").addEventListener("click", openNote);
$("#note-edit").addEventListener("click", () => { closeNote(); $("#studio").hidden = false; });
$("#note-copy").addEventListener("click", async () => {
  toast(await copyText(orderText()) ? "Copied! Paste it into WhatsApp 💬" : "Couldn't copy. Please screenshot the note instead.");
});
$("#order").addEventListener("click", e => {
  if (e.target.id === "order") closeNote();
  const sw = e.target.closest("[data-switch]");
  if (sw) { state.pkg = sw.dataset.switch; renderStudio(); apply(); renderNote(); toast(`Switched to ${PACKAGES[state.pkg].name} ✨`); }
});
document.addEventListener("keydown", e => { if (e.key === "Escape") closeNote(); });

// ----------------------------- STUDIO EVENTS --------------------------
$("#studio-btn").addEventListener("click", () => { const s = $("#studio"); s.hidden = !s.hidden; });
$("#studio-close").addEventListener("click", () => { $("#studio").hidden = true; });
$("#studio-body").addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.toggle === "__tags") { state.showTags = t.checked; apply(); return; }
  if (t.dataset.toggle) {
    t.checked ? state.on.add(t.dataset.toggle) : state.on.delete(t.dataset.toggle);
    if (t.dataset.toggle === "intro" && t.checked) playIntro();
    if (["pet", "falling", "festive"].includes(t.dataset.toggle)) renderStudio();   // show/hide their options
    else $(".pkg-hint").outerHTML = hintHTML();
    apply(); return;
  }
  if (t.dataset.opt) {
    const k = t.dataset.opt;
    state[k] = k === "petName" ? (t.value.trim() || "Mochi") : k === "langs" ? Number(t.value) : t.value;
    apply();
  }
});
$("#studio-body").addEventListener("input", e => {
  if (e.target.dataset.opt === "petName") state.petName = e.target.value.trim() || "Mochi";
});
$("#studio-body").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.info) {
    const box = $(`[data-info-for="${b.dataset.info}"]`);
    box.hidden = !box.hidden;
    b.classList.toggle("open", !box.hidden);
    return;
  }
  if (b.dataset.pkg) {
    state.pkg = b.dataset.pkg;
    state.on = new Set();                       // only what the package includes
    state.langs = PACKAGES[state.pkg].langs;
    renderStudio(); apply();
    toast(`Showing ${PACKAGES[state.pkg].name} only. Switch on extras to add them.`);
  }
  if (b.dataset.bundle) {
    const bundle = BUNDLES.find(x => x.id === b.dataset.bundle);
    const free = bundle.items.filter(id => !included(id));
    const allOn = free.every(id => state.on.has(id));
    if (allOn) { free.forEach(id => state.on.delete(id)); toast(`${bundle.name} removed`); }
    else { free.forEach(id => state.on.add(id)); toast(`${bundle.name} added ✨`); }
    renderStudio(); apply();
  }
  if (b.dataset.act === "showall") {
    state.on = new Set(SHOWCASE);
    state.langs = MAX_LANGS;
    renderStudio(); apply();
    toast("Showing every feature ✨");
  }
  if (b.dataset.act === "intro") playIntro();
});

// ----------------------------- WHATSAPP -------------------------------
$("#note-wa").addEventListener("click", async () => {
  const text = orderText();
  if (WHATSAPP_NUMBER) {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  } else {
    await copyText(text);
    toast("WhatsApp number coming soon. Your order is copied, so you can paste it to us.");
  }
});

// the design brief opens with the chosen package already ticked
$("#note-brief").addEventListener("click", e => { e.currentTarget.href = `../brief/index.html?pkg=${state.pkg}`; });

// ----------------------------- BOOT -----------------------------------
// Coming from the business site's "Build my order" (?order=1&pkg=pro): start clean with the Studio open.
const params = new URLSearchParams(location.search);
const orderMode = params.has("order");
if (orderMode) {
  state.on = new Set();
  state.pkg = PACKAGES[params.get("pkg")] ? params.get("pkg") : "starter";
  state.langs = PACKAGES[state.pkg].langs;
}
addEventListener("resize", () => { resizeCanvas(); });
resizeCanvas();
renderStudio();
renderCounter();
setLang("en");
apply();
if (isOn("intro") && !reduceMotion && !orderMode) playIntro(); else $("#intro").classList.add("done");
if (orderMode) { $("#studio").hidden = false; toast("Switch on the add-ons you like, then press Confirm ✓"); }
