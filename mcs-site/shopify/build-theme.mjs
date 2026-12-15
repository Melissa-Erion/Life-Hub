// Builds the M Creative Studio theme files for Shopify Dawn into shopify/theme/.
// Run: node shopify/build-theme.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, copyFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SERVICES } from '../src/data.js';
import { SECTIONS as BASE } from './sections.mjs';
import { BLOG_SECTIONS } from './blog-sections.mjs';
const SECTIONS = { ...BASE, ...BLOG_SECTIONS };

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, 'theme');
rmSync(out, { recursive: true, force: true });
for (const d of ['sections', 'snippets', 'assets', 'templates', 'config']) mkdirSync(join(out, d), { recursive: true });

/* ---------- Sections and snippets ---------- */
for (const [name, { liquid, schema }] of Object.entries(SECTIONS)) {
  writeFileSync(join(out, 'sections', name + '.liquid'), `${liquid}\n\n{% schema %}\n${JSON.stringify(schema, null, 2)}\n{% endschema %}\n`);
}
for (const f of readdirSync(join(here, 'src/snippets'))) copyFileSync(join(here, 'src/snippets', f), join(out, 'snippets', f));

/* ---------- CSS: the site stylesheet, adapted to sit on top of Dawn ---------- */
// Dawn sets the root font size to 10px, so rem values become px. Class names Dawn also uses are renamed.
const RENAME = { field: 'mf', light: 'lite', link: 'lnk', price: 'prc', logo: 'mlogo', box: 'bx', note: 'nt', skip: 'mskip' };
let css = readFileSync(join(here, '../site/assets/site.css'), 'utf8');
css = css.replace(/(-?\d*\.?\d+)rem\b/g, (_, n) => `${+(parseFloat(n) * 16).toFixed(2)}px`);
for (const [a, b] of Object.entries(RENAME)) css = css.replace(new RegExp(`\\.${a}(?![\\w-])`, 'g'), '.' + b);
css += readFileSync(join(here, 'src/dawn.css'), 'utf8');
writeFileSync(join(out, 'assets/mcs.css'), css);
copyFileSync(join(here, 'src/mcs.js'), join(out, 'assets/mcs.js'));
copyFileSync(join(here, '../site/assets/leaf.svg'), join(out, 'assets/leaf.svg'));

/* ---------- Template helpers ---------- */
const lines = (a) => a.join('\n');
const HANDLE = {
  'shopify-development': 'shopify-store-design-development',
  catalogue: 'ecommerce-catalog-development-product-data-systems',
  'seo-geo': 'seo-geo-search-visibility',
  'store-management': 'shopify-store-management',
  content: 'social-media-management',
  'local-seo': 'local-seo-website-care',
};
const P = (h) => `/pages/${HANDLE[h] || h}`;
const CHECKLIST = '/pages/free-shopify-store-audit-checklist';
let n = 0;
const sec = (type, settings, blocks = []) => {
  const b = {}; const order = [];
  blocks.forEach(([bt, bs]) => { const id = `${bt}_${++n}`; b[id] = { type: bt, settings: bs }; order.push(id); });
  return { type, settings, ...(blocks.length ? { blocks: b, block_order: order } : {}) };
};
const tpl = (file, list) => {
  const sections = {}; const order = [];
  list.forEach((s, i) => { const id = `${s.type.replace('mcs-', '')}_${i + 1}`; sections[id] = s; order.push(id); });
  writeFileSync(join(out, 'templates', file), JSON.stringify({ sections, order }, null, 2));
};
const cta = (heading = 'READY TO GET STARTED?', text = 'Tell us about your store and what you need completed. We respond to every inquiry within two business days.', label = 'Let’s begin') =>
  sec('mcs-band', { label, heading, text, btn_label: 'Book a consultation', btn_link: P('contact') });
