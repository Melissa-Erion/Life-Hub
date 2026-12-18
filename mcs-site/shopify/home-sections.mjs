// Editorial home page sections (layout modelled on the Zephyr reference Melissa chose).
// Headings use Fraunces Light, body Raleway, labels Montserrat. Classes start with z.

const t = (id, label, def, extra = {}) => ({ type: 'text', id, label, ...(def ? { default: def } : {}), ...extra });
const ta = (id, label, def) => ({ type: 'textarea', id, label, ...(def ? { default: def } : {}) });
const rt = (id, label, def) => ({ type: 'richtext', id, label, ...(def ? { default: def } : {}) });
const link = (id, label, def) => t(id, label, def, { info: 'A path such as /pages/contact, or a full web address.' });
const pic = (id, label) => ({ type: 'image_picker', id, label });

// One photo: image_url with responsive widths. v = settings variable, w = rendered width hint.
const PIC = (v, cls, sizes = '(min-width: 990px) 30vw, 80vw') =>
  `{%- if ${v} != blank -%}<div class="zp ${cls}">{{ ${v} | image_url: width: 1600 | image_tag: loading: 'lazy', sizes: '${sizes}', widths: '400, 600, 900, 1200, 1600', alt: '' }}</div>{%- endif -%}`;
const BTN = (l = 'section.settings.btn_label', h = 'section.settings.btn_link', cls = '') =>
  `{%- if ${l} != blank -%}<a class="zb ${cls}" href="{{ ${h} }}">{{ ${l} }}</a>{%- endif -%}`;

