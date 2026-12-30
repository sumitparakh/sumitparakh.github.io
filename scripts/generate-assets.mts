import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const publicDir = path.join(root, "public");
const appDir = path.join(root, "src", "app");
const chromeBinary = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const avatarUrl = "https://avatars.githubusercontent.com/u/4236211?v=4";

fs.mkdirSync(publicDir, { recursive: true });

function fontDataUrl(filePath: string) {
  const data = fs.readFileSync(filePath);
  return `data:font/woff2;base64,${data.toString("base64")}`;
}

const bricolageFont = fontDataUrl(
  path.join(
    root,
    "node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
  ),
);
const instrumentFont = fontDataUrl(
  path.join(
    root,
    "node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2",
  ),
);
const plexMonoFont = fontDataUrl(
  path.join(
    root,
    "node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2",
  ),
);
const plexMonoMediumFont = fontDataUrl(
  path.join(
    root,
    "node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2",
  ),
);

const ogHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
  @font-face { font-family: "Bricolage"; src: url(${bricolageFont}) format("woff2"); font-weight: 200 800; font-style: normal; font-display: block; }
  @font-face { font-family: "Instrument"; src: url(${instrumentFont}) format("woff2"); font-weight: 400 700; font-style: normal; font-display: block; }
  @font-face { font-family: "PlexMono"; src: url(${plexMonoFont}) format("woff2"); font-weight: 400; font-style: normal; font-display: block; }
  @font-face { font-family: "PlexMono"; src: url(${plexMonoMediumFont}) format("woff2"); font-weight: 500; font-style: normal; font-display: block; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    background: #070a08;
    color: #f1f3eb;
    font-family: "Instrument", sans-serif;
    position: relative;
  }
  .grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(200,245,96,0.07) 1px, transparent 1px),
      linear-gradient(90deg, rgba(200,245,96,0.07) 1px, transparent 1px);
    background-size: 60px 60px;
    mask-image: linear-gradient(180deg, rgba(0,0,0,0.9), rgba(0,0,0,0.2) 65%, transparent);
  }
  .frame { position: absolute; inset: 38px; border: 1px solid rgba(241,243,235,0.18); }
  .content { position: absolute; inset: 72px 82px; display: flex; flex-direction: column; justify-content: space-between; }
  .top { display: flex; justify-content: space-between; align-items: flex-start; }
  .prompt { font-family: "PlexMono", monospace; font-size: 22px; color: #c8f560; letter-spacing: -0.2px; }
  .prompt span { color: #95a39a; }
  .status { font-family: "PlexMono", monospace; font-size: 18px; color: #95a39a; text-align: right; line-height: 1.6; }
  .status strong { color: #f1f3eb; font-weight: 400; }
  .mid h1 {
    font-family: "Bricolage", sans-serif;
    font-weight: 760;
    font-size: 138px;
    line-height: 0.86;
    letter-spacing: -5px;
    font-variation-settings: "wdth" 90;
  }
  .mid h1 em { font-style: normal; color: #c8f560; }
  .role { margin-top: 26px; font-size: 30px; line-height: 1.35; color: #c7d0c6; max-width: 780px; letter-spacing: -0.4px; }
  .role strong { color: #f1f3eb; font-weight: 650; }
  .bottom { display: flex; align-items: flex-end; justify-content: space-between; }
  .signal { display: flex; align-items: flex-end; gap: 10px; height: 66px; }
  .signal i { display: block; width: 10px; background: #c8f560; border-radius: 2px; }
  .signal i:nth-child(2n) { background: #e7b34d; }
  .url { font-family: "PlexMono", monospace; font-size: 22px; color: #95a39a; }
  .url strong { color: #f1f3eb; font-weight: 500; }
</style>
</head>
<body>
  <div class="grid"></div>
  <div class="frame"></div>
  <div class="content">
    <div class="top">
      <div class="prompt">~/sumit <span>$</span> whoami</div>
      <div class="status"><strong>Principal Software Engineer</strong><br>Perforce Software · Pune, India</div>
    </div>
    <div class="mid">
      <h1>Sumit<br>Parakh<em>.</em></h1>
      <p class="role">I build <strong>Atlassian apps</strong>, <strong>AI-native developer tooling</strong>, and <strong>data-masking platforms</strong>.</p>
    </div>
    <div class="bottom">
      <div class="signal">
        <i style="height:18px"></i><i style="height:34px"></i><i style="height:58px"></i><i style="height:26px"></i><i style="height:46px"></i><i style="height:64px"></i><i style="height:32px"></i><i style="height:52px"></i><i style="height:22px"></i><i style="height:40px"></i><i style="height:16px"></i><i style="height:30px"></i>
      </div>
      <div class="url">sumit<strong>.abcl.ai</strong></div>
    </div>
  </div>
</body>
</html>`;

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "sp-og-"));
const ogHtmlPath = path.join(tmpDir, "og.html");
const ogPngPath = path.join(publicDir, "og.png");
fs.writeFileSync(ogHtmlPath, ogHtml, "utf8");

execFileSync(
  chromeBinary,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--window-size=1200,630",
    "--virtual-time-budget=2000",
    `--screenshot=${ogPngPath}`,
    `file://${ogHtmlPath}`,
  ],
  { stdio: "pipe" },
);

const ogMeta = await sharp(ogPngPath).metadata();
if (ogMeta.width !== 1200 || ogMeta.height !== 630) {
  throw new Error(
    `OG image size mismatch: ${ogMeta.width}x${ogMeta.height}`,
  );
}
console.log(`Wrote public/og.png (${ogMeta.width}x${ogMeta.height}).`);

const iconSvgPath = path.join(appDir, "icon.svg");
if (fs.existsSync(iconSvgPath)) {
  const iconSvg = fs.readFileSync(iconSvgPath);
  await sharp(iconSvg, { density: 300 })
    .resize(180, 180)
    .png()
    .toFile(path.join(appDir, "apple-icon.png"));
  await sharp(iconSvg, { density: 300 })
    .resize(192, 192)
    .png()
    .toFile(path.join(publicDir, "icon-192.png"));
  await sharp(iconSvg, { density: 300 })
    .resize(512, 512)
    .png()
    .toFile(path.join(publicDir, "icon-512.png"));
  console.log("Wrote app icons and touch icons.");
}

const avatarResponse = await fetch(avatarUrl, {
  headers: { "User-Agent": "sumitparakh-portfolio-asset-generator" },
});
if (!avatarResponse.ok) {
  throw new Error(`Avatar fetch failed with ${avatarResponse.status}.`);
}
const avatarContentType = avatarResponse.headers.get("content-type") ?? "";
if (!avatarContentType.startsWith("image/")) {
  throw new Error(`Avatar response is not an image (${avatarContentType}).`);
}
const avatarBuffer = Buffer.from(await avatarResponse.arrayBuffer());
await sharp(avatarBuffer)
  .resize(320, 320, { fit: "cover", position: "centre" })
  .webp({ quality: 84 })
  .toFile(path.join(publicDir, "avatar.webp"));
console.log("Wrote public/avatar.webp from the public GitHub avatar.");

fs.rmSync(tmpDir, { recursive: true, force: true });
