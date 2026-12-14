// Custom Shopify sections for the M Creative Studio theme (built on Dawn).
// Each entry becomes sections/<name>.liquid with its schema, so every section is editable in the theme editor.

const TONES = [
  { value: 'dust', label: 'Soft grey' },
  { value: 'ocean', label: 'Milky blue' },
  { value: 'night', label: 'Charcoal' },
];
const ICONS = [
  ['shopify-development', 'Shopify bag'], ['catalogue', 'Catalogue'], ['seo-geo', 'Search'], ['store-management', 'Storefront'],
  ['content', 'Camera'], ['local-seo', 'Map pin'], ['mail', 'Mail'], ['doc', 'Document'], ['chat', 'Chat'], ['spark', 'Spark'], ['none', 'No icon'],
].map(([value, label]) => ({ value, label }));
const BGS = [
  { value: 'plain', label: 'Grey-white' },
  { value: 'white', label: 'White' },
  { value: 'dust', label: 'Soft grey' },
];

// Shopify rejects empty defaults, so a blank default is left out.
const t = (id, label, def, extra = {}) => ({ type: 'text', id, label, ...(def ? { default: def } : {}), ...extra });
const ta = (id, label, def, extra = {}) => ({ type: 'textarea', id, label, ...(def ? { default: def } : {}), ...extra });
const link = (id, label, def) => t(id, label, def, { info: 'A path such as /pages/contact, or a full web address.' });
const tone = (id = 'tone', label = 'Panel colour', def = 'dust') => ({ type: 'select', id, label, options: TONES, default: def });
const img = (id = 'image', label = 'Photo (optional)') => ({ type: 'image_picker', id, label, info: 'Leave empty to use the soft shadow panel.' });
const icon = (id = 'icon', def = 'spark') => ({ type: 'select', id, label: 'Icon', options: ICONS, default: def });
const bg = (def = 'plain') => ({ type: 'select', id: 'bg', label: 'Background', options: BGS, default: def });
const head = (lbl = 'Label', title = 'Heading', intro = '') => [t('label', 'Small label', lbl), t('heading', 'Heading', title), ta('intro', 'Introduction', intro)];

// Shared heading markup (label, heading, intro)
const HEAD = (cls = '') => `<div class="head ${cls}">
    {%- if section.settings.label != blank -%}<p class="lbl">{{ section.settings.label }}</p>{%- endif -%}
    <h2>{{ section.settings.heading }}</h2>
    {%- if section.settings.intro != blank -%}<p class="intro">{{ section.settings.intro }}</p>{%- endif -%}
  </div>`;

