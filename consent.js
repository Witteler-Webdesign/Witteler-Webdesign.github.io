(function () {
  var STORAGE_KEY = 'witteler_consent';
  var UMAMI_SRC = 'https://cloud.umami.is/script.js';
  var UMAMI_ID = '111697f5-e928-43aa-9cb1-11992a4b3323';

  function getConsent() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function setConsent(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {
      // Speicher im privaten Modus ggf. nicht verfügbar
    }
  }

  function loadUmami() {
    if (document.querySelector('script[data-website-id="' + UMAMI_ID + '"]')) {
      return;
    }
    var script = document.createElement('script');
    script.defer = true;
    script.src = UMAMI_SRC;
    script.setAttribute('data-website-id', UMAMI_ID);
    document.head.appendChild(script);
  }

  function removeBanner() {
    var existing = document.getElementById('consent-banner');
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }
  }

  function showBanner() {
    if (!document.body || document.getElementById('consent-banner')) {
      return;
    }

    var banner = document.createElement('aside');
    banner.id = 'consent-banner';
    banner.className = 'consent-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Datenschutz und Cookie-Einstellungen');

    banner.innerHTML =
      '<p class="consent-title">Datenschutz &amp; Cookies</p>' +
      '<p class="consent-text">' +
        'Diese Website nutzt keine Werbe-Cookies. Für eine anonyme Besucherstatistik (Umami) bitten wir um Ihre Zustimmung. ' +
        '<a href="/datenschutz/">Mehr erfahren</a>' +
      '</p>' +
      '<div class="consent-actions">' +
        '<button type="button" class="btn btn-secondary" id="consent-decline">Ablehnen</button>' +
        '<button type="button" class="btn btn-primary" id="consent-accept">Akzeptieren</button>' +
      '</div>';

    document.body.appendChild(banner);

    document.getElementById('consent-accept').addEventListener('click', function () {
      setConsent('accepted');
      removeBanner();
      loadUmami();
    });

    document.getElementById('consent-decline').addEventListener('click', function () {
      setConsent('declined');
      removeBanner();
    });
  }

  function initMobileNav() {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.site-nav');
    if (!toggle || !nav) {
      return;
    }

    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function init() {
    initMobileNav();

    var status = getConsent();
    if (status === 'accepted') {
      loadUmami();
    } else if (status !== 'declined') {
      showBanner();
    }
  }

  window.openConsentBanner = showBanner;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
