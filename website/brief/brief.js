/* =====================================================================
   HUNTING SHARK DESIGN BRIEF
   All questions live in the STEPS list below: add, remove or reword them there.
   Answers are saved in the visitor's browser as they type, then sent on
   WhatsApp (and to a Google Sheet if BRIEF_SHEET_URL is set in pricing.js).
   ===================================================================== */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const L = (en, zh) => ({ en, zh });
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* ignore */ } },
};
const DRAFT_KEY = "cs-brief-draft";
let lang = store.get("cs-lang") === "zh" ? "zh" : "en";
const t = x => (x == null ? "" : typeof x === "string" ? x : x[lang] ?? x.en);
const writeupPrice = ADDONS.find(a => a.id === "writeup").price;

// ----------------------------- CHOICES --------------------------------
const STYLES = [
  { id: "playful", name: L("Playful & colourful", "活泼多彩"), v: { bg: "linear-gradient(135deg,#ffe1ec,#e3f6ff)", ink: "#2b2140", acc: "#ff7a9c", acc2: "#ffd166", font: "'Fredoka', sans-serif", r: "12px" } },
  { id: "minimal", name: L("Clean & minimal", "简约干净"), v: { bg: "#ffffff", ink: "#111111", acc: "#111111", acc2: "#e9e9e9", font: "'Nunito', sans-serif", r: "3px" } },
  { id: "dark", name: L("Dark & techy", "暗黑科技"), v: { bg: "#0d1117", ink: "#e6edf3", acc: "#39d353", acc2: "#21262d", font: "ui-monospace, Consolas, monospace", r: "6px" } },
  { id: "pastel", name: L("Cute & pastel", "可爱粉嫩"), v: { bg: "#fdf2ff", ink: "#6b4a7a", acc: "#c7a3ff", acc2: "#ffd6e8", font: "'Patrick Hand', cursive", r: "20px" } },
  { id: "bold", name: L("Bold & creative", "大胆创意"), v: { bg: "#ffde21", ink: "#111111", acc: "#ff3d00", acc2: "#111111", font: "'Fredoka', sans-serif", r: "0" } },
  { id: "elegant", name: L("Elegant & professional", "优雅专业"), v: { bg: "#f7f3ec", ink: "#1f2a44", acc: "#b08d57", acc2: "#e6dccb", font: "Georgia, serif", r: "2px" } },
];
const PALETTES = [
  { id: "crispy", name: L("Let the shark choose", "交给鲨鱼选"), c: [] },
  { id: "candy", name: L("Candy", "糖果"), c: ["#ff7a9c", "#7b61ff", "#ffd166"] },
  { id: "ocean", name: L("Ocean", "海洋"), c: ["#0e4c92", "#5ec8f2", "#ffb238"] },
  { id: "forest", name: L("Forest", "森林"), c: ["#2d6a4f", "#95d5b2", "#f4a261"] },
  { id: "sunset", name: L("Sunset", "日落"), c: ["#f94144", "#f8961e", "#f9c74f"] },
  { id: "lavender", name: L("Lavender", "薰衣草"), c: ["#b8a1ff", "#ffd6e8", "#6b4a7a"] },
  { id: "mono", name: L("Black & white", "黑白"), c: ["#111111", "#777777", "#eeeeee"] },
  { id: "custom", name: L("My own colour", "我自己的颜色"), c: [] },
];
const FONTS = [
  { id: "rounded", name: L("Rounded & friendly", "圆润亲切"), font: "'Fredoka', sans-serif" },
  { id: "clean", name: L("Clean & modern", "干净现代"), font: "'Nunito', sans-serif" },
  { id: "serif", name: L("Classic & elegant", "经典优雅"), font: "Georgia, serif" },
  { id: "hand", name: L("Handwritten & fun", "手写有趣"), font: "'Caveat', cursive" },
];