const OWN = { darkoffice: 'Dark-Office-Ideas-for-a-Stylish-Moody-Workspace.jpg', office: 'office.jpg', luxe: 'elegant-and-luxurious-home-office-photo-modern-design-in-black-gold-brown-gray-beige-with-green-plants-2-ai-art-568.webp', laptop: 'IMG_5719.jpg', door: 'a-plain-blue-wooden-door.jpg', desk: 'social_media.png', keys: 'businessphoto.png' };
const IMG = (n) => OWN[n] ? `shopify://shop_images/${OWN[n]}` : `shopify://shop_images/mcs-stock-${n}.jpg`;
const PH = { 'shopify-development': ['darkoffice', 'desk'], catalogue: ['office', 'keys'], 'seo-geo': ['luxe', 'laptop'], 'store-management': ['desk', 'darkoffice'], content: ['keys', 'door'], 'local-seo': ['office', 'luxe'] };
const hero = (o) => sec('mcs-hero', { script: '', btn1_label: 'Book a consultation', btn1_link: P('contact'), btn2_label: '', btn2_link: '', tone: 'dust', side: 'SHOPIFY  /  CATALOGUE  /  SEARCH  /  CARE', show_crumbs: true, crumb_parent: '', crumb_parent_link: '', crumb_current: '', ...o });
const WAYS = [
  ['col', { label: 'One-time', title: 'PROJECTS', text: 'A defined scope, a written proposal and a clear launch date. For Shopify builds, migrations and catalogue work.', price: 'From $1,500' }],
  ['col', { label: 'Ongoing', title: 'MONTHLY PLANS', text: 'Retained work with set hours or deliverables and monthly reporting. For SEO, store management, content and local SEO.', price: 'From $450 / month' }],
  ['col', { label: 'Combined', title: 'ONE SCOPE', text: 'Where the work overlaps, such as a new build with catalogue structure, services are planned and quoted together.', price: 'One proposal' }],
];
const cards = SERVICES.map((s) => ['card', { icon: s.slug, title: s.name.toUpperCase(), text: s.card, price: s.from, link: P(s.slug) }]);
const RELATED = {
  'shopify-development': ['catalogue', 'seo-geo', 'store-management'],
  catalogue: ['shopify-development', 'seo-geo', 'store-management'],
  'seo-geo': ['catalogue', 'content', 'local-seo'],
  'store-management': ['shopify-development', 'catalogue', 'content'],
  content: ['seo-geo', 'store-management', 'local-seo'],
  'local-seo': ['seo-geo', 'content', 'shopify-development'],
};

