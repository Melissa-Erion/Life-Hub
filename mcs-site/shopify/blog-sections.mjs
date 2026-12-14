/* Blog listing and article sections for the M Creative Studio Dawn theme. */

const t = (id, label, def) => ({ type: 'text', id, label, ...(def ? { default: def } : {}) });
const ta = (id, label, def) => ({ type: 'textarea', id, label, ...(def ? { default: def } : {}) });

/* One article card, used by the listing and by "More articles". */
const CARD = `<a class="bl-card" href="{{ a.url }}">
      <div class="bl-img">{%- assign cover = a.metafields.mcs.cover.value | default: a.image -%}{%- if cover -%}{{ cover | image_url: width: 900 | image_tag: loading: 'lazy', widths: '400, 600, 900', sizes: '(min-width: 990px) 400px, 100vw', alt: a.title }}{%- endif -%}</div>
      <div class="bl-txt">
        {%- assign topic = '' -%}{%- for tg in a.tags -%}{%- unless tg == 'Alberta' or tg == 'Canada' or tg == 'Edmonton' -%}{%- if topic == '' -%}{%- assign topic = tg -%}{%- endif -%}{%- endunless -%}{%- endfor -%}<p class="bl-meta"><time datetime="{{ a.published_at | date: '%Y-%m-%d' }}">{{ a.published_at | date: '%b %-d, %Y' }}</time>{%- if topic != '' -%}<i aria-hidden="true">/</i>{{ topic }}{%- endif -%}</p>
        <h3>{{ a.title }}</h3>
        <p>{{ a.excerpt_or_content | strip_html | truncatewords: 26 }}</p>
        <span class="bl-more">Read the article</span>
      </div>
    </a>`;