// ----------------------------- QUESTIONS ------------------------------
const STEPS = [
  {
    id: "you", title: L("About you", "关于你"), intro: L("So we know who we're building for.", "让我们先认识一下你。"),
    fields: [
      { id: "name", type: "text", required: true, label: L("Your name", "你的名字"), ph: L("e.g. Aira Lim", "例如：林爱拉") },
      { id: "whatsapp", type: "tel", required: true, label: L("WhatsApp number", "WhatsApp 号码"), ph: "012-345 6789" },
      { id: "email", type: "email", label: L("Email (optional)", "邮箱（选填）"), ph: "you@email.com" },
      { id: "status", type: "chips", label: L("You are a…", "你目前是……"), options: [["student", L("Student", "在读学生")], ["grad", L("Fresh grad", "应届毕业生")], ["other", L("Something else", "其他")]] },
      { id: "field", type: "text", label: L("Course or field of study", "专业 / 领域"), ph: L("e.g. Computer Science, Accounting, Design", "例如：计算机科学、会计、设计") },
      { id: "role", type: "text", label: L("What job are you aiming for?", "你想找什么工作？"), ph: L("e.g. UI designer, junior accountant, civil engineer", "例如：UI 设计师、初级会计、土木工程师") },
      { id: "pkg", type: "chips", label: L("Which package?", "选择了哪个配套？"), options: [...Object.entries(PACKAGES).map(([k, p]) => [k, `${p.name} · RM${p.price}`]), ["unsure", L("Not sure yet", "还没决定")]] },
    ],
  },
  {
    id: "vibe", title: L("Your vibe", "你的风格"), intro: L("No wrong answers. Pick what feels like you.", "没有标准答案，选最像你的就好。"),
    fields: [
      { id: "style", type: "styles", required: true, label: L("Which style do you like most?", "你最喜欢哪种风格？") },
      { id: "palette", type: "palettes", label: L("Colours", "配色") },
      { id: "font", type: "fonts", label: L("Font feel", "字体感觉") },
      { id: "words", type: "text", label: L("3 words that describe you", "用 3 个词形容你自己"), ph: L("e.g. curious, friendly, detail-oriented", "例如：好奇、友善、细心") },
    ],
  },
  {
    id: "inspo", title: L("Inspiration", "灵感参考"), intro: L("Optional, but it helps us nail your style faster.", "选填，但能帮我们更快抓到你想要的感觉。"),
    fields: [
      { id: "likes", type: "textarea", label: L("Websites or designs you like (paste links)", "你喜欢的网站或设计（贴上链接）"), ph: "https://…" },
      { id: "dislikes", type: "textarea", label: L("Anything you DON'T want?", "有什么是你不想要的？"), ph: L("e.g. no dark colours, not too many animations", "例如：不要深色、动画不要太多") },
    ],
  },
  {
    id: "content", title: L("Your content", "网站内容"), intro: L("You'll send the actual files on WhatsApp later. Just tell us what you have.", "文件之后在 WhatsApp 发给我们就好，这里先告诉我们你有哪些。"),
    fields: [
      { id: "have", type: "checks", label: L("What do you already have?", "你已经准备好哪些？"), options: [["photo", L("A photo of me", "个人照片")], ["resume", L("Resume (PDF)", "简历 PDF")], ["projects", L("Projects / portfolio work", "作品 / 项目")], ["experience", L("Internship or work experience", "实习或工作经验")], ["certs", L("Certificates", "证书")], ["testimonials", L("Quotes from lecturers or bosses", "老师或上司的推荐语")]] },
      { id: "projectCount", type: "chips", label: L("How many projects do you want to show?", "想展示几个作品？"), options: [["0", "0"], ["1", "1"], ["2", "2"], ["3", "3"], ["3+", L("More than 3", "3 个以上")]] },
      { id: "langs", type: "checks", label: L("Languages for your site", "网站语言"), options: [["en", "English"], ["ms", "Bahasa Melayu"], ["zh", "中文"], ["other", L("Other", "其他")]] },
      { id: "writing", type: "chips", label: L("Who writes your About Me and project descriptions?", "谁来写自我介绍和作品描述？"), options: [["me", L("I'll write them", "我自己写")], ["crispy", L(`You write them for me (+RM${writeupPrice})`, `交给你们写（+RM${writeupPrice}）`)]] },
      { id: "links", type: "textarea", rows: 4, label: L("Your links", "你的链接"), ph: "LinkedIn: …\nGitHub: …\nInstagram / Behance: …" },
    ],
  },
  {
    id: "extras", title: L("Add-on details", "加购细节"), intro: L("Only fill in the ones you picked. Skip the rest.", "只填你选了的加购，其他跳过就好。"),
    fields: [
      { id: "pet", type: "group", label: L("🐾 Interactive pet: describe your pet", "🐾 互动宠物：描述一下你的宠物"), sub: [
        { id: "petAnimal", label: L("Animal", "动物"), ph: L("cat, dog, bunny, hamster…", "猫、狗、兔子、仓鼠……") },
        { id: "petColour", label: L("Colour / look", "颜色 / 样子"), ph: L("orange with white paws", "橘色，白色小爪") },
        { id: "petName", label: L("Name", "名字"), ph: "Mochi" },
        { id: "petPersonality", label: L("Personality", "性格"), ph: L("lazy, loves snacks", "懒洋洋，爱吃零食") },
      ] },
      { id: "festivals", type: "checks", label: L("🎉 Festive effects: which festivals?", "🎉 节日效果：要哪些节日？"), options: [["raya", "Hari Raya"], ["cny", L("Chinese New Year", "农历新年")], ["deepavali", "Deepavali"], ["christmas", L("Christmas", "圣诞节")]] },
      { id: "domain", type: "text", label: L("🌐 Custom domain: up to 3 name ideas", "🌐 自定义域名：最多 3 个心仪名字"), ph: "airalim.com, aira.my, airalim.dev" },
    ],
  },
  {
    id: "final", title: L("Almost done!", "快完成了！"), intro: L("Last few things.", "最后几个问题。"),
    fields: [
      { id: "deadline", type: "date", label: L("Any deadline? (career fair, application date…)", "有截止日期吗？（招聘会、申请日期……）") },
      { id: "notes", type: "textarea", label: L("Anything else we should know?", "还有什么想告诉我们的？"), ph: L("Ideas, worries, things you love…", "想法、担心的事、你喜欢的东西……") },
      { id: "consent", type: "consent", required: true, label: L(`I agree that ${BRAND} can use these details to build my website and contact me about it.`, `我同意 ${BRAND} 使用以上资料来制作我的网站，并就此联系我。`) },
    ],
  },
];
const REVIEW = STEPS.length;

