// Re-creates every logo PNG from logo.html using Chrome (or Edge) in headless mode.
// Run from this folder:  node export.js
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const browsers = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
];
const browser = browsers.find(b => fs.existsSync(b));
if (!browser) throw new Error("Chrome or Edge not found");

// version in logo.html → [width, height, file name]
const VERSIONS = {
  "profile-ocean":         [1080, 1080, "Profile Picture - Ocean"],
  "profile-gold":          [1080, 1080, "Profile Picture - Gold"],
  "profile-name":          [1080, 1080, "Profile Picture - With Name"],
  "logo-horizontal":       [2400, 800,  "Logo - Horizontal (light backgrounds)"],
  "logo-horizontal-white": [2400, 800,  "Logo - Horizontal White (dark backgrounds)"],
  "logo-stacked":          [1600, 1600, "Logo - Stacked with Tagline"],
};

// every version also gets a briefcase (公事包) copy
for (const [k, [w, h, name]] of Object.entries({ ...VERSIONS })) VERSIONS[`${k}-briefcase`] = [w, h, `${name} - Briefcase`];

// all PNGs go in one folder
const OUT_DIR = path.resolve(__dirname, "Hunting Shark Logos");
fs.mkdirSync(OUT_DIR, { recursive: true });

const page = "file:///" + path.resolve(__dirname, "logo.html").replace(/\\/g, "/");
for (const [name, [w, h, file]] of Object.entries(VERSIONS)) {
  const out = path.join(OUT_DIR, `Hunting Shark - ${file}.png`);
  execFileSync(browser, [
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
    "--default-background-color=00000000",       // transparent where the logo has no background
    `--window-size=${w},${h}`, "--virtual-time-budget=8000",
    `--screenshot=${out}`, `${page}?v=${name}`,
  ], { stdio: "ignore" });
  const png = fs.readFileSync(out);
  console.log(`${path.basename(out)}  ${png.readUInt32BE(16)}×${png.readUInt32BE(20)}`);
}