export const BLOG_SECTIONS = {
  'mcs-blog': {
    liquid: `{%- assign s = section.settings -%}
<section class="sec bl-head-sec"><div class="wrap">
  {% render 'mcs-crumbs', current: blog.title %}
  <div class="head bl-head">
    {%- if s.script != blank -%}<p class="script dark-ink">{{ s.script }}</p>{%- endif -%}
    {%- if s.label != blank -%}<p class="lbl">{{ s.label }}</p>{%- endif -%}
    <h1>{{ s.heading | default: blog.title }}</h1>
    {%- if s.intro != blank -%}<p>{{ s.intro }}</p>{%- endif -%}
  </div>
  {%- if s.show_tags and s.topics != blank -%}
  <nav class="toggles center bl-tags" aria-label="Topics">
    <a href="{{ blog.url }}"{% unless current_tags %} class="on" aria-current="page"{% endunless %}>All articles</a>
    {%- assign shown_tags = s.topics | split: ',' -%}
    {%- for raw in shown_tags -%}{%- assign tag = raw | strip -%}{%- if blog.all_tags contains tag -%}
      <a href="{{ blog.url }}/tagged/{{ tag | handleize }}"{% if current_tags contains tag %} class="on" aria-current="page"{% endif %}>{{ tag }}</a>
    {%- endif -%}{%- endfor -%}
  </nav>
  {%- endif -%}
  {%- paginate blog.articles by 12 -%}
  <div class="bl-grid">
    {%- for a in blog.articles -%}
    ${CARD}
    {%- else -%}<p class="bl-empty">New articles are on the way.</p>
    {%- endfor -%}
  </div>
  {%- if paginate.pages > 1 -%}
  <nav class="bl-pages" aria-label="Pages">
    {%- if paginate.previous -%}<a class="btn outline sm" href="{{ paginate.previous.url }}">Newer articles</a>{%- endif -%}
    <span>Page {{ paginate.current_page }} of {{ paginate.pages }}</span>
    {%- if paginate.next -%}<a class="btn outline sm" href="{{ paginate.next.url }}">Older articles</a>{%- endif -%}
  </nav>
  {%- endif -%}
  {%- endpaginate -%}
</div></section>`,
    schema: {
      name: 'MCS blog',
      settings: [
        t('script', 'Script word', 'insights'), t('label', 'Small label', 'The journal'), t('heading', 'Heading', 'NOTES ON SHOPIFY, CATALOGUES AND SEARCH'),
        ta('intro', 'Introduction', 'Practical guides for product businesses: store structure, product data, search visibility and the day-to-day running of a Shopify store.'),
        { type: 'checkbox', id: 'show_tags', label: 'Show topic buttons', default: true },
        ta('topics', 'Topic buttons, separated by commas (must match post tags exactly)', 'Shopify SEO, AI Search, Product Catalogue, B2B, Google Shopping, Store Management, Conversion Rate'),
      ],
      presets: [{ name: 'MCS blog' }],
    },
  },

  'mcs-article': {
    liquid: `{%- assign s = section.settings -%}
{%- assign words = article.content | strip_html | split: ' ' | size -%}{%- assign mins = words | divided_by: 230 | at_least: 1 -%}
<article class="mcs-art">
  <header class="sec art-head"><div class="wrap art-narrow">
    {% render 'mcs-crumbs', parent_label: blog.title, parent_link: blog.url, current: article.title %}
    {%- assign topic = '' -%}{%- for tg in article.tags -%}{%- unless tg == 'Alberta' or tg == 'Canada' or tg == 'Edmonton' -%}{%- if topic == '' -%}{%- assign topic = tg -%}{%- endif -%}{%- endunless -%}{%- endfor -%}<p class="lbl">{%- if topic != '' -%}{{ topic }}{%- else -%}{{ s.label }}{%- endif -%}</p>
    <h1>{{ article.title }}</h1>
    <p class="art-meta"><time datetime="{{ article.published_at | date: '%Y-%m-%d' }}">{{ article.published_at | date: '%B %-d, %Y' }}</time><i aria-hidden="true">/</i>{{ mins }} min read</p>
  </div></header>
  {%- assign cover = article.metafields.mcs.cover.value | default: article.image -%}
  {%- if cover -%}
  <div class="wrap art-wide"><figure class="art-img">{{ cover | image_url: width: 1800 | image_tag: widths: '600, 900, 1200, 1800', sizes: '(min-width: 1100px) 1040px, 100vw', alt: article.title, fetchpriority: 'high' }}</figure></div>
  {%- endif -%}
  <div class="sec art-body-sec"><div class="wrap art-narrow">
    <div class="mcs-rte art-body">{{ article.content }}</div>
    {%- if article.tags.size > 0 -%}
    <div class="art-tags"><p class="lbl ink">Filed under</p><div class="toggles">{%- for tag in article.tags -%}<a href="{{ blog.url }}/tagged/{{ tag | handleize }}">{{ tag }}</a>{%- endfor -%}</div></div>
    {%- endif -%}
    <div class="art-author">
      <div class="mlogo-mini" aria-hidden="true"><b>M</b></div>
      <div><p class="lbl ink">Written by</p><p class="art-by">{{ s.author }}</p><p>{{ s.bio }}</p></div>
    </div>
    <p class="art-back"><a class="lnk" href="{{ blog.url }}">Back to all articles</a></p>
  </div></div>
</article>
{%- if s.show_more -%}
{%- assign shown = 0 -%}
<section class="sec dust art-more"><div class="wrap">
  <div class="head center"><p class="lbl">Keep reading</p><h2>{{ s.more_heading }}</h2></div>
  <div class="bl-grid">
    {%- for a in blog.articles -%}{%- if a.id != article.id and shown < 3 -%}{%- assign shown = shown | plus: 1 -%}
    ${CARD}
    {%- endif -%}{%- endfor -%}
  </div>
</div></section>
{%- endif -%}`,
    schema: {
      name: 'MCS article',
      settings: [
        t('label', 'Label when a post has no topic', 'The journal'),
        t('author', 'Author line', 'M Creative Studio'),
        ta('bio', 'Author note', 'A Shopify and ecommerce studio in Edmonton, Alberta, working with equipment suppliers, manufacturers and specialist product businesses across Canada.'),
        { type: 'checkbox', id: 'show_more', label: 'Show more articles', default: true },
        t('more_heading', 'More articles heading', 'MORE FROM THE JOURNAL'),
      ],
      presets: [{ name: 'MCS article' }],
    },
  },
};
