/* iDevMight29K — Ultra-light (<2 KB) Progressive Enhancement: Theme Toggle, Scroll Reveal, Mobile Nav, Scroll Bar */
(function () {
  var root = document.documentElement;
  root.classList.add('js-ready');

  // 1. Theme Toggle (persists across all visits, zero FOUC handled in <head>)
  function updateThemeButtons() {
    var isDark = root.classList.contains('dark');
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      btn.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      var sun = btn.querySelector('[data-icon-sun]');
      var moon = btn.querySelector('[data-icon-moon]');
      if (sun && moon) {
        sun.classList.toggle('hidden', !isDark);
        moon.classList.toggle('hidden', isDark);
      }
    });
  }

  document.addEventListener('click', function (e) {
    var toggle = e.target.closest('[data-theme-toggle]');
    if (toggle) {
      var nextDark = !root.classList.contains('dark');
      root.classList.toggle('dark', nextDark);
      try { localStorage.setItem('idevmight29k_theme', nextDark ? 'dark' : 'light'); } catch (_) {}
      updateThemeButtons();
      return;
    }

    var navBtn = e.target.closest('[data-mobile-nav-toggle]');
    if (navBtn) {
      var panel = document.getElementById('mobileNavPanel');
      if (panel) {
        var open = panel.classList.toggle('hidden');
        navBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
      }
      return;
    }

    var mobileLink = e.target.closest('#mobileNavPanel a');
    if (mobileLink) {
      var p = document.getElementById('mobileNavPanel');
      if (p) p.classList.add('hidden');
      return;
    }

    // Blog topic filter pills (zero-bloat static DOM filtering)
    var filterBtn = e.target.closest('[data-topic-filter]');
    if (filterBtn) {
      var chosen = filterBtn.getAttribute('data-topic-filter') || 'all';
      document.querySelectorAll('[data-topic-filter]').forEach(function (b) {
        var active = b === filterBtn;
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
        b.classList.toggle('bg-slate-950', active);
        b.classList.toggle('text-white', active);
        b.classList.toggle('dark:bg-emerald-600', active);
        b.classList.toggle('bg-white', !active);
        b.classList.toggle('text-slate-700', !active);
        b.classList.toggle('dark:bg-slate-900', !active);
        b.classList.toggle('dark:text-slate-300', !active);
      });
      document.querySelectorAll('[data-post-topic]').forEach(function (card) {
        var topic = card.getAttribute('data-post-topic') || '';
        card.classList.toggle('hidden', chosen !== 'all' && topic !== chosen);
      });
    }
  });

  updateThemeButtons();

  // 2. Light IntersectionObserver Scroll Reveal (failsafe reveals everything if unsupported)
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // 3. Subtle top scroll progress bar
  var bar = document.getElementById('scrollProgress');
  if (bar) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(function () {
          var h = document.documentElement;
          var max = h.scrollHeight - h.clientHeight;
          var pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
          bar.style.width = pct.toFixed(1) + '%';
          ticking = false;
        });
      }
    }, { passive: true });
  }
})();

