/* =====================================================================
   HUNTING SHARK BUSINESS SITE
   Prices, packages and contact details come from pricing.js.
   ===================================================================== */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const rm = n => `RM${n.toLocaleString("en-MY")}`;
const rand = (a, b) => a + Math.random() * (b - a);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
};
let lang = "en";

// ----------------------------- TEXT (EN / 中文) -------------------------
const T = {
  en: {
    "promo.b": "Opening sale:", "promo.t": "Starter", "promo.until": "until",
    "nav.how": "How it works", "nav.packages": "Packages", "nav.samples": "Samples", "nav.faq": "FAQ", "nav.contact": "Contact", "nav.brief": "Design brief",
    "cta.order": "Build my order", "cta.sample": "See a sample",
    "hero.eyebrow": "Portfolio websites for students & fresh grads",
    "hero.h1a": "Get noticed.", "hero.h1b": "Get hired.",
    "hero.sub": "A fun, professional website that shows HR who you really are, not just another PDF in the pile. Ready in 7–10 days.",
    "hero.p1": "7–10 day delivery", "hero.p2": "You own your website", "hero.p3": "Order & pay on WhatsApp",
    "story.title": "A word from Hunting Shark 🦈",
    "story.1": "Hi, I'm Hunting Shark! Sharks don't need jobs… but we still have to hunt for food. Every. Single. Day.",
    "story.2": "And hunting is hard. The ocean is huge, and nobody notices a little fish hiding in the sand.",
    "story.3": "Then I saw you humans job hunting. Hundreds of resumes in one pile, and HR has about 7 seconds for each. That's even scarier than me!",
    "story.4": "So I decided to be a kind shark. Instead of chasing humans, I help them stand out, with a website that makes HR stop scrolling.",
    "story.5": "My wish? Every human lands their dream job. 🌊 (And maybe shares a prawn cracker with me. 🍤)",
    "how.title": "How it works",
    "how.1t": "Pick your package", "how.1p": "Try add-ons live on our sample site and see your total straight away.",
    "how.2t": "Send it on WhatsApp", "how.2p": "Your order is typed out for you. We reply to confirm the details.",
    "how.3t": "Pay a 50% deposit", "how.3p": "We send our QR code or bank details on WhatsApp. Then we start.",
    "how.4t": "We build it", "how.4p": "7–10 days. Fill in our", "how.4link": "design brief", "how.4p2": ", then send your photo, resume and projects on WhatsApp.",
    "how.5t": "Review & tweak", "how.5p": "Tell us what to change. Your package includes revision rounds.",
    "how.6t": "Launch & handover", "how.6p": "Pay the balance, the site goes live, and it's yours, with a simple guide to update it.",
    "pk.title": "Packages", "pk.sub": "Start small and add only what you need, or grab a package and save.",
    "pk.addons": "See all add-ons & bundles",
    "sm.title": "Samples", "sm.sub": "Click around. Every add-on can be switched on and off live.",
    "sm.aira": "Fictional fresh CS grad · Pet, festive effects, projects, QR code & more", "sm.open": "Open sample",
    "sm.soon": "More samples coming soon", "sm.soonp": "Designer, business and engineering styles are on the way.",
    "first.t": "Be one of our first clients", "first.p": `We're new and hungry (in a good way). Get the Starter opening sale price of ${rm(PACKAGES.starter.price)} until`,
    "faq.title": "FAQ", "ct.title": "Say hi to Hunting Shark", "ct.p": "Questions before you order? Message us. Sharks reply fast.", "ct.brief": "Design brief",
    "ft.p": "Made with 🦈 in Malaysia",
  },
  zh: {
    "promo.b": "开业优惠：", "promo.t": "Starter 配套", "promo.until": "优惠至",
    "nav.how": "流程", "nav.packages": "配套", "nav.samples": "作品样本", "nav.faq": "常见问题", "nav.contact": "联系我们", "nav.brief": "设计需求表",
    "cta.order": "开始下单", "cta.sample": "看看样本",
    "hero.eyebrow": "专为学生和应届毕业生打造的作品集网站",
    "hero.h1a": "被看见。", "hero.h1b": "被录取。",
    "hero.sub": "有趣又专业的个人网站，让 HR 真正认识你，而不只是一堆简历里的又一份 PDF。7–10 天完成。",
    "hero.p1": "7–10 天交付", "hero.p2": "网站完全属于你", "hero.p3": "WhatsApp 下单付款",
    "story.title": "Hunting Shark 想对你说 🦈",
    "story.1": "嗨，我是 Hunting Shark！鲨鱼不用上班……但我们每天都得出去找吃的。每。一。天。",
    "story.2": "觅食可不容易。大海那么大，躲在沙子里的小鱼根本没人注意到。",
    "story.3": "后来我看到你们人类找工作。几百份简历堆在一起，HR 每份只看大约 7 秒。这比我还可怕！",
    "story.4": "所以我决定做一只善良的鲨鱼。我不追人类，而是帮你们脱颖而出，做一个让 HR 停下来的网站。",
    "story.5": "我的愿望？每个人都能找到梦想中的工作。🌊（顺便分我一片虾饼就更好了 🍤）",
    "how.title": "合作流程",
    "how.1t": "选择配套", "how.1p": "在样本网站上直接试用各种加购功能，马上看到总价。",
    "how.2t": "WhatsApp 发送订单", "how.2p": "订单内容会自动帮你写好，我们回复确认细节。",
    "how.3t": "支付 50% 订金", "how.3p": "我们在 WhatsApp 发给你二维码或银行账号，收到后马上开工。",
    "how.4t": "开始制作", "how.4p": "7–10 天。填写我们的", "how.4link": "设计需求表", "how.4p2": "，再通过 WhatsApp 发来照片、简历和作品资料。",
    "how.5t": "检查与修改", "how.5p": "告诉我们要改什么。每个配套都包含修改轮次。",
    "how.6t": "上线与交接", "how.6p": "付清尾款，网站上线并完全属于你，还附送简单的更新教程。",
    "pk.title": "配套价格", "pk.sub": "从基础开始，只加你需要的；或者直接选配套更划算。",
    "pk.addons": "查看所有加购功能与组合包",
    "sm.title": "作品样本", "sm.sub": "随便点点看。每个加购功能都可以实时开关。",
    "sm.aira": "虚构的计算机系毕业生 · 宠物、节日效果、作品展示、二维码等", "sm.open": "打开样本",
    "sm.soon": "更多样本即将推出", "sm.soonp": "设计、商科和工程风格正在制作中。",
    "first.t": "成为我们的首批客户", "first.p": `我们刚开业，干劲十足。Starter 开业优惠价 ${rm(PACKAGES.starter.price)}，优惠至`,
    "faq.title": "常见问题", "ct.title": "跟 Hunting Shark 打个招呼", "ct.p": "下单前有问题？直接联系我们，鲨鱼回复很快的。", "ct.brief": "设计需求表",
    "ft.p": "🦈 马来西亚制作",
  },
};