/* ---------- Home ---------- */
tpl('index.json', [
  hero({ image: IMG('darkoffice'), script: 'welcome', label: 'Shopify & ecommerce studio', heading: 'SHOPIFY STORES BUILT FOR COMPLEX CATALOGUES', text: 'Store design, product data and search visibility for equipment suppliers, manufacturers and specialist product businesses across Canada.', btn2_label: 'Explore services', btn2_link: P('services'), show_crumbs: false }),
  sec('mcs-intro', { image: IMG('laptop'), script: 'hello there', label: '', heading: 'YOUR PRODUCTS ARE TECHNICAL. YOUR STORE SHOULD MAKE THEM EASY TO BUY.', lead: 'M Creative Studio designs, builds and manages Shopify stores for businesses with detailed products, large catalogues and considered B2B sales cycles.', body: '<p>Specifications, compatibility, documentation, dealer enquiries and thousands of product records all have to work together. We plan the storefront, the catalogue and the search structure as one system, so every change supports the rest of the store.</p>', btn_label: 'Our story', btn_link: P('about'), tone: 'ocean', box_icon: 'none', box_label: 'Our philosophy', box_quote: 'Structure first. Design follows. Every change is checked.' }),
  sec('mcs-band', { label: 'Our approach', heading: 'ONE TEAM ACROSS THE WHOLE STORE', text: 'Most stores are pieced together by separate developers, data contractors and marketers, and it shows: filters that do not match the catalogue, pages that compete in search, and no one accountable for the whole. We work across the storefront, product data, search and day-to-day operation, with the wider store in mind.', btn_label: 'How we work', btn_link: P('services') }),
  sec('mcs-thought', { image: IMG('office'), heading: 'IF YOU’VE EVER THOUGHT…', items: lines(['Our catalogue has outgrown our store.', 'Customers can’t find the right part, even when we stock it.', 'Every supplier file arrives in a different format.', 'Competitors with smaller ranges rank above us on Google.']), note: 'You’re in the right place. These are exactly the problems we solve.', tone: 'dust' }),
  sec('mcs-services', { label: 'Services', heading: 'WHAT WE DO', text: 'Six specialist services for building, structuring, managing and promoting Shopify stores. Each stands on its own, and they work even better together.', btn_label: 'View all services', btn_link: P('services'), columns: '3' }, cards),
  sec('mcs-process', { label: 'Our process', heading: 'A CLEAR PATH FROM BRIEF TO LAUNCH', intro: 'Every engagement follows the same framework, so you always know what is happening, what comes next and what we need from you.', bg: 'white' }, [
    ['step', { when: '', title: 'SCOPE', text: 'We confirm your catalogue, requirements and goals, then send a written proposal with a fixed scope.' }],
    ['step', { when: '', title: 'STRUCTURE', text: 'Architecture, product data rules and page plans are agreed before anything is built.' }],
    ['step', { when: '', title: 'BUILD', text: 'The store, catalogue or search work is implemented, with review points along the way.' }],
    ['step', { when: '', title: 'CHECK & LAUNCH', text: 'Every change is tested on desktop and mobile before it goes live.' }],
    ['step', { when: '', title: 'ONGOING CARE', text: 'Monthly plans keep products, pages and search work moving after launch.' }],
  ]),
  sec('mcs-optin', { pill: 'Free resource', heading: 'THE SHOPIFY CATALOGUE CHECKLIST', intro: 'A practical checklist for Shopify stores with large, technical or B2B catalogues. Work through it before a redesign, a migration or a push on Google Shopping.', checks: lines(['8 sections, from product data to B2B readiness', 'Free, 6 pages, printable', 'No sign-up needed']), btn_label: 'Get the checklist', btn_link: CHECKLIST, tag: 'newsletter', success: '', anchor: 'checklist' }),
  sec('mcs-columns', {}, WAYS),
  sec('mcs-faq', { label: 'FAQ', heading: 'FREQUENTLY ASKED QUESTIONS', intro: '', bg: 'plain' }, [
    ['qa', { q: 'Do I need to hire you for every service?', a: 'Not at all. Each service stands on its own, and many clients begin with one. When you are ready to expand, the work already done is designed to fit with the rest.' }],
    ['qa', { q: 'What types of businesses do you work with?', a: 'Product businesses on Shopify, especially equipment distributors, specialist manufacturers, technical suppliers and B2B sellers with large or detailed catalogues. Local SEO & Website Care is also available for clinics, studios and service providers.' }],
    ['qa', { q: 'What is the typical investment?', a: 'Projects begin at $1,500 and monthly plans at $450 per month. Starting prices are listed on every service page, and you receive a written proposal before any work begins.' }],
    ['qa', { q: 'Can you work on an existing store?', a: 'Yes. Much of our work is on established Shopify stores: restructuring catalogues, improving search visibility and handling day-to-day updates.' }],
    ['qa', { q: 'Where are you based?', a: 'M Creative Studio is based in Edmonton, Alberta, and works remotely with clients across Canada and North America.' }],
  ]),
  cta(),
]);

/* ---------- Services overview ---------- */
const tones = ['dust', 'ocean', 'night', 'dust', 'ocean', 'night'];
tpl('page.services.json', [
  hero({ image: IMG('luxe'), tone: 'ocean', label: 'Services', heading: 'BUILD, STRUCTURE, MANAGE AND GROW YOUR STORE', text: 'Six specialist services for product businesses on Shopify, from the first build to the everyday running of the store. Engage one, or combine them where the work overlaps.' }),
  sec('mcs-features', { show_toggles: true }, SERVICES.map((s, k) => ['feature', { image: IMG(PH[s.slug][0]), short: s.name, anchor: s.slug, icon: s.slug, price: s.from, title: s.full.toUpperCase(), tagline: s.sub, text: s.lead, items: lines(s.included.slice(0, 4).map(([x]) => x)), link: P(s.slug), tone: tones[k] }])),
  sec('mcs-columns', {}, WAYS),
  cta('NOT SURE WHERE TO BEGIN?', 'Book a complimentary consultation. We will review your store and recommend the right starting point for your goals and budget.'),
]);

