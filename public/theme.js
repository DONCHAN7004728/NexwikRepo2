// Light / dark switch shared by the merchant app, policy pages and admin (same choice as the homepage: nx-theme).
(function () {
  const KEY = 'nx-theme';
  const get = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const put = (v) => { try { localStorage.setItem(KEY, v); } catch { /* private mode */ } };
  if (!window.nxApplyTheme) {
    window.nxApplyTheme = (t) => {
      document.documentElement.dataset.theme = t === 'dark' ? 'dark' : 'light';
      document.querySelector('meta[name=theme-color]')?.setAttribute('content', t === 'dark' ? '#05060b' : '#f2f4fa');
    };
    window.nxApplyTheme(get() || 'dark');
  }
  const sync = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    document.querySelectorAll('[data-nx-theme]').forEach((b) => { b.setAttribute('aria-pressed', String(dark)); b.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme'); b.title = dark ? 'Light theme' : 'Dark theme'; });
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-nx-theme]');
    if (!b) return;
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    const go = () => { window.nxApplyTheme(next); put(next); sync(); };
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(go); else go();
  });
  document.addEventListener('DOMContentLoaded', sync);
  new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();
