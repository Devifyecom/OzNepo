/* OzNepo boho: product page. Gallery, variants, quantity, sticky bar, recommendations, recently viewed. No globals. */
(() => {
  if (customElements.get('boho-product')) return;

  class BohoProduct extends HTMLElement {
    connectedCallback() {
      this.abort = new AbortController();
      const signal = this.abort.signal;
      const data = this.querySelector('[data-variants]');
      this.variants = data ? JSON.parse(data.textContent) : [];
      this.idInput = this.querySelector('[data-variant-id]');
      this.track = this.querySelector('[data-gallery-track]');

      this.addEventListener('click', (event) => this.onClick(event), { signal });
      this.addEventListener('change', (event) => {
        if (event.target.matches('[data-option-index]')) this.onOptionChange();
      }, { signal });

      this.markSoldOut();
      this.setupGallery(signal);
      this.setupSticky(signal);
      this.setupDelivery();
      this.labelDescriptionImages();
    }

    // Images pasted into a description (size charts, supplier photos) often have no alt text.
    labelDescriptionImages() {
      const title = this.querySelector('h1');
      this.querySelectorAll('.boho-accordion__body img:not([alt])').forEach((img) => {
        img.alt = title ? title.textContent.trim() : '';
      });
    }

    disconnectedCallback() {
      this.abort.abort();
      if (this.errorObserver) this.errorObserver.disconnect();
    }

    onClick(event) {
      const target = event.target;
      const close = target.closest('[data-dialog-close]');
      if (close) return close.closest('dialog').close();

      const zoom = target.closest('[data-zoom]');
      if (zoom) {
        const dialog = this.querySelector('[data-zoom-dialog]');
        dialog.querySelector('[data-zoom-image]').src = zoom.dataset.zoom;
        return dialog.showModal();
      }
      const thumb = target.closest('[data-thumb]');
      if (thumb) return this.showMedia(thumb.dataset.thumb, true);

      if (target.closest('[data-size-guide-open]')) return this.querySelector('[data-size-guide]').showModal();

      const step = target.closest('[data-qty]');
      if (step) {
        const input = this.querySelector('[data-qty-input]');
        if (Number(step.dataset.qty) > 0) input.stepUp(); else input.stepDown();
        return;
      }
      if (target.closest('[data-sticky-add]')) {
        const form = this.querySelector('form[data-boho-add-form]');
        if (form) form.requestSubmit(form.querySelector('[data-add]'));
        return;
      }
      if (target.matches('dialog')) {
        const box = target.getBoundingClientRect();
        const inside = event.clientX >= box.left && event.clientX <= box.right &&
                       event.clientY >= box.top && event.clientY <= box.bottom;
        if (!inside) target.close();
      }
    }

    selectedOptions() {
      return Array.from(this.querySelectorAll('[data-option-index]:checked'))
        .sort((a, b) => a.dataset.optionIndex - b.dataset.optionIndex)
        .map((input) => input.value);
    }

    onOptionChange() {
      const selected = this.selectedOptions();
      selected.forEach((value, i) => {
        const label = this.querySelector(`[data-option-label="${i}"]`);
        if (label) label.textContent = value;
      });
      const variant = this.variants.find((v) => v.options.every((value, i) => value === selected[i]));
      this.applyVariant(variant);
      this.markSoldOut();
    }

    applyVariant(variant) {
      const available = Boolean(variant && variant.available);
      let text = this.dataset.unavailableText;
      if (variant) text = available ? this.dataset.addText : this.dataset.soldOutText;
      this.querySelectorAll('[data-add], [data-sticky-add]').forEach((button) => {
        button.disabled = !available;
        button.querySelector('[data-add-label]').textContent = text;
      });
      const dynamic = this.querySelector('.boho-pdp__dynamic');
      if (dynamic) dynamic.hidden = !available;
      const error = this.querySelector('[data-boho-form-error]');
      if (error) error.hidden = true;
      if (!variant) return;

      this.idInput.value = variant.id;
      this.idInput.dispatchEvent(new Event('change', { bubbles: true }));
      this.querySelectorAll('[data-for-variant]').forEach((el) => {
        el.hidden = el.dataset.forVariant !== String(variant.id);
      });
      const qty = this.querySelector('[data-qty-input]');
      if (qty) {
        qty.min = variant.min;
        qty.step = variant.step;
        if (Number(qty.value) < variant.min) qty.value = variant.min;
      }
      if (variant.media) this.showMedia(String(variant.media), true);

      const url = new URL(window.location.href);
      url.searchParams.set('variant', variant.id);
      history.replaceState({}, '', url);
    }

    markSoldOut() {
      const selected = this.selectedOptions();
      this.querySelectorAll('[data-option-index]').forEach((input) => {
        const index = Number(input.dataset.optionIndex);
        const wanted = selected.slice();
        wanted[index] = input.value;
        const match = this.variants.find((v) => v.options.every((value, i) => value === wanted[i]));
        const soldOut = !match || !match.available;
        const label = input.closest('label');
        label.classList.toggle('boho-variants__value--sold-out', soldOut);
        label.querySelector('[data-sold-out-text]').hidden = !soldOut;
      });
    }

    setupGallery(signal) {
      if (!this.track) return;
      const gallery = this.querySelector('[data-gallery]');
      this.showMedia(gallery.dataset.initial, false);
      const load = () => this.loadSlides();
      // A short pause after load: on a fast page "load" can fire before the first photo has painted.
      const later = () => { this.slideTimer = setTimeout(load, 2500); };
      if (document.readyState === 'complete') later();
      else window.addEventListener('load', later, { once: true, signal });
      signal.addEventListener('abort', () => clearTimeout(this.slideTimer));
      ['pointerdown', 'touchstart', 'focusin', 'keydown'].forEach((type) => {
        gallery.addEventListener(type, load, { passive: true, signal });
      });
      let frame = null;
      this.track.addEventListener('scroll', () => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = null;
          const index = Math.round(this.track.scrollLeft / Math.max(1, this.track.clientWidth));
          const slide = this.track.children[index];
          if (slide) this.markThumb(slide.dataset.mediaId);
        });
      }, { passive: true, signal });
    }

    loadSlides() {
      this.track.querySelectorAll('img[data-boho-srcset]').forEach((img) => {
        img.srcset = img.dataset.bohoSrcset;
        img.src = img.dataset.bohoSrc;
        img.removeAttribute('data-boho-srcset');
        img.removeAttribute('data-boho-src');
      });
    }

    showMedia(id, smooth) {
      if (!this.track) return;
      if (smooth) this.loadSlides();
      const slides = Array.from(this.track.children);
      const index = slides.findIndex((slide) => slide.dataset.mediaId === String(id));
      if (index < 0) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.track.scrollTo({ left: index * this.track.clientWidth, behavior: smooth && !reduce ? 'smooth' : 'auto' });
      this.markThumb(String(id));
    }

    markThumb(id) {
      this.querySelectorAll('[data-thumb]').forEach((thumb) => {
        thumb.setAttribute('aria-current', String(thumb.dataset.thumb === String(id)));
      });
    }

    setupSticky(signal) {
      const bar = this.querySelector('[data-sticky]');
      const buy = this.querySelector('[data-buy]');
      if (!bar || !buy) return;
      // Checked on scroll: an IntersectionObserver misses a fast flick that jumps straight past the buttons.
      let queued = false;
      const update = () => {
        queued = false;
        bar.hidden = buy.getBoundingClientRect().bottom > 0;
      };
      const request = () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(update);
      };
      window.addEventListener('scroll', request, { passive: true, signal });
      window.addEventListener('resize', request, { passive: true, signal });
      update();
      // An error from the sticky button would otherwise appear off screen.
      const error = this.querySelector('[data-boho-form-error]');
      if (error) {
        this.errorObserver = new MutationObserver(() => {
          if (!error.hidden) error.scrollIntoView({ block: 'center' });
        });
        this.errorObserver.observe(error, { attributes: true, attributeFilter: ['hidden'] });
      }
    }

    setupDelivery() {
      const el = this.querySelector('[data-delivery]');
      if (!el) return;
      const max = Number(el.dataset.max);
      const min = Math.min(Number(el.dataset.min), max);
      const format = (days) => {
        const date = new Date();
        date.setDate(date.getDate() + days);
        return date.toLocaleDateString(document.documentElement.lang || undefined, { month: 'short', day: 'numeric' });
      };
      el.querySelector('[data-delivery-text]').textContent =
        el.dataset.template.replace('[from]', format(min)).replace('[to]', format(max));
      el.hidden = false;
    }
  }

  class BohoRecommendations extends HTMLElement {
    connectedCallback() {
      if (this.querySelector('[data-recs-content]')) return;
      this.observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        this.observer.disconnect();
        this.load();
      }, { rootMargin: '600px' });
      this.observer.observe(this);
    }

    disconnectedCallback() {
      if (this.observer) this.observer.disconnect();
    }

    async load() {
      try {
        const url = new URL(this.dataset.url, window.location.origin);
        const view = new URLSearchParams(window.location.search).get('view');
        if (view) url.searchParams.set('view', view);
        const response = await fetch(url);
        if (!response.ok) return;
        const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
        const content = doc.querySelector('[data-recs-content]');
        if (content) this.replaceChildren(content);
      } catch (e) { /* recommendations are optional */ }
    }
  }

  class BohoRecentlyViewed extends HTMLElement {
    async connectedCallback() {
      const key = 'boho-recently-viewed';
      const current = this.dataset.current;
      let stored = [];
      try { stored = JSON.parse(localStorage.getItem(key)) || []; } catch (e) { /* private mode or bad data */ }
      if (!Array.isArray(stored)) stored = [];
      stored = stored.filter((handle) => typeof handle === 'string' && /^[^/?#]+$/.test(handle));
      const others = stored.filter((handle) => handle !== current);
      try { localStorage.setItem(key, JSON.stringify([current, ...others].slice(0, 12))); } catch (e) { /* private mode */ }

      const base = this.dataset.base.replace(/\/$/, '');
      const cards = await Promise.all(others.slice(0, Number(this.dataset.limit)).map(async (handle) => {
        try {
          const response = await fetch(`${base}/products/${encodeURIComponent(handle)}?section_id=boho-product-card-render`);
          if (!response.ok) return null;
          const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
          const template = doc.querySelector('template[data-card]');
          return template ? template.content.querySelector('.boho-card') : null;
        } catch (e) {
          return null;
        }
      }));

      const list = this.querySelector('[data-recent-list]');
      cards.filter(Boolean).forEach((card) => {
        const item = document.createElement('li');
        item.append(document.importNode(card, true));
        list.append(item);
      });
      this.hidden = list.children.length === 0;
    }
  }

  customElements.define('boho-product', BohoProduct);
  customElements.define('boho-recommendations', BohoRecommendations);
  customElements.define('boho-recently-viewed', BohoRecentlyViewed);
})();