/* ---------- One page per service ---------- */
SERVICES.forEach((s, k) => {
  tpl(`page.${s.slug}.json`, [
    hero({ image: IMG(PH[s.slug][0]), tone: k % 2 ? 'ocean' : 'dust', label: s.full, heading: s.title.toUpperCase(), text: s.sub, btn1_link: `${P('contact')}?service=${s.slug}`, btn2_label: 'View packages', btn2_link: '#packages', crumb_parent: 'Services', crumb_parent_link: P('services'), crumb_current: s.name }),
    sec('mcs-intro', { image: IMG(PH[s.slug][1]), script: '', label: 'Our approach', heading: s.approach.toUpperCase(), lead: s.lead, body: s.problem.map((p) => `<p>${p}</p>`).join(''), btn_label: '', btn_link: '', tone: 'night', box_icon: s.slug, box_label: '', box_quote: s.title + '.' }, [
      ['fact', { term: 'Investment', value: s.from }], ['fact', { term: 'Timeline', value: s.timeline }],
    ]),
    sec('mcs-boxes', { label: 'What’s included', heading: 'THE DELIVERABLES', intro: 'Every engagement includes the following. Your package determines the scope and volume.', bg: 'dust', columns: '3' }, s.included.map(([title, text]) => ['box', { icon: 'none', title: title.toUpperCase(), text, items: '', note: '', link: '' }])),
    sec('mcs-process', { label: 'The process', heading: 'HOW WE WORK TOGETHER', intro: '', bg: 'white' }, s.process.map(([title, when, text]) => ['step', { when, title: title.toUpperCase(), text }])),
    sec('mcs-packages', { label: 'Investment', heading: 'PACKAGES', intro: 'All prices in Canadian dollars. Every engagement begins with a consultation and a written proposal.', bg: 'plain', btn_label: 'Inquire now', link: `${P('contact')}?service=${s.slug}` },
      s.packages.map(([name, price, text, list, tag], i) => ['pkg', { tag: tag || ['Essential', 'Most popular', 'Comprehensive'][i], name: name.toUpperCase(), price, text, items: lines(list), highlight: !tag && i === 1, link: '' }])),
    sec('mcs-faq', { label: 'FAQ', heading: 'COMMON QUESTIONS', intro: '', bg: 'white' }, s.faq.map(([q, a]) => ['qa', { q, a }])),
    sec('mcs-boxes', { label: 'Explore more', heading: 'COMPLEMENTARY SERVICES', intro: '', bg: 'dust', columns: '3' }, RELATED[s.slug].map((slug) => {
      const x = SERVICES.find((y) => y.slug === slug);
      return ['box', { icon: x.slug, title: x.name.toUpperCase(), text: x.card, items: '', note: x.from, link: P(x.slug) }];
    })),
    cta('READY TO GET STARTED?', `Book a complimentary consultation to discuss your goals and whether ${s.full} is the right next step for your store.`),
  ]);
});

