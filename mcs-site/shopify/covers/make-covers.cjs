// Renders the blog cover images (1200 x 800) in the studio palette.
// Run from mcs-site: node shopify/covers/make-covers.cjs
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const COVERS = [
  ['call-for-price-products-google-chatgpt-shopping', 'Pricing', 'Why “call for price” products disappear', 'phone-mug'],
  ['shopify-b2b-canada-without-plus', 'Shopify B2B', 'B2B without Shopify Plus', 'laptop-latte'],
  ['what-does-shopify-store-management-include', 'Store management', 'What store management includes', 'floral-notebook'],
  ['google-merchant-center-misrepresentation-shopify-canada', 'Google Shopping', 'Fixing a Merchant Center suspension', 'laptop-knit'],
  ['ai-automation-catalogue-b2b-businesses', 'Automation', 'AI for B2B catalogues: first steps', 'white-vase'],
  ['how-a-website-adds-value-to-your-business', 'Succession', 'What a buyer can take over', 'vase-pillows'],
  ['shopify-catalogue-multiple-suppliers', 'Catalogue', 'One standard for every supplier', 'vase-grey'],
  ['why-shopify-and-google-analytics-traffic-differ', 'Reporting', 'Why Shopify and GA4 never match', 'laptop-marble'],
  ['take-retail-business-online-with-shopify', 'Retail', 'From the shop floor to Shopify', 'laptop-desk'],
  ['how-to-advertise-on-chatgp', 'ChatGPT ads', 'Advertising on ChatGPT in Canada', 'laptop-sofa'],
  ['seo-alone-isnt-enough-2026', 'AI search', 'SEO alone isn’t enough anymore', 'planner-desk'],
  ['why-your-shopify-store-isnt-converting', 'Conversion', 'Why your store isn’t converting', 'mug-notebook'],
  ['the-only-shopify-seo-checklist-you-need-in-2025', 'Shopify SEO', 'The Shopify SEO checklist for 2026', 'notebook-mug'],
];

const leaf = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(__dirname, 'leaf.svg')).toString('base64');
const BG = {
  plain: 'radial-gradient(125% 95% at 22% 12%, #F5F7F8 0%, #DCE2E6 45%, #A9B4BB 100%)',
  ocean: 'radial-gradient(125% 95% at 22% 12%, #E8EFF4 0%, #BCCFDD 48%, #7F94A1 100%)',
};
const PHOTOS = process.argv[2];
const photo = (n) => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(PHOTOS, `mcs-stock-${n}.jpg`)).toString('base64');
const page = (topic, title, tone) => `<!DOCTYPE html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Gilda+Display&family=Montserrat:wght@400;500&display=block" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:800px;display:grid;grid-template-columns:1fr 1fr;background:#E0E6EA;font-family:Montserrat,sans-serif}
.ph{position:relative;overflow:hidden;background:url('${photo(tone)}') center / cover no-repeat}
.ph::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(34,40,44,0) 70%,rgba(34,40,44,.18));}
.pn{background:#22282C;color:#fff;padding:44px}
.fr{height:100%;border:1px solid rgba(188,207,221,.35);display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:48px 44px}
.lbl{font-weight:500;font-size:15px;letter-spacing:.34em;text-transform:uppercase;color:#BCCFDD;margin-bottom:30px}
.rule{width:56px;height:1px;background:rgba(188,207,221,.6);margin:0 auto 34px}
h1{font-weight:400;font-size:44px;line-height:1.24;letter-spacing:.08em;text-transform:uppercase;text-wrap:balance}
.logo{margin-top:56px;display:flex;align-items:center;gap:14px;color:#fff}
.logo b{font:400 30px 'Gilda Display',serif}.logo i{width:1px;height:30px;background:currentColor;opacity:.55}
.logo span{font-weight:500;font-size:11px;letter-spacing:.42em;color:#BCCFDD}
</style></head><body><div class="ph"></div><div class="pn"><div class="fr">
<p class="lbl">${topic}</p><div class="rule"></div><h1>${title}</h1>
<div class="logo"><b>M</b><i></i><span>CREATIVE STUDIO</span></div></div></div></body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 800 }, deviceScaleFactor: 1.5 });
  for (const [handle, topic, title, tone] of COVERS) {
    await p.setContent(page(topic, title, tone), { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(__dirname, `mcs-cover-${handle}.jpg`), type: 'jpeg', quality: 88 });
  }
  await b.close();
  console.log('covers', COVERS.length);
})();
