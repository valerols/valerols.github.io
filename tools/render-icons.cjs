// Render src/assets/shield.svg to the browser-tab and home-screen icons. Needs Playwright with Chromium:
//   node tools/render-icons.cjs
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const svg = fs.readFileSync('src/assets/shield.svg', 'utf8');
  const b = await chromium.launch();
  for (const [file, n] of [['public/favicon-32.png', 32], ['public/apple-touch-icon.png', 180]]) {
    const p = await b.newPage({ viewport: { width: n, height: n }, deviceScaleFactor: 1 });
    await p.setContent(`<body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg width="${n}" height="${n}" `)}</body>`);
    await p.waitForTimeout(200);
    await p.screenshot({ path: file, omitBackground: true });
    await p.close();
  }
  await b.close();
})();
