/* OzNepo boho: cart drawer. Handles only forms marked data-boho-add-form. No globals. */
(() => {
  if (customElements.get('boho-cart-drawer')) return;

  class BohoCartDrawer extends HTMLElement {
    connectedCallback() {
      this.dialog = this.querySelector('dialog');
      this.queue = Promise.resolve();
      this.abort = new AbortController();
      const signal = this.abort.signal;

      document.addEventListener('click', (event) => {
        const opener = event.target.closest('[data-boho-cart-open]');
        if (!opener || event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        this.open();
      }, { signal });

      document.addEventListener('submit', (event) => {
        const form = event.target.closest('form[data-boho-add-form]');
        if (!form) return;
        event.preventDefault();
        this.add(form, event.submitter);
      }, { signal });

      this.addEventListener('click', (event) => {
        if (event.target.closest('[data-cart-close]')) return this.dialog.close();
        const step = event.target.closest('[data-qty-step]');
        if (step) {
          const input = step.parentElement.querySelector('[data-qty-input]');
          const next = Math.max(0, (parseInt(input.value, 10) || 0) + Number(step.dataset.qtyStep));
          input.value = next;
          return this.change(step.dataset.key, next);
        }
        const remove = event.target.closest('[data-remove]');
        if (remove) return this.change(remove.dataset.key, 0);
        if (event.target === this.dialog) {
          const box = this.dialog.getBoundingClientRect();
          const inside = event.clientX >= box.left && event.clientX <= box.right &&
                         event.clientY >= box.top && event.clientY <= box.bottom;
          if (!inside) this.dialog.close();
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
        // Enter in a quantity field must not submit anything.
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

      // Back/forward cache can restore a page with an outdated cart.
      window.addEventListener('pageshow', (event) => {
        if (event.persisted) this.run(() => this.refresh());
      }, { signal });

      document.addEventListener('shopify:section:select', (event) => {
        if (event.detail.sectionId === this.dataset.sectionId) this.open();
      }, { signal });
    }

    disconnectedCallback() {
      this.abort.abort();
    }

    open() {
      if (!this.dialog.open) this.dialog.showModal();
    }

    /* Cart requests run one at a time, in order, so fast clicks cannot race each other. */
    run(task) {
      this.queue = this.queue.then(async () => {
        this.setBusy(true);
        try {
          await task();
        } catch (error) {
          await this.refresh().catch(() => {});
          this.showError(error.userMessage || this.dataset.error);
        } finally {
          this.setBusy(false);
        }
      });
      return this.queue;
    }

    async post(url, body) {
      const options = { method: 'POST', headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' } };
      if (body instanceof FormData) {
        options.body = body;
      } else {
        options.headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(body);
      }
      const response = await fetch(url, options);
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
          id: key, quantity, sections: [this.dataset.sectionId], sections_url: window.location.pathname,
        });
        await this.render(data.sections);
      });
    }

    add(form, button) {
      if (form.dataset.busy) return;
      form.dataset.busy = 'true';
      if (button) button.setAttribute('aria-busy', 'true');
      const formError = form.querySelector('[data-boho-form-error]');
      if (formError) formError.hidden = true;

      const body = new FormData(form);
      body.set('sections', this.dataset.sectionId);
      body.set('sections_url', window.location.pathname);

      this.queue = this.queue.then(async () => {
        this.setBusy(true);
        try {
          const data = await this.post(this.dataset.addUrl, body);
          await this.render(data.sections);
          document.dispatchEvent(new CustomEvent('boho:cart:added'));
          this.open();
        } catch (error) {
          const message = error.userMessage || this.dataset.error;
          if (formError && !this.contains(form)) {
            formError.textContent = message;
            formError.hidden = false;
          } else {
            this.showError(message);
            this.open();
          }
        } finally {
          this.setBusy(false);
          delete form.dataset.busy;
          if (button) button.removeAttribute('aria-busy');
        }
      });
    }

    async refresh() {
      const id = this.dataset.sectionId;
      const response = await fetch(`${window.location.pathname}?sections=${encodeURIComponent(id)}`);
      if (!response.ok) throw new Error('Cart refresh failed');
      await this.render(await response.json());
    }

    async render(sections) {
      const html = sections && sections[this.dataset.sectionId];
      if (!html) return this.refresh();
      const fresh = new DOMParser().parseFromString(html, 'text/html').querySelector('[data-boho-cart-content]');
      const current = this.querySelector('[data-boho-cart-content]');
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
      if (focusKey && this.dialog.open) {
        const target = Array.from(current.querySelectorAll('[data-focus-key]'))
          .find((el) => el.dataset.focusKey === focusKey) || current.querySelector('[data-cart-close]');
        if (target) target.focus();
      }

      const count = Number(current.dataset.count) || 0;
      document.querySelectorAll('[data-boho-cart-count]').forEach((badge) => {
        badge.textContent = count;
        badge.hidden = count === 0;
      });
    }

    setBusy(busy) {
      this.toggleAttribute('data-busy', busy);
    }

    showError(message) {
      const box = this.querySelector('[data-cart-error]');
      if (!box) return;
      box.textContent = message;
      box.hidden = false;
    }
  }

  customElements.define('boho-cart-drawer', BohoCartDrawer);
})();
