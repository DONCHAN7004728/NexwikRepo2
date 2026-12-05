// Motion for the signed-in onboarding pages (body.app): press ripple and number count-up (the cursor is in lux.js).
// Everything moves with transform / opacity only (composited, no layout), runs in requestAnimationFrame,
// stops when idle, and is off for "reduce motion".
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const onApp = () => document.body.classList.contains('app');

  // ---------------------------------------------------------------- press ripple on buttons
  addEventListener('pointerdown', (e) => {
    if (reduce.matches || !onApp()) return;
    const b = e.target.closest && e.target.closest('button.primary, .btn.primary, .task button, .flow-foot button, label.drop');
    if (!b || b.disabled) return;
    const r = b.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 2;
    const dot = document.createElement('span');
    dot.className = 'nx-ripple';
    dot.style.width = dot.style.height = size + 'px';
    dot.style.left = (e.clientX - r.left - size / 2) + 'px';
    dot.style.top = (e.clientY - r.top - size / 2) + 'px';
    b.appendChild(dot);
    dot.addEventListener('animationend', () => dot.remove(), { once: true });
  }, { passive: true });

  // ---------------------------------------------------------------- count-up numbers ([data-count])
  window.nxCountUp = (root) => {
    (root || document).querySelectorAll('[data-count]').forEach((el) => {
      const end = +el.dataset.count, suffix = el.dataset.suffix || '';
      if (reduce.matches || !end) { el.textContent = end + suffix; return; }
      const t0 = performance.now(), dur = 900;
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(end * e) + suffix;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  };
})();
