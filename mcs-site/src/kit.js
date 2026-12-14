// Shared building blocks. Structure follows the reference board:
// centred logo nav, split photo / charcoal hero, outlined boxes, tracked caps labels.
import { SITE, SERVICES, PRODUCTS } from './data.js';

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const cad = (n) => '$' + n.toLocaleString('en-CA');

/* Atmospheric "photo" panels: plaster wall, window light, plant shadow. Swap for real photos later. */
export const photo = (tone = '', cls = '') => `<div class="photo ${tone} ${cls}" aria-hidden="true"></div>`;

/* Thin line icons */
const I = {
  'shopify-development': '<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8M9.5 13.5l-1.5 1.5 1.5 1.5M14.5 13.5l1.5 1.5-1.5 1.5"/>',
  catalogue: '<rect x="3.5" y="3.5" width="7" height="7" rx=".5"/><rect x="13.5" y="3.5" width="7" height="7" rx=".5"/><rect x="3.5" y="13.5" width="7" height="7" rx=".5"/><path d="M13.5 15h7M13.5 18h5"/>',
  'seo-geo': '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5M8 10.5h5M10.5 8v5"/>',
  'store-management': '<path d="M4 9.5L5.5 4h13L20 9.5M4 9.5h16v10.5H4zM9.5 20v-5h5v5"/>',
  content: '<path d="M3 8h4l1.5-2h7L17 8h4v11H3z"/><circle cx="12" cy="13" r="3.5"/>',
  'local-seo': '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="1"/><path d="M3.5 6l8.5 7 8.5-7"/>',
  doc: '<path d="M6 3h9l3 3v15H6z"/><path d="M9 9h6M9 12h6M9 15h4"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  spark: '<path d="M12 3v18M3 12h18M6 6l12 12M18 6L6 18"/>',
};
export const icon = (k) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${I[k] || I.spark}</svg>`;

/* Template previews, drawn in the site's own style. */
const TONE = {
  quietude: { pg: '#F4F6F8', pn: '#22282C', ph: 'dust', ink: '#22282C' },
  'midnight-edit': { pg: '#22282C', pn: '#46494D', ph: 'night', ink: '#E9EDF0' },
  dust: { pg: '#E0E6EA', pn: '#FFFFFF', ph: 'ocean', ink: '#22282C' },
  atelier: { pg: '#FFFFFF', pn: '#BCCFDD', ph: 'dust', ink: '#22282C' },
  fieldnote: { pg: '#F4F6F8', pn: '#22282C', ph: 'dust', ink: '#22282C' },
  'launch-suite': { pg: '#22282C', pn: '#BCCFDD', ph: 'night', ink: '#E9EDF0' },
  'brand-sheet': { pg: '#F4F6F8', pn: '#46494D', ph: 'ocean', ink: '#22282C' },
  'client-suite': { pg: '#FFFFFF', pn: '#22282C', ph: 'dust', ink: '#22282C' },
};
const tv = (t) => `--pg:${t.pg};--pn:${t.pn};--pi:${t.ink}`;

export function preview(p, view = 'main') {
  const t = TONE[p.sku] || TONE.quietude;
  const nm = esc(p.name.toUpperCase());
  if (p.tag === 'website' && view === 'phone') {
    return `<div class="pv"><div class="pv-phone" style="${tv(t)}"><div class="pv-nav c"><b>${nm}</b></div>${photo(t.ph, 'pv-ph tall')}<div class="pv-pn"><small>WELCOME</small><h5>${nm}</h5><u>LEARN MORE</u></div></div></div>`;
  }
  if (p.tag === 'website') {
    const alt = view === 'alt';
    return `<div class="pv"><div class="pv-page" style="${tv(t)}">
      <div class="pv-nav"><span></span><span></span><b>${nm}</b><span></span><span></span></div>
      <div class="pv-hero${alt ? ' flip' : ''}">${photo(t.ph, 'pv-ph')}<div class="pv-pn"><small>${alt ? 'ABOUT' : 'HELLO THERE'}</small><h5>${alt ? 'MY STORY' : 'WELCOME'}</h5><i></i><i class="s"></i><u>LEARN MORE</u></div></div>
      <div class="pv-row"><div class="pv-box"><h6>SERVICES</h6><i></i><i class="s"></i></div>${photo(t.ph, 'pv-ph sm')}${photo(t.ph, 'pv-ph sm')}</div>
      <div class="pv-band"><span>${alt ? 'MEET THE TEAM' : 'WORK WITH ME'}</span><span>THE PROCESS</span><span>CONTACT</span></div></div></div>`;
  }
  if (p.tag === 'social') {
    const words = ['THREE SIGNS', 'START HERE', 'SAVE THIS', 'THE PROCESS', 'BEFORE / AFTER', 'BOOK NOW'];
    let w = 0;
    const tiles = Array.from({ length: 9 }, (_, k) => (k % 2 === 0 ? `<div class="pv-tl tx${k === 4 ? ' alt' : ''}"><b>${words[w++ % 6]}</b></div>` : `<div class="pv-tl">${photo(t.ph, 'pv-ph fill')}</div>`)).join('');
    return `<div class="pv"><div class="pv-grid" style="${tv(t)}">${tiles}</div></div>`;
  }
  return `<div class="pv"><div class="pv-docs" style="${tv(t)}"><div class="sh3"></div><div class="sh2">${photo(t.ph, 'pv-ph')}<i></i><i class="s"></i></div><div class="sh1"><small>${esc(p.type.toUpperCase())}</small><h5>${nm}</h5><span></span></div></div></div>`;
}

/* ---------- Chrome ---------- */
const logo = (r) => `<a class="logo" href="${r}index.html" aria-label="${SITE.name}, home"><b>M</b><i aria-hidden="true"></i><span>CREATIVE STUDIO</span></a>`;

function header(r, active) {
  const a = (k) => (active === k ? ' aria-current="page"' : '');
  return `<a class="skip" href="#main">Skip to content</a>
