import { SITE, SERVICES, PRODUCTS } from './data.js';
import { layout, esc, cad, photo, icon, preview, head, ctaBand, optIn, faqList, faqSchema, productCard } from './kit.js';

const crumbs = (r, items) => `<nav class="crumbs" aria-label="Breadcrumb">${items.map(([t, h], k) => (h ? `<a href="${r}${h}">${t}</a>` : `<span aria-current="page">${t}</span>`) + (k < items.length - 1 ? '<i aria-hidden="true">/</i>' : '')).join('')}</nav>`;
const UP = (s) => s.toUpperCase();

/* Split hero: photo on one side, charcoal panel on the other (as on the board). */
const splitHero = ({ r, crumb, lbl, title, text, btns, tone = 'dust', side = 'SERVICE BUSINESSES  /  WEB  /  SEARCH  /  SOCIAL', script = '' }) => `
<section class="hero"><div class="hero-in">
  ${photo(tone, 'hero-ph')}
  <div class="hero-pn">
    <div class="hero-box">
      ${crumb || ''}
      ${script ? `<p class="script">${script}</p>` : ''}
      <p class="lbl">${lbl}</p>
      <h1>${title}</h1>
      <p class="sub">${text}</p>
      <div class="btns">${btns}</div>
    </div>
  </div>
  <p class="vert" aria-hidden="true">${side}</p>
</div></section>`;

/* ================= Home ================= */
const HOME_FAQ = [
  ['Do I have to hire you for everything?', 'No. Every service works on its own, and most clients start with one. When you are ready to add more, it is already planned to fit.'],
  ['Who do you work with?', 'Service businesses and founders: coaches, consultants, wellness practices, creative studios, professional firms and local businesses.'],
  ['How much does it cost?', 'Projects start at $1,850 and monthly plans at $850. Every service page lists starting prices, and you get a fixed quote before work begins.'],
  ['How soon can we start?', 'We take on a small number of new clients each month. We confirm your start date on our first call.'],
];

