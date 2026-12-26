import { chromium } from "@playwright/test";
import { readFile } from "node:fs/promises";
const browser = await chromium.launch();
try {
  const halaman = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  const logo = await readFile("public/logo/devvault-icon.svg", "utf-8");
  const huruf = await readFile(
    "node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
    "base64",
  );
  await halaman.setContent(
    `<style>@font-face{font-family:DM;src:url(data:font/woff2;base64,${huruf})}body{background:#0d1014;color:#f0f3f7;display:grid;place-content:center;text-align:center;height:100vh;margin:0;font:36px DM}svg{width:138px;margin:auto}h1{font-size:104px;letter-spacing:-6px;margin:10px 0}p{color:#a0aaba;margin:0}</style>${logo}<h1>DevVault</h1><p>96 alat untuk pemrogram dalam satu ruang kerja.</p>`,
  );
  await halaman.evaluate(() => document.fonts.ready);
  await halaman.screenshot({ path: "public/logo/devvault-social-preview.png" });
} finally {
  await browser.close();
}
