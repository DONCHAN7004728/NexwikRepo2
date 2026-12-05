// Hindi for the home page and the sign-in / sign-up box.
// The page is drawn in English; when Hindi is chosen, visible text and placeholders found in the
// dictionary below are swapped for their Hindi version (also text that appears later, such as
// countdowns and messages). Anything not in the dictionary stays in English. The policy pages and the
// merchant application itself remain in English.
(function () {
  const KEY = 'nx-lang';
  const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  window.nxLang = () => (saved() === 'hi' ? 'hi' : 'en');
  window.nxSetLang = (l) => { try { localStorage.setItem(KEY, l === 'hi' ? 'hi' : 'en'); } catch { /* private mode */ } document.documentElement.lang = l === 'hi' ? 'hi' : 'en'; };
  document.documentElement.lang = window.nxLang();

  const HI = window.NX_HI || {};
  // Text that contains a changing number.
  const PATTERNS = [
    [/^Resend code \((\d+)s\)$/, (m) => `कोड दोबारा भेजें (${m[1]} सेकंड)`],
    [/^Incorrect code\. (\d+) attempts? left\.$/, (m) => `गलत कोड। ${m[1]} प्रयास बाकी।`],
    [/^Please wait (\d+) seconds before requesting a new code\.$/, (m) => `नया कोड माँगने से पहले ${m[1]} सेकंड रुकें।`],
    [/^Last (\d+) months’ bank statement$/, (m) => `पिछले ${m[1]} महीनों का बैंक स्टेटमेंट`],
    [/^© (\d{4}) Nexwik Private Limited\. All Rights Reserved\.$/, (m) => `© ${m[1]} Nexwik Private Limited. सर्वाधिकार सुरक्षित।`],
  ];
  const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim();
  const tr = (s) => {
    const k = norm(s);
    if (!k) return null;
    if (Object.prototype.hasOwnProperty.call(HI, k)) return HI[k];
    for (const [re, f] of PATTERNS) { const m = k.match(re); if (m) return f(m); }
    return null;
  };
  const ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];
  const active = () => window.nxLang() === 'hi' && document.body.classList.contains('landing');
  const skip = (el) => !el || el.closest('[data-notr], script, style');

  function doText(n) {
    if (skip(n.parentElement)) return;
    const t = tr(n.nodeValue);
    if (t !== null && t !== norm(n.nodeValue)) n.nodeValue = n.nodeValue.match(/^\s*/)[0] + t + n.nodeValue.match(/\s*$/)[0];
  }
  function doEl(el) {
    if (skip(el)) return;
    for (const a of ATTRS) { const v = el.getAttribute(a); if (v) { const t = tr(v); if (t !== null) el.setAttribute(a, t); } }
  }
  function apply(root) {
    if (!active() || !root) return;
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1) return;
    doEl(root);
    root.querySelectorAll('*').forEach(doEl);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) doText(n);
  }
  const start = () => {
    new MutationObserver((muts) => {
      if (!active()) return;
      for (const m of muts) {
        if (m.type === 'characterData') doText(m.target);
        else m.addedNodes.forEach(apply);
      }
    }).observe(document.body, { subtree: true, childList: true, characterData: true });
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  window.nxI18n = { apply, tr };
})();
