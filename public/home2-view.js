// Nexwik homepage markup (dark-first redesign). Built by renderLanding() in app.js; behaviour in /home2.js.
window.nxHomeHtml = function ({ site = {}, options = [], hi = false, legal = '' } = {}) {
  const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const year = new Date().getFullYear();
  const li = (icon, label, value) => `<li><span class="h-ico"><svg width="18" height="18"><use href="#${icon}"/></svg></span><div><small>${label}</small>${value}</div></li>`;
  const phone = String(site.supportPhone || '');
  const contacts = `<ul class="h-clist">${[
    site.supportEmail ? li('i-mail', 'Email', `<a class="h-link" href="mailto:${esc(site.supportEmail)}">${esc(site.supportEmail)}</a>`) : '',
    phone ? li('i-call', 'Phone', `<a class="h-link" href="tel:${esc(phone.replace(/[^+\d]/g, ''))}">${esc(phone)}</a>`) : '',
    site.address ? li('i-pin', 'Address', `<span>${esc(site.address)}</span>`) : '',
  ].join('')}</ul>`;
  options = options.map((o) => `<option>${esc(o)}</option>`).join('');
  return `<div class="nx2" id="home">
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <symbol id="i-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></symbol>
    <symbol id="i-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></symbol>
    <symbol id="i-chevl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></symbol>
    <symbol id="i-pause" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6v12M15 6v12"/></symbol>
    <symbol id="i-play" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z"/></symbol>
    <symbol id="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></symbol>
    <symbol id="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></symbol>
    <symbol id="i-menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 8h16M4 16h16"/></symbol>
    <symbol id="i-dots" viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="7" r="1.4"/><circle cx="15" cy="7" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/><circle cx="9" cy="17" r="1.4"/><circle cx="15" cy="17" r="1.4"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></symbol>
    <symbol id="i-finger" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6.5 9.5a5.5 5.5 0 0 1 11 0v3"/><path d="M9 20c1.2-1.8 1.5-4 1.5-6.5v-4a1.5 1.5 0 0 1 3 0V13"/><path d="M13.5 16c0 1.8-.4 3.3-1.2 4.6"/><path d="M6.5 13v.5c0 1.6-.3 3-.9 4.2"/><path d="M17.5 15.5c-.1 1.6-.5 3-1.1 4.2"/></symbol>
    <symbol id="i-bolt" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/></symbol>
    <symbol id="i-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2" stroke-linecap="round"/></symbol>
    <symbol id="i-atm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><rect x="8.5" y="5" width="7" height="5" rx="1"/><path d="M9 13.5h.01M12 13.5h.01M15 13.5h.01M9 16.5h.01M12 16.5h.01M15 16.5h.01" stroke-width="2.2" stroke-linecap="round"/></symbol>
    <symbol id="i-qr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h2.5v2.5H14zM18 18h2.5v2.5H18zM18 14h2.5M14 20.5h2" stroke-linecap="round"/></symbol>
    <symbol id="i-shield" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6z"/><path d="m8.8 12 2.3 2.3 4.3-4.6" stroke-linecap="round"/></symbol>
    <symbol id="i-headset" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2"/><rect x="3.5" y="13" width="4" height="6" rx="1.5"/><rect x="16.5" y="13" width="4" height="6" rx="1.5"/><path d="M18.5 19c0 1.4-1.6 2-4 2"/></symbol>
    <symbol id="i-flow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h11l-3-3M20 17H9l3 3"/></symbol>
    <symbol id="i-eye" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></symbol>
    <symbol id="i-layers" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5" stroke-linecap="round"/></symbol>
    <symbol id="i-code" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13.5 5l-3 14"/></symbol>
    <symbol id="i-plug" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M9 3v4M15 3v4M6.5 7h11v3.5a5.5 5.5 0 0 1-11 0zM12 16v5"/></symbol>
    <symbol id="i-mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></symbol>
    <symbol id="i-call" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M5 4h3.5l1.8 4.5-2.3 1.5a11 11 0 0 0 6 6l1.5-2.3L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z"/></symbol>
    <symbol id="i-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></symbol>
  </defs>
</svg>

<a class="h-skip" href="#main">Skip to content</a>

<header class="h-nav">
  <div class="h-wrap">
    <a class="h-logo" href="#top" data-scroll="top" aria-label="Nexwik home"><img src="/img/nexwik-logo-clear.webp" alt="Nexwik: fintech for a better tomorrow" width="136" height="46"></a>
    <nav class="h-links" aria-label="Main">
      <a href="#top" data-scroll="top">Home</a><a href="#services" data-scroll="services">Services</a><a href="#about" data-scroll="about">About</a><a href="#solutions" data-scroll="solutions">Solutions</a><a href="#contact" data-scroll="contact">Contact</a>
    </nav>
    <div class="h-actions">
      <button class="h-round h-theme" type="button" aria-label="Switch to light theme"><svg class="h-moon" width="18" height="18"><use href="#i-moon" data-scroll="i-moon"/></svg><svg class="h-sun" width="18" height="18"><use href="#i-sun" data-scroll="i-sun"/></svg></button>
      <button class="h-round h-lang nx-lang" type="button" data-notr aria-label="${hi ? 'Switch to English' : 'हिंदी में देखें'}">${hi ? 'EN' : 'हिं'}</button>
      <a class="h-ghost h-login" href="#top" data-scroll="top" data-auth="signin">Login</a>
      <button class="h-round h-burger" type="button" aria-label="Open menu" aria-expanded="false"><svg width="20" height="20"><use href="#i-menu" data-scroll="i-menu"/></svg></button>
    </div>
  </div>
</header>
<div class="h-menu" id="h-menu" hidden>
  <nav aria-label="Menu"><a href="#top" data-scroll="top">Home</a><a href="#services" data-scroll="services">Services</a><a href="#about" data-scroll="about">About</a><a href="#solutions" data-scroll="solutions">Solutions</a><a href="#contact" data-scroll="contact">Contact</a></nav>
  <div class="h-menu-cta"><a class="h-ghost" href="#top" data-auth="signin">Login</a><a class="h-btn" href="#contact" data-auth="signup"><span class="h-ic"><svg width="18" height="18"><use href="#i-chev"/></svg></span>Get started</a></div>
</div>

<main id="main">
  <section class="h-hero" id="top" aria-label="Nexwik">
    <div class="h-hero-bg"></div><div class="h-beams"></div><div class="h-stars"></div>
    <div class="h-frame" aria-hidden="true"><i></i></div>
    <div class="h-wrap">
      <div class="h-hero-copy" data-enter>
        <h1>Your <span style="white-space:nowrap">all-in-one</span> financial hub</h1>
        <p class="h-lead">Seamlessly manage recharges, bill payments, investments, insurance and banking from a single, secure platform.</p>
        <div class="h-cta-row">
          <a class="h-btn" href="#contact" data-scroll="contact" data-auth="signup"><span class="h-ic"><svg width="18" height="18"><use href="#i-chev" data-scroll="i-chev"/></svg></span>Get started</a>
          <a class="h-link" href="#services" data-scroll="services">Explore our services</a>
        </div>
        <div class="h-facts">
          <div><b>500K+</b><span class="h-mono">Happy users</span></div>
          <div><b>25K+</b><span class="h-mono">Partner outlets</span></div>
          <div><b>21M+</b><span class="h-mono">Services delivered</span></div>
        </div>
      </div>
    </div>
    <div class="h-stage" id="stage">
      <div class="h-poster" aria-hidden="true"></div>
      <canvas id="hero3d" aria-label="A Nexwik counter tool in 3D. Drag to turn it."></canvas>
      <div class="h-widget h-w1" id="w1" aria-live="polite"></div>
      <div class="h-widget h-w2" id="w2"></div>
      <span class="h-drag-hint h-mono" aria-hidden="true">Drag to turn</span>
      <div class="h-switch" role="group" aria-label="Counter tool">
        <button type="button" id="prev" aria-label="Previous tool"><svg width="16" height="16"><use href="#i-chevl" data-scroll="i-chevl"/></svg></button>
        <span class="h-name" id="toolname">Micro ATM</span>
        <button type="button" id="next" aria-label="Next tool"><svg width="16" height="16"><use href="#i-chev" data-scroll="i-chev"/></svg></button>
        <span class="h-sep"></span>
        <button type="button" id="pause" aria-label="Pause motion"><svg width="16" height="16"><use href="#i-pause" data-scroll="i-pause"/></svg></button>
      </div>
    </div>
  </section>

  <section class="h-partners" aria-labelledby="h-partners">
    <div class="h-wrap">
      <p><b id="h-partners">Corporate partners</b>Trusted by leading financial institutions and payment providers</p>
      <div class="h-marquee"><div class="h-track" id="track"></div></div>
    </div>
  </section>

  <section class="h-sec" id="services" aria-labelledby="h-services">
    <div class="h-wrap">
      <div class="h-head"><h2 id="h-services">Explore our services</h2><p>A comprehensive suite of financial tools for your counter, all on one platform.</p></div>
      <div class="h-bento">
        <a class="h-card h-b-aeps" href="#contact" data-scroll="contact">
          <svg class="h-go" width="26" height="26"><use href="#i-arrow" data-scroll="i-arrow"/></svg>
          <h3>AePS</h3>
          <p>Aadhaar-enabled payments and cash withdrawal, confirmed with the customer’s fingerprint.</p>
          <div class="h-vis h-grid-lines" style="margin-inline:-30px;margin-bottom:-30px;padding:30px">
            <span class="h-plus" style="left:30px;top:30px"></span><span class="h-plus" style="right:30px;bottom:30px"></span>
            <div class="h-glow-under"></div>
            <div class="h-aeps-vis">
              <img src="/img/r/scanner.webp" alt="An Aadhaar fingerprint scanner" width="622" height="337" loading="lazy">
              <div class="h-reading">
                <span class="h-mono">Cash withdrawal · AePS</span>
                <span class="h-n">₹1,000</span>
                <span class="h-ok-pill">Fingerprint verified</span>
                <svg viewBox="0 0 300 90" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 80 C40 78 60 30 110 26 S190 64 230 40 280 18 300 22" fill="none" stroke="var(--accent)" stroke-width="2"/>
                  <path d="M0 80 C40 78 60 30 110 26 S190 64 230 40 280 18 300 22 V90 H0Z" fill="var(--glow)" opacity=".35"/>
                  <line x1="0" y1="89.5" x2="300" y2="89.5" stroke="var(--line-2)"/>
                </svg>
                <div class="h-axis h-mono"><span>09:00</span><span>21:00</span></div>
              </div>
            </div>
          </div>
        </a>
        <a class="h-card h-b-matm" href="#contact" data-scroll="contact">
          <div><h3>Micro ATM</h3><p>Instant cash withdrawal with a card-based Micro ATM at your counter.</p></div>
          <div class="h-side"><div class="h-glow-under"></div><img src="/img/r/microATM.webp" alt="A Nexwik Micro ATM printing a receipt" width="479" height="716" loading="lazy"></div>
          <svg class="h-go" width="26" height="26"><use href="#i-arrow" data-scroll="i-arrow"/></svg>
        </a>
        <a class="h-card h-b-util" href="#contact" data-scroll="contact">
          <div><h3>Utility payments</h3><p>Pay electricity, water, gas and every other utility bill.</p></div>
          <div class="h-side"><div class="h-glow-under"></div><img src="/img/r/meter.webp" alt="An electricity meter dial" width="537" height="561" loading="lazy"></div>
          <svg class="h-go" width="26" height="26"><use href="#i-arrow" data-scroll="i-arrow"/></svg>
        </a>
        <a class="h-card h-b-sm" href="#contact" data-scroll="contact">
          <svg class="h-go" width="26" height="26"><use href="#i-arrow" data-scroll="i-arrow"/></svg>
          <h3>Mobile recharge</h3><p>Top up mobile and DTH services in seconds.</p>
          <div class="h-vis h-sm-vis"><div class="h-glow-under"></div><img src="/img/r/phone.webp" alt="A phone showing recharge plans" width="323" height="700" loading="lazy"></div>
        </a>
        <a class="h-card h-b-sm" href="#contact" data-scroll="contact">
          <svg class="h-go" width="26" height="26"><use href="#i-arrow" data-scroll="i-arrow"/></svg>
          <h3>Collection</h3><p>Seamless payment collection for your business.</p>
          <div class="h-vis"><div class="h-qr-ui">
            <svg class="h-qr" id="qr" viewBox="0 0 29 29" shape-rendering="crispEdges" aria-hidden="true"></svg>
            <div class="h-toast" id="toast"><span class="h-c"><svg width="16" height="16"><use href="#i-check" data-scroll="i-check"/></svg></span><div><b id="toast-amt">₹1,250 received</b><small id="toast-from">UPI · Anil S.</small></div></div>
          </div></div>
        </a>
        <a class="h-card h-b-sm" href="#contact" data-scroll="contact">
          <svg class="h-go" width="26" height="26"><use href="#i-arrow" data-scroll="i-arrow"/></svg>
          <h3>PAN card</h3><p>Apply for new and duplicate PAN cards with ease.</p>
          <div class="h-vis h-sm-vis"><div class="h-glow-under"></div><img src="/img/r/pan.webp" alt="A PAN card" width="596" height="506" loading="lazy" style="max-height:200px"></div>
        </a>
      </div>
    </div>
  </section>

  <section class="h-sec" aria-labelledby="h-numbers" style="padding-top:0">
    <div class="h-wrap">
      <h2 id="h-numbers" class="h-head" style="font-size:clamp(2rem,3.6vw,3rem);margin-bottom:40px">Nexwik in numbers</h2>
      <div class="h-stats">
        <div class="h-stat"><div class="h-pic"><img src="/img/r/phone2.webp" alt="" width="407" height="700" loading="lazy"></div><div class="h-ruler"></div><h3><b>500K+</b> happy users</h3><p>People who recharge, pay bills and withdraw cash through Nexwik.</p></div>
        <div class="h-stat"><div class="h-pic"><img src="/img/r/counter.webp" alt="" width="836" height="677" loading="lazy"></div><div class="h-ruler"></div><h3><b>25K+</b> partner outlets</h3><p>Shops and counters across India that offer Nexwik services.</p></div>
        <div class="h-stat"><div class="h-pic"><img src="/img/r/coins.webp" alt="" width="666" height="326" loading="lazy"></div><div class="h-ruler"></div><h3><b>21M+</b> services delivered</h3><p>Recharges, bill payments, withdrawals and collections completed.</p></div>
      </div>
    </div>
  </section>

  <section class="h-sec h-alt" id="about" aria-labelledby="h-why">
    <div class="h-wrap h-why">
      <div class="h-intro">
        <h2 id="h-why">Why choose Nexwik?</h2>
        <p>The advantages that make us a trusted choice for thousands across India.</p>
        <div class="h-feed" id="feed" aria-label="Transactions at a Nexwik counter"></div>
      </div>
      <div class="h-hair">
        <div><span class="h-ico"><svg width="20" height="20"><use href="#i-headset" data-scroll="i-headset"/></svg></span><h3>Outstanding service</h3><p>Best-in-class customer support, available 24/7.</p></div>
        <div><span class="h-ico"><svg width="20" height="20"><use href="#i-shield" data-scroll="i-shield"/></svg></span><h3>Safety first</h3><p>A safe and secure banking experience.</p></div>
        <div><span class="h-ico"><svg width="20" height="20"><use href="#i-flow" data-scroll="i-flow"/></svg></span><h3>Seamless</h3><p>One app for all your financial needs.</p></div>
        <div><span class="h-ico"><svg width="20" height="20"><use href="#i-eye" data-scroll="i-eye"/></svg></span><h3>Transparent</h3><p>No hidden fees, complete transparency.</p></div>
      </div>
    </div>
  </section>

  <section class="h-sec" id="solutions" aria-labelledby="h-sol">
    <div class="h-wrap">
      <div class="h-head"><h2 id="h-sol">Premier business solutions</h2><p>Our core mission is to meet the unique needs of our customers with a diverse range of beneficial services.</p></div>
      <div class="h-sol">
        <div class="h-card h-diagram h-grid-lines" aria-hidden="true">
          <svg viewBox="0 0 1000 520" preserveAspectRatio="none">
            <defs><linearGradient id="ln" x1="0" x2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".9"/><stop offset="1" stop-color="var(--accent)" stop-opacity=".25"/></linearGradient></defs>
            <path id="p1" d="M300 260 C480 260 520 110 760 110" fill="none" stroke="url(#ln)" stroke-width="1.5"/>
            <path id="p2" d="M300 260 L760 260" fill="none" stroke="url(#ln)" stroke-width="1.5"/>
            <path id="p3" d="M300 260 C480 260 520 410 760 410" fill="none" stroke="url(#ln)" stroke-width="1.5"/>
            <circle r="4" fill="var(--accent)"><animateMotion dur="2.8s" repeatCount="indefinite"><mpath href="#p1" data-scroll="p1"/></animateMotion></circle>
            <circle r="4" fill="var(--accent)"><animateMotion dur="2.8s" begin="-.9s" repeatCount="indefinite"><mpath href="#p2" data-scroll="p2"/></animateMotion></circle>
            <circle r="4" fill="var(--accent)"><animateMotion dur="2.8s" begin="-1.8s" repeatCount="indefinite"><mpath href="#p3" data-scroll="p3"/></animateMotion></circle>
          </svg>
          <span class="h-plus" style="left:24px;top:24px"></span><span class="h-plus" style="right:24px;bottom:24px"></span>
          <div class="h-core"><img src="/img/nexwik-mark-clear.png" alt="" width="155" height="138"></div>
          <div class="h-lbl" style="left:78%;top:21%"><span class="h-mono">Web</span>Your website</div>
          <div class="h-lbl" style="left:78%;top:50%"><span class="h-mono">Mobile</span>Your mobile app</div>
          <div class="h-lbl" style="left:78%;top:79%"><span class="h-mono">Counter</span>Retailer outlets</div>
        </div>
        <div class="h-sol-list">
          <div class="h-card h-hov"><h3>All-in-one solution</h3><p>From the first idea and UI/UX design to development and ongoing support, we work with you at every stage.</p></div>
          <div class="h-card h-hov"><h3>Clean code</h3><p>Readable, scalable and maintainable code that keeps your project healthy for the long term.</p></div>
          <div class="h-card h-hov"><h3>24×7 support</h3><p>Our customer service team is ready around the clock to answer questions and resolve issues.</p></div>
          <div class="h-card h-hov"><h3>Easy integration</h3><p>Straightforward integration for your web and mobile applications, so setup is quick and simple.</p></div>
        </div>
      </div>
    </div>
  </section>

  <section class="h-sec h-alt" aria-labelledby="h-values">
    <div class="h-wrap">
      <div class="h-head" style="text-align:left;justify-items:start"><h2 id="h-values">Our values</h2><p>The principles that guide our actions and define our character.</p></div>
      <div class="h-values">
        <div class="h-v"><b>Integrity</b><p>We are committed to the highest standards of honesty in all our interactions.</p></div>
        <div class="h-v"><b>Trust</b><p>We build relationships by consistently delivering on the promises we make to you.</p></div>
        <div class="h-v"><b>Customer first</b><p>Our customers are the focal point of our strategy and inspire everything we create.</p></div>
        <div class="h-v"><b>Transparency</b><p>We communicate openly and take pride in being transparent in all our decisions.</p></div>
      </div>
    </div>
  </section>

  <section class="h-sec" id="contact" aria-labelledby="h-contact">
    <div class="h-wrap h-contact">
      <div class="h-intro">
        <h2 id="h-contact">Begin your journey with us</h2>
        <p>Share your details and our team will get in touch to set you up.</p>
        ${contacts}
      </div>
      <form class="h-f" id="lead">
        <div class="h-two">
          <label for="f-name">Name<input id="f-name" name="name" autocomplete="name" placeholder="Your full name" required></label>
          <label for="f-email">Email<input id="f-email" name="email" type="email" autocomplete="email" placeholder="you@company.in" required></label>
          <label for="f-phone">Phone number<input id="f-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="10-digit mobile number" required></label>
          <label for="f-city">City<input id="f-city" name="city" autocomplete="address-level2" placeholder="City" required></label>
        </div>
        <label for="f-opt">I want to<select id="f-opt" name="option" required><option value="">Choose an option</option>${options}</select></label>
        <label for="f-addr">Address<textarea id="f-addr" name="address" rows="3" autocomplete="street-address" placeholder="Shop or office address"></textarea></label>
        <button class="h-btn" type="submit"><span class="h-ic"><svg width="18" height="18"><use href="#i-chev" data-scroll="i-chev"/></svg></span>Send details</button>
      </form>
    </div>
  </section>

  <section class="h-close" aria-labelledby="h-close">
    <div class="h-wrap">
      <h2 id="h-close">Ready to transform your finances?</h2>
      <p>Join thousands of users who are simplifying their financial lives with Nexwik.</p>
      <div class="h-cta-row"><a class="h-btn" href="#contact" data-scroll="contact" data-auth="signup"><span class="h-ic"><svg width="18" height="18"><use href="#i-chev" data-scroll="i-chev"/></svg></span>Get started today</a><a class="h-link" href="#contact" data-scroll="contact">Contact sales</a></div>
    </div>
  </section>
</main>

<footer>
  <div class="h-wrap">
    <form class="h-news" id="news">
      <div><h3>Stay updated</h3><p>Fintech updates and offers, straight to your inbox.</p></div>
      <div class="h-in"><label for="n-email" class="h-skip" style="position:absolute;left:-9999px">Email address</label><input id="n-email" name="email" type="email" placeholder="Your email address" autocomplete="email" required><button type="submit">Subscribe</button></div>
    </form>
    <div class="h-fgrid">
      <div><img src="/img/nexwik-logo-clear.webp" alt="Nexwik" width="130" height="44"><p>Your trusted partner for financial services, making fintech accessible to everyone in India.</p></div>
      <div class="h-col"><h4>Services</h4><a class="h-link" href="#services" data-scroll="services">Mobile recharge</a><a class="h-link" href="#services" data-scroll="services">Bill payments</a><a class="h-link" href="#services" data-scroll="services">AePS and Micro ATM</a><a class="h-link" href="#services" data-scroll="services">Collections</a></div>
      <div class="h-col"><h4>Company</h4><a class="h-link" href="#about" data-scroll="about">About us</a><a class="h-link" href="#contact" data-scroll="contact">Become an agent</a><a class="h-link" href="#contact" data-scroll="contact">Contact us</a><a class="h-link" href="/terms-and-conditions#complaints-and-escalation" data-link>Escalation matrix</a></div>
      <div class="h-col"><h4>Legal</h4><a class="h-link" href="/privacy-policy" data-link>Privacy policy</a><a class="h-link" href="/terms-and-conditions" data-link>Terms and conditions</a><a class="h-link" href="/refund-policy" data-link>Refund policy</a><a class="h-link" href="/security" data-link>Security</a></div>
    </div>
    ${legal}
    <div class="h-fbottom"><span>© ${year} Nexwik Private Limited. All rights reserved.</span><span class="h-sp"></span><a class="h-link" href="/privacy-policy#cookies" data-link>Cookie policy</a><a class="h-link" href="#top" data-scroll="top">Accessibility</a></div>
  </div>
</footer>
<button class="h-round h-totop" type="button" aria-label="Back to top"><svg width="18" height="18" style="transform:rotate(-90deg)"><use href="#i-chev"/></svg></button>
<div class="modal hidden" id="auth-modal" role="dialog" aria-modal="true" aria-label="Sign in or sign up">
  <div class="modal-box"><button class="modal-x" id="auth-close" aria-label="Close">×</button><div class="auth-card" id="auth"></div></div>
</div>
</div>`;
};
