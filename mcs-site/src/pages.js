import { SITE, SERVICES, PRODUCTS } from './data.js';
import { layout, esc, cad, photo, icon, preview, head, ctaBand, optIn, faqList, faqSchema, productCard } from './kit.js';

const crumbs = (r, items) => `<nav class="crumbs" aria-label="Breadcrumb">${items.map(([t, h], k) => (h ? `<a href="${r}${h}">${t}</a>` : `<span aria-current="page">${t}</span>`) + (k < items.length - 1 ? '<i aria-hidden="true">/</i>' : '')).join('')}</nav>`;
const UP = (s) => s.toUpperCase();
const book = (r, label = 'Book a consultation', extra = '') => `<a class="btn outline-light" href="${r}contact.html${extra}">${label}</a>`;

const splitHero = ({ crumb, lbl, title, text, btns, tone = 'dust', side = 'BRAND  /  WEB  /  SEARCH  /  SOCIAL', script = '' }) => `
<section class="hero"><div class="hero-in">
  ${photo(tone, 'hero-ph')}
  <div class="hero-pn"><div class="hero-box">
    ${crumb || ''}
    ${script ? `<p class="script">${script}</p>` : ''}
    <p class="lbl">${lbl}</p>
    <h1>${title}</h1>
    <p class="sub">${text}</p>
    <div class="btns">${btns}</div>
  </div></div>
  <p class="vert" aria-hidden="true">${side}</p>
</div></section>`;

const WAYS = [
  ['One-time', 'PROJECTS', 'A defined scope, a written proposal and a clear launch date. For Shopify builds, migrations and catalogue work.', 'From $1,500'],
  ['Ongoing', 'MONTHLY PLANS', 'Retained work with set hours or deliverables and monthly reporting. For SEO, store management, content and local SEO.', 'From $450 / month'],
  ['Combined', 'ONE SCOPE', 'Where the work overlaps, such as a new build with catalogue structure, services are planned and quoted together.', 'One proposal'],
];
const ways = () => `<section class="cols3 char"><div class="wrap cols3-in">${WAYS.map(([l, t, d, p]) => `<div class="col"><p class="lbl">${l}</p><h3>${t}</h3><p>${d}</p><b>${p}</b></div>`).join('')}</div></section>`;

/* ================= Home ================= */
const HOME_FAQ = [
  ['Do I need to hire you for every service?', 'Not at all. Each service is designed to stand on its own, and many clients begin with just one. When you are ready to expand, everything we have built is already designed to work together.'],
  ['What types of businesses do you work with?', 'We partner with service-based businesses and founders, including coaches, consultants, wellness practitioners, creative studios, professional firms and local businesses.'],
  ['What is the typical investment?', 'Projects begin at $1,500 and retainers at $850 per month. Starting prices are listed on every service page, and you receive a fixed, written proposal before any work begins.'],
  ['Where are you based?', 'M Creative Studio is a Canadian studio working remotely with clients across North America. All meetings take place by video at times that suit your schedule.'],
  ['How soon can we begin?', 'We accept a limited number of new clients each month to protect the quality of our work. Your start date is confirmed during your consultation.'],
];

