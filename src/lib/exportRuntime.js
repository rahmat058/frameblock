export const RUNTIME_JS = `(function () {
  function closest(el, sel) { return el && el.closest ? el.closest(sel) : null; }
  function inside(target, sel) { return !!(target && target.closest && target.closest(sel)); }

  function after(el, fallbackMs, fn) {
    var done = false;
    function finish() {
      if (done) return;
      done = true;
      el.removeEventListener('transitionend', onEnd);
      clearTimeout(timer);
      fn();
    }
    function onEnd() { finish(); }
    el.addEventListener('transitionend', onEnd);
    var timer = setTimeout(finish, fallbackMs);
  }

  function reveal(el, y) {
    if (!el) return;
    el.classList.remove('hidden');
    el.style.opacity = '0';
    el.style.transform = 'translateY(' + (y || 0) + 'px)';
    el.style.transition = 'opacity 180ms ease, transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1)';
    requestAnimationFrame(function () {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
    after(el, 280, function () {
      el.style.opacity = '';
      el.style.transform = '';
      el.style.transition = '';
    });
  }

  function conceal(el, y, done) {
    if (!el || el.classList.contains('hidden')) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(' + (y || 0) + 'px)';
    el.style.transition = 'opacity 150ms ease, transform 180ms ease';
    after(el, 220, function () {
      el.classList.add('hidden');
      el.style.opacity = '';
      el.style.transform = '';
      el.style.transition = '';
      if (done) done();
    });
  }

  function setPanel(panel, open) {
    if (!panel) return;
    panel.classList.remove('hidden');
    if (panel.classList.contains('grid')) {
      panel.style.gridTemplateRows = open ? '1fr' : '0fr';
    } else {
      panel.classList.toggle('hidden', !open);
    }
  }

  function showOverlay(overlay) {
    if (!overlay) return;
    overlay.classList.remove('hidden');
    overlay.classList.add('flex');
    var dialog = overlay.querySelector('[data-modal-dialog]');
    overlay.style.opacity = '0';
    overlay.style.transition = 'opacity 180ms ease';
    if (dialog) {
      dialog.style.opacity = '0';
      dialog.style.transform = 'translateY(10px) scale(0.97)';
      dialog.style.transition = 'opacity 180ms ease, transform 240ms cubic-bezier(0.2, 0.8, 0.2, 1)';
    }
    requestAnimationFrame(function () {
      overlay.style.opacity = '1';
      if (dialog) {
        dialog.style.opacity = '1';
        dialog.style.transform = 'translateY(0) scale(1)';
      }
    });
    after(overlay, 300, function () {
      overlay.style.opacity = '';
      overlay.style.transition = '';
      if (dialog) {
        dialog.style.opacity = '';
        dialog.style.transform = '';
        dialog.style.transition = '';
      }
    });
  }

  function hideOverlay(overlay) {
    if (!overlay || overlay.classList.contains('hidden')) return;
    var dialog = overlay.querySelector('[data-modal-dialog]');
    overlay.style.opacity = '0';
    overlay.style.transition = 'opacity 160ms ease';
    if (dialog) {
      dialog.style.opacity = '0';
      dialog.style.transform = 'translateY(8px) scale(0.98)';
      dialog.style.transition = 'opacity 140ms ease, transform 180ms ease';
    }
    after(overlay, 220, function () {
      overlay.classList.add('hidden');
      overlay.classList.remove('flex');
      overlay.style.opacity = '';
      overlay.style.transition = '';
      if (dialog) {
        dialog.style.opacity = '';
        dialog.style.transform = '';
        dialog.style.transition = '';
      }
    });
  }

  function closeOverlays() {
    document.querySelectorAll('[data-modal-overlay]').forEach(hideOverlay);
  }

  document.addEventListener('click', function (e) {
    var target = e.target;

    // Mobile navbar toggle
    var navToggle = closest(target, '[data-nav-toggle]');
    if (navToggle) {
      var navbar = closest(navToggle, '[data-navbar]') || document;
      var menu = navbar.querySelector('[data-mobile-menu]');
      if (menu) {
        if (menu.classList.contains('hidden')) {
          reveal(menu, -8);
          navToggle.setAttribute('aria-expanded', 'true');
        } else {
          conceal(menu, -8);
          navToggle.setAttribute('aria-expanded', 'false');
        }
      }
      return;
    }

    // Dismissible elements
    var dismiss = closest(target, '[data-dismiss]');
    if (dismiss) {
      var box = closest(dismiss, '[data-dismissible]');
      if (box) conceal(box, 0);
      return;
    }

    // Accordion
    var accTrigger = closest(target, '[data-accordion-trigger]');
    if (accTrigger) {
      var item = closest(accTrigger, '[data-accordion-item]');
      var accordion = closest(accTrigger, '[data-accordion]');
      if (item) {
        var panel = item.querySelector('[data-accordion-panel]');
        var willOpen = accTrigger.getAttribute('aria-expanded') !== 'true';
        if (accordion && accordion.hasAttribute('data-accordion-single')) {
          accordion.querySelectorAll('[data-accordion-item]').forEach(function (other) {
            if (other === item) return;
            var oPanel = other.querySelector('[data-accordion-panel]');
            var oTrigger = other.querySelector('[data-accordion-trigger]');
            var oIcon = other.querySelector('[data-accordion-icon]');
            setPanel(oPanel, false);
            if (oTrigger) oTrigger.setAttribute('aria-expanded', 'false');
            if (oIcon) oIcon.classList.remove('rotate-180');
          });
        }
        setPanel(panel, willOpen);
        accTrigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        var accIcon = item.querySelector('[data-accordion-icon]');
        if (accIcon) accIcon.classList.toggle('rotate-180', willOpen);
      }
      return;
    }

    // Tabs
    var tabTrigger = closest(target, '[data-tab-trigger]');
    if (tabTrigger) {
      var tabs = closest(tabTrigger, '[data-tabs]');
      if (tabs) {
        var tabList = tabTrigger.closest('[data-tab-list]') || tabs;
        var triggers = Array.prototype.slice.call(tabList.querySelectorAll('[data-tab-trigger]'));
        var index = triggers.indexOf(tabTrigger);
        var panels = tabs.querySelectorAll('[data-tab-panel]');
        triggers.forEach(function (t, i) { t.setAttribute('aria-selected', i === index ? 'true' : 'false'); });
        Array.prototype.forEach.call(panels, function (p, i) {
          if (i === index) {
            p.classList.remove('hidden');
            p.style.opacity = '0';
            p.style.transition = 'opacity 200ms ease';
            requestAnimationFrame(function () { p.style.opacity = '1'; });
            after(p, 240, function () { p.style.opacity = ''; p.style.transition = ''; });
          } else {
            p.classList.add('hidden');
          }
        });
      }
      return;
    }

    // Modal open / close
    var modalOpen = closest(target, '[data-modal-open]');
    if (modalOpen) {
      var modalRoot = closest(modalOpen, '[data-modal-root]');
      var overlay = modalRoot ? modalRoot.querySelector('[data-modal-overlay]') : document.querySelector('[data-modal-overlay]');
      showOverlay(overlay);
      return;
    }
    var modalClose = closest(target, '[data-modal-close]');
    if (modalClose) {
      var cOverlay = closest(modalClose, '[data-modal-overlay]');
      hideOverlay(cOverlay);
      return;
    }
    if (inside(target, '[data-modal-overlay]') && !inside(target, '[data-modal-dialog]')) {
      closeOverlays();
      return;
    }

    // Dropdown
    var ddToggle = closest(target, '[data-dropdown-toggle]');
    if (ddToggle) {
      var dd = closest(ddToggle, '[data-dropdown]');
      var ddMenu = dd ? dd.querySelector('[data-dropdown-menu]') : null;
      if (ddMenu) {
        if (ddMenu.classList.contains('hidden')) reveal(ddMenu, -6);
        else conceal(ddMenu, -6);
      }
      return;
    }
    if (!inside(target, '[data-dropdown]')) {
      document.querySelectorAll('[data-dropdown-menu]').forEach(function (m) {
        if (!m.classList.contains('hidden')) conceal(m, -6);
      });
    }

    // Billing toggle
    var billingToggle = closest(target, '[data-billing-toggle]');
    if (billingToggle) {
      var billing = closest(billingToggle, '[data-billing]');
      if (billing) {
        var isYearly = billingToggle.getAttribute('aria-checked') === 'true';
        billingToggle.setAttribute('aria-checked', isYearly ? 'false' : 'true');
        var billingKnob = billingToggle.querySelector('[data-billing-knob]');
        if (billingKnob) billingKnob.classList.toggle('translate-x-5', !isYearly);
        billing.querySelectorAll('[data-price-yearly]').forEach(function (el) {
          if (isYearly) el.classList.add('hidden');
          else reveal(el, 0);
        });
        billing.querySelectorAll('[data-price-monthly]').forEach(function (el) {
          if (!isYearly) el.classList.add('hidden');
          else reveal(el, 0);
        });
      }
      return;
    }

    // Slider
    var sliderBtn = closest(target, '[data-slider-prev], [data-slider-next]');
    if (sliderBtn) {
      var slider = closest(sliderBtn, '[data-slider]');
      if (slider) {
        var track = slider.querySelector('[data-slider-track]');
        var slides = slider.querySelectorAll('[data-slide]');
        var idx = parseInt(slider.getAttribute('data-slider-index') || '0', 10);
        if (sliderBtn.hasAttribute('data-slider-prev')) idx = idx > 0 ? idx - 1 : slides.length - 1;
        else idx = idx < slides.length - 1 ? idx + 1 : 0;
        slider.setAttribute('data-slider-index', String(idx));
        if (track) {
          if (!track.style.transition) track.style.transition = 'transform 320ms cubic-bezier(0.2, 0.8, 0.2, 1)';
          track.style.transform = 'translateX(-' + (idx * 100) + '%)';
        }
      }
      return;
    }

    // Toast
    var toastBtn = closest(target, '[data-toast-trigger]');
    if (toastBtn) {
      var toastRoot = closest(toastBtn, '[data-toast-root]');
      var toast = toastRoot ? toastRoot.querySelector('[data-toast]') : null;
      if (toast) {
        reveal(toast, 6);
        clearTimeout(toast._fbToastTimer);
        toast._fbToastTimer = setTimeout(function () { conceal(toast, 6); }, 2600);
      }
      return;
    }

    // Back to top
    if (closest(target, '[data-back-to-top]')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeOverlays();
      document.querySelectorAll('[data-dropdown-menu]').forEach(function (m) {
        if (!m.classList.contains('hidden')) conceal(m, -6);
      });
    }
  });
})();`