// ----------------------------- STATE ----------------------------------
let A = {};
try { A = JSON.parse(store.get(DRAFT_KEY) || "{}") || {}; } catch { A = {}; }
const params = new URLSearchParams(location.search);
if (params.get("pkg") && PACKAGES[params.get("pkg")] && !A.pkg) A.pkg = params.get("pkg");
let step = 0;
let saveTimer;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    store.set(DRAFT_KEY, JSON.stringify(A));
    $("#saved-note").textContent = lang === "zh" ? "✓ 已自动保存在这台设备上" : "✓ Saved on this device as you type";
  }, 300);
}

// ----------------------------- RENDER FIELDS --------------------------
const label = f => `<span class="f-label">${t(f.label)}${f.required ? ' <b class="req">*</b>' : ""}</span>`;
const chip = (fid, val, text, on, extra = "") => `<button type="button" class="opt ${on ? "on" : ""}" data-fid="${fid}" data-val="${esc(val)}" aria-pressed="${on}" ${extra}>${text}</button>`;
function fieldHTML(f) {
  const v = A[f.id];
  switch (f.type) {
    case "text": case "tel": case "email": case "date":
      return `<label class="field" data-field="${f.id}">${label(f)}<input type="${f.type}" data-input="${f.id}" value="${esc(v || "")}" placeholder="${esc(t(f.ph))}" ${f.type === "tel" ? 'inputmode="tel" autocomplete="tel"' : ""} ${f.id === "name" ? 'autocomplete="name"' : ""} ${f.type === "email" ? 'autocomplete="email"' : ""}></label>`;
    case "textarea":
      return `<label class="field" data-field="${f.id}">${label(f)}<textarea rows="${f.rows || 3}" data-input="${f.id}" placeholder="${esc(t(f.ph))}">${esc(v || "")}</textarea></label>`;
    case "chips":
      return `<div class="field" data-field="${f.id}">${label(f)}<div class="opts">${f.options.map(([val, l]) => chip(f.id, val, t(l), v === val)).join("")}</div></div>`;
    case "checks": {
      const arr = Array.isArray(v) ? v : [];
      return `<div class="field" data-field="${f.id}">${label(f)}<div class="opts">${f.options.map(([val, l]) => chip(f.id, val, `<span class="tick">${arr.includes(val) ? "✓" : "+"}</span>${t(l)}`, arr.includes(val), 'data-multi="1"')).join("")}</div></div>`;
    }
    case "styles":
      return `<div class="field" data-field="${f.id}">${label(f)}<div class="style-grid">${STYLES.map(s => `
        <button type="button" class="style-card ${v === s.id ? "on" : ""}" data-fid="${f.id}" data-val="${s.id}" aria-pressed="${v === s.id}"
          style="--m-bg:${s.v.bg};--m-ink:${s.v.ink};--m-acc:${s.v.acc};--m-acc2:${s.v.acc2};--m-font:${s.v.font};--m-r:${s.v.r}">
          <span class="mock"><span class="m-nav"><i></i><i></i><i></i></span><b class="m-name">Hi, I'm Alex</b><span class="m-line"></span><span class="m-btn"></span><span class="m-cards"><i></i><i></i><i></i></span></span>
          <span class="style-name">${t(s.name)}</span>
        </button>`).join("")}</div></div>`;
    case "palettes":
      return `<div class="field" data-field="${f.id}">${label(f)}<div class="opts">${PALETTES.map(p => chip(f.id, p.id,
        `${p.c.length ? `<span class="swatches">${p.c.map(c => `<i style="background:${c}"></i>`).join("")}</span>` : p.id === "custom" ? `<span class="swatches"><i style="background:${A.customColour || "#1f78c8"}"></i></span>` : "🦈 "}${t(p.name)}`, v === p.id)).join("")}</div>
        <label class="custom-colour" ${v === "custom" ? "" : "hidden"}><input type="color" data-input="customColour" value="${esc(A.customColour || "#1f78c8")}"> <span>${lang === "zh" ? "点这里选颜色" : "Tap to pick your colour"}</span></label></div>`;
    case "fonts":
      return `<div class="field" data-field="${f.id}">${label(f)}<div class="opts">${FONTS.map(fo => chip(f.id, fo.id, `<span class="font-demo" style="font-family:${fo.font}">Aa</span>${t(fo.name)}`, v === fo.id)).join("")}</div></div>`;
    case "group":
      return `<fieldset class="field group" data-field="${f.id}"><legend class="f-label">${t(f.label)}</legend><div class="group-grid">${f.sub.map(s =>
        `<label><small>${t(s.label)}</small><input type="text" data-input="${s.id}" value="${esc(A[s.id] || "")}" placeholder="${esc(t(s.ph))}"></label>`).join("")}</div></fieldset>`;
    case "consent":
      return `<label class="field consent" data-field="${f.id}"><input type="checkbox" data-input="${f.id}" ${v ? "checked" : ""}><span>${t(f.label)} <b class="req">*</b></span></label>`;
  }
  return "";
}