<header class="hd"><div class="hd-in">
  <nav class="nav l" aria-label="Main">
    <div class="dd"><a href="${r}services.html"${a('services')}>Services</a><button class="dd-btn" aria-expanded="false" aria-controls="dd-menu" aria-label="Show services"><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button>
      <div class="dd-menu" id="dd-menu">${SERVICES.map((s) => `<a href="${r}services/${s.slug}.html">${s.full}</a>`).join('')}</div></div>
    <a href="${r}shop.html"${a('shop')}>Shop</a>
    <a href="${r}about.html"${a('about')}>About</a>
  </nav>
  ${logo(r)}
  <nav class="nav r" aria-label="Secondary">
    <a href="${r}free-guide.html"${a('guide')}>Free Audit</a>
    <a href="${r}contact.html"${a('contact')}>Contact</a>
    <button class="cart-btn" data-cart-open aria-label="Open cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2z M9 8V6.5a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" stroke-width="1.2"/></svg><span class="cart-n" data-cart-count>0</span></button>
  </nav>
  <button class="menu-btn" aria-expanded="false" aria-controls="mnav">Menu</button>
</div>
<nav class="mnav" id="mnav" aria-label="Mobile">
  <a href="${r}services.html">Services</a>${SERVICES.map((s) => `<a class="sub" href="${r}services/${s.slug}.html">${s.full}</a>`).join('')}
  <a href="${r}shop.html">Shop</a><a href="${r}about.html">About</a><a href="${r}free-guide.html">Free Audit</a><a href="${r}contact.html">Contact</a>
  <a class="btn" href="${r}contact.html">Book a consultation</a>
</nav></header>`;
}

function cartDrawer(r) {
  return `<div class="scrim" data-cart-close hidden></div>
<aside class="cart" id="cart" aria-label="Cart" aria-hidden="true">
  <div class="cart-hd"><h2>YOUR CART</h2><button class="x" data-cart-close aria-label="Close cart"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" stroke-width="1.3"/></svg></button></div>
  <div class="cart-body" data-cart-items></div>
  <div class="cart-ft">
    <div class="cart-sum"><span>Subtotal</span><b data-cart-total>$0</b></div>
    <p class="fine">All prices in Canadian dollars. Applicable taxes are calculated at checkout. Templates are delivered instantly by email.</p>
    <button class="btn dark wide" data-checkout>Proceed to checkout</button>
    <p class="note" data-checkout-note hidden></p>
  </div>
</aside>`;
}

function footer(r) {
  return `<footer class="ft"><div class="wrap">
  <div class="ft-news">
    <p class="lbl">The newsletter</p>
    <h2>THE STUDIO LETTER</h2>
    <p>A monthly letter on brand, search and social strategy for business owners who want to grow with intention. Thoughtful, practical and never more than once a month.</p>
    <form class="row-form" data-form="newsletter" novalidate>
      <label class="sr" for="nl-email">Email address</label>
      <input id="nl-email" name="email" type="email" autocomplete="email" placeholder="Email address" required>
      <button class="btn light" type="submit">Subscribe</button>
      <p class="form-msg" role="status"></p>
    </form>
  </div>
  <div class="ft-mid">
    <div><h3>Services</h3>${SERVICES.map((s) => `<a href="${r}services/${s.slug}.html">${s.full}</a>`).join('')}</div>
    <div class="ft-logo">${logo(r)}<p>A brand and digital marketing studio for service-based businesses.</p></div>
    <div><h3>Studio</h3><a href="${r}about.html">About the studio</a><a href="${r}shop.html">Template Shop</a><a href="${r}free-guide.html">The Visibility Audit</a><a href="${r}contact.html">Contact</a><a href="mailto:${SITE.email}">${SITE.email}</a></div>
  </div>
  <p class="ft-base">&copy; <span data-year>2026</span> ${SITE.name}. All rights reserved.</p>