/* ---------- About ---------- */
tpl('page.about.json', [
  hero({ image: IMG('office'), tone: 'ocean', script: 'our story', label: 'About the studio', heading: 'SHOPIFY DEVELOPMENT WITH A CLEAR PURPOSE', text: 'We help product businesses build stores that make complex catalogues easy to browse, search and buy from.', btn1_label: 'Work with us' }),
  sec('mcs-intro', { image: IMG('door'), script: '', label: 'Our story', heading: 'GREAT PRODUCTS DESERVE A STORE THAT WORKS', lead: 'Too many specialist suppliers lose sales, not because their products are weaker, but because customers cannot find, compare or trust them online.', body: '<p>M Creative Studio was founded to change that. We work across the storefront, the catalogue, search structure and day-to-day Shopify operation, so every change is planned with the whole store in mind.</p><p>A full-stack development background in Shopify Liquid, HTML, CSS and JavaScript means custom sections, specification tables and product logic are built directly, without relying on apps for what the theme should do.</p>', btn_label: '', btn_link: '', tone: 'dust', box_icon: 'none', box_label: 'Our mission', box_quote: 'To make technical products easier to find, compare and buy.' }),
  sec('mcs-services', { label: 'Our values', heading: 'WHAT WE STAND FOR', text: 'The principles behind every project, and the standard you can hold us to.', btn_label: '', btn_link: '', columns: '2' }, [
    ['card', { icon: 'spark', title: 'STRUCTURE BEFORE AESTHETICS', text: 'Every design decision begins with how customers search, compare and buy. Beautiful work that does not perform is decoration.', price: '', link: '' }],
    ['card', { icon: 'spark', title: 'BUILT, NOT BOLTED ON', text: 'Custom development where it improves the store, instead of another app for something the theme should handle.', price: '', link: '' }],
    ['card', { icon: 'spark', title: 'TRANSPARENCY, ALWAYS', text: 'Clear reporting, honest timelines and straightforward advice, even when it is not what you expected to hear.', price: '', link: '' }],
    ['card', { icon: 'spark', title: 'YOURS TO KEEP', text: 'You own your store, accounts, files and domain. Everything we create belongs to you.', price: '', link: '' }],
  ]),
  sec('mcs-band', { label: 'Who we serve', heading: 'BUILT FOR SPECIALIST PRODUCT BUSINESSES', text: 'Equipment distributors, specialist manufacturers, technical and industrial suppliers, and B2B sellers with large or detailed catalogues. Local service businesses are supported through our Local SEO & Website Care plan.', btn_label: '', btn_link: '' }),
  sec('mcs-boxes', { label: 'The client experience', heading: 'WHAT TO EXPECT', intro: '', bg: 'white', columns: '3' }, [
    ['box', { icon: 'none', title: 'A CLEAR PLAN FROM DAY ONE', text: 'A written proposal with scope, timeline and investment before any work begins. No surprises.', items: '', note: '', link: '' }],
    ['box', { icon: 'none', title: 'EVERY CHANGE CHECKED', text: 'Updates are tested on desktop and mobile before they go live, and checked again afterwards.', items: '', note: '', link: '' }],
    ['box', { icon: 'none', title: 'CONSISTENT COMMUNICATION', text: 'Progress updates during projects, monthly reporting on ongoing plans and replies within one business day.', items: '', note: '', link: '' }],
  ]),
  cta('LET’S BUILD SOMETHING EXCEPTIONAL', 'Tell us about your store and your goals. We would love to hear what you are working toward.'),
]);

/* ---------- Contact ---------- */
tpl('page.contact.json', [
  sec('mcs-contact', { script: 'let’s talk', heading: 'START YOUR PROJECT', text: 'Share a few details about your store and goals. The more we know, the more useful our first conversation will be.', email: 'hello@mcreativestudio.ca', services: lines([...SERVICES.map((s) => s.name), 'Not sure yet']), placeholder: 'Your platform, catalogue size, what is working, what is not, and what you need completed.', success: 'Thank you. Your inquiry has been received and we will be in touch within two business days.' }, [
    ['step', { title: 'We review your inquiry.', text: 'Every submission is read personally, with a response within two business days.' }],
    ['step', { title: 'Complimentary consultation.', text: 'A 30-minute video call to discuss your store, goals and questions.' }],
    ['step', { title: 'Your written proposal.', text: 'A clear scope, timeline and investment, typically within one week.' }],
  ]),
]);