// ----------------------------- SUMMARY --------------------------------
function displayValue(f, v) {
  if (v == null || v === "" || (Array.isArray(v) && !v.length) || v === false) return "";
  if (f.type === "chips") { const o = f.options.find(([val]) => val === v); return o ? t(o[1]) : v; }
  if (f.type === "checks") return v.map(val => { const o = f.options.find(([x]) => x === val); return o ? t(o[1]) : val; }).join(", ");
  if (f.type === "styles") return t(STYLES.find(s => s.id === v)?.name);
  if (f.type === "palettes") return v === "custom" ? `${t(PALETTES.find(p => p.id === "custom").name)} (${A.customColour || "#1f78c8"})` : t(PALETTES.find(p => p.id === v)?.name);
  if (f.type === "fonts") return t(FONTS.find(x => x.id === v)?.name);
  if (f.type === "consent") return lang === "zh" ? "已同意" : "Yes";
  return String(v);
}
function summaryRows() {
  return STEPS.map(s => {
    const rows = [];
    s.fields.forEach(f => {
      if (f.type === "group") {
        const parts = f.sub.map(x => A[x.id] ? `${t(x.label)}: ${A[x.id]}` : "").filter(Boolean);
        if (parts.length) rows.push([t(f.label).replace(/:.*$/, "").replace(/：.*$/, ""), parts.join(" · ")]);
      } else if (f.type !== "consent") {
        const d = displayValue(f, A[f.id]);
        if (d) rows.push([t(f.label), d]);
      }
    });
    return { title: t(s.title), rows };
  }).filter(s => s.rows.length);
}
function summaryText() {
  const head = lang === "zh" ? `嗨 ${BRAND}！这是我的网站设计需求 📝` : `Hi ${BRAND}! Here's my design brief 📝`;
  return [head, ...summaryRows().map(s => `\n*${s.title}*\n` + s.rows.map(([k, v]) => `- ${k}: ${v}`).join("\n"))].join("\n");
}

