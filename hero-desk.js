(function () {
  var DEVICES = {
    laptop: {
      service: 'Langsamer PC: Aufräumen & Check',
      price: '59 €',
      href: '/kontakt/?thema=pc-check',
      cta: 'Termin anfragen'
    },
    router: {
      service: 'WLAN einrichten oder verbessern',
      price: '45 €',
      href: '/kontakt/?thema=wlan',
      cta: 'Termin anfragen'
    },
    printer: {
      service: 'Drucker einrichten',
      price: '35 €',
      href: '/kontakt/?thema=drucker',
      cta: 'Termin anfragen'
    },
    phone: {
      service: 'Handy einrichten & Daten übertragen',
      price: '45 €',
      href: '/kontakt/?thema=handy',
      cta: 'Termin anfragen'
    },
    printer3d: {
      service: '3D-Druck auf Anfrage',
      price: '5 € – 25 €',
      href: '/3d-druck/',
      cta: 'Termin anfragen'
    }
  };

  function initHeroDesk() {
    var card = document.getElementById('hero-desk-card');
    var panel = document.getElementById('hero-desk-panel');
    if (!card || !panel) {
      return;
    }

    var buttons = card.querySelectorAll('.desk-hotspot[data-device]');

    function getDeviceGroup(name) {
      return card.querySelector('.desk-device[data-device="' + name + '"]');
    }

    function setSelected(activeName) {
      buttons.forEach(function (btn) {
        btn.classList.toggle('is-selected', btn.getAttribute('data-device') === activeName);
      });
      card.querySelectorAll('.desk-device[data-device]').forEach(function (dev) {
        dev.classList.toggle('is-selected', dev.getAttribute('data-device') === activeName);
      });
    }

    function setHovered(hoverName) {
      card.querySelectorAll('.desk-device[data-device]').forEach(function (dev) {
        dev.classList.toggle('is-hovered', dev.getAttribute('data-device') === hoverName);
      });
    }

    function renderDevice(name) {
      var info = DEVICES[name];
      if (!info) {
        return;
      }
      setSelected(name);
      panel.innerHTML =
        '<div class="hero-desk-copy">' +
          '<p class="hero-desk-service"></p>' +
          '<p class="hero-desk-price"></p>' +
        '</div>' +
        '<div class="hero-desk-action">' +
          '<a class="btn btn-primary" href="' + info.href + '"></a>' +
        '</div>';

      panel.querySelector('.hero-desk-service').textContent = info.service;
      panel.querySelector('.hero-desk-price').textContent = info.price;
      var ctaLink = panel.querySelector('.hero-desk-action a');
      ctaLink.textContent = info.cta;
      ctaLink.addEventListener('click', function () {
        try {
          sessionStorage.setItem('witteler_thema', name);
        } catch (e) {}
      });
    }

    buttons.forEach(function (btn) {
      var name = btn.getAttribute('data-device');

      btn.addEventListener('mouseenter', function () {
        setHovered(name);
      });
      btn.addEventListener('mouseleave', function () {
        setHovered(null);
      });
      btn.addEventListener('focus', function () {
        setHovered(name);
      });
      btn.addEventListener('blur', function () {
        setHovered(null);
      });

      btn.addEventListener('click', function () {
        if (!DEVICES[name]) {
          return;
        }
        btn.setAttribute('aria-pressed', 'true');

        var grp = getDeviceGroup(name);
        if (grp) {
          grp.classList.add('is-fixed');
        }

        renderDevice(name);
      });
    });

    function updateVisibilityState() {
      var isHidden = document.hidden;
      var inView = card.getAttribute('data-inview') !== 'false';
      card.classList.toggle('is-paused', isHidden || !inView);
    }

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          card.setAttribute('data-inview', entry.isIntersecting ? 'true' : 'false');
          updateVisibilityState();
        });
      }, { threshold: 0.05 });
      observer.observe(card);
    }

    document.addEventListener('visibilitychange', updateVisibilityState);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeroDesk);
  } else {
    initHeroDesk();
  }
})();