/* ---------- Portfolio (projects carried over from the previous theme) ---------- */
const PROJECTS = [
  ['Flash Wildfire Services', 'flash-wildfire-services', 'Wildland fire equipment · Full Shopify build & management', '<p>Designed and developed end to end, including site architecture, all product imagery and the full catalogue build. Ongoing store management and optimization.</p>', ['3,000+ products managed, 1,700+ on Shopify, kept in sync with SOS Inventory', 'Store available in English, French and Spanish', 'Technical and on-page SEO, including schema and internal linking', 'Google Ads and Google Shopping campaigns', 'Email campaigns and social media content'], 'Shopify, Store management, SEO, Paid ads, Email', 'View live site', 'https://www.flashwildfireservices.ca/', 'flash'],
  ['Wildfire Learning Centre', 'learning-centre', 'Educational platform · Custom build', '<p>A custom learning platform built for Flash Wildfire Services that helps Canadian homeowners understand wildfire risk, protect their homes and prepare to evacuate, with source-cited guidance that links into the equipment catalogue.</p>', ['Organized as a step-by-step preparedness journey', 'Interactive tools and printable resources', 'Canadian research and government guidance cited throughout'], 'Custom development, Content strategy, Education', 'View live site', 'https://flashws-learning.netlify.app/index.html', 'learning'],
  ['Enviroquip', 'enviroquip', 'Equipment distributor · Website rebuild', '<p>A full redesign and rebuild of a national equipment distributor’s website, with new product and sales documents, an SEO foundation and lead capture built to support dealer and vendor recruitment.</p>', ['New site architecture, content and conversion paths', 'Rebuilt product, service and sales PDFs', 'SEO strategy with Google Analytics and Search Console tracking', 'Landing pages, lead forms and CRM workflows for trade shows and dealer recruitment', 'Google Business Profile setup and optimization'], 'Shopify, Website build, SEO, Lead capture, Analytics', 'View live site', 'https://www.enviroquip.ca/', 'enviroquip'],
  ['RB Drilling', 'rb-drilling', 'Foundation contractor · Website & local SEO', '<p>A complete website, brand foundation and local search strategy for a family-owned screw pile and post-hole drilling contractor in the Edmonton region, built around a clear path from search result to quote request.</p>', ['Single-page conversion flow with About and Contact pages', 'Seven service lines, each written as its own search entry point', 'Local SEO across Edmonton, St. Albert, Sherwood Park, Leduc and surrounding areas', 'Certifications, equipment and safety sections that build trust', 'Descriptive alt text on every project and equipment image'], 'Website build, Brand foundation, Local SEO, Copywriting', 'View live site', 'https://www.rbdrilling.ca/', 'rbdrilling'],
  ['Black Stone Security Group', 'black-stone-security-group', 'Security & risk management · Brand & website', '<p>A website and search foundation built from the ground up for an Alberta security and risk management firm, designed to earn trust with commercial, industrial and institutional clients.</p>', ['Visual identity system in obsidian, bone white and steel', 'Five purpose-built service pages, each with its own conversion path', 'On-page SEO for every service line', 'Privacy Policy written to Alberta’s PIPA, plus Terms of Service'], 'Brand identity, Website build, SEO, Legal pages', 'View live site', 'https://www.blackstone-ab.ca/', 'blackstone'],
  ['Regimen', 'regimen', 'Fitness & nutrition web app · Product build', '<p>A subscription fitness and nutrition web app, designed, built and launched by the studio. It turns a user’s body metrics, goal and training schedule into calorie and macro targets, meal portions and the weights and reps for their next session.</p>', ['17 screens running on one calculation engine, checked by automated tests', 'Custom Postgres database of 30+ tables, with every account locked to its own data', 'Subscription billing, secure accounts and cloud sync across devices', 'Live food search, barcode lookup and calendar feeds', 'Search-optimized marketing site'], 'Product design, Full-stack development, Payments, SEO', 'View the app', 'https://regimenfit.ca/', 'regimen'],
  ['VALOR Collective', 'valor-collective', 'Protective services · Website & launch', '<p>Strategy, design and launch of the website for an Edmonton protective services brand serving REALTORS® and other professionals, written to feel discreet and concierge-like rather than like conventional security.</p>', ['Nine service lines organized into four clear categories', 'Concierge-style enquiry process', 'Built on Squarespace so the owner can manage it herself', 'Privacy Policy, Terms of Service, domain connection and a written handoff guide'], 'Squarespace, Website build, Brand application, Launch', 'View live site', 'https://www.valorcollective.ca/', 'valor'],
  ['Digital Wedding Invitation & RSVP System', 'wedding-invitation-rsvp', 'Private event · Custom-coded build', '<p>A hand-coded digital invitation and RSVP system for a private wedding. No template, page builder or platform, so every detail was designed for this couple and their guests.</p>', ['Two connected sites: the invitation and the RSVP', 'Responses flow into a spreadsheet with timestamps and a live guest count', 'Designed for phones first', 'Owned outright by the couple, with no platform fees'], 'Custom code, HTML/CSS/JS, Forms & data', '', '', 'wedding'],
];
tpl('page.portfolio.json', [
  hero({ image: IMG('desk'), tone: 'ocean', label: 'Portfolio', heading: 'OUR WORK', text: 'Shopify stores, custom websites and web apps for distributors, contractors, service businesses and product brands. Every project starts with how the business actually sells.', btn1_label: 'Start a project', btn2_label: 'See services', btn2_link: P('services'), crumb_current: 'Portfolio' }),
  sec('mcs-portfolio', { label: 'Selected work', heading: 'RECENT PROJECTS', intro: 'A selection of builds and ongoing client work. Each one links to the live site.', show_index: true },
    PROJECTS.map(([title, anchor, category, summary, built, tags, link_label, link_url, img]) => ['project', { title, anchor, category, summary, built: lines(built), tags, link_label, link_url, image: `shopify://shop_images/mcs-portfolio-${img}.jpg` }])),
  cta('DISCUSS A PROJECT', 'Tell us about your products, your current site and what you need it to do.', 'Get in touch'),
]);