const home = () => layout({
  path: 'index.html',
  title: 'Arden Studio | Web design, SEO and social media for service businesses',
  desc: 'Arden Studio designs websites, builds search and AI visibility, and runs social media and content for service businesses, all from one plan.',
  schema: [faqSchema(HOME_FAQ)],
  body: (r) => `
${splitHero({ r, script: 'welcome', lbl: 'Design and marketing studio', title: 'WEBSITES, SEARCH &amp; SOCIAL, BUILT AS ONE', text: 'We design the site, get it found on Google and in AI answers, and keep your content moving every week.', btns: `<a class="btn outline-light" href="${r}contact.html">Start a project</a><a class="link-light" href="${r}services.html">View services</a>` })}

<section class="intro-sec"><div class="wrap intro-in">
  <div class="intro-tx">
    <p class="script dark-ink">hello there</p>
    <h2>A STUDIO FOR BUSINESSES READY TO LOOK THE PART</h2>
    <p>Most small businesses hire a web designer, an SEO specialist and a social media manager, then spend their evenings translating between them.</p>
    <p>We do all of it from one strategy, so every page, post and search result points the same way, and one monthly report shows what is working.</p>
    <a class="btn dark" href="${r}about.html">About the studio</a>
  </div>
  <div class="intro-art">${photo('ocean', 'intro-ph')}<div class="offset-box"><p class="lbl">The approach</p><p class="quote">Strategy first. Then a website, search and social that all say the same thing.</p></div></div>
</div></section>

<section class="band grey"><div class="wrap band-in">
  <p class="lbl">The difference</p>
  <h2>ONE STUDIO. ONE STRATEGY. EVERY CHANNEL.</h2>
  <p>Your website is where buying decisions happen. Search and social are how people reach it. When one team plans all three, the message stays consistent and someone is responsible for the result.</p>
  <a class="btn outline-light" href="${r}services.html">See how it works</a>
</div></section>

<section class="sec"><div class="wrap thought">
  <div class="thought-box">
    <h2>IF YOU&#39;VE EVER THOUGHT&hellip;</h2>
    <ul class="dash">
      <li>My website looks fine, but it doesn&#39;t bring in enquiries.</li>
      <li>Competitors with weaker work show up above me on Google.</li>
      <li>I post on Instagram, but I can&#39;t tell if it does anything.</li>
      <li>I know what I do, but I struggle to explain it simply.</li>
    </ul>
    <p class="lbl ink">You&#39;re in good company, and it doesn&#39;t have to stay that way.</p>
  </div>
  ${photo('dust', 'thought-ph')}
</div></section>

<section class="services-sec"><div class="wrap svc-in">
  <div class="svc-pn"><div class="svc-frame">
    <p class="lbl">What we do</p>
    <h2>OUR SERVICES</h2>
    <p>Five services that work on their own and work better together. Each starts with your goals and ends with numbers you can see.</p>
    <a class="btn outline-light" href="${r}services.html">All services</a>
  </div></div>
  <div class="svc-grid">
    ${SERVICES.map((s) => `<a class="svc" href="${r}services/${s.slug}.html">${icon(s.slug)}<h3>${UP(s.name)}</h3><p>${s.card}</p><span>${s.from}</span></a>`).join('')}
    <a class="svc dark" href="${r}free-guide.html">${icon('doc')}<h3>FREE GUIDE</h3><p>A 27-point checklist to find out why the right clients are not finding you.</p><span>Get the guide</span></a>
  </div>
</div></section>

<section class="sec white"><div class="wrap">
  ${head('How it works', 'OUR PROCESS', 'The same five stages for every service, so you always know where things stand.', 'center')}
  <ol class="process">${[['Listen', 'A call and short questionnaire about your business, clients and goals.'], ['Plan', 'A written plan with scope, timeline, fixed fee and how we measure success.'], ['Make', 'Design, writing and build, shared with you at set review points.'], ['Launch', 'Final checks, go-live and a walkthrough of everything we made.'], ['Grow', 'Monthly numbers, honest notes and the next improvements.']].map(([t, d], k) => `<li><span class="n">${k + 1}</span><h3>${UP(t)}</h3><p>${d}</p></li>`).join('')}</ol>
</div></section>

<section class="sec"><div class="wrap">
  ${head('The shop', 'TEMPLATES FROM THE STUDIO', 'The same structure as our custom work, ready to make your own in an afternoon.', 'center')}
  <div class="grid3">${[PRODUCTS[0], PRODUCTS[1], PRODUCTS[4]].map((p) => productCard(r, p)).join('')}</div>
  <p class="center-btn"><a class="btn dark" href="${r}shop.html">Visit the shop</a></p>
</div></section>

${optIn(r)}

<section class="cols3 char"><div class="wrap cols3-in">
  ${[['PROJECTS', 'A fixed scope, fee and launch date. For websites, strategy and copywriting.', 'From $1,500'], ['MONTHLY PLANS', 'Ongoing work with a monthly report and call. For SEO, social and content.', 'From $850 a month'], ['INTENSIVES', 'One to five focused days with you. For strategy and a site in a week.', 'From $1,850']].map(([t, d, p]) => `<div class="col"><p class="lbl">Work with us</p><h3>${t}</h3><p>${d}</p><b>${p}</b></div>`).join('')}
</div></section>

<section class="sec"><div class="wrap faq-wrap">
  ${head('Questions', 'GOOD TO KNOW', '')}
  ${faqList(HOME_FAQ)}
</div></section>

${ctaBand(r)}`,
});

/* ================= Services overview ================= */
const services = () => layout({
  path: 'services.html', active: 'services', title: 'Services',
  desc: 'Web design, SEO and GEO, social media management, content creation and brand strategy for service businesses, with starting prices.',
  body: (r) => `
${splitHero({ r, tone: 'ocean', crumb: crumbs(r, [['Home', 'index.html'], ['Services', '']]), lbl: 'Services', title: 'EVERYTHING YOUR BRAND NEEDS TO BE FOUND AND CHOSEN', text: 'Five services, planned together. Choose one, or let us build the whole system.', btns: `<a class="btn outline-light" href="${r}contact.html">Start a project</a>` })}

<section class="sec"><div class="wrap">
  <nav class="toggles center" aria-label="Jump to a service">${SERVICES.map((s) => `<a href="#${s.slug}">${s.name}</a>`).join('')}</nav>
  <div class="feats">
  ${SERVICES.map((s, k) => `
    <article class="feat${k % 2 ? ' flip' : ''}" id="${s.slug}">
      <div class="feat-art">${photo(['dust', 'ocean', 'night', 'dust', 'ocean'][k], 'feat-ph')}<div class="feat-tag">${icon(s.slug)}<span>${UP(s.name)}</span></div></div>
      <div class="feat-box">
        <p class="lbl">${s.from}</p>
        <h2>${UP(s.full)}</h2>
        <p class="tagline">${s.title}</p>
        <p>${s.lead}</p>
        <ul class="dash">${s.included.slice(0, 4).map(([t]) => `<li>${t}</li>`).join('')}</ul>
        <a class="btn dark" href="${r}services/${s.slug}.html">Explore ${s.name.toLowerCase()}</a>
      </div>
    </article>`).join('')}
  </div>
</div></section>

<section class="cols3 char"><div class="wrap cols3-in">
  ${[['PROJECTS', 'A fixed scope, fee and launch date. For websites, strategy and copywriting.', 'From $1,500'], ['MONTHLY PLANS', 'Ongoing work with a monthly report and call. For SEO, social and content.', 'From $850 a month'], ['INTENSIVES', 'One to five focused days with you. For strategy and a site in a week.', 'From $1,850']].map(([t, d, p]) => `<div class="col"><p class="lbl">Work with us</p><h3>${t}</h3><p>${d}</p><b>${p}</b></div>`).join('')}
</div></section>

${ctaBand(r, 'NOT SURE WHERE TO START?', 'Tell us what is not working and where you want to be. We will recommend a starting point, even if it is not with us.')}`,
});