const home = () => layout({
  path: 'index.html',
  title: 'M Creative Studio | Brand & Digital Marketing Studio for Service Businesses',
  desc: 'M Creative Studio is a brand and digital marketing studio offering strategic web design, SEO and AI search optimization, social media management and content creation for service businesses.',
  schema: [faqSchema(HOME_FAQ)],
  body: (r) => `
${splitHero({ script: 'welcome', lbl: 'Brand & digital marketing studio', title: 'THE DIGITAL PRESENCE YOUR WORK DESERVES', text: 'Strategic web design, search visibility and social content for service businesses ready to be recognized as the authority in their field.', btns: `${book(r)}<a class="link-light" href="${r}services.html">Explore services</a>` })}

<section class="intro-sec"><div class="wrap intro-in">
  <div class="intro-tx">
    <p class="script dark-ink">hello there</p>
    <h2>YOUR WORK IS EXCEPTIONAL. YOUR BRAND SHOULD SAY SO.</h2>
    <p class="lead">M Creative Studio partners with founders and service businesses to close the gap between the quality of their work and the way it is perceived online.</p>
    <p>We bring strategy, design and marketing under one roof, so your website, search presence and social channels share one clear message, and every one of them moves the right people toward working with you.</p>
    <a class="btn dark" href="${r}about.html">Our story</a>
  </div>
  <div class="intro-art">${photo('ocean', 'intro-ph')}<div class="offset-box"><p class="lbl">Our philosophy</p><p class="quote">Strategy leads. Design follows. Results are measured.</p></div></div>
</div></section>

<section class="band grey"><div class="wrap band-in">
  <p class="lbl">Our approach</p>
  <h2>ONE PARTNER FOR YOUR ENTIRE DIGITAL PRESENCE</h2>
  <p>Most businesses piece their marketing together from separate freelancers, and it shows: a website that says one thing, social media that says another, and no one accountable for the results. We plan, build and grow every channel from a single strategy, with one report that shows exactly what is working.</p>
  <a class="btn outline-light" href="${r}services.html">How we work</a>
</div></section>

<section class="sec"><div class="wrap thought">
  <div class="thought-box">
    <h2>IF YOU’VE EVER THOUGHT&hellip;</h2>
    <ul class="dash">
      <li>My website no longer reflects the calibre of my work.</li>
      <li>Competitors with less experience rank above me on Google.</li>
      <li>I post consistently, but it isn’t bringing in clients.</li>
      <li>I know my value. I just can’t seem to communicate it.</li>
    </ul>
    <p class="lbl ink">You’re in the right place. These are exactly the problems we solve.</p>
  </div>
  ${photo('dust', 'thought-ph')}
</div></section>

<section class="services-sec"><div class="wrap svc-in">
  <div class="svc-pn"><div class="svc-frame">
    <p class="lbl">Services</p>
    <h2>WHAT WE DO</h2>
    <p>Six specialist services for building, structuring, managing and promoting Shopify stores. Each stands on its own, and they work even better together.</p>
    <a class="btn outline-light" href="${r}services.html">View all services</a>
  </div></div>
  <div class="svc-grid">
    ${SERVICES.map((s) => `<a class="svc" href="${r}services/${s.slug}.html">${icon(s.slug)}<h3>${UP(s.name)}</h3><p>${s.card}</p><span>${s.from}</span></a>`).join('')}
  </div>
</div></section>

<section class="sec white"><div class="wrap">
  ${head('Our process', 'A CLEAR PATH FROM BRIEF TO RESULTS', 'Every engagement follows the same proven framework, so you always know what is happening, what comes next and what we need from you.', 'center')}
  <ol class="process">${[
    ['Discovery', 'An in-depth consultation and brand questionnaire to understand your business, clients and goals.'],
    ['Strategy', 'A written roadmap with scope, timeline, investment and the metrics we will be measured against.'],
    ['Design & Build', 'Your plan brought to life, with structured review points that keep you involved, never overwhelmed.'],
    ['Launch', 'Every technical detail of going live handled for you, followed by a full walkthrough.'],
    ['Growth', 'Monthly reporting, ongoing refinement and clear recommendations to keep momentum building.'],
  ].map(([t, d], k) => `<li><span class="n">${k + 1}</span><h3>${UP(t)}</h3><p>${d}</p></li>`).join('')}</ol>
</div></section>

<section class="sec"><div class="wrap">
  ${head('The shop', 'DESIGNED IN-STUDIO, READY FOR YOU', 'Premium templates built on the same strategic framework as our custom work, so you can launch a polished brand in days, not months.', 'center')}
  <div class="grid3">${[PRODUCTS[0], PRODUCTS[1], PRODUCTS[4]].map((p) => productCard(r, p)).join('')}</div>
  <p class="center-btn"><a class="btn dark" href="${r}shop.html">Shop all templates</a></p>
</div></section>

${optIn(r)}

${ways()}

<section class="sec"><div class="wrap faq-wrap">
  ${head('FAQ', 'FREQUENTLY ASKED QUESTIONS', '')}
  ${faqList(HOME_FAQ)}
</div></section>

${ctaBand(r)}`,
});