const ADDON_ZH = {
  pet: "互动宠物", festive: "节日效果", falling: "飘落特效", cursor: "闪亮鼠标", typing: "打字动画", intro: "开场动画",
  darkmode: "深色/浅色切换", easter: "隐藏小游戏", music: "背景音乐开关",
  projects: "作品展示", resume: "简历下载", contact: "联系表单", qr: "二维码", preview: "链接预览卡片", google: "让 Google 找到你",
  certs: "证书展示墙", skills: "技能动画条", testimonials: "推荐语", linkinbio: "Link-in-bio 链接页", counter: "访客计数", blog: "博客栏目",
  writeup: "代写自我介绍与作品描述", headshot: "头像照片修饰", banner: "LinkedIn 横幅", domain: "自定义域名设置", revision: "额外修改一轮", rush: "加急交付",
};
const EVERY_ZH = ["单页网站，支持手机浏览", "自我介绍", "经历墙", "技能列表", "社交链接", "基础 Google 标题设置"];
const GROUP_ZH = { fun: "🎉 趣味互动", career: "💼 求职加分", content: "✍️ 内容协助", service: "🛠️ 其他" };
const BUNDLE_ZH = { fun: "趣味组合包", job: "求职组合包" };
const PKG_FOR = {
  en: { starter: "The essentials, done right.", pro: "Everything you need to job hunt.", premium: "Stand out, with all the fun." },
  zh: { starter: "基础必备，做得漂亮。", pro: "求职需要的一切都有了。", premium: "全套趣味功能，脱颖而出。" },
};

const label = a => (lang === "zh" && ADDON_ZH[a.id]) || a.label;
const groupName = g => (lang === "zh" ? GROUP_ZH[g] : GROUP_NAMES[g]);
const bundleName = b => (lang === "zh" ? BUNDLE_ZH[b.id] : b.name);
const byId = id => ADDONS.find(a => a.id === id);