/* ================= Single service ================= */
const servicePage = (s, k) => layout({
  path: `services/${s.slug}.html`, active: 'services', title: s.full,
  desc: `${s.full} by Arden Studio. ${s.card} ${s.from}.`,
  schema: [faqSchema(s.faq), { '@context': 'https://schema.org', '@type': 'Service', name: s.full, description: s.lead, provider: { '@id': SITE.url + '/#studio' } }],
  body: (r) => `
${splitHero({ r, tone: ['dust', 'ocean', 'dust', 'ocean', 'dust'][k], crumb: crumbs(r, [['Home', 'index.html'], ['Services', 'services.html'], [s.name, '']]), lbl: s.full, title: UP(s.title), text: `${s.from}. ${s.timeline}.`, btns: `<a class="btn outline-light" href="${r}contact.html?service=${s.slug}">Enquire now</a><a class="link-light" href="#packages">See packages</a>` })}

<section class="intro-sec"><div class="wrap intro-in">
  <div class="intro-tx">
    <p class="lbl ink">Our approach</p>
    <h2>${UP(s.full)}, DONE PROPERLY</h2>
    <p class="lead">${s.lead}</p>
    ${s.problem.map((p) => `<p>${p}</p>`).join('')}
  </div>
  <div class="intro-art">${photo('night', 'intro-ph')}<div class="offset-box">${icon(s.slug)}<p class="quote">${s.title}</p></div></div>
</div></section>

<section class="sec dust"><div class="wrap">
  ${head('What is included', 'EVERYTHING COVERED', 'Every engagement includes the essentials below. Packages change the volume, not the care.', 'center')}
  <div class="grid4">${s.included.map(([t, d]) => `<div class="box"><h3>${UP(t)}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>

<section class="sec white"><div class="wrap">
  ${head('Step by step', 'THE PROCESS', '', 'center')}
  <ol class="process">${s.process.map(([t, w, d], k) => `<li><span class="n">${k + 1}</span><small>${w}</small><h3>${UP(t)}</h3><p>${d}</p></li>`).join('')}</ol>
</div></section>

<section class="sec" id="packages"><div class="wrap">
  ${head('Investment', 'PACKAGES', 'Starting prices in Canadian dollars. You receive a fixed quote after our first call.', 'center')}
  <div class="grid3 pkgs">${s.packages.map(([n, p, d, list], i) => `
    <div class="pkg${i === 1 ? ' hi' : ''}">
      <p class="lbl">${i === 1 ? 'Most chosen' : 'Package'}</p>
      <h3>${UP(n)}</h3><b class="price">${p}</b><p>${d}</p>
      <ul class="dash">${list.map((x) => `<li>${x}</li>`).join('')}</ul>
      <a class="btn ${i === 1 ? 'light' : 'outline'} wide" href="${r}contact.html?service=${s.slug}">Enquire</a>
    </div>`).join('')}</div>
</div></section>

<section class="sec white"><div class="wrap faq-wrap">
  ${head('Questions', 'GOOD TO KNOW', '')}
  ${faqList(s.faq)}
</div></section>

<section class="sec dust"><div class="wrap">
  ${head('Pairs well with', 'MORE FROM THE STUDIO', '', 'center')}
  <div class="grid4">${SERVICES.filter((x) => x.slug !== s.slug).map((x) => `<a class="box link" href="${r}services/${x.slug}.html">${icon(x.slug)}<h3>${UP(x.name)}</h3><p>${x.card}</p><em>${x.from}</em></a>`).join('')}</div>
</div></section>

${ctaBand(r, `READY TO TALK ${UP(s.name)}?`)}`,
});

/* ================= Shop ================= */
const SHOP_FAQ = [
  ['How do I receive my template?', 'Right after checkout you receive an email with your files or a link that copies the template into your Showit, Squarespace, Wix or Canva account.'],
  ['Do I need design experience?', 'No. Every template includes a written setup guide and short videos for changing colours, fonts, images and text.'],
  ['Can I use a template for a client?', 'Each purchase covers one business. Designers building for clients buy one licence per client.'],
  ['Can you customise it for me?', 'Yes. Site in a week takes any of our website templates and fits it to your brand and content in five days.'],
];

const shop = () => layout({
  path: 'shop.html', active: 'shop', title: 'Template shop',
  desc: 'Website templates for Showit, Squarespace and Wix, plus Canva social media, brand and client templates.',
  schema: [faqSchema(SHOP_FAQ)],
  body: (r) => `
${splitHero({ r, tone: 'dust', crumb: crumbs(r, [['Home', 'index.html'], ['Shop', '']]), lbl: 'The shop', title: 'TEMPLATES MADE IN THE STUDIO', text: 'Websites, social media kits and client documents, built on the same structure as our custom work.', btns: `<a class="btn outline-light" href="#templates">Browse templates</a>`, side: 'SHOWIT  /  SQUARESPACE  /  WIX  /  CANVA' })}

<section class="sec" id="templates"><div class="wrap">
  <div class="toggles center" role="group" aria-label="Filter templates">
    <button class="on" data-filter="all" aria-pressed="true">All</button>
    <button data-filter="website" aria-pressed="false">Websites</button>
    <button data-filter="social" aria-pressed="false">Social media</button>
    <button data-filter="brand" aria-pressed="false">Brand and client</button>
  </div>
  <div class="grid3" data-grid>${PRODUCTS.map((p) => productCard(r, p)).join('')}</div>
</div></section>

<section class="sec dust"><div class="wrap">
  ${head('With every template', 'WHAT YOU GET', '', 'center')}
  <div class="grid4">${[['SETUP GUIDE', 'Written steps and short videos for every change you are likely to make.'], ['MOBILE LAYOUTS', 'Every page and graphic designed for phones as carefully as for desktop.'], ['SEARCH-READY', 'Proper headings and space for page titles and descriptions.'], ['FREE UPDATES', 'Improvements to your template are sent to you at no cost.']].map(([t, d]) => `<div class="box"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>

<section class="sec white"><div class="wrap faq-wrap">${head('Questions', 'SHOP FAQ', '')}${faqList(SHOP_FAQ)}</div></section>

${ctaBand(r, 'WANT IT CUSTOMISED FOR YOU?', 'Site in a week fits any of our website templates to your brand, words and images in five days, for $2,900.')}`,
});

/* ================= Product ================= */
const product = (p) => {
  const related = PRODUCTS.filter((x) => x.sku !== p.sku && x.tag === p.tag).concat(PRODUCTS.filter((x) => x.tag !== p.tag)).slice(0, 3);
  const web = p.tag === 'website';
  return layout({
    path: `shop/${p.sku}.html`, active: 'shop', title: `${p.name}, ${p.platform} ${p.type.toLowerCase()}`,
    desc: `${p.name} is a ${p.platform} ${p.type.toLowerCase()} for ${p.who.toLowerCase()}. ${p.blurb}`,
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
        <div><dt>Made for</dt><dd>${esc(p.who)}</dd></div>
        <div><dt>Platform</dt><dd>${esc(p.platform)}</dd></div>
        <div><dt>Licence</dt><dd>One business, lifetime use</dd></div>
        <div><dt>Delivery</dt><dd>Instant, by email</dd></div>
      </dl>
      <p class="lbl ink">What is included</p>
      <ul class="dash two">${p.pages.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    </div>
  </div>
</div></section>

<section class="sec white"><div class="wrap">
  ${head('How it works', 'FROM PURCHASE TO PUBLISHED', '', 'center')}
  <ol class="process four">${[['Buy', 'Check out securely. Your files arrive by email within minutes.'], ['Copy', `Add ${esc(p.name)} to your ${esc(p.platform)} account with one link.`], ['Customise', 'Follow the guide to add your colours, fonts, photos and words.'], ['Publish', web ? 'Connect your domain and go live.' : 'Download or schedule straight from Canva.']].map(([t, d], k) => `<li><span class="n">${k + 1}</span><h3>${UP(t)}</h3><p>${d}</p></li>`).join('')}</ol>
</div></section>

<section class="sec"><div class="wrap">${head('You may also like', 'MORE TEMPLATES', '', 'center')}<div class="grid3">${related.map((x) => productCard(r, x)).join('')}</div></div></section>`,
  });
};

/* ================= About ================= */
const about = () => layout({
  path: 'about.html', active: 'about', title: 'About the studio',
  desc: 'Arden Studio is a design and marketing studio that plans websites, search and social media together for service businesses.',
  body: (r) => `
${splitHero({ r, tone: 'ocean', script: 'our story', crumb: crumbs(r, [['Home', 'index.html'], ['About', '']]), lbl: 'About', title: 'A SMALL STUDIO, ON PURPOSE', text: 'Joined-up marketing usually reserved for companies with an in-house team: one strategy, carried through the website, search and every post.', btns: `<a class="btn outline-light" href="${r}contact.html">Work with us</a>` })}

<section class="intro-sec"><div class="wrap intro-in">
  <div class="intro-tx">
    <p class="lbl ink">Why we exist</p>
    <h2>GOOD WORK DESERVES TO BE FOUND</h2>
    <p class="lead">Good businesses lose clients to weaker competitors every day, not because their work is worse, but because they are harder to find, understand or book.</p>
    <p>Rather than selling a website, then a separate SEO package, then a social media plan, we look at how a client actually finds you and decides to buy, and design every piece around that path.</p>
    <p>We stay small so you work directly with the people doing the work, and you always know what we are doing and why.</p>
  </div>
  <div class="intro-art">${photo('dust', 'intro-ph')}<div class="offset-box"><p class="lbl">Founded to</p><p class="quote">Make good businesses easier to find, trust and book.</p></div></div>
</div></section>

<section class="services-sec"><div class="wrap svc-in">
  <div class="svc-pn"><div class="svc-frame"><p class="lbl">Principles</p><h2>WHAT WE BELIEVE</h2><p>Four principles that shape every project, and that you can hold us to.</p></div></div>
  <div class="svc-grid two">${[['STRATEGY BEFORE STYLE', 'We decide what a page needs to do before deciding how it looks.'], ['ONE PLAN, EVERY CHANNEL', 'Website, search, social and email share one message and one set of goals.'], ['PLAIN WORDS, REAL NUMBERS', 'Clear reports and honest estimates. If something is not working, we say so.'], ['BUILT FOR YOU TO OWN', 'Your accounts, files and domain. Everything we make is yours to keep.']].map(([t, d]) => `<div class="svc">${icon('spark')}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>

<section class="band grey"><div class="wrap band-in">
  <p class="lbl">Who we work with</p>
  <h2>FOUNDERS WHO ARE GOOD AT WHAT THEY DO</h2>
  <p>Coaches and consultants, therapists and wellness practices, creative studios, professional firms, local service businesses and digital product creators.</p>
</div></section>

<section class="sec white"><div class="wrap">
  ${head('Working together', 'WHAT TO EXPECT', '', 'center')}
  <div class="grid3">${[['CLEAR FROM DAY ONE', 'A written plan with scope, fee and dates before we start. No surprise invoices.'], ['ONE PLACE FOR EVERYTHING', 'A shared project board for files, feedback and approvals.'], ['STEADY COMMUNICATION', 'A weekly update during projects and a monthly call on ongoing plans.']].map(([t, d]) => `<div class="box"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>

${ctaBand(r)}`,
});

/* ================= Contact ================= */
const contact = () => layout({
  path: 'contact.html', active: 'contact', title: 'Contact',
  desc: 'Tell Arden Studio about your business and goals. We reply within two business days.',
  body: (r) => `
<section class="sec ct"><div class="wrap">
  ${crumbs(r, [['Home', 'index.html'], ['Contact', '']])}
  <div class="ct-in">
    <aside class="ct-pn">
      <div class="ct-frame">
        <p class="script">let&#39;s talk</p>
        <h1>START A PROJECT</h1>
        <p>Tell us about your business and what you want to change. The more you share, the more useful our reply.</p>
        <ol class="mini"><li><b>We read it properly.</b> A reply within two business days.</li><li><b>A short call.</b> Thirty minutes on video.</li><li><b>A written plan.</b> Scope, timeline and a fixed fee.</li></ol>
        <p class="lbl">Prefer email</p><p><a href="mailto:${SITE.email}">${SITE.email}</a></p>
      </div>
    </aside>
    <form class="ct-form" data-form="enquiry" novalidate>
      <div class="f2">
        <div class="field"><label for="c-name">Name</label><input id="c-name" name="name" autocomplete="name" required></div>
        <div class="field"><label for="c-email">Email</label><input id="c-email" name="email" type="email" autocomplete="email" required></div>
        <div class="field"><label for="c-biz">Business</label><input id="c-biz" name="business" autocomplete="organization"></div>
        <div class="field"><label for="c-site">Website</label><input id="c-site" name="website" type="text" inputmode="url" placeholder="yourbusiness.com"></div>
      </div>
      <fieldset class="field"><legend>What can we help with?</legend>
        <div class="chips">${SERVICES.map((s) => `<label class="chk"><input type="checkbox" name="services" value="${s.slug}"><span>${s.name}</span></label>`).join('')}<label class="chk"><input type="checkbox" name="services" value="unsure"><span>Not sure yet</span></label></div>
      </fieldset>
      <div class="f2">
        <div class="field"><label for="c-budget">Budget</label><select id="c-budget" name="budget" required><option value="">Choose a range</option><option>Under $2,500</option><option>$2,500 to $5,000</option><option>$5,000 to $10,000</option><option>$10,000 or more</option><option>Monthly: under $1,500</option><option>Monthly: $1,500 or more</option></select></div>
        <div class="field"><label for="c-when">Ideal start</label><select id="c-when" name="timeline"><option value="">Choose a timeframe</option><option>As soon as possible</option><option>In 1 to 2 months</option><option>In 3 months or more</option><option>Just exploring</option></select></div>
      </div>
      <div class="field"><label for="c-msg">What is not working, and what would success look like?</label><textarea id="c-msg" name="message" rows="6" required></textarea></div>
      <button class="btn dark" type="submit">Send enquiry</button>
      <p class="form-msg" role="status"></p>
    </form>
  </div>
</div></section>`,
});

/* ================= Free guide ================= */
const guide = () => layout({
  path: 'free-guide.html', active: 'guide', title: 'Free visibility guide',
  desc: 'A free 27-point checklist to find out why the right clients are not finding your business on Google, in AI search and on social media.',
  body: (r) => `
${splitHero({ r, tone: 'night', script: 'free guide', crumb: crumbs(r, [['Home', 'index.html'], ['Free guide', '']]), lbl: 'The Visibility Audit', title: 'FIND OUT WHY THE RIGHT CLIENTS AREN&#39;T FINDING YOU', text: 'A free 27-point checklist for your website, search and social channels.', btns: `<a class="btn outline-light" href="#get">Get the guide</a>` })}

<section class="sec white"><div class="wrap">
  ${head('Inside the guide', 'THREE AREAS, 27 CHECKS', 'Each check comes with a plain explanation of why it matters and how to fix it.', 'center')}
  <div class="grid3">${[['YOUR WEBSITE', ['Can a new visitor tell what you do in five seconds?', 'Does every page have one clear next step?', 'Does it load in under three seconds on a phone?']], ['SEARCH AND AI', ['Does Google index every page you care about?', 'Do AI assistants describe your business correctly?', 'Are your business details identical everywhere online?']], ['SOCIAL CHANNELS', ['Does your profile say who you help and how?', 'Does each post have a purpose tied to an offer?', 'Can someone go from a post to booking in two taps?']]].map(([t, l]) => `<div class="box"><h3>${t}</h3><ul class="dash">${l.map((x) => `<li>${x}</li>`).join('')}</ul><p class="lbl ink">Plus six more checks</p></div>`).join('')}</div>
</div></section>
<div id="get">${optIn(r, 'g')}</div>
${ctaBand(r, 'RATHER WE RUN IT FOR YOU?', 'Our Visibility audit is the same checklist done in depth, with a recorded walkthrough and a prioritised plan. $950.')}`,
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
