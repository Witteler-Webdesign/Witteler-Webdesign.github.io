(function () {
  var DEVICES = {
    laptop: {
      service: 'Langsamer PC: Aufräumen & Check',
      price: '59 €',
      href: '/kontakt/',
      cta: 'Termin anfragen'
    },
    router: {
      service: 'WLAN einrichten oder verbessern',
      price: '45 €',
      href: '/kontakt/',
      cta: 'Termin anfragen'
    },
    printer: {
      service: 'Drucker einrichten',
      price: '35 €',
      href: '/kontakt/',
      cta: 'Termin anfragen'
    },
    phone: {
      service: 'Handy einrichten & Daten übertragen',
      price: '45 €',
      href: '/kontakt/',
      cta: 'Termin anfragen'
    },
    printer3d: {
      service: '3D-Druck auf Anfrage',
      price: 'ab 5 €',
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
    var fixed = {};
    var totalDevices = Object.keys(DEVICES).length;

    function getDeviceGroup(name) {
      return card.querySelector('.desk-device[data-device="' + name + '"]');
    }

    function setSelected(activeName) {
      buttons.forEach(function (btn) {
        btn.classList.toggle('is-selected', btn.getAttribute('data-device') === activeName);
      });
    }

    function renderInitial() {
      setSelected(null);
      panel.innerHTML =
        '<div class="hero-desk-copy">' +
          '<p class="hero-desk-prompt">Was hakt bei Ihnen? Tippen Sie ein Gerät an.</p>' +
        '</div>';
    }

    function renderAllFixed() {
      setSelected(null);
      panel.innerHTML =
        '<div class="hero-desk-copy">' +
          '<p class="hero-desk-service">Alles läuft wieder.</p>' +
          '<p class="hero-desk-prompt">Alle fünf Geräte sind eingerichtet.</p>' +
        '</div>' +
        '<div class="hero-desk-action">' +
          '<button type="button" class="btn btn-secondary" id="desk-reset-btn">Nochmal</button>' +
        '</div>';

      var resetBtn = document.getElementById('desk-reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          fixed = {};
          Object.keys(DEVICES).forEach(function (name) {
            var grp = getDeviceGroup(name);
            if (grp) {
              grp.classList.remove('is-fixed');
            }
          });
          buttons.forEach(function (btn) {
            btn.setAttribute('aria-pressed', 'false');
          });
          renderInitial();
        });
      }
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
      panel.querySelector('.hero-desk-action a').textContent = info.cta;
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var name = btn.getAttribute('data-device');
        if (!DEVICES[name]) {
          return;
        }
        fixed[name] = true;
        btn.setAttribute('aria-pressed', 'true');

        var grp = getDeviceGroup(name);
        if (grp) {
          grp.classList.add('is-fixed');
        }

        if (Object.keys(fixed).length >= totalDevices) {
          renderAllFixed();
        } else {
          renderDevice(name);
        }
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
