/* M Creative Studio: navigation, cart, shop filters and forms. */
{
  // ---- Connect services here (see README) ----
  const CONFIG = {
    // POST endpoint for the project enquiry form (e.g. a Formspree or Basin URL).
    enquiryEndpoint: '',
    // POST endpoint for newsletter and free-audit sign-ups (e.g. Kit, MailerLite or Klaviyo form URL).
    listEndpoint: '',
    // Checkout: a function that receives [{sku, qty}] and returns a URL, or '' while the store is not connected.
    checkoutUrl: (items) => '',
    email: 'hello@mcreativestudio.ca',
  };

  const P = window.MCS_PRODUCTS || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const cad = (n) => '$' + n.toLocaleString('en-CA');
  const escH = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---- Header ----
  const hd = $('.hd');
  const onScroll = () => hd && hd.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const menuBtn = $('.menu-btn');
  const nav = $('#mnav');
  const setMenu = (open) => {
    if (!menuBtn) return;
    menuBtn.setAttribute('aria-expanded', open);
    nav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    menuBtn.textContent = open ? 'Close' : 'Menu';
  };
  menuBtn && menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));

  const dd = $('.dd');
  const ddBtn = $('.dd-btn');
  ddBtn && ddBtn.addEventListener('click', () => {
    const open = !dd.classList.contains('open');
    dd.classList.toggle('open', open);
    ddBtn.setAttribute('aria-expanded', open);
  });
  document.addEventListener('click', (e) => {
    if (dd && !dd.contains(e.target)) { dd.classList.remove('open'); ddBtn.setAttribute('aria-expanded', false); }
  });

  $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

  // ---- Cart (kept in this browser only) ----
  const KEY = 'mcs-cart';
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || '[]').filter((i) => P[i.sku]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };

  const drawer = $('#cart');
  const scrim = $('.scrim');
  let lastFocus = null;
  const openCart = () => {
    lastFocus = document.activeElement;
    scrim.hidden = false;
    requestAnimationFrame(() => { scrim.classList.add('show'); drawer.classList.add('open'); });
    drawer.setAttribute('aria-hidden', 'false');
    setTimeout(() => $('.x', drawer).focus(), 50);
  };
  const closeCart = () => {
    scrim.classList.remove('show');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    setTimeout(() => (scrim.hidden = true), 300);
    lastFocus && lastFocus.focus();
  };

  const renderCart = () => {
    const count = cart.reduce((a, i) => a + i.qty, 0);
    $$('[data-cart-count]').forEach((el) => { el.textContent = count; el.classList.toggle('has', count > 0); });
    const box = $('[data-cart-items]');
    if (!box) return;
    if (!cart.length) {
      box.innerHTML = `<div class="cart-empty"><p>Your cart is currently empty. Explore website templates, social media kits and client experience suites in the shop.</p></div>`;
    } else {
      box.innerHTML = cart.map((i) => {
        const p = P[i.sku];
        return `<div class="ci"><div class="ci-sw" style="background:${escH(p.c.bg)}"><span style="background:${escH(p.c.panel)}"></span><span style="background:${escH(p.c.img1)}"></span></div>
          <div><h3>${escH(p.name)}</h3><p>${escH(p.kind)}</p></div>
          <div class="ci-r"><b>${cad(p.price * i.qty)}</b><button data-remove="${escH(i.sku)}">Remove</button></div></div>`;
      }).join('');
    }
    $('[data-cart-total]').textContent = cad(cart.reduce((a, i) => a + P[i.sku].price * i.qty, 0));
    $('[data-checkout]').disabled = !cart.length;
    $('[data-checkout-note]').hidden = true;
    $$('[data-add]').forEach((b) => {
      const inCart = cart.some((i) => i.sku === b.dataset.add);
      b.textContent = inCart ? 'Added to cart' : 'Add to cart';
      b.classList.toggle('added', inCart);
    });
  };

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-add],[data-remove],[data-cart-open],[data-cart-close],[data-checkout]');
    if (!t) return;
    if (t.matches('[data-add]')) {
      const sku = t.dataset.add;
      if (!cart.some((i) => i.sku === sku)) cart.push({ sku, qty: 1 }); // one licence per template
      save(); renderCart(); openCart();
    } else if (t.matches('[data-remove]')) {
      cart = cart.filter((i) => i.sku !== t.dataset.remove);
      save(); renderCart();
    } else if (t.matches('[data-cart-open]')) openCart();
    else if (t.matches('[data-cart-close]')) closeCart();
    else if (t.matches('[data-checkout]')) {
      const url = CONFIG.checkoutUrl(cart);
      if (url) { location.href = url; return; }
      const note = $('[data-checkout-note]');
      note.textContent = `Online checkout is launching soon. To purchase today, email ${CONFIG.email} with your selection and we will send a secure payment link.`;
      note.hidden = false;
    }
  });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (drawer.classList.contains('open')) closeCart();
    else if (nav && nav.classList.contains('open')) setMenu(false);
  });
  renderCart();

  // ---- Shop filters ----
  const grid = $('[data-grid]');
  $$('[data-filter]').forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.filter;
    $$('[data-filter]').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    $$('.pc', grid).forEach((c) => (c.hidden = f !== 'all' && c.dataset.tag !== f));
  }));

  // ---- Contact: preselect a service from ?service= ----
  try {
    const s = new URLSearchParams(location.search).get('service');
    const box = s && $(`input[name="services"][value="${CSS.escape(s)}"]`);
    if (box) box.checked = true;
  } catch (e) {}

  // ---- Forms ----
  const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  $$('form[data-form]').forEach((form) => form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = $('.form-msg', form);
    msg.className = 'form-msg';
    let bad = null;
    $$('[required]', form).forEach((f) => {
      const ok = f.type === 'email' ? validEmail(f.value.trim()) : f.value.trim() !== '';
      f.setAttribute('aria-invalid', !ok);
      if (!ok && !bad) bad = f;
    });
    if (bad) {
      msg.classList.add('err');
      msg.textContent = bad.type === 'email' ? 'Please enter a valid email address, such as name@business.com.' : 'Please complete the highlighted fields.';
      bad.focus();
      return;
    }
    const kind = form.dataset.form;
    const endpoint = kind === 'enquiry' ? CONFIG.enquiryEndpoint : CONFIG.listEndpoint;
    const btn = $('button[type=submit]', form);
    if (!endpoint) {
      msg.classList.add('err');
      msg.textContent = `Online submissions are not yet available. Please email ${CONFIG.email} and we will respond within two business days.`;
      return;
    }
    btn.disabled = true;
    const label = btn.textContent;
    btn.textContent = 'Sending…';
    try {
      const data = new FormData(form);
      data.append('form', kind);
      const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      msg.classList.add('ok');
      msg.textContent = {
        enquiry: 'Thank you. Your inquiry has been received and we will be in touch within two business days.',
        guide: 'Thank you. The Visibility Audit is on its way to your inbox.',
        newsletter: 'Thank you for subscribing. Your first Studio Letter arrives at the start of next month.',
      }[kind];
    } catch (err) {
      msg.classList.add('err');
      msg.textContent = `Your submission could not be sent. Please check your connection and try again, or email ${CONFIG.email}.`;
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
  }));
  $$('form[data-form] [required]').forEach((f) => f.addEventListener('input', () => f.removeAttribute('aria-invalid')));
}
