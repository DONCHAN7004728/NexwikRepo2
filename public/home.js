// Nexwik home page: theme switch, mobile menu, scroll reveal, count-up numbers, active menu link, back-to-top.
(function () {
  const KEY = 'nx-theme';
  const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const store = (v) => { try { localStorage.setItem(KEY, v); } catch { /* private mode */ } };
  // Dark is the default; a visitor's own choice is remembered.
  window.nxApplyTheme = (t) => {
    document.documentElement.dataset.theme = t === 'dark' ? 'dark' : 'light';
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', t === 'dark' ? '#05060d' : '#f6f7fc');
  };
  window.nxApplyTheme(saved() || 'dark');

  window.enhanceHome = function enhanceHome(root) {
    const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups = [];

    // Light / dark switch
    const sw = $('.nx-theme');
    const sync = () => { const light = document.documentElement.dataset.theme === 'light'; sw?.setAttribute('aria-pressed', String(light)); sw?.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme'); };
    if (sw) sw.onclick = () => { const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'; window.nxApplyTheme(next); store(next); sync(); };
    sync();

    // Mobile menu
    const nav = $('.nx-nav'), burger = $('.nx-burger');
    if (burger) burger.onclick = () => { nav.classList.toggle('open'); burger.setAttribute('aria-expanded', String(nav.classList.contains('open'))); };
    $$('.nx-links a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));

    // Scroll reveal, with a small stagger inside groups
    $$('[data-stagger]').forEach((g) => [...g.children].forEach((c, i) => { c.setAttribute('data-reveal', c.getAttribute('data-reveal') || ''); c.style.setProperty('--d', `${i * 0.09}s`); }));
    const count = (el) => {
      const m = el.textContent.trim().match(/^([\d.]+)(.*)$/);
      if (!m || reduce) return;
      const end = parseFloat(m[1]), suffix = m[2], t0 = performance.now(), dur = 1600;
      const step = (t) => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = `${Math.round(end * e)}${suffix}`; if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      if (en.target.matches('[data-count]')) count(en.target);
      io.unobserve(en.target);
    }), { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    $$('[data-reveal], [data-count], .nx-steps, .nx-head').forEach((el) => (reduce ? el.classList.add('in') : io.observe(el)));
    cleanups.push(() => io.disconnect());

    // Sticky menu shadow, active section link, back-to-top button
    const links = $$('.nx-links a[data-scroll]');
    const sections = links.map((a) => document.getElementById(a.dataset.scroll)).filter(Boolean);
    const top = $('.nx-top');
    const onScroll = () => {
      nav?.classList.toggle('scrolled', window.scrollY > 10);
      top?.classList.toggle('show', window.scrollY > 700);
      let cur = sections[0]?.id;
      for (const s of sections) if (s.getBoundingClientRect().top < 140) cur = s.id;
      links.forEach((a) => a.classList.toggle('on', a.dataset.scroll === cur));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener('scroll', onScroll));
    if (top) top.onclick = () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    onScroll();

    // Reading progress bar and parallax layers, updated once per frame while scrolling
    const bar = $('.nx-progress');
    const layers = $$('[data-parallax]');
    let ticking = false;
    const frame = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar?.style.setProperty('--p', max > 0 ? (scrollY / max).toFixed(4) : 0);
      if (reduce) return;
      for (const el of layers) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > innerHeight + 200) continue;
        const k = parseFloat(el.dataset.parallax) || 0.15;
        const off = (r.top + r.height / 2 - innerHeight / 2) * -k;
        el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0)`;
      }
    };
    const onFrame = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
    window.addEventListener('scroll', onFrame, { passive: true });
    window.addEventListener('resize', onFrame);
    cleanups.push(() => { window.removeEventListener('scroll', onFrame); window.removeEventListener('resize', onFrame); });
    frame();

    // Cards tilt towards the cursor, with a spotlight that follows it (mouse only)
    if (!reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      $$('.nx-card').forEach((c) => {
        c.addEventListener('pointermove', (e) => {
          const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          c.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`); c.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
          c.style.setProperty('--ry', `${((x - 0.5) * 8).toFixed(2)}deg`); c.style.setProperty('--rx', `${((0.5 - y) * 8).toFixed(2)}deg`);
          c.classList.add('tilt');
        });
        c.addEventListener('pointerleave', () => { c.classList.remove('tilt'); c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
      });
    }

    return () => cleanups.forEach((f) => f());
  };
})();
