// Nexwik homepage behaviour (dark-first redesign): theme, phone menu, the hero's live 3D and its reading cards,
// partners, the counter feed and the collection QR. mount(root) returns a cleanup for when the page is left.
export function mount(root) {
  const $ = (s) => root.querySelector(s);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const icon = (id, s = 16) => `<svg width="${s}" height="${s}"><use href="#${id}"/></svg>`;
  const timers = [], observers = [];
  const IO = (cb) => { const o = new IntersectionObserver(cb); observers.push(o); return o; };

  // theme: the site's own switch (html[data-theme], remembered as nx-theme); dark unless light was chosen
  const themeBtn = $('.h-theme');
  const sync = () => themeBtn.setAttribute('aria-label', document.documentElement.dataset.theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
  sync();
  themeBtn.onclick = () => { const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'; window.nxApplyTheme?.(next); try { localStorage.setItem('nx-theme', next); } catch { /* private mode */ } sync(); };

  // phone menu
  const menu = $('#h-menu'), burger = $('.h-burger');
  const setMenu = (open) => { menu.hidden = !open; burger.setAttribute('aria-expanded', String(open)); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); document.body.classList.toggle('h-menu-open', open); };
  burger.onclick = () => setMenu(menu.hidden);
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

  // back to top
  const top = $('.h-totop');
  const onScroll = () => top.classList.toggle('h-show', window.scrollY > 900);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  top.onclick = () => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });

  // ---------------------------------------------------------------- hero: the 3D tool and the two reading cards beside it
  const READINGS = [
    {
      w1: `<div class="h-top"><span class="h-t">Cash<br>withdrawal</span><span class="h-tools">${icon('i-dots', 14)}<span class="h-go">${icon('i-arrow', 13)}</span></span></div>
        <div class="h-big">₹2,500</div><span class="h-ok-pill">Approved</span>
        <div class="h-ticks">${[30, 52, 40, 70, 58, 88, 64, 100, 76, 60, 82, 46].map((h) => `<i style="height:${h}%"></i>`).join('')}</div>`,
      w2: `<div class="h-top"><span class="h-t">At this counter</span><span class="h-tools"><span class="h-go">${icon('i-arrow', 13)}</span></span></div>
        <div style="margin-top:10px"><div class="h-row"><span>Card</span><span class="h-mono" style="letter-spacing:.02em">RuPay ···· 4821</span></div>
        <div class="h-row"><span>Receipt</span><span class="h-mono" style="letter-spacing:.02em">NX 2041 7738</span></div>
        <div class="h-row"><span>Time</span><span class="h-mono" style="letter-spacing:.02em">3.2 s</span></div></div>`,
    },
    {
      w1: `<div class="h-top"><span class="h-t">Aadhaar<br>check</span><span class="h-tools">${icon('i-dots', 14)}<span class="h-go">${icon('i-arrow', 13)}</span></span></div>
        <div class="h-big" style="display:flex;align-items:center;gap:10px"><span style="color:var(--accent)">${icon('i-finger', 30)}</span>Match</div>
        <span class="h-mono" style="letter-spacing:.04em">XXXX XXXX 7316</span>`,
      w2: `<div class="h-top"><span class="h-t">AePS withdrawal</span><span class="h-tools"><span class="h-go">${icon('i-arrow', 13)}</span></span></div>
        <div class="h-big">₹1,000</div><span class="h-ok-pill">Fingerprint verified</span>`,
    },
  ];
  const w1 = $('#w1'), w2 = $('#w2'), nameEl = $('#toolname'), stage = $('#stage');
  function showReadings(i) {
    [w1, w2].forEach((w) => w.classList.add('h-out'));
    setTimeout(() => { w1.innerHTML = READINGS[i].w1; w2.innerHTML = READINGS[i].w2; [w1, w2].forEach((w) => w.classList.remove('h-out')); }, reduced ? 0 : 260);
  }
  w1.innerHTML = READINGS[0].w1; w2.innerHTML = READINGS[0].w2;
  const NAMES = ['Micro ATM', 'AePS scanner'];
  let hero = null, idx = 0;
  function go(d) {
    idx = (idx + d + NAMES.length) % NAMES.length;
    nameEl.textContent = NAMES[idx]; showReadings(idx);
    if (hero) hero.show(idx);
    else stage.classList.toggle('h-scan', idx === 1);
  }
  $('#next').addEventListener('click', () => go(1));
  $('#prev').addEventListener('click', () => go(-1));
  const pauseBtn = $('#pause');
  pauseBtn.addEventListener('click', () => {
    if (!hero) return;
    hero.pause(!hero.paused);
    pauseBtn.innerHTML = icon(hero.paused ? 'i-play' : 'i-pause');
    pauseBtn.setAttribute('aria-label', hero.paused ? 'Play motion' : 'Pause motion');
  });
  if (reduced) pauseBtn.innerHTML = icon('i-play');
  // Keep the first render light; data-saver, reduced-motion and low-end devices stay on the poster.
  const lowEnd = (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
  const connection = navigator.connection;
  const saveData = connection?.saveData || ['slow-2g', '2g'].includes(connection?.effectiveType);
  const idle = (f) => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 3000 }) : setTimeout(f, 1800));
  if (lowEnd || reduced || saveData) stage.classList.add('h-nogl');
  else {
    const loadHero = () => idle(() => {
      if (!root.isConnected || document.hidden) return;
      import('/hero3d.js?v=20261205a').then(({ mountHero }) => {
        if (!root.isConnected) return;
        hero = mountHero($('#hero3d'), { reduced, onReady: () => stage.classList.add('h-live') });
        if (!hero) stage.classList.add('h-nogl');
        else if (idx) hero.show(idx);
      }).catch((e) => { console.error('3D hero:', e); stage.classList.add('h-nogl'); });
    });
    if (document.readyState === 'complete') setTimeout(loadHero, 1500);
    else addEventListener('load', () => setTimeout(loadHero, 1500), { once: true });
  }

  // ---------------------------------------------------------------- partners
  const PARTNERS = [['cp1.jpeg', 'Razorpay', 'https://razorpay.com'], ['cp2.jpeg', 'Cashfree Payments', 'https://www.cashfree.com'], ['cp3.jpeg', 'Fino Payments Bank', 'https://www.finobank.com'], ['cp5.jpeg', 'K1 Pay India', 'https://www.k1payindia.com'], ['cp6.jpeg', 'PaySprint', 'https://paysprint.in'], ['cp7.jpeg', 'Kotak', 'https://www.kotak.com'], ['cp8.jpeg', 'IDFC FIRST Bank', 'https://www.idfcfirstbank.com'], ['cp9.jpeg', 'PayU', 'https://payu.in'], ['cp10.jpeg', 'Toshani', 'https://www.toshani.co.in'], ['cp11.jpeg', 'Pay2ALL Services', 'https://www.pay2all.in'], ['cp12.png', 'Book Nearby', 'https://www.booknearbys.com']];
  $('#track').innerHTML = [...PARTNERS, ...PARTNERS].map(([f, alt, url], i) => `<a href="${url}" target="_blank" rel="noopener"${i >= PARTNERS.length ? ' aria-hidden="true" tabindex="-1"' : ''}><img src="/img/partners/${f}" alt="${alt}" loading="lazy"></a>`).join('');

  // ---------------------------------------------------------------- the counter feed (a new transaction every 3 s)
  const FEED = [['i-bolt', 'Utility bill payment', '₹1,180'], ['i-phone', 'Mobile recharge', '₹299'], ['i-qr', 'Payment collection', '₹4,500'], ['i-atm', 'Micro ATM withdrawal', '₹2,000'], ['i-finger', 'AePS withdrawal', '₹1,000'], ['i-phone', 'DTH recharge', '₹350']];
  const feedEl = $('#feed'); let fi = 0;
  const rowHtml = ([ic, label, amt], cls = '') => `<div class="h-row ${cls}"><span class="h-ico">${icon(ic)}</span><span>${label} <span class="h-amt">${amt}</span></span><span class="h-ok-pill">Success</span></div>`;
  feedEl.innerHTML = FEED.slice(0, 4).map((r) => rowHtml(r)).join(''); fi = 4;
  let feedTimer = null;
  const feedTick = () => { feedEl.insertAdjacentHTML('afterbegin', rowHtml(FEED[fi++ % FEED.length], 'h-new')); if (feedEl.children.length > 4) feedEl.lastElementChild.remove(); };
  if (!reduced) IO(([e]) => { clearInterval(feedTimer); if (e.isIntersecting) { feedTimer = setInterval(feedTick, 3000); timers.push(feedTimer); } }).observe(feedEl);

  // ---------------------------------------------------------------- collection: a QR and the payments it brings in
  (() => {
    const n = 29, cells = []; let s = 11; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const finder = (x, y) => { for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) if (i === 0 || i === 6 || j === 0 || j === 6 || (i > 1 && i < 5 && j > 1 && j < 5)) cells.push([x + i, y + j]); };
    finder(0, 0); finder(n - 7, 0); finder(0, n - 7);
    const inFinder = (x, y) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
    for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) if (!inFinder(x, y) && rnd() > 0.52) cells.push([x, y]);
    $('#qr').innerHTML = `<path fill="#0b1022" d="${cells.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join('')}"/>`;
    const PAY = [['₹1,250 received', 'UPI · Anil S.'], ['₹640 received', 'UPI · Meena K.'], ['₹2,100 received', 'UPI · R. Traders'], ['₹380 received', 'UPI · Sahil P.']];
    let k = 0; const t = $('#toast');
    if (!reduced) IO(([e]) => {
      clearInterval(t._i);
      if (e.isIntersecting) timers.push(t._i = setInterval(() => { k = (k + 1) % PAY.length; $('#toast-amt').textContent = PAY[k][0]; $('#toast-from').textContent = PAY[k][1]; t.classList.remove('h-swap'); void t.offsetWidth; t.classList.add('h-swap'); }, 3200));
    }).observe(t);
  })();

  return () => {
    timers.forEach(clearInterval); observers.forEach((o) => o.disconnect());
    removeEventListener('scroll', onScroll);
    document.body.classList.remove('h-menu-open');
    if (hero) hero.destroy();
  };
}
