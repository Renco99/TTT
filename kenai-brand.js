(function () {
  if (window.__KENAI_BRAND_LOADED__) return;
  window.__KENAI_BRAND_LOADED__ = true;

  // 1. Inject splash screen styles immediately so there is zero flash
  if (!document.getElementById('kenai-brand-styles')) {
    var style = document.createElement('style');
    style.id = 'kenai-brand-styles';
    style.textContent = [
      '#kenai-splash {',
      '  position: fixed; inset: 0; z-index: 9999;',
      '  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px;',
      '  background:',
      '    radial-gradient(circle at 50% 42%, rgba(243, 145, 32, 0.11), transparent 46%),',
      '    radial-gradient(circle at 50% 56%, rgba(79, 187, 188, 0.08), transparent 52%),',
      '    #182424;',
      '  transition: opacity 0.38s cubic-bezier(0.22, 1, 0.36, 1), transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);',
      '  will-change: opacity, transform;',
      '}',
      '#kenai-splash.kenai-splash-hide { opacity: 0; transform: scale(1.035); pointer-events: none; }',
      '.kenai-splash-logo-wrap {',
      '  position: relative; width: 118px; height: 118px;',
      '  display: flex; align-items: center; justify-content: center;',
      '  animation: kenai-splash-pop 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;',
      '}',
      '.kenai-splash-logo-wrap::before {',
      '  content: ""; position: absolute; inset: -12px; border-radius: 999px;',
      '  background: radial-gradient(circle, rgba(243, 145, 32, 0.24) 0%, rgba(79, 187, 188, 0.10) 48%, transparent 72%);',
      '  animation: kenai-splash-glow 1.5s ease-in-out infinite alternate;',
      '}',
      '.kenai-splash-logo {',
      '  position: relative; width: 118px; height: 118px; border-radius: 26px;',
      '  object-fit: cover; box-shadow: 0 14px 36px rgba(0, 0, 0, 0.38);',
      '}',
      '.kenai-splash-title {',
      '  margin: 0; font-family: Inter, system-ui, -apple-system, sans-serif;',
      '  font-size: 26px; font-weight: 800; letter-spacing: 0.28em; padding-left: 0.28em; color: #E2DAC2;',
      '  animation: kenai-splash-fade-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.12s both;',
      '}',
      '.kenai-splash-dots {',
      '  display: flex; align-items: center; gap: 10px;',
      '  animation: kenai-splash-fade-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;',
      '}',
      '.kenai-splash-dot {',
      '  width: 8px; height: 8px; border-radius: 999px;',
      '  animation: kenai-dot-pulse 1.05s ease-in-out infinite;',
      '}',
      '.kenai-splash-dot:nth-child(1) { background: #4FBBBC; animation-delay: 0s; }',
      '.kenai-splash-dot:nth-child(2) { background: #F39120; animation-delay: 0.16s; }',
      '.kenai-splash-dot:nth-child(3) { background: #EC4624; animation-delay: 0.32s; }',
      '@keyframes kenai-splash-pop { 0% { opacity: 0; transform: scale(0.84) translateY(8px); } 100% { opacity: 1; transform: scale(1) translateY(0); } }',
      '@keyframes kenai-splash-fade-up { 0% { opacity: 0; transform: translateY(8px); } 100% { opacity: 1; transform: translateY(0); } }',
      '@keyframes kenai-splash-glow { 0% { opacity: 0.55; transform: scale(0.95); } 100% { opacity: 1; transform: scale(1.06); } }',
      '@keyframes kenai-dot-pulse { 0%, 100% { opacity: 0.38; transform: scale(0.85); } 50% { opacity: 1; transform: scale(1.22); } }',
      '@media (prefers-reduced-motion: reduce) {',
      '  .kenai-splash-logo-wrap, .kenai-splash-logo-wrap::before, .kenai-splash-title, .kenai-splash-dots, .kenai-splash-dot { animation: none !important; }',
      '}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(style);
  }

  // 2. Fallback: ensure favicon, apple-touch-icon and manifest exist in <head>
  function ensureHeadLinks() {
    var head = document.head;
    if (!head) return;
    if (!head.querySelector('link[rel="icon"][href*="icons/favicon-32.png"]')) {
      var oldIcons = head.querySelectorAll('link[rel="icon"]');
      oldIcons.forEach(function (el) { el.parentNode && el.parentNode.removeChild(el); });
      var fav32 = document.createElement('link');
      fav32.rel = 'icon'; fav32.type = 'image/png'; fav32.sizes = '32x32'; fav32.href = 'icons/favicon-32.png';
      head.appendChild(fav32);
    }
    if (!head.querySelector('link[rel="apple-touch-icon"]')) {
      var apple = document.createElement('link');
      apple.rel = 'apple-touch-icon'; apple.sizes = '180x180'; apple.href = 'icons/apple-touch-icon.png';
      head.appendChild(apple);
    }
    var mf = head.querySelector('link[rel="manifest"]');
    if (!mf) {
      mf = document.createElement('link');
      mf.rel = 'manifest'; mf.href = 'manifest.webmanifest';
      head.appendChild(mf);
    } else if ((mf.getAttribute('href') || '').indexOf('data:') === 0) {
      mf.setAttribute('href', 'manifest.webmanifest');
    }
  }
  ensureHeadLinks();

  // 3. Mount animated launch splash screen immediately
  var splash = document.getElementById('kenai-splash');
  if (!splash && document.body) {
    splash = document.createElement('div');
    splash.id = 'kenai-splash';
    splash.setAttribute('role', 'status');
    splash.setAttribute('aria-label', 'Cargando KENAI');
    splash.innerHTML =
      '<div class="kenai-splash-logo-wrap">' +
        '<img src="icons/icon-512.png" alt="KENAI" class="kenai-splash-logo" />' +
      '</div>' +
      '<p class="kenai-splash-title">KENAI</p>' +
      '<div class="kenai-splash-dots" aria-hidden="true">' +
        '<span class="kenai-splash-dot"></span>' +
        '<span class="kenai-splash-dot"></span>' +
        '<span class="kenai-splash-dot"></span>' +
      '</div>';
    document.body.insertBefore(splash, document.body.firstChild);
  }

  // 4. Swap placeholder header dumbbell icon for the KENAI brand logo
  function applyHeaderLogo() {
    var header = document.querySelector('header');
    if (!header || header.querySelector('img[src*="icons/icon-192.png"]')) return;
    var dumbbell = header.querySelector('[data-lucide="dumbbell"], svg.lucide-dumbbell');
    if (dumbbell && dumbbell.parentElement) {
      var img = document.createElement('img');
      img.src = 'icons/icon-192.png';
      img.alt = 'KENAI';
      img.className = 'w-8 h-8 rounded-lg border border-[#4FBBBC]/45 object-cover shrink-0';
      dumbbell.parentElement.replaceWith(img);
    }
  }

  // 5. Dismiss splash cleanly after brief intro + DOM ready (with hard failsafe)
  var dismissed = false;
  var minTimeReached = false;
  var domReady = document.readyState !== 'loading';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var minMs = reduced ? 250 : 850;

  function dismissSplash() {
    if (dismissed || !splash) return;
    dismissed = true;
    splash.classList.add('kenai-splash-hide');
    setTimeout(function () {
      if (splash && splash.parentNode) splash.parentNode.removeChild(splash);
    }, 420);
  }

  function tryDismiss() {
    if (minTimeReached && domReady) dismissSplash();
  }

  setTimeout(function () {
    minTimeReached = true;
    tryDismiss();
  }, minMs);

  if (domReady) {
    applyHeaderLogo();
  } else {
    document.addEventListener('DOMContentLoaded', function () {
      domReady = true;
      applyHeaderLogo();
      tryDismiss();
    }, { once: true });
  }
  setTimeout(dismissSplash, 1800);
})();
