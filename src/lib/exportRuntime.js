export const RUNTIME_JS = `(function () {
  function closest(el, sel) { return el && el.closest ? el.closest(sel) : null; }
  function inside(target, sel) { return !!(target && target.closest && target.closest(sel)); }

  function closeOverlays() {
    document.querySelectorAll('[data-modal-overlay]').forEach(function (overlay) {
      overlay.classList.add('hidden');
      overlay.classList.remove('flex');
    });
  }

  document.addEventListener('click', function (e) {
    var target = e.target;

    // Mobile navbar toggle
    var navToggle = closest(target, '[data-nav-toggle]');
    if (navToggle) {
      var navbar = closest(navToggle, '[data-navbar]') || document;
      var menu = navbar.querySelector('[data-mobile-menu]');
      if (menu) {
        var nowHidden = menu.classList.toggle('hidden');
        navToggle.setAttribute('aria-expanded', nowHidden ? 'false' : 'true');
      }
      return;
    }

    // Dismissible elements
    var dismiss = closest(target, '[data-dismiss]');
    if (dismiss) {
      var box = closest(dismiss, '[data-dismissible]');
      if (box) box.classList.add('hidden');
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
            if (oPanel) oPanel.classList.add('hidden');
            if (oTrigger) oTrigger.setAttribute('aria-expanded', 'false');
            if (oIcon) oIcon.classList.remove('rotate-180');
          });
        }
        if (panel) panel.classList.toggle('hidden', !willOpen);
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
        Array.prototype.forEach.call(panels, function (p, i) { p.classList.toggle('hidden', i !== index); });
      }
      return;
    }

    // Modal open / close
    var modalOpen = closest(target, '[data-modal-open]');
    if (modalOpen) {
      var modalRoot = closest(modalOpen, '[data-modal-root]');
      var overlay = modalRoot ? modalRoot.querySelector('[data-modal-overlay]') : document.querySelector('[data-modal-overlay]');
      if (overlay) {
        overlay.classList.remove('hidden');
        overlay.classList.add('flex');
      }
      return;
    }
    var modalClose = closest(target, '[data-modal-close]');
    if (modalClose) {
      var cOverlay = closest(modalClose, '[data-modal-overlay]');
      if (cOverlay) {
        cOverlay.classList.add('hidden');
        cOverlay.classList.remove('flex');
      }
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
      if (ddMenu) ddMenu.classList.toggle('hidden');
      return;
    }
    if (!inside(target, '[data-dropdown]')) {
      document.querySelectorAll('[data-dropdown-menu]').forEach(function (m) { m.classList.add('hidden'); });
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
        billing.querySelectorAll('[data-price-yearly]').forEach(function (el) { el.classList.toggle('hidden', isYearly); });
        billing.querySelectorAll('[data-price-monthly]').forEach(function (el) { el.classList.toggle('hidden', !isYearly); });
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
        if (track) track.style.transform = 'translateX(-' + (idx * 100) + '%)';
      }
      return;
    }

    // Toast
    var toastBtn = closest(target, '[data-toast-trigger]');
    if (toastBtn) {
      var toastRoot = closest(toastBtn, '[data-toast-root]');
      var toast = toastRoot ? toastRoot.querySelector('[data-toast]') : null;
      if (toast) {
        toast.classList.remove('hidden');
        setTimeout(function () { toast.classList.add('hidden'); }, 2600);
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
      document.querySelectorAll('[data-dropdown-menu]').forEach(function (m) { m.classList.add('hidden'); });
    }
  });
})();`