// ----------------------------- PACKAGE CARDS --------------------------
function featureLines(key) {
  const keys = Object.keys(PACKAGES);
  const pkg = PACKAGES[key];
  const prevKey = keys[keys.indexOf(key) - 1];
  const prev = prevKey ? PACKAGES[prevKey] : null;
  const zh = lang === "zh";
  const lines = [];
  if (!prev) {
    (zh ? EVERY_ZH : EVERY_PACKAGE).forEach(t => lines.push(`<li>${t}</li>`));
    lines.push(`<li>${zh ? "免费托管（yourname.vercel.app）" : "Free hosting (yourname.vercel.app)"}</li>`);
  } else {
    lines.push(`<li class="head">${zh ? `包含 ${prev.name} 全部内容，另加：` : `Everything in ${prev.name}, plus:`}</li>`);
    let extra = pkg.includes.filter(id => !prev.includes.includes(id));
    BUNDLES.forEach(b => {
      if (b.items.every(id => extra.includes(id))) {
        lines.push(`<li class="plus">${bundleName(b)} <span class="muted">(${b.items.map(id => label(byId(id))).join(", ")})</span></li>`);
        extra = extra.filter(id => !b.items.includes(id));
      }
    });
    extra.forEach(id => lines.push(`<li class="plus">${label(byId(id))}${id === "domain" ? ` <span class="muted">(${zh ? "域名费按实价" : "domain fee at cost"})</span>` : ""}</li>`));
  }
  lines.push(`<li>${pkg.langs} ${zh ? "种语言" : `language${pkg.langs > 1 ? "s" : ""}`}</li>`);
  lines.push(`<li>${pkg.revisions} ${zh ? "轮修改" : `revision round${pkg.revisions > 1 ? "s" : ""}`}</li>`);
  lines.push(`<li>${zh ? `上线后 ${pkg.editDays} 天免费小修改` : `${pkg.editDays} days of free edits after launch`}</li>`);
  return lines.join("");
}
function renderPackages() {
  const zh = lang === "zh";
  $("#package-cards").innerHTML = Object.entries(PACKAGES).map(([k, p]) => `
    <article class="pkg${p.popular ? " popular" : ""}">
      ${p.popular ? `<span class="pkg-badge">⭐ ${zh ? "最受欢迎" : "Most popular"}</span>` : ""}
      ${p.was ? `<span class="pkg-badge launch">🎉 ${zh ? "开业优惠" : "Opening sale"}</span>` : ""}
      <h3>${p.name}</h3>
      <p class="for">${PKG_FOR[lang][k]}</p>
      <div class="price">${p.was ? `<s>${rm(p.was)}</s>` : ""}<b>${rm(p.price)}</b>${p.was ? `<small>${p.normal ? (zh ? `优惠结束后 ${rm(p.normal)} · 优惠至 ${PROMO_END}` : `${rm(p.normal)} after the opening sale · ends ${PROMO_END}`) : (zh ? `优惠至 ${PROMO_END}` : `until ${PROMO_END}`)}</small>` : ""}</div>
      <ul>${featureLines(k)}</ul>
      <a class="btn ${p.popular ? "btn-gold" : "btn-ghost"}" href="sample/index.html?order=1&pkg=${k}">${zh ? `选择 ${p.name}` : `Build with ${p.name}`} →</a>
    </article>`).join("");

  $("#bundle-cards").innerHTML = BUNDLES.map(b => {
    const full = b.items.reduce((s, id) => s + byId(id).price, 0);
    return `<div class="bundle-card"><b>${bundleName(b)} · ${rm(b.price)}</b><s>${rm(full)}</s>
      <small>${b.items.map(id => label(byId(id))).join(", ")}</small></div>`;
  }).join("");

  $("#addon-list").innerHTML = Object.keys(GROUP_NAMES).map(g => `
    <div><h4>${groupName(g)}</h4>
      ${ADDONS.filter(a => a.g === g).map(a => `<div class="addon-item"><span>${label(a)}</span><span>${rm(a.price)}</span></div>`).join("")}
      ${g === "service" ? `<div class="addon-item"><span>${zh ? "2 种语言" : "2 languages"}</span><span>${rm(langPrice(2))}</span></div>
        <div class="addon-item"><span>${zh ? "3 种语言" : "3 languages"}</span><span>${rm(langPrice(3))}</span></div>` : ""}
    </div>`).join("");

  $("#fine-print").textContent = zh
    ? `域名费按实价收取，购买前会先报价。免费修改期过后，小修改 RM20 起，详情请私信我们。所有价格以 WhatsApp 确认为准。`
    : `Domain fees are charged at cost and quoted before we buy. After your free-edit period, minor edits start from RM20. DM us for more info. Final prices are confirmed on WhatsApp.`;
}

