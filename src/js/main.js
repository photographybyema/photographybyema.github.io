/* ============================================================
   Ema Ivanusa Heydenreich Photography — Main JS
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ----- Mobile nav toggle ----- */
  const toggleBtns = document.querySelectorAll('[data-toggle-nav]');
  const body = document.body;
  const fader = document.getElementById('mobileNavFader');

  toggleBtns.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      body.classList.toggle('menu-is-visible');
    });
  });

  if (fader) {
    fader.addEventListener('click', function () {
      body.classList.remove('menu-is-visible');
    });
  }

  /* ----- Category toggles (sidebar sub-menus) ----- */
  document.querySelectorAll('#menu .cat-toggle').forEach(function (toggle) {
    toggle.addEventListener('click', function (e) {
      e.preventDefault();
      this.parentElement.classList.toggle('open');
    });
  });

  /* ----- Show content (mimic original theme behavior) ----- */
  var content = document.getElementById('content');
  if (content) {
    content.style.display = 'block';
  }

  /* ----- Fancybox initialization (if present) ----- */
  if (typeof Fancybox !== 'undefined') {
    Fancybox.bind('[data-fancybox]', {
      animated: true,
      showClass: 'fancybox-fadeIn',
      hideClass: 'fancybox-fadeOut',
      Thumbs: {
        type: 'classic',
      },
      Toolbar: {
        display: {
          left: [],
          middle: [],
          right: ['close'],
        },
      },
    });
  }

  /* ----- Contact form handling ----- */
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var success = document.getElementById('formSuccess');
      if (success) {
        success.style.display = 'block';
        contactForm.style.display = 'none';
      }
    });
  }

  /* ----- Lazy loading with IntersectionObserver ----- */
  var lazyImages = document.querySelectorAll('img.lazyload');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.classList.remove('lazyload');
            img.classList.add('lazyloaded');
          }
          observer.unobserve(img);
        }
      });
    }, { rootMargin: '200px' });

    lazyImages.forEach(function (img) {
      observer.observe(img);
    });
  } else {
    lazyImages.forEach(function (img) {
      if (img.dataset.src) {
        img.src = img.dataset.src;
        img.classList.remove('lazyload');
        img.classList.add('lazyloaded');
      }
    });
  }

});