export const HOME_SECTIONS = {
  /* ---------- Full-width photo hero with centred heading ---------- */
  'mcs-zhero': {
    liquid: `{%- assign s = section.settings -%}
<section class="zh">
  {%- if s.image != blank -%}{{ s.image | image_url: width: 2400 | image_tag: class: 'zh-img', loading: 'eager', fetchpriority: 'high', sizes: '100vw', widths: '800, 1200, 1600, 2000, 2400', alt: '' }}{%- endif -%}
  <div class="zh-wash"></div>
  <div class="zh-in">
    {%- if s.label != blank -%}<p class="zl">{{ s.label }}</p>{%- endif -%}
    <h1 class="zd">{{ s.heading }}</h1>
    ${BTN('s.btn_label', 's.btn_link')}
  </div>
</section>`,
    schema: {
      name: 'Photo hero', tag: 'div',
      settings: [pic('image', 'Background photo'), t('label', 'Small line above', 'Shopify & ecommerce studio'), t('heading', 'Heading', 'Shopify stores built for complex catalogues'), t('btn_label', 'Button', 'Start a project'), link('btn_link', 'Button link', '/pages/contact')],
    },
    presets: [{ name: 'Photo hero' }],
  },

  /* ---------- Intro: photo collage left, text centre, photo right ---------- */
  'mcs-zintro': {
    liquid: `{%- assign s = section.settings -%}
<section class="zi"><div class="zw zi-grid">
  <div class="zi-left">${PIC('s.image_a', 'zi-a')}${PIC('s.image_b', 'zi-b', '(min-width: 990px) 12vw, 40vw')}</div>
  <div class="zi-text">
    <h2 class="zd">{{ s.heading }}</h2>
    <div class="zt">{{ s.body }}</div>
    ${BTN()}
  </div>
  <div class="zi-right">${PIC('s.image_c', 'zi-c', '(min-width: 990px) 18vw, 50vw')}</div>
</div></section>`,
    schema: {
      name: 'Intro with photos', tag: 'div',
      settings: [pic('image_a', 'Large photo (left)'), pic('image_b', 'Small photo (overlaps the large one)'), pic('image_c', 'Photo (right)'),
        t('heading', 'Heading (use <em> for italics)', 'Your store should feel exciting, <em>not</em> exhausting.'), rt('body', 'Text', '<p>Write a few short paragraphs here.</p>'), t('btn_label', 'Button'), link('btn_link', 'Button link')],
    },
  },

  /* ---------- Choose: photo, blue panel with linked list, photo ---------- */
  'mcs-zchoose': {
    liquid: `{%- assign s = section.settings -%}
<section class="zc">
  ${PIC('s.image_left', 'zc-img zc-l', '(min-width: 990px) 30vw, 100vw')}
  <div class="zc-panel">
    {%- if s.label != blank -%}<p class="zl">{{ s.label }}</p>{%- endif -%}
    <ul class="zc-list">
      {%- for b in section.blocks -%}
      <li {{ b.shopify_attributes }}><a href="{{ b.settings.link }}"><span><b class="zd">{{ b.settings.title }}</b><small>{{ b.settings.text }}</small></span><i aria-hidden="true"></i></a></li>
      {%- endfor -%}
    </ul>
  </div>
  ${PIC('s.image_right', 'zc-img zc-r', '(min-width: 990px) 30vw, 100vw')}
</section>`,
    schema: {
      name: 'Choose a service', tag: 'div',
      settings: [pic('image_left', 'Photo (left)'), pic('image_right', 'Photo (right)'), t('label', 'Small heading', 'Choose your service')],
      blocks: [{ type: 'item', name: 'Link', settings: [t('title', 'Title', 'Service'), ta('text', 'Short description'), link('link', 'Link', '/pages/services')] }],
      max_blocks: 8,
    },
  },

  /* ---------- Meet: heading, three photos, two text columns ---------- */
  'mcs-zmeet': {
    liquid: `{%- assign s = section.settings -%}
<section class="zm"><div class="zw">
  <h2 class="zd zm-h">{{ s.heading }}</h2>
  <div class="zm-pics">
    <figure class="zm-side">${PIC('s.image_left', 'zm-sm', '(min-width: 990px) 16vw, 40vw')}<figcaption class="zl">{{ s.cap_left }}</figcaption></figure>
    ${PIC('s.image_main', 'zm-main', '(min-width: 990px) 28vw, 80vw')}
    <figure class="zm-side r">${PIC('s.image_right', 'zm-sm', '(min-width: 990px) 16vw, 40vw')}<figcaption class="zl">{{ s.cap_right }}</figcaption></figure>
  </div>
  <div class="zm-text"><div class="zt">{{ s.text_a }}</div><div class="zt">{{ s.text_b }}</div></div>
  <div class="zm-btn">${BTN()}</div>
</div></section>`,
    schema: {
      name: 'Meet the studio', tag: 'div',
      settings: [t('heading', 'Heading', 'Meet the studio'), pic('image_left', 'Small photo (left)'), t('cap_left', 'Left caption'), pic('image_main', 'Large photo (centre)'), pic('image_right', 'Small photo (right)'), t('cap_right', 'Right caption'),
        rt('text_a', 'Left text', '<p>Text</p>'), rt('text_b', 'Right text', '<p>Text</p>'), t('btn_label', 'Button'), link('btn_link', 'Button link')],
    },
  },

  /* ---------- Large quote ---------- */
  'mcs-zquote': {
    liquid: `<section class="zq"><div class="zw"><blockquote><p class="zd">{{ section.settings.quote }}</p>{%- if section.settings.name != blank -%}<footer class="zl">{{ section.settings.name }}</footer>{%- endif -%}</blockquote></div></section>`,
    schema: { name: 'Large quote', tag: 'div', settings: [ta('quote', 'Quote', '“A short quote.”'), t('name', 'Name under the quote')] },
  },

  /* ---------- Closing call to action with photo collage ---------- */
  'mcs-zcta': {
    liquid: `{%- assign s = section.settings -%}
<section class="zx"><div class="zx-grid">
  ${PIC('s.image_a', 'zx-a', '(min-width: 990px) 12vw, 40vw')}
  <div class="zx-text"><h2 class="zd">{{ s.heading }}</h2><p>{{ s.text }}</p>${BTN()}</div>
  ${PIC('s.image_b', 'zx-b', '(min-width: 990px) 26vw, 70vw')}
  ${PIC('s.image_c', 'zx-c', '(min-width: 990px) 13vw, 40vw')}
</div></section>`,
    schema: {
      name: 'Closing call to action', tag: 'div',
      settings: [t('heading', 'Heading', 'Your next store starts here.'), ta('text', 'Text'), t('btn_label', 'Button', 'Start a project'), link('btn_link', 'Button link', '/pages/contact'),
        pic('image_a', 'Small photo (left)'), pic('image_b', 'Large photo'), pic('image_c', 'Small photo (right edge)')],
    },
  },
};

