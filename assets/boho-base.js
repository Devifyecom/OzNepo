/* OzNepo boho: announcement bar, header, carousel and hero video behaviour. No globals, no dependencies. */
(() => {
  class BohoAnnouncement extends HTMLElement {
    connectedCallback() {
      this.messages = Array.from(this.querySelectorAll('[data-message]'));
      this.index = 0;
      this.abort = new AbortController();
      const signal = this.abort.signal;

      this.addEventListener('click', (event) => {
        if (event.target.closest('[data-prev]')) this.show(this.index - 1);
        else if (event.target.closest('[data-next]')) this.show(this.index + 1);
        else if (event.target.closest('[data-dismiss]')) this.dismiss();
      }, { signal });

      this.addEventListener('mouseenter', () => this.stop(), { signal });
      this.addEventListener('mouseleave', () => this.start(), { signal });
      this.addEventListener('focusin', () => this.stop(), { signal });
      this.addEventListener('focusout', () => this.start(), { signal });
      document.addEventListener('shopify:block:select', (event) => {
        const i = this.messages.indexOf(event.target);
        if (i > -1) { this.stop(); this.show(i); }
      }, { signal });

      this.start();
    }

    disconnectedCallback() {
      this.stop();
      this.abort.abort();
    }

    show(i) {
      if (!this.messages.length) return;
      this.index = (i + this.messages.length) % this.messages.length;
      this.messages.forEach((message, n) => { message.hidden = n !== this.index; });
    }

    start() {
      this.stop();
      if (this.hidden || this.messages.length < 2) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (window.Shopify && window.Shopify.designMode) return;
      const seconds = Number(this.dataset.interval) || 6;
      this.timer = window.setInterval(() => this.show(this.index + 1), seconds * 1000);
    }

    stop() {
      window.clearInterval(this.timer);
    }

    dismiss() {
      this.stop();
      this.hidden = true;
      try { localStorage.setItem('boho-announcement', this.dataset.key); } catch (e) { /* private mode */ }
    }
  }

  class BohoHeader extends HTMLElement {
    connectedCallback() {
      this.abort = new AbortController();
      const signal = this.abort.signal;
      const menu = this.querySelector('[data-menu-dialog]');
      const search = this.querySelector('[data-search-dialog]');
      const details = Array.from(this.querySelectorAll('[data-nav-details]'));

      this.addEventListener('click', (event) => {
        if (event.target.closest('[data-menu-open]') && menu) menu.showModal();
        const searchLink = event.target.closest('[data-search-open]');
        if (searchLink && search) {
          event.preventDefault();
          search.showModal();
        }
        const close = event.target.closest('[data-dialog-close]');
        if (close) close.closest('dialog').close();
        // A click on a modal dialog's backdrop targets the dialog element itself.
        if (event.target === menu || event.target === search) {
          const box = event.target.getBoundingClientRect();
          const inside = event.clientX >= box.left && event.clientX <= box.right &&
                         event.clientY >= box.top && event.clientY <= box.bottom;
          if (!inside) event.target.close();
        }
      }, { signal });

      // One mega menu open at a time.
      details.forEach((item) => {
        item.addEventListener('toggle', () => {
          if (item.open) details.forEach((other) => { if (other !== item) other.open = false; });
        }, { signal });
      });

      document.addEventListener('click', (event) => {
        details.forEach((item) => { if (item.open && !item.contains(event.target)) item.open = false; });
      }, { signal });

      document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        const open = details.find((item) => item.open);
        if (!open) return;
        open.open = false;
        open.querySelector('summary').focus();
      }, { signal });

      this.addEventListener('focusout', (event) => {
        details.forEach((item) => {
          if (item.open && event.relatedTarget && !item.contains(event.relatedTarget)) item.open = false;
        });
      }, { signal });

      window.matchMedia('(min-width: 990px)').addEventListener('change', (query) => {
        if (query.matches && menu && menu.open) menu.close();
      }, { signal });
    }

    disconnectedCallback() {
      this.abort.abort();
    }
  }

  class BohoCarousel extends HTMLElement {
    connectedCallback() {
      this.track = this.querySelector('[data-track]');
      this.nav = this.querySelector('[data-nav]');
      if (!this.track || !this.nav) return;
      this.abort = new AbortController();
      const signal = this.abort.signal;
      const prev = this.nav.querySelector('[data-prev]');
      const next = this.nav.querySelector('[data-next]');

      const update = () => {
        const max = this.track.scrollWidth - this.track.clientWidth;
        this.nav.hidden = max <= 2;
        prev.disabled = this.track.scrollLeft <= 2;
        next.disabled = this.track.scrollLeft >= max - 2;
      };
      const move = (direction) => {
        this.track.scrollBy({
          left: direction * this.track.clientWidth * 0.8,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        });
      };

      prev.addEventListener('click', () => move(-1), { signal });
      next.addEventListener('click', () => move(1), { signal });
      this.track.addEventListener('scroll', update, { passive: true, signal });
      this.observer = new ResizeObserver(update);
      this.observer.observe(this.track);
      update();
    }

    disconnectedCallback() {
      if (this.abort) this.abort.abort();
      if (this.observer) this.observer.disconnect();
    }
  }

  // Hero video: pause/play button, and no autoplay for visitors who ask for less motion.
  const setVideo = (button, play) => {
    const video = button.parentElement.querySelector('video');
    if (!video) return;
    if (play) video.play().catch(() => {});
    else video.pause();
    button.setAttribute('aria-pressed', String(!play));
  };
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-boho-video-toggle]');
    if (button) setVideo(button, button.getAttribute('aria-pressed') === 'true');
  });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('[data-boho-video-toggle]').forEach((button) => setVideo(button, false));
  }

  if (!customElements.get('boho-carousel')) customElements.define('boho-carousel', BohoCarousel);
  if (!customElements.get('boho-announcement')) customElements.define('boho-announcement', BohoAnnouncement);
  if (!customElements.get('boho-header')) customElements.define('boho-header', BohoHeader);
})();

/* Country and currency: switch on selection, and match a first-time visitor's country once. */
(() => {
  const form = document.getElementById('BohoLocalization');
  const select = document.getElementById('BohoCountry');
  if (!form || !select) return;

  const FLAG = 'boho_country_set';
  const remember = () => { try { localStorage.setItem(FLAG, '1'); } catch (e) { /* storage blocked */ } };

  // Changing the country submits straight away, so prices, cart and checkout follow it.
  select.addEventListener('change', () => { remember(); form.submit(); });

  // First visit only: use the region of the browser language (en-GB -> GB) if the store sells there.
  try {
    if (localStorage.getItem(FLAG)) return;
    remember();
    if (navigator.webdriver || /bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent)) return;
    const codes = Array.from(select.options).map((o) => o.value);
    const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    const region = langs.map((l) => (/-([A-Za-z]{2})\b/.exec(l || '') || [])[1]).find(Boolean);
    const code = region && region.toUpperCase();
    if (code && codes.includes(code) && code !== select.value) {
      select.value = code;
      form.submit();
    }
  } catch (e) { /* never block the page */ }
})();