</div></footer>`;
}

export function layout({ path, title, desc, body, active = '', schema = [], noindex = false }) {
  const r = '../'.repeat(path.split('/').length - 1);
  const canonical = SITE.url + '/' + (path === 'index.html' ? '' : path);
  const fullTitle = path === 'index.html' ? title : `${title} | ${SITE.name}`;
  const ld = [{ '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': SITE.url + '/#studio', name: SITE.name, url: SITE.url, email: SITE.email, description: SITE.description }, ...schema];
  return `<!DOCTYPE html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="claude:search" content="A multi-page website for a design and marketing studio: web design, SEO and AI search, social media, content and strategy, with a page per service, a template shop, about, contact and a free guide sign-up. Charcoal panels, grey-white pages and a milky blue accent, with uppercase serif headings, outlined boxes and split hero layouts, in the style of premium Showit and Wix templates.">
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(desc)}">
<link rel="icon" href="${r}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gilda+Display&family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Montserrat:wght@400;500;600&family=Raleway:wght@400;500&family=Mrs+Saint+Delafield&display=swap">
<link rel="stylesheet" href="${r}assets/site.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
${header(r, active)}
<main id="main">
${body(r)}
</main>
${footer(r)}
${cartDrawer(r)}
<script src="${r}assets/products.js"></script>
<script src="${r}assets/site.js"></script>
</body>
</html>
`;
}

/* ---------- Sections ---------- */
export const head = (lbl, title, intro = '', cls = '') => `<div class="head ${cls}">${lbl ? `<p class="lbl">${lbl}</p>` : ''}<h2>${title}</h2>${intro ? `<p class="intro">${intro}</p>` : ''}</div>`;

export const ctaBand = (r, title = 'READY TO ELEVATE YOUR BRAND?', text = 'Tell us about your business and where you would like it to be a year from now. We respond to every inquiry within two business days.') => `
<section class="band grey"><div class="wrap band-in">
  <p class="lbl">Let’s begin</p>
  <h2>${title}</h2>
  <p>${text}</p>
  <a class="btn outline-light" href="${r}contact.html">Book a consultation</a>
</div></section>`;

export const optIn = (r, id = 'a') => `
<section class="optin"><div class="wrap"><div class="optin-frame">
  <p class="pill">Free resource</p>
  <h2>IS YOUR BRAND BEING OVERLOOKED ONLINE?</h2>
  <p class="intro">The Visibility Audit is a 27-point checklist that pinpoints exactly what is keeping your ideal clients from finding, trusting and booking you, across your website, search and social media.</p>
  <ul class="checks-list"><li>9 website checkpoints</li><li>9 search &amp; AI checkpoints</li><li>9 social media checkpoints</li></ul>
  <form class="row-form" data-form="guide" novalidate>
    <label class="sr" for="oi-n-${id}">First name</label><input id="oi-n-${id}" name="first_name" autocomplete="given-name" placeholder="First name" required>
    <label class="sr" for="oi-e-${id}">Email address</label><input id="oi-e-${id}" name="email" type="email" autocomplete="email" placeholder="Email address" required>
    <button class="btn light" type="submit">Send me the audit</button>
    <p class="form-msg" role="status"></p>
  </form>
</div></div></section>`;

export const faqList = (items) => `<div class="faq">${items.map(([q, a]) => `<details><summary><span>${esc(q)}</span><i aria-hidden="true"></i></summary><p>${esc(a)}</p></details>`).join('')}</div>`;
export const faqSchema = (items) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

export const productCard = (r, p) => `
<article class="pc" data-tag="${p.tag}">
  <a class="pc-art" href="${r}shop/${p.sku}.html" aria-label="${esc(p.name)} details">${preview(p)}</a>
  <div class="pc-info"><p class="lbl">${esc(p.platform)} ${esc(p.type)}</p><h3><a href="${r}shop/${p.sku}.html">${esc(p.name.toUpperCase())}</a></h3><b>${cad(p.price)}</b></div>
  <button class="btn outline sm" data-add="${p.sku}">Add to cart</button>
</article>`;