/* ---------- Header and footer in the same style (replace the old ones) ---------- */
export const CHROME = {
  'mcs-header': {
    liquid: `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,200;0,9..144,300;1,9..144,200;1,9..144,300&display=swap">
<a class="mskip" href="#MainContent">Skip to content</a>
<header class="hd zhd"><div class="hd-in">
  {% render 'mcs-logo' %}
  <nav class="nav l" aria-label="Main">
    {%- for l in section.settings.menu_left.links -%}
      {%- if l.links.size > 0 -%}
        <div class="dd"><a href="{{ l.url }}"{% if l.active %} aria-current="page"{% endif %}>{{ l.title }}</a><button class="dd-btn" aria-expanded="false" aria-controls="dd-{{ forloop.index }}" aria-label="Show {{ l.title | escape }}"><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></button>
          <div class="dd-menu" id="dd-{{ forloop.index }}"><p class="dd-lbl">{{ l.title }}</p>{% for c in l.links %}{% assign t = c.title | downcase %}{% if t contains 'all ' %}<a class="dd-all" href="{{ c.url }}">{{ c.title }}</a>{% else %}<a href="{{ c.url }}">{{ c.title }}</a>{% endif %}{% endfor %}</div></div>
      {%- else -%}
        <a href="{{ l.url }}"{% if l.active %} aria-current="page"{% endif %}>{{ l.title }}</a>
      {%- endif -%}
    {%- endfor -%}
    {%- for l in section.settings.menu_right.links -%}<a href="{{ l.url }}"{% if l.active %} aria-current="page"{% endif %}>{{ l.title }}</a>{%- endfor -%}
  </nav>
  <div class="nav r">
    {%- if section.settings.show_cart -%}
    <a class="cart-btn" href="{{ routes.cart_url }}" aria-label="Cart, {{ cart.item_count }} items"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2z M9 8V6.5a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" stroke-width="1.2"/></svg><span class="cart-n{% if cart.item_count > 0 %} has{% endif %}">{{ cart.item_count }}</span></a>
    {%- endif -%}
    {%- if section.settings.button_label != blank -%}<a class="zb hd-cta" href="{{ section.settings.button_link }}">{{ section.settings.button_label }}</a>{%- endif -%}
  </div>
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
        { type: 'link_list', id: 'menu_left', label: 'Main menu', default: 'main-menu', info: 'Links with sub-links show as a dropdown.' },
        { type: 'link_list', id: 'menu_right', label: 'Extra links (shown after the main menu)' },
        { type: 'checkbox', id: 'show_cart', label: 'Show cart', default: false },
        t('button_label', 'Button', 'Start a project'),
        link('button_link', 'Button link', '/pages/contact'),
      ],
    },
  },

  'mcs-footer': {
    liquid: `{%- assign s = section.settings -%}
<footer class="zf">
  <div class="zw zf-grid">
    <div class="zf-col"><p class="zl">{{ s.menu_a.title | default: 'Explore' }}</p><div class="zf-links two">{% for l in s.menu_a.links %}<a href="{{ l.url }}">{{ l.title }}</a>{% endfor %}</div></div>
    <div class="zf-mid">{% render 'mcs-logo' %}<p>{{ s.tagline }}</p>
      <div class="zf-social">
        {%- if settings.social_instagram_link != blank -%}<a href="{{ settings.social_instagram_link }}" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor"/></svg></a>{%- endif -%}
        {%- if settings.social_facebook_link != blank -%}<a href="{{ settings.social_facebook_link }}" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z" fill="currentColor"/></svg></a>{%- endif -%}
        {%- if settings.social_tiktok_link != blank -%}<a href="{{ settings.social_tiktok_link }}" aria-label="TikTok"><svg viewBox="0 0 24 24"><path d="M16.5 3c.3 2.2 1.6 3.6 3.8 3.8v2.9c-1.4.1-2.6-.3-3.8-1.1v5.9c0 3.6-3 5.9-6.2 5.3-2.4-.4-4.1-2.6-3.9-5.1.3-3.1 3.2-5 6.1-4.3v3c-1.3-.4-2.9.3-3.1 1.7-.2 1.2.7 2.3 1.9 2.4 1.3.1 2.3-.9 2.3-2.3V3z" fill="currentColor"/></svg></a>{%- endif -%}
        {%- if settings.social_pinterest_link != blank -%}<a href="{{ settings.social_pinterest_link }}" aria-label="Pinterest"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-3.3 17.4c-.1-.7-.1-1.8 0-2.6l1.1-4.6s-.3-.6-.3-1.4c0-1.3.8-2.3 1.7-2.3.8 0 1.2.6 1.2 1.3 0 .8-.5 2-.8 3.1-.2.9.5 1.7 1.4 1.7 1.7 0 3-1.8 3-4.4 0-2.3-1.6-3.9-4-3.9-2.7 0-4.3 2-4.3 4.2 0 .8.3 1.7.7 2.2l.1.3-.3 1.1c0 .2-.2.2-.4.1-1.2-.6-1.9-2.3-1.9-3.7 0-3 2.2-5.8 6.3-5.8 3.3 0 5.9 2.4 5.9 5.5 0 3.3-2.1 6-5 6-1 0-1.9-.5-2.2-1.1l-.6 2.3c-.2.8-.8 1.9-1.2 2.6A9 9 0 1 0 12 3z" fill="currentColor"/></svg></a>{%- endif -%}
      </div>
    </div>
    <div class="zf-col r"><p class="zl">{{ s.menu_b.title | default: 'Connect' }}</p><div class="zf-links">{% for l in s.menu_b.links %}<a href="{{ l.url }}">{{ l.title }}</a>{% endfor %}{% if s.email != blank %}<a href="mailto:{{ s.email }}">{{ s.email }}</a>{% endif %}</div></div>
  </div>
  {%- assign strip = s.strip | default: 'office.jpg, IMG_5719.jpg, Dark-Office-Ideas-for-a-Stylish-Moody-Workspace.jpg, a-plain-blue-wooden-door.jpg, social_media.png, businessphoto.png, elegant-and-luxurious-home-office-photo-modern-design-in-black-gold-brown-gray-beige-with-green-plants-2-ai-art-568.webp' -%}
  {%- assign files = strip | split: ',' -%}
  {%- if files.size > 0 -%}
  <div class="zf-strip" aria-hidden="true">{%- for f in files -%}{%- assign fn = f | strip -%}{%- if images[fn] -%}<div>{{ images[fn] | image_url: width: 500 | image_tag: loading: 'lazy', sizes: '(min-width: 990px) 15vw, 34vw', widths: '300, 500', alt: '' }}</div>{%- endif -%}{%- endfor -%}</div>
  {%- endif -%}
  <div class="zf-base"><span>&copy; {{ 'now' | date: '%Y' }} {{ s.copyright }}</span><span>{%- if s.menu_legal.links.size > 0 -%}{% for l in s.menu_legal.links %}<a href="{{ l.url }}">{{ l.title }}</a>{% endfor %}{%- else -%}<a href="/policies/privacy-policy">Privacy Policy</a><a href="/policies/terms-of-service">Terms</a>{%- endif -%}</span></div>
</footer>`,
    schema: {
      name: 'MCS footer',
      settings: [
        { type: 'link_list', id: 'menu_a', label: 'Left column menu' },
        { type: 'link_list', id: 'menu_b', label: 'Right column menu' },
        { type: 'link_list', id: 'menu_legal', label: 'Bottom bar links (privacy, terms)' },
        ta('tagline', 'Tagline under logo', 'Shopify development, catalogue architecture and search for product businesses across Canada.'),
        t('email', 'Email address', 'hello@mcreativestudio.ca'),
        ta('strip', 'Photo strip: file names from Content > Files, separated by commas', 'office.jpg, IMG_5719.jpg, Dark-Office-Ideas-for-a-Stylish-Moody-Workspace.jpg, a-plain-blue-wooden-door.jpg, social_media.png, businessphoto.png, elegant-and-luxurious-home-office-photo-modern-design-in-black-gold-brown-gray-beige-with-green-plants-2-ai-art-568.webp'),
        t('copyright', 'Copyright name', 'M Creative Studio'),
        { type: 'header', content: 'Older settings (not shown in this layout)' },
        t('news_label', 'Newsletter label'), t('news_heading', 'Newsletter heading'), ta('news_text', 'Newsletter text'), t('news_success', 'Thank-you message'),
      ],
    },
  },
};