// ----------------------------- FAQ ------------------------------------
function faqs() {
  const rev = rm(byId("revision").price), rush = rm(byId("rush").price);
  return lang === "zh" ? [
    ["适合谁？", "想为实习或求职准备作品集网站的学生和应届毕业生。完全不需要懂技术。"],
    ["网站是属于我的吗？", "是的。上线后，我们会通过简短的视频通话把网站交接到你自己的账号，并附上更新照片和文字的简单教程。"],
    ["怎么下单和付款？", "在样本网站上组合你的订单，然后通过 WhatsApp 发给我们。确认细节后，我们会发给你二维码或银行账号。先付 50% 订金开工，上线前付清尾款。"],
    ["订金可以退吗？", "开始制作后订金不予退还。开工前告诉我们，可以全额退款。"],
    ["我需要准备什么？", "一张照片、你的简历，以及作品或经历的简单说明。先填写<a href=\"brief/index.html\">设计需求表</a>告诉我们你喜欢的风格，文件在 WhatsApp 发给我们就行。不擅长写字？可以加购代写服务。"],
    ["什么算一轮修改？", `你把要改的地方一次性整理发给我们，我们统一修改，这算一轮。每个配套包含 1–3 轮，额外每轮 ${rev}。`],
    ["上线后还能改吗？", "在免费修改期内（视配套 7–30 天）小修改免费。之后小修改 RM20 起，详情请私信我们。"],
    ["托管和域名怎么算？", "Starter 免费托管在 yourname.vercel.app。Pro 和 Premium 包含自定义域名设置（例如 yourname.com），域名本身按实价收取，一般每年约 RM50 起，购买前会先报价。"],
    ["需要多久？", `收到订金和资料后 7–10 天。赶时间？加急交付（3–4 天）${rush}。`],
  ] : [
    ["Who is this for?", "Students and fresh grads who want a portfolio website for internships and jobs. You don't need any tech skills."],
    ["Do I own my website?", "Yes. After launch we hand it over to your own accounts on a short video call, with a simple guide for updating your photos and text."],
    ["How do I order and pay?", "Build your order on our sample site, then send it to us on WhatsApp. Once we confirm the details, we send our QR code or bank account. You pay a 50% deposit to start and the balance before launch."],
    ["Is the deposit refundable?", "The deposit is non-refundable once we start building. Change your mind before that? Just tell us and we'll refund it."],
    ["What do I need to prepare?", "A photo, your resume and short notes about your projects or experience. Fill in our <a href=\"brief/index.html\">design brief</a> so we know your style, then send the files on WhatsApp. Not good with words? Add our write-up service."],
    ["What counts as a revision?", `One round where you send us your list of changes together and we apply them. Your package includes 1–3 rounds, and extra rounds are ${rev} each.`],
    ["Can I change things after launch?", "Small fixes are free during your free-edit period (7–30 days, depending on your package). After that, minor edits start from RM20. DM us for more info."],
    ["What about hosting and the domain?", "Starter is hosted free at yourname.vercel.app. Pro and Premium include custom domain setup (like yourname.com). The domain itself is charged at cost, usually from about RM50 a year, and we quote before buying."],
    ["How long does it take?", `7–10 days after we receive your deposit and materials. In a hurry? Rush delivery (3–4 days) is ${rush}.`],
  ];
}
function renderFAQ() {
  $("#faq-list").innerHTML = faqs().map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");
}

// ----------------------------- FESTIVE GREETING -----------------------
function renderFestive() {
  const m = new Date().getMonth() + 1;
  const key = m === 12 ? "xmas" : (m <= 2 ? "cny" : (m <= 4 ? "raya" : (m >= 10 ? "deepavali" : null)));
  const G = {
    xmas: ["🎄 Merry Christmas from Hunting Shark!", "🎄 Hunting Shark 祝你圣诞快乐！"],
    cny: ["🧧 Gong Xi Fa Cai from Hunting Shark!", "🧧 Hunting Shark 祝你新年快乐，恭喜发财！"],
    raya: ["🌙 Selamat Hari Raya from Hunting Shark!", "🌙 Hunting Shark 祝你开斋节快乐！"],
    deepavali: ["🪔 Happy Deepavali from Hunting Shark!", "🪔 Hunting Shark 祝你屠妖节快乐！"],
  };
  const el = $("#festive");
  if (!key) { el.hidden = true; return; }
  el.textContent = G[key][lang === "zh" ? 1 : 0];
  el.hidden = false;
}