/* ================= Services overview ================= */
const services = () => layout({
  path: 'services.html', active: 'services', title: 'Services',
  desc: 'Shopify store design and development, ecommerce catalogue development, SEO and GEO, Shopify store management, content creation and local SEO.',
  body: (r) => `
${splitHero({ tone: 'ocean', crumb: crumbs(r, [['Home', 'index.html'], ['Services', '']]), lbl: 'Services', title: 'BUILD, STRUCTURE, MANAGE AND GROW YOUR STORE', text: 'Six specialist services for product businesses on Shopify, from the first build to the everyday running of the store. Engage one, or combine them where the work overlaps.', btns: book(r) })}

<section class="sec"><div class="wrap">
  <nav class="toggles center" aria-label="Jump to a service">${SERVICES.map((s) => `<a href="#${s.slug}">${s.name}</a>`).join('')}</nav>
  <div class="feats">
  ${SERVICES.map((s, k) => `
    <article class="feat${k % 2 ? ' flip' : ''}" id="${s.slug}">
      <div class="feat-art">${photo(['dust', 'ocean', 'night', 'dust', 'ocean', 'night'][k], 'feat-ph')}<div class="feat-tag">${icon(s.slug)}<span>${UP(s.name)}</span></div></div>
      <div class="feat-box">
        <p class="lbl">${s.from}</p>
        <h2>${UP(s.full)}</h2>
        <p class="tagline">${s.sub}</p>
        <p>${s.lead}</p>
        <ul class="dash">${s.included.slice(0, 4).map(([t]) => `<li>${t}</li>`).join('')}</ul>
        <a class="btn dark" href="${r}services/${s.slug}.html">Learn more</a>
      </div>
    </article>`).join('')}
  </div>
</div></section>

${ways()}

${ctaBand(r, 'NOT SURE WHERE TO BEGIN?', 'Book a complimentary consultation. We will review your current presence and recommend the right starting point for your goals and budget.')}`,
});