// ----------------------------- RENDER STEP ----------------------------
function renderDots() {
  $("#step-dots").innerHTML = [...STEPS.map(s => t(s.title)), lang === "zh" ? "确认" : "Review"].map((name, i) =>
    `<li class="${i === step ? "now" : i < step ? "done" : ""}"><button type="button" data-goto="${i}" ${i > step ? "disabled" : ""}>${i < step ? "✓" : i + 1}</button><span>${name}</span></li>`).join("");
  const pct = (step / REVIEW) * 100;
  $("#progress-fill").style.width = pct + "%";
  $("#progress-shark").style.left = `calc(${pct}% - ${pct / 100 * 56}px)`;
}
function render() {
  const zh = lang === "zh";
  document.documentElement.lang = zh ? "zh" : "en";
  $$(".lang-switch button").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  $("#brief-title").textContent = zh ? "网站设计需求表 📝" : "Design brief 📝";
  $("#brief-sub").textContent = zh
    ? "告诉我们你喜欢的风格和内容，大约 5 分钟。答案会自动保存在这台设备上。"
    : "Tell us about your style and content. Takes about 5 minutes, and your answers save on this device as you go.";
  $("#back-btn").textContent = zh ? "← 上一步" : "← Back";
  $("#back-btn").hidden = step === 0;
  renderDots();

  if (step === REVIEW) { renderReview(); return; }
  const s = STEPS[step];
  $("#step-title").textContent = t(s.title);
  $("#step-intro").textContent = t(s.intro);
  $("#step-body").innerHTML = s.fields.map(fieldHTML).join("");
  $("#next-btn").hidden = false;
  $("#next-btn").textContent = step === REVIEW - 1 ? (zh ? "查看总结 →" : "Review →") : (zh ? "下一步 →" : "Next →");
}
function renderReview() {
  const zh = lang === "zh";
  $("#step-title").textContent = zh ? "看看对不对 👀" : "Does this look right? 👀";
  $("#step-intro").textContent = zh ? "确认后通过 WhatsApp 发给我们，照片和简历也可以一起在 WhatsApp 发送。" : "Send it to us on WhatsApp, then send your photo and resume in the same chat.";
  $("#next-btn").hidden = true;
  const sections = summaryRows().map(s => `<h4>${esc(s.title)}</h4>${s.rows.map(([k, v]) =>
    `<div class="sum-row"><span>${esc(k)}</span><b>${esc(v).replace(/\n/g, "<br>")}</b></div>`).join("")}`).join("");
  $("#step-body").innerHTML = `
    <div class="summary"><span class="tape"></span>${sections}</div>
    <div class="send-row">
      <button type="button" class="btn btn-wa" id="send-wa">💬 ${zh ? "通过 WhatsApp 发送" : "Send on WhatsApp"}</button>
      <button type="button" class="btn btn-ghost" id="copy-brief">📋 ${zh ? "复制" : "Copy"}</button>
      ${BRIEF_SHEET_URL ? `<button type="button" class="btn btn-gold" id="send-sheet">📨 ${zh ? `提交给 ${BRAND}` : `Submit to ${BRAND}`}</button>` : ""}
    </div>
    <p class="muted small">${zh ? "还没下单？" : "Haven't built your order yet?"} <a href="../sample/index.html?order=1${A.pkg && PACKAGES[A.pkg] ? `&pkg=${A.pkg}` : ""}">${zh ? "去组合你的订单 →" : "Build your order →"}</a>
      · <button type="button" class="link-btn" id="start-over">${zh ? "清空重填" : "Start over"}</button></p>`;
}