/* ---------- Quote-Ready guide: page text plus the Shopify Forms signup ---------- */
tpl('page.quote-ready.json', [
  sec('mcs-page', {}),
  { type: 'apps', settings: { include_margins: true }, blocks: { forms_inline: { type: 'shopify://apps/forms/blocks/inline/8744a304-fcb1-4347-b211-bb6b4759a76a', settings: { form_id: '1242473', text_color: '#22282C', button_background_color: '#22282C', button_label_color: '#FFFFFF', links_color: '#46494D', errors_color: '#B3261E', text_alignment: 'center', form_alignment: 'center', padding_top: 0, padding_bottom: 48, padding_right: 0, padding_left: 0 } } }, block_order: ['forms_inline'] },
]);

/* ---------- Default page (any page without its own template) ---------- */
tpl('page.json', [sec('mcs-page', {})]);

/* ---------- Blog ---------- */
tpl('blog.json', [sec('mcs-blog', {}), cta('NEED A HAND WITH YOUR STORE?', 'If an article describes a problem you are facing, tell us about it. We respond to every inquiry within two business days.')]);
tpl('article.json', [sec('mcs-article', {}), cta('WANT THIS DONE FOR YOUR STORE?', 'Tell us about your store and what you need completed. We respond to every inquiry within two business days.')]);

