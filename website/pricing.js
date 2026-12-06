/* =====================================================================
   HUNTING SHARK PRICE LIST: shared by the business site and the sample.
   Change a price here and both pages update.
   ===================================================================== */

const BRAND = "Hunting Shark";
const WHATSAPP_NUMBER = "601166797276";  // 011-6679 7276 in wa.me format (60 = Malaysia, drop the leading 0, no + or spaces)
const CONTACT = { email: "huntingsharkmy@gmail.com", instagram: "@huntingshark", tiktok: "@huntingshark" };   // instagram / tiktok are placeholders
const SSM_NO = "";                       // e.g. "SSM No. 202601234567 (1234567-X)". Empty = hidden in the footer
const PROMO_END = "31 March 2027";      // Starter opening sale ends (then it goes back to PACKAGES.starter.normal)
const BRIEF_SHEET_URL = "";            // optional: Google Apps Script web-app URL so design briefs also land in a Google Sheet (see docs/google-sheet-setup.md)

// total price for the number of languages (1 is free). A package that includes some languages only pays the difference.
const LANG_TIERS = { 1: 0, 2: 15, 3: 20 };
const langPrice = n => LANG_TIERS[n] || 0;
const MAX_LANGS = 3;

// price = what clients pay now · was = crossed-out price · normal = Starter price after the opening sale
// includes = add-ons that come free with the package. langs = languages included.
const PRO_INCLUDES = ["projects", "resume", "contact", "qr", "preview", "google", "certs", "skills", "domain"];
const PACKAGES = {
  starter: { name: "Starter", price: 79, was: 149, normal: 99, langs: 1, revisions: 1, editDays: 7,  includes: [] },
  pro:     { name: "Pro",     price: 199, popular: true, langs: 2, revisions: 2, editDays: 14, includes: PRO_INCLUDES },
  premium: { name: "Premium", price: 349, langs: 3, revisions: 3, editDays: 30,
             includes: [...PRO_INCLUDES, "pet", "festive", "cursor", "typing", "intro", "darkmode", "easter", "testimonials", "linkinbio", "banner", "writeup"] },
};
const EVERY_PACKAGE = ["1-page website, mobile friendly", "About me", "Experience wall", "Skills list", "Social links", "Basic page titles for Google"];

// g = group · service = nothing to show on the page (only adds to the total) · info = shown under the ⓘ button
const ADDONS = [
  { g: "fun", id: "pet",      label: "Interactive pet",      price: 25, info: "A cute animated pet walks along the bottom of your site and reacts when visitors click it. You describe its look, name and personality and we design it for you." },
  { g: "fun", id: "festive",  label: "Festive effects",      price: 20, sub: "Raya · CNY · Deepavali · Christmas", info: "Decorations and a greeting that switch on by themselves during Hari Raya, Chinese New Year, Deepavali and Christmas." },
  { g: "fun", id: "falling",  label: "Falling effect",       price: 10, info: "Gentle snow, sakura petals, stars or confetti falling across your page all year round." },
  { g: "fun", id: "cursor",   label: "Sparkle cursor",       price: 10, info: "The mouse pointer leaves a little sparkle trail. Shows on computers only." },
  { g: "fun", id: "typing",   label: "Typing animation",     price: 10, info: "Your job title types itself out and cycles through a few roles, e.g. Developer → Designer → Fresh Grad." },
  { g: "fun", id: "intro",    label: "Intro screen",         price: 15, info: "A short animated welcome screen with your name when the site first opens." },
  { g: "fun", id: "darkmode", label: "Dark / light toggle",  price: 15, info: "A button that switches your whole site between light and dark colours." },
  { g: "fun", id: "easter",   label: "Easter-egg mini game", price: 30, sub: "Click the pet 10 times", info: "A hidden surprise: visitors who click the pet 10 times unlock a small game. A fun talking point in interviews." },
  { g: "fun", id: "music",    label: "Music toggle",         price: 10, info: "A button that plays soft background music. It stays off until the visitor presses it." },

  { g: "career", id: "projects",     label: "Project showcase",     price: 30, sub: "Up to 3 projects", info: "Cards for up to 3 of your projects, each with a picture, a short description and links to GitHub, a live demo or a YouTube video." },
  { g: "career", id: "resume",       label: "Resume download",      price: 10, info: "A button that downloads your resume (PDF) straight from your site." },
  { g: "career", id: "contact",      label: "Contact form",         price: 15, info: "A form recruiters can use to message you. Messages go straight to your email." },
  { g: "career", id: "qr",           label: "QR code",              price: 5,  info: "A QR code that opens your site. Print it on your resume or name card for job fairs." },
  { g: "career", id: "preview",      label: "Link preview card",    price: 10, sub: "WhatsApp / LinkedIn", info: "When someone shares your link on WhatsApp or LinkedIn, it shows a nice card with your name, title and picture instead of a plain link." },
  { g: "career", id: "google",       label: "Get found on Google",  price: 20, sub: "Basic SEO", info: "We tell Google your site exists (through Google Search Console), describe you as a person (name, job title, links) and check that the site gets listed. This helps your site show up when HR searches your name. No one can promise the #1 spot, especially for common names." },
  { g: "career", id: "certs",        label: "Certificates gallery", price: 15, info: "A gallery of your certificates. Visitors click one to see it bigger." },
  { g: "career", id: "skills",       label: "Animated skill bars",  price: 10, info: "Your skills shown as bars that fill up as visitors scroll down." },
  { g: "career", id: "testimonials", label: "Testimonials",         price: 10, info: "Short quotes about you from lecturers or internship supervisors." },
  { g: "career", id: "linkinbio",    label: "Link-in-bio page",     price: 15, info: "A small extra page with all your links in one place, made for your Instagram or TikTok bio." },
  { g: "career", id: "counter",      label: "Visitor counter",      price: 10, info: "Shows how many people have visited your site." },
  { g: "career", id: "blog",         label: "Blog section",         price: 40, info: "A section for short articles about what you've learned or built. Shows you can explain your work." },

  { g: "content", id: "writeup",  label: "About & project write-ups", price: 25, service: true, info: "Not sure what to write? We chat with you for about 15 minutes, then write your About Me and project descriptions for you." },
  { g: "content", id: "headshot", label: "Headshot cleanup",          price: 15, service: true, info: "We tidy up your photo: remove the background and fix the lighting and colours." },
  { g: "content", id: "banner",   label: "LinkedIn banner",           price: 15, info: "A LinkedIn cover image designed to match your website." },

  { g: "service", id: "domain",   label: "Custom domain setup",  price: 30, service: true, sub: "Domain fee at cost", info: "We connect your own web address (like yourname.com) to your site and turn on the secure padlock (HTTPS). The domain itself is paid separately at cost. Prices depend on the name, usually from about RM50 a year, and we quote before buying." },
  { g: "service", id: "revision", label: "Extra revision round", price: 25, service: true, info: "One more round of changes before your site goes live." },
  { g: "service", id: "rush",     label: "Rush delivery",        price: 50, service: true, sub: "3–4 days", info: "We deliver your site in 3–4 days instead of the usual 7–10." },
];

const BUNDLES = [
  { id: "fun", name: "Fun Pack",      price: 55, items: ["pet", "festive", "cursor", "typing", "intro"] },
  { id: "job", name: "Job Hunt Pack", price: 45, items: ["resume", "contact", "qr", "preview", "google"] },
];

const GROUP_NAMES = { fun: "🎉 Fun & interactive", career: "💼 Career boost", content: "✍️ Content help", service: "🛠️ Extras" };


