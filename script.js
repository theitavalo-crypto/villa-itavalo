/* ============================================================
   VILLA ITAVALO — SCRIPT.JS
   Luxury Tropical Private Villa
   ============================================================ */

(function () {
  'use strict';

  setTimeout(function () {
    var loader = document.getElementById('pageLoader');
    if (loader) loader.classList.add('hidden');
  }, 4000);

  /* ----------------------------------------------------------
     1. PAGE LOADER
     ---------------------------------------------------------- */
  window.addEventListener('load', function () {
    var loader = document.getElementById('pageLoader');
    if (loader) {
      setTimeout(function () {
        loader.classList.add('hidden');
      }, 400);
    }
  });

  /* ----------------------------------------------------------
     2. STICKY HEADER (backdrop blur saat scroll)
     ---------------------------------------------------------- */
  var header = document.getElementById('siteHeader');

  function handleHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  /* ----------------------------------------------------------
     3. MOBILE HAMBURGER MENU
     ---------------------------------------------------------- */
  var hamburger = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');

  function closeMobileMenu() {
    if (!hamburger || !mobileMenu) return;
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      var isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.classList.toggle('no-scroll', isOpen);
    });

    // Tutup menu saat link mobile diklik
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  /* ----------------------------------------------------------
     4. SMOOTH SCROLL (fallback untuk browser lama)
        — CSS sudah pakai scroll-behavior: smooth,
        ini memastikan tetap mulus + tutup menu mobile
     ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#' || targetId.length < 2) return;

      var target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      closeMobileMenu();

      var headerHeight = header ? header.offsetHeight : 80;
      var targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });

  /* ----------------------------------------------------------
     5. ACTIVE NAVIGATION INDICATOR (Intersection Observer)
     ---------------------------------------------------------- */
  var navLinks = document.querySelectorAll('.nav-link');
  var sections = document.querySelectorAll('section[id]');

  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      var href = link.getAttribute('href');
      link.classList.toggle('active', href === '#' + id);
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-45% 0px -50% 0px',
        threshold: 0
      }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ----------------------------------------------------------
     6. SCROLL REVEAL (Intersection Observer)
     ---------------------------------------------------------- */
  var revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px'
      }
    );

    revealEls.forEach(function (el, index) {
      // Beri stagger delay otomatis untuk elemen dalam grid yang sama
      var parent = el.parentElement;
      if (parent && parent.children.length > 1) {
        var siblings = Array.prototype.slice.call(parent.children);
        var idx = siblings.indexOf(el);
        if (idx >= 0 && idx < 4) {
          el.setAttribute('data-delay', String(idx));
        }
      }
      revealObserver.observe(el);
    });
  } else {
    // Fallback: tampilkan semua
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ----------------------------------------------------------
     7. SKELETON SHIMMER — LOADING IMAGE HANDLER
     ---------------------------------------------------------- */
  var lazyImages = document.querySelectorAll('.lazy-img');

  lazyImages.forEach(function (img) {
    if (img.complete && img.naturalWidth > 0) {
      img.classList.add('loaded');
      return;
    }

    img.addEventListener('load', function () {
      img.classList.add('loaded');
    });

    img.addEventListener('error', function () {
      // Tetap tandai loaded agar shimmer berhenti walau gagal
      img.classList.add('loaded');
    });
  });

  /* ----------------------------------------------------------
     8. 3D TILT EFFECT (Vanilla Tilt)
        — Hanya aktif di perangkat dengan mouse / pointer halus
        — Tidak aktif di mobile/touch agar tidak mengganggu scroll
     ---------------------------------------------------------- */
  function initTilt() {
    if (typeof VanillaTilt === 'undefined') return;

    var isTouch = window.matchMedia('(hover: none)').matches;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reduceMotion) return;

    var tiltEls = document.querySelectorAll('.tilt');
    tiltEls.forEach(function (el) {
      VanillaTilt.init(el, {
        max: 8,
        speed: 500,
        glare: true,
        'max-glare': 0.18,
        scale: 1.02,
        perspective: 900
      });
    });
  }

  // Jalankan setelah semua gambar selesai dimuat agar ukuran stabil
  window.addEventListener('load', initTilt);

  /* ----------------------------------------------------------
     9. LIGHTBOX GALLERY
     ---------------------------------------------------------- */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxClose = document.getElementById('lightboxClose');
  var galleryItems = document.querySelectorAll('.gallery-item');

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || 'Gallery preview';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    // Kosongkan src setelah transisi untuk hemat memory
    setTimeout(function () {
      if (lightboxImg) lightboxImg.src = '';
    }, 300);
  }

  galleryItems.forEach(function (item) {
    var img = item.querySelector('img');
    if (!img) return;

    item.addEventListener('click', function () {
      // Pause tilt sementara supaya klik tidak goyang
      if (item.vanillaTilt) {
        item.vanillaTilt.reset();
      }
      openLightbox(img.src, img.alt);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Tutup dengan tombol Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });

  /* ----------------------------------------------------------
     10. BACK TO TOP BUTTON
     ---------------------------------------------------------- */
  var backToTop = document.getElementById('backToTop');

  function handleBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 600) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  }

  if (backToTop) {
    window.addEventListener('scroll', handleBackToTop, { passive: true });
    handleBackToTop();

    backToTop.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ----------------------------------------------------------
     11. FOOTER YEAR (auto update)
     ---------------------------------------------------------- */
  var yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* ----------------------------------------------------------
     12. TUTUP MOBILE MENU SAAT RESIZE KE DESKTOP
     ---------------------------------------------------------- */
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1024) {
      closeMobileMenu();
    }
  });

  /* ----------------------------------------------------------
     13. TOMBOL BOOKING WHATSAPP — helper (opsional)
        Semua link WA sudah ada di HTML.
        Ini hanya menambahkan efek ripple ringan saat diklik
        agar terasa lebih responsif.
     ---------------------------------------------------------- */
  document.querySelectorAll('.btn, .mobile-cta').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var ripple = document.createElement('span');
      var rect = btn.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height);
      var x = e.clientX - rect.left - size / 2;
      var y = e.clientY - rect.top - size / 2;

      ripple.style.cssText =
        'position:absolute;' +
        'width:' + size + 'px;' +
        'height:' + size + 'px;' +
        'left:' + x + 'px;' +
        'top:' + y + 'px;' +
        'background:rgba(255,255,255,0.35);' +
        'border-radius:50%;' +
        'transform:scale(0);' +
        'opacity:1;' +
        'pointer-events:none;' +
        'transition:transform 0.6s ease, opacity 0.6s ease;';

      btn.appendChild(ripple);

      requestAnimationFrame(function () {
        ripple.style.transform = 'scale(2.2)';
        ripple.style.opacity = '0';
      });

      setTimeout(function () {
        if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
      }, 650);
    });
  });

  /* ----------------------------------------------------------
     14. PARALLAX RINGAN PADA HERO (opsional, sangat halus)
     ---------------------------------------------------------- */
  var heroBg = document.querySelector('.hero-bg img');

  if (heroBg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var isTouchDevice = window.matchMedia('(hover: none)').matches;
    if (!isTouchDevice) {
      window.addEventListener(
        'scroll',
        function () {
          if (window.scrollY < window.innerHeight) {
            var offset = window.scrollY * 0.15;
            heroBg.style.transform = 'scale(1.05) translateY(' + offset + 'px)';
          }
        },
        { passive: true }
      );
    }
  }

})();