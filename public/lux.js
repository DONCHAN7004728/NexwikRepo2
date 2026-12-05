// Premium motion for every merchant page (home, sign-in, policies, onboarding, completion):
//   smooth inertial scrolling, magnetic buttons, a spotlight on cards,
//   page transitions, a brand curtain after sign-in and submission, scroll reveals, word-by-word headings,
//   a reading-progress bar.
// Everything animates transform / opacity (composited), runs in requestAnimationFrame and stops when idle.
// "Reduce motion" turns it all off; touch screens get no magnet or smooth scrolling.
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const calm = () => reduce.matches;
  const lux = (window.lux = { busy: false });
  const raf = (f) => requestAnimationFrame(f);
  const frames = (n = 2) => new Promise((r) => { const k = () => (--n <= 0 ? r() : raf(k)); raf(k); });
  document.documentElement.classList.add('lux');

  // ------------------------------------------------------------------ smooth scrolling (wheel only)
  let sy = 0, ty = 0, sraf = 0, lastSet = null;
  const maxY = () => document.documentElement.scrollHeight - innerHeight;
  function canScroll(el, dy) {
    for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      if (el.scrollHeight <= el.clientHeight + 1) continue;
      const oy = getComputedStyle(el).overflowY;
      if (oy !== 'auto' && oy !== 'scroll') continue;
      if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
    }
    return false;
  }
  function sframe() {
    // Something else moved the page (keyboard, scroll bar, a link, scrollTo): hand over to it.
    if (lastSet !== null && Math.abs(scrollY - lastSet) > 2) { sraf = 0; lastSet = null; return; }
    sy += (ty - sy) * 0.11;
    if (Math.abs(ty - sy) < 0.4) sy = ty;
    window.scrollTo(0, sy);
    lastSet = scrollY;
    if (sy !== ty) sraf = raf(sframe); else { sraf = 0; lastSet = null; }
  }
  // Turned off: the browser's own scrolling is smoother and never lags behind the hand.
  if (false) addEventListener('wheel', (e) => {
    if (calm() || !fine.matches || e.ctrlKey || e.defaultPrevented) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (document.body.classList.contains('modal-open') || document.querySelector('.mail-modal, .pwmodal')) return;
    const t = e.target;
    if (t.closest && t.closest('select, [data-native-scroll]')) return;
    if (canScroll(t, e.deltaY)) return;
    e.preventDefault();
    if (!sraf) { sy = ty = scrollY; lastSet = null; }
    const d = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
    ty = Math.max(0, Math.min(maxY(), ty + d));
    if (!sraf) sraf = raf(sframe);
  }, { passive: false });

  // ------------------------------------------------------------------ hover effects follow the mouse (the normal pointer is unchanged)
  addEventListener('pointermove', (e) => {
    if (calm() || !fine.matches || e.pointerType !== 'mouse') return;
    magnet(e);
    spotlight(e);
  }, { passive: true });
  lux.refreshCursor = () => {};

  // ------------------------------------------------------------------ magnetic buttons
  const MAG = 'button.primary, a.primary, .btn.primary, .nx-btn, .flow-foot button, .task button, .nx-theme, #logout';
  let magEl = null, magRect = null;
  function release() { if (magEl) { magEl.style.setProperty('--mgx', '0px'); magEl.style.setProperty('--mgy', '0px'); magEl = null; } }
  function magnet(e) {
    const el = e.target.closest && e.target.closest(MAG);
    if (el !== magEl) {
      release();
      if (!el || el.disabled) return;
      magEl = el; el.classList.add('lux-mag');
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el).translate.split(' ');
      magRect = { cx: r.left + r.width / 2 - (parseFloat(cs[0]) || 0), cy: r.top + r.height / 2 - (parseFloat(cs[1]) || 0), w: r.width, h: r.height };
    }
    if (!magEl) return;
    const k = 0.28, lim = Math.min(12, magRect.w * 0.12);
    const dx = Math.max(-lim, Math.min(lim, (e.clientX - magRect.cx) * k));
    const dy = Math.max(-8, Math.min(8, (e.clientY - magRect.cy) * k));
    magEl.style.setProperty('--mgx', dx.toFixed(1) + 'px');
    magEl.style.setProperty('--mgy', dy.toFixed(1) + 'px');
  }
  // The page moved under a still mouse: let go of the magnet.
  addEventListener('scroll', () => {
    if (magEl) release();
  }, { passive: true });

  // ------------------------------------------------------------------ spotlight that follows the cursor on cards
  const SPOT = '.lux-spot';
  function spotlight(e) {
    const el = e.target.closest && e.target.closest(SPOT);
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--sx', (e.clientX - r.left).toFixed(0) + 'px');
    el.style.setProperty('--sy', (e.clientY - r.top).toFixed(0) + 'px');
  }

  // ------------------------------------------------------------------ page transitions
  // A soft cross-fade with depth between pages (View Transitions, where the browser has them).
  lux.transition = (fn) => {
    if (lux.busy || calm() || !document.startViewTransition || document.hidden) return Promise.resolve().then(fn);
    let out;
    const vt = document.startViewTransition(async () => { out = await fn(); });
    vt.finished.finally(() => lux.refreshCursor());
    return vt.updateCallbackDone.then(() => out);
  };

  // A brand curtain for the big moments: signing in, and submitting the application.
  lux.curtain = async (fn, text = '') => {
    if (calm() || lux.busy) return fn();
    lux.busy = true;
    const c = document.createElement('div');
    c.className = 'lux-curtain';
    c.setAttribute('aria-hidden', 'true');
    c.innerHTML = `<div class="lux-curtain-in"><img src="/img/nexwik-mark-clear.png" alt=""><span></span><i></i></div>`;
    c.querySelector('span').textContent = text;
    document.body.appendChild(c);
    await frames(2);
    c.classList.add('in');
    await new Promise((r) => setTimeout(r, 620));
    document.body.classList.add('lux-hold'); // the new page waits behind the curtain, then animates in
    try { return await fn(); } finally {
      await new Promise((r) => setTimeout(r, 380));
      await frames(2);
      document.body.classList.remove('lux-hold');
      c.classList.add('out');
      setTimeout(() => c.remove(), 900);
      lux.busy = false;
      lux.refreshCursor();
    }
  };

  // ------------------------------------------------------------------ scroll reveals and word-by-word headings
  const REVEAL = 'body:not(.landing) :is(.card, .slot, .task, .person, .fixgroup, .done-card, .stages, .guide, .note, .formcheck, .bankacc, .legal h2, .legal h3, .legal p, .legal li, .legal table, .legal details, .lp-foot .wrap > *)';
  const CARDS = 'body.app :is(.slot, .card, .person, .fixgroup, .done-card, .guide, .note), .legal-page .legal section';
  const HEADS = 'body:not(.landing) h1, .nx-hero h1, .nx-head h2, .nx-ready h2';
  const io = new IntersectionObserver((list) => {
    let i = 0;
    for (const en of list) {
      if (!en.isIntersecting) continue;
      const el = en.target;
      io.unobserve(el);
      if (el.classList.contains('lux-words')) { el.classList.add('lux-go'); continue; }
      el.style.setProperty('--lux-d', `${Math.min(i++, 5) * 55}ms`);
      el.classList.replace('lux-pre', 'lux-in');
      setTimeout(() => { el.classList.replace('lux-in', 'lux-done'); el.style.removeProperty('--lux-d'); }, 1300);
    }
  }, { threshold: 0.04, rootMargin: '0px 0px -2% 0px' });

  function splitWords(h) {
    if (h.dataset.luxw === h.textContent) return;
    // A heading painted with a gradient keeps its text whole (splitting would break the gradient): it rises as one.
    const cs = getComputedStyle(h);
    if ((cs.webkitBackgroundClip || cs.backgroundClip) === 'text') { h.classList.add('lux-rise'); return; }
    let n = 0;
    const wrap = (node) => {
      const outer = document.createElement('span'); outer.className = 'lw';
      const inner = document.createElement('span'); inner.style.setProperty('--w', n++);
      outer.appendChild(inner);
      return [outer, inner];
    };
    for (const node of [...h.childNodes]) {
      if (node.nodeType === 3) {
        const parts = node.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        for (const p of parts) {
          if (!p) continue;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); continue; }
          const [o, i] = wrap(); i.textContent = p; frag.appendChild(o);
        }
        node.replaceWith(frag);
      } else if (node.nodeType === 1 && node.tagName !== 'BR' && !node.classList.contains('lw')) {
        const [o, i] = wrap(); node.replaceWith(o); i.appendChild(node);
      }
    }
    h.classList.add('lux-words');
    h.dataset.luxw = h.textContent;
  }

  let scanQueued = false;
  function scan() {
    scanQueued = false;
    if (calm()) return;
    const vh = innerHeight;
    document.querySelectorAll(HEADS).forEach((h) => {
      if (h.closest('.lux-intro, .lux-curtain, .modal')) return;
      if (h.dataset.luxw === h.textContent) return;
      splitWords(h);
      if (!h.classList.contains('lux-words')) return;
      const r = h.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0 && !h.closest('[data-reveal]:not(.in), .nx-head:not(.in)')) frames(2).then(() => h.classList.add('lux-go'));
      else io.observe(h);
    });
    document.querySelectorAll(REVEAL).forEach((el) => {
      if (el.dataset.lux) return;
      el.dataset.lux = '1';
      if (el.closest('.lux-pre, .modal, .mail-modal')) return;
      const r = el.getBoundingClientRect();
      if (r.height && r.top > vh * 0.94) { el.classList.add('lux-pre'); io.observe(el); }
    });
    document.querySelectorAll(CARDS).forEach((el) => el.classList.add('lux-spot'));
  }
  const queue = () => { if (!scanQueued) { scanQueued = true; raf(scan); } };
  new MutationObserver(queue).observe(document.body, { childList: true, subtree: true });
  addEventListener('load', queue);

  // ------------------------------------------------------------------ reading progress (onboarding and policy pages)
  let bar = null, ptick = false;
  function progress() {
    ptick = false;
    if (!bar) { bar = document.createElement('div'); bar.className = 'lux-progress'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar); }
    const max = maxY();
    bar.style.transform = `scaleX(${max > 40 ? (scrollY / max).toFixed(4) : 0})`;
  }
  addEventListener('scroll', () => { if (!ptick) { ptick = true; raf(progress); } }, { passive: true });
})();