/* ================= Single service ================= */
const RELATED = {
  'shopify-development': ['catalogue', 'seo-geo', 'store-management'],
  catalogue: ['shopify-development', 'seo-geo', 'store-management'],
  'seo-geo': ['catalogue', 'content', 'local-seo'],
  'store-management': ['shopify-development', 'catalogue', 'content'],
  content: ['seo-geo', 'store-management', 'local-seo'],
  'local-seo': ['seo-geo', 'content', 'shopify-development'],
};
const servicePage = (s, k) => layout({
  path: `services/${s.slug}.html`, active: 'services', title: s.full,
  desc: `${s.full} by M Creative Studio. ${s.card}`,
  schema: [faqSchema(s.faq), { '@context': 'https://schema.org', '@type': 'Service', name: s.full, description: s.lead, provider: { '@id': SITE.url + '/#studio' } }],
  body: (r) => `
${splitHero({ tone: ['dust', 'ocean', 'dust', 'ocean', 'dust', 'ocean'][k], crumb: crumbs(r, [['Home', 'index.html'], ['Services', 'services.html'], [s.name, '']]), lbl: s.full, title: UP(s.title), text: s.sub, btns: `${book(r, 'Book a consultation', `?service=${s.slug}`)}<a class="link-light" href="#packages">View packages</a>` })}

<section class="intro-sec"><div class="wrap intro-in">
  <div class="intro-tx">
    <p class="lbl ink">Our approach</p>
    <h2>${UP(s.approach)}</h2>
    <p class="lead">${s.lead}</p>
    ${s.problem.map((p) => `<p>${p}</p>`).join('')}
    <dl class="facts"><div><dt>Investment</dt><dd>${s.from}</dd></div><div><dt>Timeline</dt><dd>${s.timeline}</dd></div></dl>
  </div>
  <div class="intro-art">${photo('night', 'intro-ph')}<div class="offset-box">${icon(s.slug)}<p class="quote">${s.title}.</p></div></div>
</div></section>

<section class="sec dust"><div class="wrap">
  ${head('What’s included', 'THE DELIVERABLES', 'Every engagement includes the following. Your package determines the scope and volume.', 'center')}
  <div class="grid3">${s.included.map(([t, d]) => `<div class="box"><h3>${UP(t)}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>

<section class="sec white"><div class="wrap">
  ${head('The process', 'HOW WE WORK TOGETHER', '', 'center')}
  <ol class="process${s.process.length === 4 ? ' four' : ''}">${s.process.map(([t, w, d], i) => `<li><span class="n">${i + 1}</span><small>${w}</small><h3>${UP(t)}</h3><p>${d}</p></li>`).join('')}</ol>
</div></section>

<section class="sec" id="packages"><div class="wrap">
  ${head('Investment', 'PACKAGES', 'All prices in Canadian dollars. Every engagement begins with a consultation and a fixed, written proposal.', 'center')}
  <div class="grid3 pkgs${s.packages.length === 2 ? ' n2' : ''}">${s.packages.map(([n, p, d, list, tag], i) => `
    <div class="pkg${i === 1 && !tag ? ' hi' : ''}">
      <p class="lbl">${tag || ['Essential', 'Most popular', 'Comprehensive'][i]}</p>
      <h3>${UP(n)}</h3><b class="price">${p}</b><p>${d}</p>
      <ul class="dash">${list.map((x) => `<li>${x}</li>`).join('')}</ul>
      <a class="btn ${i === 1 && !tag ? 'light' : 'outline'} wide" href="${r}contact.html?service=${s.slug}">Inquire now</a>
    </div>`).join('')}</div>
</div></section>

<section class="sec white"><div class="wrap faq-wrap">
  ${head('FAQ', 'COMMON QUESTIONS', '')}
  ${faqList(s.faq)}
</div></section>

<section class="sec dust"><div class="wrap">
  ${head('Explore more', 'COMPLEMENTARY SERVICES', '', 'center')}
  <div class="grid3">${RELATED[s.slug].map((k) => SERVICES.find((x) => x.slug === k)).map((x) => `<a class="box link" href="${r}services/${x.slug}.html">${icon(x.slug)}<h3>${UP(x.name)}</h3><p>${x.card}</p><em>${x.from}</em></a>`).join('')}</div>
</div></section>

${ctaBand(r, 'READY TO GET STARTED?', `Book a complimentary consultation to discuss your goals and whether ${s.full.toLowerCase()} is the right next step for your business.`)}`,
});

/* ================= Shop ================= */
const SHOP_FAQ = [
  ['How will I receive my template?', 'Immediately after checkout, you will receive an email containing your files or a link that adds the template directly to your Showit, Squarespace, Wix or Canva account.'],
  ['Do I need design experience?', 'No. Every template includes a step-by-step guide and video walkthroughs covering colours, fonts, imagery and copy.'],
  ['Can I use a template for a client project?', 'Each licence covers one business. Designers building for clients should purchase one licence per client.'],
  ['Can you customize a template for me?', 'Yes. Customization is quoted as a small fixed-scope project. Send us the template and what you would like changed.'],
  ['What is your refund policy?', 'Because templates are digital products delivered instantly, all sales are final. If anything does not work as described, contact us and we will resolve it promptly.'],
];

const shop = () => layout({
  path: 'shop.html', active: 'shop', title: 'Template Shop',
  desc: 'Premium website templates for Showit, Squarespace and Wix, plus Canva social media kits, brand guidelines and client experience templates.',
  schema: [faqSchema(SHOP_FAQ)],
  body: (r) => `
${splitHero({ tone: 'dust', crumb: crumbs(r, [['Home', 'index.html'], ['Shop', '']]), lbl: 'The shop', title: 'PREMIUM TEMPLATES, DESIGNED IN-STUDIO', text: 'Website templates, social media kits and client experience suites built on our proven strategic framework. Professional results, without the custom price.', btns: `<a class="btn outline-light" href="#templates">Shop templates</a>`, side: 'SHOWIT  /  SQUARESPACE  /  WIX  /  CANVA' })}

<section class="sec" id="templates"><div class="wrap">
  <div class="toggles center" role="group" aria-label="Filter templates">
    <button class="on" data-filter="all" aria-pressed="true">All</button>
    <button data-filter="website" aria-pressed="false">Website Templates</button>
    <button data-filter="social" aria-pressed="false">Social Media</button>
    <button data-filter="brand" aria-pressed="false">Brand & Client</button>
  </div>
  <div class="grid3" data-grid>${PRODUCTS.map((p) => productCard(r, p)).join('')}</div>
</div></section>

<section class="sec dust"><div class="wrap">
  ${head('Included with every template', 'EVERYTHING YOU NEED TO LAUNCH', '', 'center')}
  <div class="grid4">${[['STEP-BY-STEP GUIDE', 'Detailed written instructions and video walkthroughs for every customization.'], ['MOBILE-OPTIMIZED', 'Every layout refined for phones and tablets, not just desktop.'], ['SEO-READY STRUCTURE', 'Proper heading hierarchy and fields for page titles and meta descriptions.'], ['LIFETIME UPDATES', 'Every improvement we make to your template is yours at no extra cost.']].map(([t, d]) => `<div class="box"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>

<section class="sec white"><div class="wrap faq-wrap">${head('FAQ', 'SHOP QUESTIONS', '')}${faqList(SHOP_FAQ)}</div></section>

${ctaBand(r, 'PREFER A CUSTOM FINISH?', 'Our team can tailor any template to your brand, content and imagery as a small fixed-scope project. Book a consultation for a quote.')}`,
});

/* ================= Product ================= */
const product = (p) => {
  const related = PRODUCTS.filter((x) => x.sku !== p.sku && x.tag === p.tag).concat(PRODUCTS.filter((x) => x.tag !== p.tag)).slice(0, 3);
  const web = p.tag === 'website';
  return layout({
    path: `shop/${p.sku}.html`, active: 'shop', title: `${p.name} ${p.platform} ${p.type}`,
    desc: `${p.name} is a premium ${p.platform} ${p.type.toLowerCase()} for ${p.who.toLowerCase()}. ${p.blurb}`,
    schema: [{ '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.blurb, offers: { '@type': 'Offer', price: p.price, priceCurrency: 'CAD' } }],
    body: (r) => `
<section class="pd"><div class="wrap">
  ${crumbs(r, [['Home', 'index.html'], ['Shop', 'shop.html'], [p.name, '']])}
  <div class="pd-in">
    <div class="pd-gal">
      <div class="pd-main">${preview(p)}</div>
      <div class="pd-sub"><div class="pd-tile">${preview(p, 'alt')}</div><div class="pd-tile">${web ? preview(p, 'phone') : preview({ ...p, tag: 'brand', type: 'Setup guide' })}</div></div>
    </div>
    <div class="pd-buy">
      <p class="lbl">${esc(p.platform)} ${esc(p.type)}</p>
      <h1>${esc(UP(p.name))}</h1>
      <p class="lead">${esc(p.blurb)}</p>
      <b class="pd-price">${cad(p.price)} <small>CAD</small></b>
      <button class="btn dark wide" data-add="${p.sku}">Add to cart</button>
      <dl class="pd-dl">
        <div><dt>Ideal for</dt><dd>${esc(p.who)}</dd></div>
        <div><dt>Platform</dt><dd>${esc(p.platform)}</dd></div>
        <div><dt>Licence</dt><dd>Single business, lifetime use</dd></div>
        <div><dt>Delivery</dt><dd>Instant digital download</dd></div>
      </dl>
      <p class="lbl ink">What’s included</p>
      <ul class="dash two">${p.pages.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    </div>
  </div>
</div></section>

<section class="sec white"><div class="wrap">
  ${head('How it works', 'FROM PURCHASE TO LAUNCH', '', 'center')}
  <ol class="process four">${[['Purchase', 'Complete secure checkout. Your template and guide arrive by email within minutes.'], ['Install', `Add ${esc(p.name)} to your ${esc(p.platform)} account in a single click.`], ['Personalize', 'Apply your colours, fonts, imagery and copy using the step-by-step guide.'], ['Launch', web ? 'Connect your domain and go live, often within a single weekend.' : 'Download, share or schedule directly from Canva.']].map(([t, d], k) => `<li><span class="n">${k + 1}</span><h3>${UP(t)}</h3><p>${d}</p></li>`).join('')}</ol>
</div></section>

<section class="sec"><div class="wrap">${head('You may also like', 'COMPLETE THE COLLECTION', '', 'center')}<div class="grid3">${related.map((x) => productCard(r, x)).join('')}</div></div></section>`,
  });
};

/* ================= About ================= */
const about = () => layout({
  path: 'about.html', active: 'about', title: 'About',
  desc: 'M Creative Studio is a brand and digital marketing studio helping service businesses close the gap between the quality of their work and how it is perceived online.',
  body: (r) => `
${splitHero({ tone: 'ocean', script: 'our story', crumb: crumbs(r, [['Home', 'index.html'], ['About', '']]), lbl: 'About the studio', title: 'DESIGN AND MARKETING WITH A CLEAR PURPOSE', text: 'We help service businesses close the gap between the quality of their work and the way it is perceived online.', btns: book(r, 'Work with us') })}

<section class="intro-sec"><div class="wrap intro-in">
  <div class="intro-tx">
    <p class="lbl ink">Our story</p>
    <h2>GREAT WORK DESERVES TO BE SEEN</h2>
    <p class="lead">Too many exceptional businesses lose clients to less qualified competitors. Not because their work is weaker, but because their online presence does not do it justice.</p>
    <p>M Creative Studio was founded to change that. Rather than selling a website, then a separate SEO package, then a social media plan, we begin with how your ideal clients discover, evaluate and choose a business like yours, and we design every touchpoint around that journey.</p>
    <p>We intentionally keep our client roster small. You work directly with the people doing the work, with full visibility into what we are doing and why.</p>
  </div>
  <div class="intro-art">${photo('dust', 'intro-ph')}<div class="offset-box"><p class="lbl">Our mission</p><p class="quote">To make exceptional businesses easier to find, trust and choose.</p></div></div>
</div></section>

<section class="services-sec"><div class="wrap svc-in">
  <div class="svc-pn"><div class="svc-frame"><p class="lbl">Our values</p><h2>WHAT WE STAND FOR</h2><p>The principles behind every project, and the standard you can hold us to.</p></div></div>
  <div class="svc-grid two">${[['STRATEGY BEFORE AESTHETICS', 'Every design decision begins with a business objective. Beautiful work that does not perform is decoration.'], ['ONE VISION, EVERY CHANNEL', 'Your website, search, social and email share one message and work toward one set of goals.'], ['TRANSPARENCY, ALWAYS', 'Clear reporting, honest timelines and straightforward advice, even when it is not what you expected to hear.'], ['YOURS TO KEEP', 'You own your accounts, files and domain. Everything we create belongs to you.']].map(([t, d]) => `<div class="svc">${icon('spark')}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>

<section class="band grey"><div class="wrap band-in">
  <p class="lbl">Who we serve</p>
  <h2>BUILT FOR AMBITIOUS SERVICE BUSINESSES</h2>
  <p>Coaches, consultants, wellness practitioners, creative studios, professional firms and local businesses ready to be positioned as the premium choice in their market.</p>
</div></section>

<section class="sec white"><div class="wrap">
  ${head('The client experience', 'WHAT TO EXPECT', '', 'center')}
  <div class="grid3">${[['A CLEAR PLAN FROM DAY ONE', 'A detailed proposal with scope, timeline and investment before any work begins. No surprises.'], ['A DEDICATED PROJECT HUB', 'One organized space for files, feedback and approvals, so nothing is lost in your inbox.'], ['CONSISTENT COMMUNICATION', 'Weekly progress updates during projects, monthly strategy calls on retainers and replies within one business day.']].map(([t, d]) => `<div class="box"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>

${ctaBand(r, 'LET’S BUILD SOMETHING EXCEPTIONAL', 'Tell us about your business and your goals. We would love to hear what you are working toward.')}`,
});

/* ================= Contact ================= */
const contact = () => layout({
  path: 'contact.html', active: 'contact', title: 'Contact',
  desc: 'Start your project with M Creative Studio. Share your goals and book a complimentary consultation. We respond to every inquiry within two business days.',
  body: (r) => `
<section class="sec ct"><div class="wrap">
  ${crumbs(r, [['Home', 'index.html'], ['Contact', '']])}
  <div class="ct-in">
    <aside class="ct-pn">
      <div class="ct-frame">
        <p class="script">let’s talk</p>
        <h1>START YOUR PROJECT</h1>
        <p>Share a few details about your business and goals. The more we know, the more valuable our first conversation will be.</p>
        <ol class="mini"><li><b>We review your inquiry.</b> Every submission is read personally, with a response within two business days.</li><li><b>Complimentary consultation.</b> A 30-minute video call to discuss your goals and answer your questions.</li><li><b>Your custom proposal.</b> A written plan with scope, timeline and fixed investment, typically within one week.</li></ol>
        <p class="lbl">Prefer email?</p><p><a href="mailto:${SITE.email}">${SITE.email}</a></p>
      </div>
    </aside>
    <form class="ct-form" data-form="enquiry" novalidate>
      <div class="f2">
        <div class="field"><label for="c-name">Full name</label><input id="c-name" name="name" autocomplete="name" required></div>
        <div class="field"><label for="c-email">Email address</label><input id="c-email" name="email" type="email" autocomplete="email" required></div>
        <div class="field"><label for="c-biz">Business name</label><input id="c-biz" name="business" autocomplete="organization"></div>
        <div class="field"><label for="c-site">Current website</label><input id="c-site" name="website" type="text" inputmode="url" placeholder="yourbusiness.com"></div>
      </div>
      <fieldset class="field"><legend>Services of interest</legend>
        <div class="chips">${SERVICES.map((s) => `<label class="chk"><input type="checkbox" name="services" value="${s.slug}"><span>${s.name}</span></label>`).join('')}<label class="chk"><input type="checkbox" name="services" value="unsure"><span>Not sure yet</span></label></div>
      </fieldset>
      <div class="f2">
        <div class="field"><label for="c-budget">Investment range</label><select id="c-budget" name="budget" required><option value="">Select a range</option><option>Under $2,500</option><option>$2,500 to $5,000</option><option>$5,000 to $10,000</option><option>$10,000+</option><option>Monthly retainer: under $1,500</option><option>Monthly retainer: $1,500+</option></select></div>
        <div class="field"><label for="c-when">Preferred start date</label><select id="c-when" name="timeline"><option value="">Select a timeframe</option><option>As soon as possible</option><option>Within 1 to 2 months</option><option>In 3 months or more</option><option>Exploring options</option></select></div>
      </div>
      <div class="field"><label for="c-msg">Tell us about your business and goals</label><textarea id="c-msg" name="message" rows="6" required placeholder="What is working, what isn't, and what would success look like a year from now?"></textarea></div>
      <button class="btn dark" type="submit">Submit inquiry</button>
      <p class="form-msg" role="status"></p>
    </form>
  </div>
</div></section>`,
});

/* ================= Free guide ================= */
const guide = () => layout({
  path: 'free-guide.html', active: 'guide', title: 'The Visibility Audit: Free Checklist',
  desc: 'Download The Visibility Audit, a complimentary 27-point checklist that reveals what is keeping your ideal clients from finding you on Google, in AI search and on social media.',
  body: (r) => `
${splitHero({ tone: 'night', script: 'free resource', crumb: crumbs(r, [['Home', 'index.html'], ['Free guide', '']]), lbl: 'The Visibility Audit', title: 'DISCOVER WHAT’S HOLDING YOUR BRAND BACK', text: 'A complimentary 27-point checklist covering your website, search visibility and social media, with clear guidance on what to fix first.', btns: `<a class="btn outline-light" href="#get">Download the audit</a>` })}

<section class="sec white"><div class="wrap">
  ${head('What’s inside', '27 CHECKS ACROSS THREE AREAS', 'Each checkpoint explains why it matters and exactly how to address it. No technical background required.', 'center')}
  <div class="grid3">${[['YOUR WEBSITE', ['Does a new visitor understand what you offer within five seconds?', 'Does every page lead to one clear next step?', 'Does it load in under three seconds on mobile?']], ['SEARCH & AI', ['Is Google indexing every page that matters?', 'Do AI assistants describe your business accurately?', 'Is your business information consistent across the web?']], ['SOCIAL MEDIA', ['Does your profile communicate who you help and how?', 'Does every post serve a purpose tied to an offer?', 'Can a follower go from post to booking in two taps?']]].map(([t, l]) => `<div class="box"><h3>${t}</h3><ul class="dash">${l.map((x) => `<li>${x}</li>`).join('')}</ul><p class="lbl ink">Plus six additional checks</p></div>`).join('')}</div>
</div></section>
<div id="get">${optIn(r, 'g')}</div>
${ctaBand(r, 'WANT A PROFESSIONAL REVIEW?', 'Our Visibility Audit service applies the same framework in depth, delivered with a recorded walkthrough and a prioritized action plan. $950.')}`,
});

export const PAGES = () => [
  { path: 'index.html', html: home() },
  { path: 'services.html', html: services() },
  ...SERVICES.map((s, k) => ({ path: `services/${s.slug}.html`, html: servicePage(s, k) })),
  { path: 'shop.html', html: shop() },
  ...PRODUCTS.map((p) => ({ path: `shop/${p.sku}.html`, html: product(p) })),
  { path: 'about.html', html: about() },
  { path: 'contact.html', html: contact() },
  { path: 'free-guide.html', html: guide() },
];