export const SECTIONS = {
  /* ---------- Header ---------- */
  'mcs-header': {
    liquid: `<a class="mskip" href="#MainContent">Skip to content</a>
<header class="hd"><div class="hd-in">
  <nav class="nav l" aria-label="Main">
    {%- for l in section.settings.menu_left.links -%}
      {%- if l.links.size > 0 -%}
        <div class="dd"><a href="{{ l.url }}"{% if l.active %} aria-current="page"{% endif %}>{{ l.title }}</a><button class="dd-btn" aria-expanded="false" aria-controls="dd-{{ forloop.index }}" aria-label="Show {{ l.title | escape }}"><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button>
          <div class="dd-menu" id="dd-{{ forloop.index }}"><p class="dd-lbl">{{ l.title }}</p>{% for c in l.links %}{% assign t = c.title | downcase %}{% if t contains 'all ' %}<a class="dd-all" href="{{ c.url }}">{{ c.title }}</a>{% else %}<a href="{{ c.url }}">{{ c.title }}</a>{% endif %}{% endfor %}</div></div>
      {%- else -%}
        <a href="{{ l.url }}"{% if l.active %} aria-current="page"{% endif %}>{{ l.title }}</a>
      {%- endif -%}
    {%- endfor -%}
  </nav>
  {% render 'mcs-logo' %}
  <nav class="nav r" aria-label="Secondary">
    {%- for l in section.settings.menu_right.links -%}<a href="{{ l.url }}"{% if l.active %} aria-current="page"{% endif %}>{{ l.title }}</a>{%- endfor -%}
    {%- if section.settings.show_cart -%}
    <a class="cart-btn" href="{{ routes.cart_url }}" aria-label="Cart, {{ cart.item_count }} items"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2z M9 8V6.5a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" stroke-width="1.2"/></svg><span class="cart-n{% if cart.item_count > 0 %} has{% endif %}">{{ cart.item_count }}</span></a>
    {%- endif -%}
  </nav>
  <button class="menu-btn" aria-expanded="false" aria-controls="mnav">Menu</button>
</div>
<nav class="mnav" id="mnav" aria-label="Mobile">
  {%- for l in section.settings.menu_left.links -%}
    {%- if l.links.size > 0 -%}
    <details class="mn-grp"><summary>{{ l.title }}<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></summary><div class="mn-sub">{% for c in l.links %}{% assign t = c.title | downcase %}{% if t contains 'all ' %}<a class="dd-all" href="{{ c.url }}">{{ c.title }}</a>{% else %}<a href="{{ c.url }}">{{ c.title }}</a>{% endif %}{% endfor %}</div></details>
    {%- else -%}
    <a href="{{ l.url }}">{{ l.title }}</a>
    {%- endif -%}
  {%- endfor -%}
  {%- for l in section.settings.menu_right.links -%}<a href="{{ l.url }}">{{ l.title }}</a>{%- endfor -%}
  {%- if section.settings.button_label != blank -%}<a class="btn" href="{{ section.settings.button_link }}">{{ section.settings.button_label }}</a>{%- endif -%}
</nav></header>`,
    schema: {
      name: 'MCS header', class: 'mcs-hd-wrap',
      settings: [
        { type: 'link_list', id: 'menu_left', label: 'Left menu', default: 'main-menu', info: 'Links with sub-links show as a dropdown.' },
        { type: 'link_list', id: 'menu_right', label: 'Right menu' },
        { type: 'checkbox', id: 'show_cart', label: 'Show cart', default: false },
        t('button_label', 'Mobile menu button', 'Book a consultation'),
        link('button_link', 'Mobile menu button link', '/pages/contact'),
      ],
    },
  },

  /* ---------- Footer ---------- */
  'mcs-footer': {
    liquid: `<footer class="ft"><div class="wrap">
  <div class="ft-news">
    <p class="lbl">{{ section.settings.news_label }}</p>
    <h2>{{ section.settings.news_heading }}</h2>
    <p>{{ section.settings.news_text }}</p>
    {%- form 'customer', id: 'mcs-newsletter', class: 'row-form' -%}
      <input type="hidden" name="contact[tags]" value="newsletter">
      {%- if form.posted_successfully? -%}<p class="form-msg ok" role="status">{{ section.settings.news_success }}</p>
      {%- else -%}
      <label class="sr" for="nl-email">Email address</label>
      <input id="nl-email" name="contact[email]" type="email" autocomplete="email" placeholder="Email address" required>
      <button class="btn lite" type="submit">Subscribe</button>
      {%- if form.errors -%}<p class="form-msg err" role="status">{{ form.errors.translated_fields.email | capitalize }} {{ form.errors.messages.email }}</p>{%- endif -%}
      {%- endif -%}
    {%- endform -%}
  </div>
  <div class="ft-mid">
    <div><h3>{{ section.settings.menu_a.title | default: 'Services' }}</h3>{% for l in section.settings.menu_a.links %}<a href="{{ l.url }}">{{ l.title }}</a>{% endfor %}</div>
    <div class="ft-logo">{% render 'mcs-logo' %}<p>{{ section.settings.tagline }}</p></div>
    <div><h3>{{ section.settings.menu_b.title | default: 'Studio' }}</h3>{% for l in section.settings.menu_b.links %}<a href="{{ l.url }}">{{ l.title }}</a>{% endfor %}{% if section.settings.email != blank %}<a href="mailto:{{ section.settings.email }}">{{ section.settings.email }}</a>{% endif %}</div>
  </div>
  <p class="ft-base">&copy; {{ 'now' | date: '%Y' }} {{ section.settings.copyright }}</p>
</div></footer>`,
    schema: {
      name: 'MCS footer',
      settings: [
        t('news_label', 'Newsletter label', 'The newsletter'),
        t('news_heading', 'Newsletter heading', 'THE STUDIO LETTER'),
        ta('news_text', 'Newsletter text', 'A monthly letter on Shopify, product data and search for product businesses. Practical, considered and never more than once a month.'),
        t('news_success', 'Thank-you message', 'Thank you for subscribing. Your first Studio Letter arrives at the start of next month.'),
        { type: 'link_list', id: 'menu_a', label: 'Left column menu' },
        { type: 'link_list', id: 'menu_b', label: 'Right column menu' },
        ta('tagline', 'Tagline under logo', 'Shopify development, catalogue architecture and search for product businesses.'),
        t('email', 'Email address', 'hello@mcreativestudio.ca'),
        t('copyright', 'Copyright name', 'M Creative Studio. All rights reserved.'),
      ],
    },
  },

  /* ---------- Split hero ---------- */
  'mcs-hero': {
    liquid: `{%- liquid
  assign s = section.settings
  assign current = s.crumb_current
  if current == blank and page
    assign current = page.title
  endif
-%}
<section class="hero mcs-anim"><div class="hero-in">
  {% render 'mcs-photo', image: s.image, tone: s.tone, class: 'hero-ph' %}
  <div class="hero-pn"><div class="hero-box">
    {%- if s.show_crumbs -%}{% render 'mcs-crumbs', parent_label: s.crumb_parent, parent_link: s.crumb_parent_link, current: current %}{%- endif -%}
    {%- if s.script != blank -%}<p class="script">{{ s.script }}</p>{%- endif -%}
    {%- if s.label != blank -%}<p class="lbl">{{ s.label }}</p>{%- endif -%}
    <h1>{{ s.heading }}</h1>
    {%- if s.text != blank -%}<p class="sub">{{ s.text }}</p>{%- endif -%}
    <div class="btns">
      {% render 'mcs-btn', label: s.btn1_label, link: s.btn1_link, style: 'outline-light' %}
      {%- if s.btn2_label != blank -%}<a class="link-light" href="{{ s.btn2_link }}">{{ s.btn2_label }}</a>{%- endif -%}
    </div>
  </div></div>
  {%- if s.side != blank -%}<p class="vert" aria-hidden="true">{{ s.side }}</p>{%- endif -%}
</div></section>`,
    schema: {
      name: 'MCS split hero',
      settings: [
        t('script', 'Script word', ''), t('label', 'Small label', 'Shopify & ecommerce studio'), t('heading', 'Heading', 'YOUR HEADING'), ta('text', 'Text', ''),
        t('btn1_label', 'Button', 'Book a consultation'), link('btn1_link', 'Button link', '/pages/contact'),
        t('btn2_label', 'Text link', ''), link('btn2_link', 'Text link address', ''),
        tone('tone', 'Photo panel colour'), img(), t('side', 'Vertical side text', 'SHOPIFY  /  CATALOGUE  /  SEARCH  /  CARE'),
        { type: 'checkbox', id: 'show_crumbs', label: 'Show breadcrumbs', default: false },
        t('crumb_parent', 'Breadcrumb parent', ''), link('crumb_parent_link', 'Breadcrumb parent link', ''), t('crumb_current', 'Breadcrumb current page', '', { info: 'Leave empty to use the page title.' }),
      ],
      presets: [{ name: 'MCS split hero' }],
    },
  },

  /* ---------- Intro: text + photo with offset box ---------- */
  'mcs-intro': {
    liquid: `{%- assign s = section.settings -%}
<section class="intro-sec"><div class="wrap intro-in">
  <div class="intro-tx">
    {%- if s.script != blank -%}<p class="script dark-ink">{{ s.script }}</p>{%- endif -%}
    {%- if s.label != blank -%}<p class="lbl ink">{{ s.label }}</p>{%- endif -%}
    <h2>{{ s.heading }}</h2>
    {%- if s.lead != blank -%}<p class="lead">{{ s.lead }}</p>{%- endif -%}
    {{ s.body }}
    {%- if section.blocks.size > 0 -%}<dl class="facts">{% for b in section.blocks %}<div {{ b.shopify_attributes }}><dt>{{ b.settings.term }}</dt><dd>{{ b.settings.value }}</dd></div>{% endfor %}</dl>{%- endif -%}
    {% render 'mcs-btn', label: s.btn_label, link: s.btn_link, style: 'dark' %}
  </div>
  <div class="intro-art">{% render 'mcs-photo', image: s.image, tone: s.tone, class: 'intro-ph' %}<div class="offset-box">
    {%- if s.box_icon != 'none' -%}{% render 'mcs-icon', name: s.box_icon %}{%- endif -%}
    {%- if s.box_label != blank -%}<p class="lbl">{{ s.box_label }}</p>{%- endif -%}
    <p class="quote">{{ s.box_quote }}</p></div></div>
</div></section>`,
    schema: {
      name: 'MCS intro',
      settings: [
        t('script', 'Script word', ''), t('label', 'Small label', ''), t('heading', 'Heading', 'HEADING'), ta('lead', 'Lead paragraph', ''),
        { type: 'richtext', id: 'body', label: 'Body', default: '<p>Body text.</p>' },
        t('btn_label', 'Button', ''), link('btn_link', 'Button link', ''),
        tone('tone', 'Photo panel colour', 'ocean'), img(),
        icon('box_icon', 'none'), t('box_label', 'Box label', ''), ta('box_quote', 'Box quote', 'A short statement.'),
      ],
      blocks: [{ type: 'fact', name: 'Fact', settings: [t('term', 'Label', 'Investment'), t('value', 'Value', 'From $1,500')] }],
      max_blocks: 3,
      presets: [{ name: 'MCS intro' }],
    },
  },

  /* ---------- Dark band ---------- */
  'mcs-band': {
    liquid: `{%- assign s = section.settings -%}
<section class="band grey"><div class="wrap band-in">
  {%- if s.label != blank -%}<p class="lbl">{{ s.label }}</p>{%- endif -%}
  <h2>{{ s.heading }}</h2>
  {%- if s.text != blank -%}<p>{{ s.text }}</p>{%- endif -%}
  {% render 'mcs-btn', label: s.btn_label, link: s.btn_link, style: 'outline-light' %}
</div></section>`,
    schema: {
      name: 'MCS band',
      settings: [t('label', 'Small label', 'Let’s begin'), t('heading', 'Heading', 'READY TO GET STARTED?'), ta('text', 'Text', ''), t('btn_label', 'Button', 'Book a consultation'), link('btn_link', 'Button link', '/pages/contact')],
      presets: [{ name: 'MCS band' }],
    },
  },

  /* ---------- Checklist box + photo ---------- */
  'mcs-thought': {
    liquid: `{%- assign s = section.settings -%}
<section class="sec"><div class="wrap thought">
  <div class="thought-box">
    <h2>{{ s.heading }}</h2>
    <ul class="dash">{% assign lines = s.items | newline_to_br | split: '<br />' %}{% for l in lines %}{% assign x = l | strip %}{% if x != blank %}<li>{{ x }}</li>{% endif %}{% endfor %}</ul>
    {%- if s.note != blank -%}<p class="lbl ink">{{ s.note }}</p>{%- endif -%}
  </div>
  {% render 'mcs-photo', image: s.image, tone: s.tone, class: 'thought-ph' %}
</div></section>`,
    schema: {
      name: 'MCS checklist',
      settings: [t('heading', 'Heading', 'IF YOU’VE EVER THOUGHT…'), ta('items', 'Items, one per line', 'First thought\nSecond thought'), t('note', 'Note', ''), tone(), img()],
      presets: [{ name: 'MCS checklist' }],
    },
  },

  /* ---------- Dark panel + service cards ---------- */
  'mcs-services': {
    liquid: `{%- assign s = section.settings -%}
<section class="services-sec"><div class="wrap svc-in">
  <div class="svc-pn"><div class="svc-frame">
    {%- if s.label != blank -%}<p class="lbl">{{ s.label }}</p>{%- endif -%}
    <h2>{{ s.heading }}</h2>
    {%- if s.text != blank -%}<p>{{ s.text }}</p>{%- endif -%}
    {% render 'mcs-btn', label: s.btn_label, link: s.btn_link, style: 'outline-light' %}
  </div></div>
  <div class="svc-grid{% if s.columns == '2' %} two{% endif %}">
    {%- for b in section.blocks -%}{%- assign bs = b.settings -%}
      {%- if bs.link != blank -%}<a class="svc" href="{{ bs.link }}" {{ b.shopify_attributes }}>{%- else -%}<div class="svc" {{ b.shopify_attributes }}>{%- endif -%}
      {%- if bs.icon != 'none' -%}{% render 'mcs-icon', name: bs.icon %}{%- endif -%}<h3>{{ bs.title }}</h3><p>{{ bs.text }}</p>{%- if bs.price != blank -%}<span>{{ bs.price }}</span>{%- endif -%}
      {%- if bs.link != blank -%}</a>{%- else -%}</div>{%- endif -%}
    {%- endfor -%}
  </div>
</div></section>`,
    schema: {
      name: 'MCS service cards',
      settings: [t('label', 'Small label', 'Services'), t('heading', 'Heading', 'WHAT WE DO'), ta('text', 'Text', ''), t('btn_label', 'Button', ''), link('btn_link', 'Button link', ''),
        { type: 'select', id: 'columns', label: 'Columns', options: [{ value: '2', label: '2' }, { value: '3', label: '3' }], default: '3' }],
      blocks: [{ type: 'card', name: 'Card', settings: [icon(), t('title', 'Title', 'SERVICE'), ta('text', 'Text', ''), t('price', 'Price line', ''), link('link', 'Link', '')] }],
      presets: [{ name: 'MCS service cards' }],
    },
  },

  /* ---------- Process steps ---------- */
  'mcs-process': {
    liquid: `{%- assign s = section.settings -%}
<section class="sec {{ s.bg }}"><div class="wrap">
  ${HEAD('center')}
  <ol class="process{% if section.blocks.size == 4 %} four{% endif %}">
    {%- for b in section.blocks -%}<li {{ b.shopify_attributes }}><span class="n">{{ forloop.index }}</span>{% if b.settings.when != blank %}<small>{{ b.settings.when }}</small>{% endif %}<h3>{{ b.settings.title }}</h3><p>{{ b.settings.text }}</p></li>{%- endfor -%}
  </ol>
</div></section>`,
    schema: {
      name: 'MCS process',
      settings: [...head('The process', 'HOW WE WORK TOGETHER'), bg('white')],
      blocks: [{ type: 'step', name: 'Step', settings: [t('when', 'Timing (optional)', ''), t('title', 'Title', 'STEP'), ta('text', 'Text', '')] }],
      max_blocks: 5,
      presets: [{ name: 'MCS process' }],
    },
  },

  /* ---------- Boxes grid ---------- */
  'mcs-boxes': {
    liquid: `{%- assign s = section.settings -%}
<section class="sec {{ s.bg }}"><div class="wrap">
  ${HEAD('center')}
  <div class="grid{{ s.columns }}">
    {%- for b in section.blocks -%}{%- assign bs = b.settings -%}
      {%- if bs.link != blank -%}<a class="bx mlink" href="{{ bs.link }}" {{ b.shopify_attributes }}>{%- else -%}<div class="bx" {{ b.shopify_attributes }}>{%- endif -%}
      {%- if bs.icon != 'none' -%}{% render 'mcs-icon', name: bs.icon %}{%- endif -%}
      <h3>{{ bs.title }}</h3>
      {%- if bs.text != blank -%}<p>{{ bs.text }}</p>{%- endif -%}
      {%- if bs.items != blank -%}<ul class="dash">{% assign lines = bs.items | newline_to_br | split: '<br />' %}{% for l in lines %}{% assign x = l | strip %}{% if x != blank %}<li>{{ x }}</li>{% endif %}{% endfor %}</ul>{%- endif -%}
      {%- if bs.note != blank -%}{% if bs.link != blank %}<em>{{ bs.note }}</em>{% else %}<p class="lbl ink">{{ bs.note }}</p>{% endif %}{%- endif -%}
      {%- if bs.link != blank -%}</a>{%- else -%}</div>{%- endif -%}
    {%- endfor -%}
  </div>
</div></section>`,
    schema: {
      name: 'MCS boxes',
      settings: [...head('What’s included', 'THE DELIVERABLES'), bg('dust'),
        { type: 'select', id: 'columns', label: 'Columns', options: [{ value: '3', label: '3' }, { value: '4', label: '4' }], default: '3' }],
      blocks: [{ type: 'box', name: 'Box', settings: [icon('icon', 'none'), t('title', 'Title', 'TITLE'), ta('text', 'Text', ''), ta('items', 'List, one per line', ''), t('note', 'Note or price', ''), link('link', 'Link (optional)', '')] }],
      presets: [{ name: 'MCS boxes' }],
    },
  },

  /* ---------- Dark three columns ---------- */
  'mcs-columns': {
    liquid: `<section class="cols3 char"><div class="wrap cols3-in">
  {%- for b in section.blocks -%}<div class="col" {{ b.shopify_attributes }}><p class="lbl">{{ b.settings.label }}</p><h3>{{ b.settings.title }}</h3><p>{{ b.settings.text }}</p>{% if b.settings.price != blank %}<b>{{ b.settings.price }}</b>{% endif %}</div>{%- endfor -%}
</div></section>`,
    schema: {
      name: 'MCS dark columns',
      blocks: [{ type: 'col', name: 'Column', settings: [t('label', 'Small label', ''), t('title', 'Title', 'TITLE'), ta('text', 'Text', ''), t('price', 'Bottom line', '')] }],
      max_blocks: 3,
      presets: [{ name: 'MCS dark columns' }],
    },
  },

  /* ---------- Packages ---------- */
  'mcs-packages': {
    liquid: `{%- assign s = section.settings -%}
<section class="sec {{ s.bg }}" id="packages"><div class="wrap">
  ${HEAD('center')}
  <div class="grid3 pkgs{% if section.blocks.size == 2 %} n2{% endif %}">
    {%- for b in section.blocks -%}{%- assign bs = b.settings -%}
    <div class="pkg{% if bs.highlight %} hi{% endif %}" {{ b.shopify_attributes }}>
      {%- if bs.tag != blank -%}<p class="lbl">{{ bs.tag }}</p>{%- endif -%}
      <h3>{{ bs.name }}</h3><b class="prc">{{ bs.price }}</b><p>{{ bs.text }}</p>
      <ul class="dash">{% assign lines = bs.items | newline_to_br | split: '<br />' %}{% for l in lines %}{% assign x = l | strip %}{% if x != blank %}<li>{{ x }}</li>{% endif %}{% endfor %}</ul>
      <a class="btn {% if bs.highlight %}lite{% else %}outline{% endif %} wide" href="{{ bs.link | default: s.link }}">{{ s.btn_label }}</a>
    </div>
    {%- endfor -%}
  </div>
</div></section>`,
    schema: {
      name: 'MCS packages',
      settings: [...head('Investment', 'PACKAGES', 'All prices in Canadian dollars. Every engagement begins with a consultation and a fixed, written proposal.'), bg('plain'),
        t('btn_label', 'Button label', 'Inquire now'), link('link', 'Default button link', '/pages/contact')],
      blocks: [{ type: 'pkg', name: 'Package', settings: [t('tag', 'Small label', 'Essential'), t('name', 'Name', 'PACKAGE'), t('price', 'Price', 'From $0'), ta('text', 'Description', ''), ta('items', 'Included, one per line', ''), { type: 'checkbox', id: 'highlight', label: 'Highlight', default: false }, link('link', 'Button link (optional)', '')] }],
      max_blocks: 3,
      presets: [{ name: 'MCS packages' }],
    },
  },

  /* ---------- FAQ ---------- */
  'mcs-faq': {
    liquid: `{%- assign s = section.settings -%}
<section class="sec {{ s.bg }}"><div class="wrap faq-wrap">
  ${HEAD()}
  <div class="faq">{%- for b in section.blocks -%}<details {{ b.shopify_attributes }}><summary><span>{{ b.settings.q }}</span><i aria-hidden="true"></i></summary><p>{{ b.settings.a }}</p></details>{%- endfor -%}</div>
</div></section>
{%- if section.blocks.size > 0 -%}
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{%- for b in section.blocks -%}{"@type":"Question","name":{{ b.settings.q | json }},"acceptedAnswer":{"@type":"Answer","text":{{ b.settings.a | json }}}}{% unless forloop.last %},{% endunless %}{%- endfor -%}]}</script>
{%- endif -%}`,
    schema: {
      name: 'MCS FAQ',
      settings: [...head('FAQ', 'COMMON QUESTIONS'), bg('white')],
      blocks: [{ type: 'qa', name: 'Question', settings: [t('q', 'Question', 'Question?'), ta('a', 'Answer', 'Answer.')] }],
      presets: [{ name: 'MCS FAQ' }],
    },
  },

  /* ---------- Opt-in (Shopify customer form) ---------- */
  'mcs-optin': {
    liquid: `{%- assign s = section.settings -%}
<section class="optin" id="{{ s.anchor | default: 'get' }}"><div class="wrap"><div class="optin-frame">
  {%- if s.pill != blank -%}<p class="pill">{{ s.pill }}</p>{%- endif -%}
  <h2>{{ s.heading }}</h2>
  {%- if s.intro != blank -%}<p class="intro">{{ s.intro }}</p>{%- endif -%}
  {%- if s.checks != blank -%}<ul class="checks-list">{% assign lines = s.checks | newline_to_br | split: '<br />' %}{% for l in lines %}{% assign x = l | strip %}{% if x != blank %}<li>{{ x }}</li>{% endif %}{% endfor %}</ul>{%- endif -%}
  {%- if s.btn_link != blank -%}<p class="center-btn"><a class="btn lite" href="{{ s.btn_link }}">{{ s.btn_label }}</a></p>{%- else -%}
  {%- form 'customer', id: section.id, class: 'row-form' -%}
    <input type="hidden" name="contact[tags]" value="{{ s.tag }}">
    {%- if form.posted_successfully? -%}<p class="form-msg ok" role="status">{{ s.success }}</p>
    {%- else -%}
    <label class="sr" for="oi-n-{{ section.id }}">First name</label><input id="oi-n-{{ section.id }}" name="contact[first_name]" autocomplete="given-name" placeholder="First name" required>
    <label class="sr" for="oi-e-{{ section.id }}">Email address</label><input id="oi-e-{{ section.id }}" name="contact[email]" type="email" autocomplete="email" placeholder="Email address" required>
    <button class="btn lite" type="submit">{{ s.btn_label }}</button>
    {%- if form.errors -%}<p class="form-msg err" role="status">Please enter a valid email address.</p>{%- endif -%}
    {%- endif -%}
  {%- endform -%}
  {%- endif -%}
</div></div></section>`,
    schema: {
      name: 'MCS email opt-in',
      settings: [t('pill', 'Pill label', 'Free resource'), t('heading', 'Heading', 'HEADING'), ta('intro', 'Introduction', ''), ta('checks', 'Checklist, one per line', ''),
        t('btn_label', 'Button', 'Send me the checklist'), { ...link('btn_link', 'Button link'), info: 'Add a link to show a button instead of the email form.' }, t('tag', 'Customer tag', 'store-audit', { info: 'Added to the customer so you can send the download from Shopify Email.' }),
        t('success', 'Thank-you message', 'Thank you. The checklist is on its way to your inbox.'), t('anchor', 'Anchor id', 'get')],
      presets: [{ name: 'MCS email opt-in' }],
    },
  },

  /* ---------- Alternating features (services overview) ---------- */
  'mcs-features': {
    liquid: `<section class="sec"><div class="wrap">
  {%- if section.settings.show_toggles -%}<nav class="toggles center" aria-label="Jump to a service">{%- for b in section.blocks -%}<a href="#{{ b.settings.anchor | default: b.id }}">{{ b.settings.short }}</a>{%- endfor -%}</nav>{%- endif -%}
  <div class="feats">
  {%- for b in section.blocks -%}{%- assign bs = b.settings -%}
    <article class="feat{% cycle '', ' flip' %}" id="{{ bs.anchor | default: b.id }}" {{ b.shopify_attributes }}>
      <div class="feat-art">{% render 'mcs-photo', image: bs.image, tone: bs.tone, class: 'feat-ph' %}<div class="feat-tag">{% render 'mcs-icon', name: bs.icon %}<span>{{ bs.short | upcase }}</span></div></div>
      <div class="feat-box">
        <p class="lbl">{{ bs.price }}</p>
        <h2>{{ bs.title }}</h2>
        <p class="tagline">{{ bs.tagline }}</p>
        <p>{{ bs.text }}</p>
        <ul class="dash">{% assign lines = bs.items | newline_to_br | split: '<br />' %}{% for l in lines %}{% assign x = l | strip %}{% if x != blank %}<li>{{ x }}</li>{% endif %}{% endfor %}</ul>
        {% render 'mcs-btn', label: 'Learn more', link: bs.link, style: 'dark' %}
      </div>
    </article>
  {%- endfor -%}
  </div>
</div></section>`,
    schema: {
      name: 'MCS service features',
      settings: [{ type: 'checkbox', id: 'show_toggles', label: 'Show jump links', default: true }],
      blocks: [{ type: 'feature', name: 'Service', settings: [t('short', 'Short name', 'Service'), t('anchor', 'Anchor id', ''), icon(), t('price', 'Price line', ''), t('title', 'Title', 'SERVICE'), ta('tagline', 'Tagline', ''), ta('text', 'Text', ''), ta('items', 'Highlights, one per line', ''), link('link', 'Page link', ''), tone(), img()] }],
      presets: [{ name: 'MCS service features' }],
    },
  },

  /* ---------- Generic page: title and page content ---------- */
  'mcs-page': {
    liquid: `<section class="sec white mcs-page"><div class="wrap">
  {% render 'mcs-crumbs', current: page.title %}
  <div class="head"><h1>{{ page.title }}</h1></div>
  <div class="mcs-rte">{{ page.content }}</div>
</div></section>`,
    schema: { name: 'MCS page content', settings: [] },
  },

  /* ---------- Contact (Shopify contact form) ---------- */
  'mcs-contact': {
    liquid: `{%- assign s = section.settings -%}
<section class="sec ct"><div class="wrap">
  {%- assign crumb_title = page.title | default: 'Contact' -%}
  {% render 'mcs-crumbs', current: crumb_title %}
  <div class="ct-in">
    <aside class="ct-pn"><div class="ct-frame">
      {%- if s.script != blank -%}<p class="script">{{ s.script }}</p>{%- endif -%}
      <h1>{{ s.heading }}</h1>
      <p>{{ s.text }}</p>
      {%- if section.blocks.size > 0 -%}<ol class="mini">{%- for b in section.blocks -%}<li {{ b.shopify_attributes }}><b>{{ b.settings.title }}</b> {{ b.settings.text }}</li>{%- endfor -%}</ol>{%- endif -%}
      {%- if s.email != blank -%}<p class="lbl">Prefer email?</p><p><a href="mailto:{{ s.email }}">{{ s.email }}</a></p>{%- endif -%}
    </div></aside>
    {%- form 'contact', id: 'mcs-enquiry', class: 'ct-form' -%}
      {%- if form.posted_successfully? -%}
        <p class="form-msg ok" role="status">{{ s.success }}</p>
      {%- else -%}
      {%- if form.errors -%}<p class="form-msg err" role="status">Please check your email address and complete the required fields.</p>{%- endif -%}
      <div class="f2">
        <div class="mf"><label for="c-name">Full name</label><input id="c-name" name="contact[name]" autocomplete="name" required value="{{ form.name }}"></div>
        <div class="mf"><label for="c-email">Email address</label><input id="c-email" name="contact[email]" type="email" autocomplete="email" required value="{{ form.email }}"></div>
        <div class="mf"><label for="c-biz">Business name</label><input id="c-biz" name="contact[Business]" autocomplete="organization"></div>
        <div class="mf"><label for="c-site">Store or website</label><input id="c-site" name="contact[Website]" type="text" inputmode="url" placeholder="yourstore.com"></div>
      </div>
      <fieldset class="mf"><legend>Services of interest</legend>
        <div class="chips">{% assign opts = s.services | newline_to_br | split: '<br />' %}{% for o in opts %}{% assign x = o | strip %}{% if x != blank %}<label class="chk"><input type="checkbox" name="contact[Services][]" value="{{ x | escape }}" data-slug="{{ x | handleize }}"><span>{{ x }}</span></label>{% endif %}{% endfor %}</div>
      </fieldset>
      <div class="f2">
        <div class="mf"><label for="c-size">Approximate product count</label><select id="c-size" name="contact[Products]"><option value="">Select a range</option><option>Under 50</option><option>50 to 250</option><option>250 to 1,000</option><option>1,000+</option><option>Not an online store</option></select></div>
        <div class="mf"><label for="c-when">Preferred start date</label><select id="c-when" name="contact[Timeline]"><option value="">Select a timeframe</option><option>As soon as possible</option><option>Within 1 to 2 months</option><option>In 3 months or more</option><option>Exploring options</option></select></div>
      </div>
      <div class="mf"><label for="c-msg">Tell us about your store and goals</label><textarea id="c-msg" name="contact[body]" rows="6" required placeholder="{{ s.placeholder | escape }}"></textarea></div>
      <button class="btn dark" type="submit">Submit inquiry</button>
      {%- endif -%}
    {%- endform -%}
  </div>
</div></section>`,
    schema: {
      name: 'MCS contact',
      settings: [t('script', 'Script word', 'let’s talk'), t('heading', 'Heading', 'START YOUR PROJECT'), ta('text', 'Text', ''), t('email', 'Email', 'hello@mcreativestudio.ca'),
        ta('services', 'Service options, one per line', 'Shopify Development\nCatalogue Development\nSEO & GEO\nStore Management\nContent\nLocal SEO\nNot sure yet'),
        t('placeholder', 'Message placeholder', 'Your platform, catalogue size, what is working, what is not, and what you need completed.'),
        t('success', 'Thank-you message', 'Thank you. Your inquiry has been received and we will be in touch within two business days.')],
      blocks: [{ type: 'step', name: 'Step', settings: [t('title', 'Title', 'Step.'), ta('text', 'Text', '')] }],
      max_blocks: 4,
      presets: [{ name: 'MCS contact' }],
    },
  },
};
