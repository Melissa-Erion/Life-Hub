/* M Creative Studio theme: header, mobile menu, services dropdown, contact preselect. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const hd = $('.hd');
  const onScroll = () => hd && hd.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const menuBtn = $('.menu-btn');
  const nav = $('#mnav');
  const setMenu = (open) => {
    if (!menuBtn || !nav) return;
    menuBtn.setAttribute('aria-expanded', open);
    nav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    menuBtn.textContent = open ? 'Close' : 'Menu';
  };
  menuBtn && menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  const closeAll = (except) => $$('.dd.open').forEach((x) => {
    if (x === except) return;
    x.classList.remove('open');
    $('.dd-btn', x).setAttribute('aria-expanded', false);
  });
  $$('.dd').forEach((dd) => {
    const btn = $('.dd-btn', dd);
    btn && btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !dd.classList.contains('open');
      closeAll(dd);
      dd.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open);
    });
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.dd')) closeAll(); });

  // Contact: tick the service named in ?service=
  try {
    const s = new URLSearchParams(location.search).get('service');
    if (s) {
      const box = $$('input[data-slug]').find((i) => i.dataset.slug === s || i.dataset.slug.startsWith(s) || s.startsWith(i.dataset.slug));
      if (box) box.checked = true;
    }
  } catch (e) {}
})();
