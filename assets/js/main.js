
(function () {
  'use strict';

  const STORAGE_KEY = 'atelier-luxopelle-language';
  const supportedLanguages = ['en', 'it'];
  let currentLanguage = 'en';

  // ==========================================
  // LANGUAGE CONFIGURATION
  // ==========================================

  try {
    const savedLanguage = localStorage.getItem(STORAGE_KEY);

    if (supportedLanguages.includes(savedLanguage)) {
      currentLanguage = savedLanguage;
    }
  } catch (error) {
    // Website still works without localStorage.
  }

  function applyLanguage(language) {
    currentLanguage = supportedLanguages.includes(language)
      ? language
      : 'en';

    document.documentElement.lang = currentLanguage;

    try {
      localStorage.setItem(STORAGE_KEY, currentLanguage);
    } catch (error) {
      // Keep language selection for current page.
    }

    document.querySelectorAll('[data-en][data-it]').forEach((element) => {
      const value = element.dataset[currentLanguage];

      if (typeof value === 'string') {
        element.innerHTML = value;
      }
    });

    document.querySelectorAll(
      '[data-placeholder-en][data-placeholder-it]'
    ).forEach((element) => {
      element.placeholder = currentLanguage === 'en'
        ? element.dataset.placeholderEn
        : element.dataset.placeholderIt;
    });

    document.querySelectorAll('[data-lang-content]').forEach((element) => {
      element.classList.toggle('hidden', element.dataset.langContent !== currentLanguage);
    });

    document.querySelectorAll('[data-lang-toggle]').forEach((button) => {
      const isItalian = currentLanguage === 'it';
      const thumb = button.querySelector('[data-lang-thumb]');
      const englishLabel = button.querySelector('[data-lang-en]');
      const italianLabel = button.querySelector('[data-lang-it]');

      // Keep the same DOM nodes so Tailwind's transform transition can animate.
      if (thumb) thumb.classList.toggle('translate-x-full', isItalian);
      if (englishLabel) englishLabel.classList.toggle('text-white', !isItalian);
      if (englishLabel) englishLabel.classList.toggle('text-[#87796c]', isItalian);
      if (italianLabel) italianLabel.classList.toggle('text-white', isItalian);
      if (italianLabel) italianLabel.classList.toggle('text-[#87796c]', !isItalian);

      button.setAttribute('aria-pressed', String(isItalian));
      button.setAttribute(
        'aria-label',
        isItalian
          ? 'Lingua attuale: italiano. Passa all’inglese.'
          : 'Current language: English. Switch to Italian.'
      );
      button.setAttribute('title', isItalian ? 'Passa all’inglese' : 'Switch to Italian');
    });
  }

  document.querySelectorAll('[data-lang-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      applyLanguage(currentLanguage === 'en' ? 'it' : 'en');
    });
  });

  // ==========================================
  // MOBILE NAVIGATION
  // ==========================================

  const menuToggle = document.querySelector('[data-menu-toggle]');
  const primaryNav = document.querySelector('#primary-nav');

  if (menuToggle && primaryNav) {
    const closeMenu = () => {
      primaryNav.classList.add('hidden');
      primaryNav.classList.remove('flex');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen =
        menuToggle.getAttribute('aria-expanded') === 'true';

      primaryNav.classList.toggle('hidden', isOpen);
      primaryNav.classList.toggle('flex', !isOpen);

      menuToggle.setAttribute('aria-expanded', String(!isOpen));

      menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Open navigation' : 'Close navigation'
      );
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', (event) => {
      if (!event.target.closest('[data-nav-shell]')) {
        closeMenu();
      }
    });
  }

  // ==========================================
  // STICKY NAVBAR
  // ==========================================

  const navShell = document.querySelector('[data-nav-shell]');

  const updateHeader = () => {
    if (navShell) {
      const scrolled = window.scrollY > 18;
      navShell.classList.toggle('bg-[rgba(250,247,241,.97)]', scrolled);
      navShell.classList.toggle('shadow-[0_14px_42px_rgba(30,20,12,.17)]', scrolled);
    }
  };

  updateHeader();

  window.addEventListener('scroll', updateHeader, {
    passive: true
  });

  // ==========================================
  // PRODUCT SEARCH
  // ==========================================

  const searchInput = document.querySelector('#product-search');

  if (searchInput) {
    const productRows = Array.from(
      document.querySelectorAll('[data-search-item]')
    );

    const noResults = document.querySelector('#no-results');

    const runSearch = () => {
      const term = searchInput.value.trim().toLocaleLowerCase();
      let visibleCount = 0;

      productRows.forEach((row) => {
        const searchText = (
          row.dataset.search || row.textContent
        ).toLocaleLowerCase();

        const matches = !term || searchText.includes(term);

        row.classList.toggle('hidden', !matches);

        if (matches) {
          visibleCount += 1;
        }
      });

      if (noResults) {
        noResults.classList.toggle('hidden', visibleCount !== 0);
      }

      document.querySelectorAll('[data-product-group]').forEach((label) => {
        let sibling = label.nextElementSibling;
        let hasVisibleItem = false;

        while (sibling && !sibling.hasAttribute('data-product-group')) {
          if (
            sibling.matches('[data-search-item]') &&
            !sibling.classList.contains('hidden')
          ) {
            hasVisibleItem = true;
          }

          sibling = sibling.nextElementSibling;
        }

        label.classList.toggle('hidden', !hasVisibleItem);
      });
    };

    searchInput.addEventListener('input', runSearch);

    const searchButton = searchInput.parentElement.querySelector('button');

    if (searchButton) {
      searchButton.addEventListener('click', runSearch);
    }
  }

  
  // ==========================================
  // PRODUCT DETAIL DROPDOWNS
  // Explicit visibility + interruptible animation
  // ==========================================

  const productDetails = document.querySelectorAll(
    '#product-list details'
  );

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  productDetails.forEach((details, index) => {
    const summary = details.querySelector(':scope > summary');
    const panel = details.querySelector(':scope > div');

    if (!summary || !panel) return;

    if (!panel.id) {
      panel.id = `product-detail-panel-${index + 1}`;
    }

    const state = {
      isOpen: details.open,
      animation: null,
      token: 0
    };

    // Initial visibility.
    panel.classList.toggle('hidden', !details.open);

    panel.style.overflow = 'hidden';

    function updateAccessibility(open) {
      summary.setAttribute('aria-expanded', String(open));
      panel.setAttribute('aria-hidden', String(!open));
      panel.inert = !open;
    }

    function updateIconState(value) {
      details.dataset.panelState = value;
      const icon = summary.lastElementChild;
      if (icon) {
        const isOpen = value === 'open' || value === 'opening';
        icon.classList.toggle('rotate-[135deg]', isOpen);
        icon.classList.toggle('bg-espresso', isOpen);
        icon.classList.toggle('text-white', isOpen);
        icon.classList.toggle('text-leather', !isOpen);
      }
    }

    function cleanupStyles() {
      panel.style.removeProperty('height');
      panel.style.removeProperty('opacity');
      panel.style.removeProperty('transform');
      panel.style.removeProperty('will-change');
      panel.style.removeProperty('overflow');
    }

    function finishAnimation(open, animation) {
      if (animation) {
        animation.onfinish = null;
        animation.cancel();
      }

      state.animation = null;
      state.isOpen = open;

      // Remove the panel from layout immediately after closing.
      panel.classList.toggle('hidden', !open);
      details.open = open;

      cleanupStyles();
      updateAccessibility(open);

      updateIconState(open ? 'open' : 'closed');
    }

    updateAccessibility(details.open);
    updateIconState(details.open ? 'open' : 'closed');

    summary.addEventListener('click', (event) => {
      event.preventDefault();

      const shouldOpen = !state.isOpen;
      const token = ++state.token;

      // Capture the current visual position before cancelling.
      const isVisible = !panel.classList.contains('hidden');

      const currentHeight = isVisible
        ? panel.getBoundingClientRect().height
        : 0;

      const computed = window.getComputedStyle(panel);

      const currentOpacity = isVisible
        ? Math.max(0, Math.min(1, Number.parseFloat(computed.opacity) || 0))
        : 0;

      const currentTransform = isVisible
        ? computed.transform === 'none'
          ? 'translateY(0px)'
          : computed.transform
        : 'translateY(-7px)';

      // Cancel an interrupted animation.
      if (state.animation) {
        state.animation.onfinish = null;
        state.animation.cancel();
        state.animation = null;
      }

      // Ensure the panel exists before animating.
      details.open = true;
      panel.classList.remove('hidden');

      panel.style.overflow = 'hidden';
      panel.style.height = `${currentHeight}px`;
      panel.style.opacity = String(currentOpacity);
      panel.style.transform = currentTransform;

      state.isOpen = shouldOpen;

      updateAccessibility(shouldOpen);
      updateIconState(shouldOpen ? 'opening' : 'closing');

      if (
        prefersReducedMotion ||
        typeof panel.animate !== 'function'
      ) {
        finishAnimation(shouldOpen, null);
        return;
      }

      const fullHeight = panel.scrollHeight;
      const startHeight = currentHeight;
      const endHeight = shouldOpen ? fullHeight : 0;

      const distance = Math.abs(endHeight - startHeight);

      if (distance < 1) {
        finishAnimation(shouldOpen, null);
        return;
      }

      // Closing is intentionally faster to avoid lingering white panels.
      const baseDuration = shouldOpen ? 300 : 180;

      const duration = Math.max(
        90,
        Math.round(baseDuration * Math.min(1, distance / Math.max(fullHeight, 1)))
      );

      const animation = panel.animate(
        [
          {
            height: `${startHeight}px`,
            opacity: currentOpacity,
            transform: currentTransform
          },
          {
            height: `${endHeight}px`,
            opacity: shouldOpen ? 1 : 0,
            transform: shouldOpen
              ? 'translateY(0px)'
              : 'translateY(-7px)'
          }
        ],
        {
          duration,
          easing: shouldOpen
            ? 'cubic-bezier(.22,.61,.36,1)'
            : 'cubic-bezier(.4,0,.8,.4)',
          fill: 'both'
        }
      );

      state.animation = animation;

      panel.style.willChange = 'height, opacity, transform';

      animation.onfinish = () => {
        // Ignore callbacks belonging to older animations.
        if (
          state.animation !== animation ||
          state.token !== token
        ) {
          return;
        }

        finishAnimation(shouldOpen, animation);
      };
    });
  });


  // ==========================================
  // SCROLL REVEAL
  // ==========================================

  const revealElements = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window && revealElements.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      revealElements.forEach((element) => {
        element.classList.remove('opacity-0', 'translate-y-7', '-translate-x-7', 'translate-x-7');
        element.classList.add('opacity-100', 'translate-x-0', 'translate-y-0');
      });
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.remove('opacity-0', 'translate-y-7', '-translate-x-7', 'translate-x-7');
          entry.target.classList.add('opacity-100', 'translate-x-0', 'translate-y-0');

          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -45px 0px'
      }
    );

    revealElements.forEach((element) => {
      const delay = Number(element.dataset.revealDelay || 0);

      element.style.transitionDelay = `${Math.max(0, Math.min(delay, 500))}ms`;

      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.remove('opacity-0', 'translate-y-7', '-translate-x-7', 'translate-x-7');
      element.classList.add('opacity-100', 'translate-x-0', 'translate-y-0');
    });
  }

  // ==========================================
  // FOOTER YEAR
  // ==========================================

  const year = document.querySelector('#year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Initialize saved language.
  applyLanguage(currentLanguage);

})();