// ----------------------------- VALIDATION -----------------------------
function validate() {
  const s = STEPS[step];
  $$(".field.err").forEach(el => el.classList.remove("err"));
  const missing = s.fields.filter(f => f.required && !A[f.id]);
  if (A.whatsapp && !/^\+?[\d\s-]{8,16}$/.test(A.whatsapp.trim()) && s.fields.some(f => f.id === "whatsapp")) missing.push(s.fields.find(f => f.id === "whatsapp"));
  missing.forEach(f => $(`[data-field="${f.id}"]`)?.classList.add("err"));
  if (missing.length) {
    toast(lang === "zh" ? "请填写标了 * 的项目" : "Please fill in the parts marked *");
    $(`[data-field="${missing[0].id}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    return false;
  }
  return true;
}

// ----------------------------- EVENTS ---------------------------------
$("#step-body").addEventListener("input", e => {
  const id = e.target.dataset.input;
  if (!id) return;
  A[id] = e.target.type === "checkbox" ? e.target.checked : e.target.value;
  if (id === "customColour") { const sw = $('[data-val="custom"] .swatches i'); if (sw) sw.style.background = e.target.value; }
  e.target.closest(".field")?.classList.remove("err");
  save();
});
$("#step-body").addEventListener("submit", e => e.preventDefault());
$("#step-body").addEventListener("click", async e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.fid) {
    const id = b.dataset.fid, val = b.dataset.val;
    if (b.dataset.multi) {
      const arr = new Set(Array.isArray(A[id]) ? A[id] : []);
      arr.has(val) ? arr.delete(val) : arr.add(val);
      A[id] = [...arr];
    } else {
      A[id] = A[id] === val ? "" : val;
    }
    save();
    const field = b.closest(".field");
    const f = STEPS[step].fields.find(x => x.id === id);
    field.outerHTML = fieldHTML(f);
    return;
  }
  if (b.id === "send-wa") {
    const text = summaryText();
    if (WHATSAPP_NUMBER) window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    else { await copyText(text); toast(lang === "zh" ? "WhatsApp 号码即将公布，内容已复制，可直接粘贴给我们。" : "WhatsApp number coming soon. Your brief is copied, so you can paste it to us."); }
  }
  if (b.id === "copy-brief") toast(await copyText(summaryText()) ? (lang === "zh" ? "已复制！" : "Copied!") : (lang === "zh" ? "复制失败，请截图。" : "Couldn't copy. Please take a screenshot."));
  if (b.id === "send-sheet") sendToSheet(b);
  if (b.id === "start-over" && confirm(lang === "zh" ? "确定要清空所有答案吗？" : "Clear all your answers and start again?")) {
    A = {}; store.del(DRAFT_KEY); step = 0; render(); window.scrollTo({ top: 0, behavior: "smooth" });
  }
});
$("#next-btn").addEventListener("click", () => {
  if (!validate()) return;
  step = Math.min(REVIEW, step + 1); render();
  $("#brief-card").scrollIntoView({ behavior: "smooth", block: "start" });
});
$("#back-btn").addEventListener("click", () => {
  step = Math.max(0, step - 1); render();
  $("#brief-card").scrollIntoView({ behavior: "smooth", block: "start" });
});
$("#step-dots").addEventListener("click", e => {
  const b = e.target.closest("[data-goto]");
  if (b && !b.disabled) { step = Number(b.dataset.goto); render(); }
});
$$(".lang-switch button").forEach(b => b.addEventListener("click", () => {
  lang = b.dataset.lang; store.set("cs-lang", lang); render();
}));

// ----------------------------- SENDING --------------------------------
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* fall back */ }
  const ta = document.createElement("textarea");
  ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch { ok = false; }
  ta.remove();
  return ok;
}
async function sendToSheet(btn) {
  btn.disabled = true;
  // fixed English keys, so English and Chinese briefs land in the same Sheet columns
  const row = { submittedAt: new Date().toISOString(), language: lang };
  const was = lang; lang = "en";
  STEPS.forEach(s => s.fields.forEach(f => {
    if (f.type === "group") f.sub.forEach(x => { row[x.id] = A[x.id] || ""; });
    else row[f.id] = displayValue(f, A[f.id]);
  }));
  lang = was;
  try {
    // text/plain avoids a CORS preflight; Apps Script reads the JSON from the body
    await fetch(BRIEF_SHEET_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(row) });
    toast(lang === "zh" ? "已提交！我们会尽快联系你 🦈" : "Submitted! we will be in touch soon 🦈");
  } catch {
    toast(lang === "zh" ? "提交失败，请改用 WhatsApp 发送。" : "Couldn't submit. Please send it on WhatsApp instead.");
    btn.disabled = false;
  }
}
let toastTimer;
function toast(msg) {
  const el = $("#toast");
  el.textContent = msg; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 3000);
}

// ----------------------------- BOOT -----------------------------------
render();
if (Object.keys(A).length) $("#saved-note").textContent = lang === "zh" ? "✓ 已载入你上次的答案" : "✓ Picked up where you left off";