/* ---------- Shop pages: Dawn sections with studio settings ---------- */
const grid = { columns_mobile: '1', image_ratio: 'square', image_shape: 'default', show_secondary_image: false, show_vendor: false, show_rating: false, padding_top: 24, padding_bottom: 72 };
tpl('collection.json', [
  sec('main-collection-banner', { show_collection_description: true, show_collection_image: false, color_scheme: 'scheme-1' }),
  sec('main-collection-product-grid', { ...grid, products_per_page: 12, columns_desktop: 3, color_scheme: 'scheme-1', quick_add: 'none', enable_filtering: true, filter_type: 'horizontal', enable_sorting: true }),
  cta('NEED SOMETHING CUSTOM?', 'If a template or package is close but not quite right, tell us what you need. We respond to every inquiry within two business days.'),
]);
tpl('search.json', [sec('main-search', { ...grid, columns_desktop: 3, enable_filtering: true, filter_type: 'horizontal', enable_sorting: true, article_show_date: true, article_show_author: false })]);
tpl('product.json', [
  { type: 'main-product', settings: { enable_sticky_info: true, color_scheme: 'scheme-1', media_size: 'large', constrain_to_viewport: true, media_fit: 'contain', gallery_layout: 'stacked', mobile_thumbnails: 'hide', media_position: 'left', image_zoom: 'lightbox', hide_variants: true, enable_video_looping: false, padding_top: 56, padding_bottom: 56 },
    blocks: { title: { type: 'title', settings: {} }, price: { type: 'price', settings: {} }, variant_picker: { type: 'variant_picker', settings: { picker_type: 'button', swatch_shape: 'circle' } }, quantity_selector: { type: 'quantity_selector', settings: {} }, buy_buttons: { type: 'buy_buttons', settings: { show_dynamic_checkout: false, show_gift_card_recipient: true } }, description: { type: 'description', settings: {} } },
    block_order: ['title', 'price', 'variant_picker', 'quantity_selector', 'buy_buttons', 'description'] },
  sec('related-products', { ...grid, heading: 'You may also like', heading_size: 'h2', products_to_show: 3, columns_desktop: 3, color_scheme: 'scheme-1', padding_top: 72 }),
  cta('QUESTIONS BEFORE YOU BUY?', 'Tell us about your store and we will help you choose. We respond to every inquiry within two business days.'),
]);
tpl('404.json', [sec('mcs-band', { label: 'Page not found', heading: 'THIS PAGE HAS MOVED', text: 'The page you were looking for is no longer here. Start from the home page or browse our services.', btn_label: 'Back to home', btn_link: '/' })]);

/* ---------- Theme settings: brand colours and fonts for every Dawn page (cart, products, search) ---------- */
const scheme = (background, text, button, button_label, secondary_button_label) => ({ settings: { background, background_gradient: '', text, button, button_label, secondary_button_label, shadow: '#22282C' } });
const base = JSON.parse(readFileSync(join(here, 'src/settings_base.json'), 'utf8'));
base.current = {
  ...base.presets.Dawn,
  favicon: 'shopify://shop_images/favicon-512.png',
  type_header_font: 'montserrat_n4', type_body_font: 'raleway_n4', page_width: 1400,
  variant_pills_radius: 0, badge_corner_radius: 0, spacing_grid_horizontal: 28, spacing_grid_vertical: 32, buttons_radius: 0, inputs_radius: 0,
  social_facebook_link: 'https://www.facebook.com/profile.php?id=61574715098345',
  social_instagram_link: 'https://www.instagram.com/mcreative.studio_/',
  social_tiktok_link: 'https://www.tiktok.com/@mcreative.studio?is_from_webapp=1&sender_device=pc',
  social_pinterest_link: 'https://ca.pinterest.com/MCDigitalAgency/',
  color_schemes: {
    'scheme-1': scheme('#EDF0F2', '#22282C', '#22282C', '#FFFFFF', '#22282C'),
    'scheme-2': scheme('#FFFFFF', '#22282C', '#22282C', '#FFFFFF', '#22282C'),
    'scheme-3': scheme('#22282C', '#FFFFFF', '#BCCFDD', '#22282C', '#FFFFFF'),
    'scheme-4': scheme('#46494D', '#FFFFFF', '#BCCFDD', '#22282C', '#FFFFFF'),
    'scheme-5': scheme('#E0E6EA', '#22282C', '#22282C', '#FFFFFF', '#22282C'),
  },
  blog_card_color_scheme: 'scheme-2', card_color_scheme: 'scheme-2', collection_card_color_scheme: 'scheme-2',
};
writeFileSync(join(out, 'config/settings_data.json'), JSON.stringify(base, null, 2));

console.log('Theme files:', ['sections', 'snippets', 'assets', 'templates', 'config'].map((d) => `${d} ${readdirSync(join(out, d)).length}`).join(', '));
