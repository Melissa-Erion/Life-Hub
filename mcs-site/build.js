// Builds the static site into ./site. Run: node build.js
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, SERVICES, PRODUCTS } from './src/data.js';
import { PAGES } from './src/pages.js';

const out = join(dirname(fileURLToPath(import.meta.url)), 'site');
const put = (p, s) => { mkdirSync(dirname(join(out, p)), { recursive: true }); writeFileSync(join(out, p), s); };

import { rmSync } from 'node:fs';
for (const d of ['services', 'shop']) rmSync(join(out, d), { recursive: true, force: true });
for (const f of ['index.html', 'services.html', 'shop.html', 'about.html', 'contact.html', 'free-audit.html', 'free-guide.html', '404.html']) rmSync(join(out, f), { force: true });
const pages = PAGES();
pages.forEach((p) => put(p.path, p.html));

put('assets/products.js', `window.MCS_PRODUCTS=${JSON.stringify(Object.fromEntries(PRODUCTS.map((p) => [p.sku, { name: p.name, price: p.price, kind: p.platform + ' ' + p.type.toLowerCase(), c: p.c }])))};\n`);

put('assets/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="8" fill="#BCCFDD"/><text x="20" y="28.5" text-anchor="middle" font-family="Instrument Serif, Georgia, serif" font-size="24" fill="#22282C">M</text></svg>\n`);

const today = new Date().toLocaleDateString('en-CA');
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => p.path !== '404.html').map((p) => `  <url><loc>${SITE.url}/${p.path === 'index.html' ? '' : p.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
put('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

// A plain-text summary for AI assistants (llms.txt convention).
put('llms.txt', `# ${SITE.name}

> ${SITE.description} Based in ${SITE.region}, working with clients across North America. Contact: ${SITE.email}

## Services
${SERVICES.map((s) => `- [${s.full}](${SITE.url}/services/${s.slug}.html): ${s.card} ${s.from}.`).join('\n')}

## Template shop
${PRODUCTS.map((p) => `- [${p.name}](${SITE.url}/shop/${p.sku}.html): ${p.platform} ${p.type.toLowerCase()} for ${p.who.toLowerCase()}. CAD $${p.price}.`).join('\n')}

## Studio
- [About](${SITE.url}/about.html)
- [Start a project](${SITE.url}/contact.html)
- [Free visibility audit](${SITE.url}/free-audit.html)
`);

console.log(`Built ${pages.length} pages into site/`);