// ----------------------------- LANGUAGE -------------------------------
function setLang(l) {
  lang = l;
  document.documentElement.lang = l === "zh" ? "zh" : "en";
  $$("[data-i18n]").forEach(el => { const v = T[l][el.dataset.i18n]; if (v) el.textContent = v; });
  $$(".lang-switch button").forEach(b => b.classList.toggle("active", b.dataset.lang === l));
  renderPackages(); renderFAQ(); renderFestive();
  store.set("cs-lang", l);
}
$$(".lang-switch button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

// ----------------------------- CONTACT --------------------------------
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2800);
}
$("#wa-btn").addEventListener("click", () => {
  if (!WHATSAPP_NUMBER) { toast(lang === "zh" ? "WhatsApp 号码即将公布！" : "WhatsApp number coming soon!"); return; }
  const text = lang === "zh" ? `嗨 ${BRAND}！我想了解作品集网站。` : `Hi ${BRAND}! I'd like to ask about a portfolio website.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});
$("#email-link").href = `mailto:${CONTACT.email}`;
$("#email-link span").textContent = CONTACT.email;
$("#ig span").textContent = CONTACT.instagram;
$("#tt span").textContent = CONTACT.tiktok;
$$(".ssm").forEach(el => { el.textContent = SSM_NO ? ` · ${SSM_NO}` : ""; });
$$(".promo-end").forEach(el => { el.textContent = PROMO_END; });
$$(".p-was").forEach(el => { el.textContent = rm(PACKAGES.starter.was); });
$$(".p-now").forEach(el => { el.textContent = rm(PACKAGES.starter.price); });

// ----------------------------- NAV ------------------------------------
$("#menu-btn").addEventListener("click", () => $("#nav-links").classList.toggle("open"));
$$("#nav-links a").forEach(a => a.addEventListener("click", () => $("#nav-links").classList.remove("open")));

// story bubbles pop in one by one
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  $$(".bubble").forEach((b, i) => setTimeout(() => b.classList.add("in"), i * 450));
  io.disconnect();
}), { threshold: .25 });
io.observe($(".chat"));

// ----------------------------- SWIMMING SHARK ------------------------
const sw = { el: $("#swimmer"), x: 30, tx: 30, dir: 1, next: 0, timer: null };
function swimLoop(t) {
  const max = Math.max(0, innerWidth - sw.el.offsetWidth - 10);
  if (t > sw.next) { sw.tx = rand(0, max); sw.next = t + rand(4000, 8000); }
  sw.tx = Math.min(sw.tx, max);
  const dx = sw.tx - sw.x;
  sw.x += Math.max(-1.8, Math.min(1.8, dx * .02));
  if (Math.abs(dx) > 2) sw.dir = dx > 0 ? 1 : -1;
  const y = Math.sin(t / 600) * 5;
  sw.el.style.transform = `translate(${sw.x}px, ${y}px)`;
  sw.el.querySelector("[data-shark]").style.transform = `scaleX(${sw.dir})`;
  requestAnimationFrame(swimLoop);
}
if (!reduceMotion) requestAnimationFrame(swimLoop);
sw.el.addEventListener("click", e => {
  sw.el.classList.remove("happy"); void sw.el.offsetWidth; sw.el.classList.add("happy");
  setTimeout(() => sw.el.classList.remove("happy"), 650);
  for (let i = 0; i < 4; i++) {
    const b = document.createElement("span");
    b.className = "pop-bubble";
    b.style.left = e.clientX + rand(-20, 20) + "px"; b.style.top = e.clientY - 10 + "px";
    b.style.animationDelay = i * .1 + "s";
    document.body.appendChild(b); setTimeout(() => b.remove(), 1300);
  }
  const lines = lang === "zh"
    ? ["请录用这位人类！🦈", "放心，我不咬人。大概。", "有梦想工作吗？一起去追！", `Starter 只要 ${rm(PACKAGES.starter.price)}，优惠至 ${PROMO_END}`, "虾饼有吗？🍤"]
    : ["Hire this human! 🦈", "I don't bite. Much.", "Got a dream job? Let's chase it!", `Psst… Starter is only ${rm(PACKAGES.starter.price)} until ${PROMO_END}`, "Prawn cracker? 🍤"];
  const bubble = $("#swim-bubble");
  bubble.textContent = lines[(Math.random() * lines.length) | 0];
  bubble.classList.add("show");
  clearTimeout(sw.timer); sw.timer = setTimeout(() => bubble.classList.remove("show"), 2200);
});

// ----------------------------- BOOT -----------------------------------
setLang(store.get("cs-lang") === "zh" ? "zh" : "en");
