/* OzNepo boho: cart page. Updates quantities, removal and the order note in place. No globals. */
(() => {
  if (customElements.get('boho-cart-page')) return;

  class BohoCartPage extends HTMLElement {
    connectedCallback() {
      this.queue = Promise.resolve();
      this.abort = new AbortController();
      const signal = this.abort.signal;

      this.addEventListener('click', (event) => {
        const step = event.target.closest('[data-qty-step]');
        if (step) {
          const input = step.parentElement.querySelector('[data-qty-input]');
          const next = Math.max(0, (parseInt(input.value, 10) || 0) + Number(step.dataset.qtyStep));
          input.value = next;
          return this.change(step.dataset.key, next);
        }
        const remove = event.target.closest('[data-remove]');
        if (remove) {
          event.preventDefault();
          this.change(remove.dataset.key, 0);
        }
      }, { signal });

      this.addEventListener('change', (event) => {
        const input = event.target.closest('[data-qty-input]');
        if (!input) return;
        const value = parseInt(input.value, 10);
        if (Number.isNaN(value) || value < 0) return this.run(() => this.refresh());
        this.change(input.dataset.key, value);
      }, { signal });

      this.addEventListener('keydown', (event) => {
        // Enter in a quantity field must not check out.
        if (event.key === 'Enter' && event.target.matches('[data-qty-input]')) {
          event.preventDefault();
          event.target.blur();
        }
      }, { signal });

      this.addEventListener('input', (event) => {
        if (!event.target.matches('[data-cart-note]')) return;
        const note = event.target.value;
        window.clearTimeout(this.noteTimer);
        this.noteTimer = window.setTimeout(() => {
          this.run(() => this.post(this.dataset.updateUrl, { note }));
        }, 500);
      }, { signal });

      window.addEventListener('pageshow', (event) => {
        if (event.persisted) this.run(() => this.refresh());
      }, { signal });
    }

    disconnectedCallback() {
      this.abort.abort();
    }

    sectionIds() {
      return [this.dataset.sectionId, this.dataset.drawerId].filter(Boolean).join(',');
    }

    /* One request at a time, in order, so fast clicks cannot race each other. */
    run(task) {
      this.queue = this.queue.then(async () => {
        this.toggleAttribute('data-busy', true);
        try {
          await task();
        } catch (error) {
          await this.refresh().catch(() => {});
          this.showError(error.userMessage || this.dataset.error);
        } finally {
          this.toggleAttribute('data-busy', false);
        }
      });
      return this.queue;
    }

    async post(url, body) {
      const response = await fetch(url, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (!response.ok || data.status) {
        const error = new Error('Cart request failed');
        error.userMessage = data.description || data.message;
        throw error;
      }
      return data;
    }

    change(key, quantity) {
      return this.run(async () => {
        const data = await this.post(this.dataset.changeUrl, {
          id: key, quantity, sections: this.sectionIds(), sections_url: window.location.pathname + window.location.search,
        });
        await this.render(data.sections);
      });
    }

    async refresh() {
      const url = new URL(window.location.href);
      url.searchParams.set('sections', this.sectionIds());
      const response = await fetch(url);
      if (!response.ok) throw new Error('Cart refresh failed');
      await this.render(await response.json());
    }

    async render(sections) {
      const html = sections && sections[this.dataset.sectionId];
      if (!html) return this.refresh();
      const fresh = new DOMParser().parseFromString(html, 'text/html').querySelector('[data-cart-page-content]');
      const current = this.querySelector('[data-cart-page-content]');
      if (!fresh || !current) throw new Error('Cart markup missing');

      const active = document.activeElement;
      const focusKey = this.contains(active) ? active.dataset.focusKey : null;
      const noteValue = active && active.matches('[data-cart-note]') ? active.value : null;

      current.replaceChildren(...fresh.childNodes);
      current.dataset.count = fresh.dataset.count;

      if (noteValue !== null) {
        const note = current.querySelector('[data-cart-note]');
        if (note) note.value = noteValue;
      }
      if (focusKey) {
        const target = Array.from(current.querySelectorAll('[data-focus-key]')).find((el) => el.dataset.focusKey === focusKey) ||
          current.querySelector('h1');
        if (target) {
          if (!target.matches('a, button, input, textarea, select')) target.tabIndex = -1;
          target.focus();
        }
      }

      // Keep the cart drawer, which sits on every page, in step with this page.
      const drawerHtml = sections[this.dataset.drawerId];
      if (drawerHtml) {
        const drawer = new DOMParser().parseFromString(drawerHtml, 'text/html').querySelector('[data-boho-cart-content]');
        const drawerCurrent = document.querySelector('boho-cart-drawer [data-boho-cart-content]');
        if (drawer && drawerCurrent) {
          drawerCurrent.replaceChildren(...drawer.childNodes);
          drawerCurrent.dataset.count = drawer.dataset.count;
        }
      }

      const count = Number(current.dataset.count) || 0;
      document.querySelectorAll('[data-boho-cart-count]').forEach((badge) => {
        badge.textContent = count;
        badge.hidden = count === 0;
      });
    }

    showError(message) {
      const box = this.querySelector('[data-cart-error]');
      if (!box) return;
      box.textContent = message;
      box.hidden = false;
    }
  }

  customElements.define('boho-cart-page', BohoCartPage);
})();
