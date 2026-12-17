/* OzNepo boho: collection filters, sorting, column toggle, load more and quick view. No globals. */
(() => {
  if (customElements.get('boho-collection')) return;

  // Alternate templates are selected with ?view=, so every request has to keep it.
  const withView = (href) => {
    const url = new URL(href, window.location.href);
    const view = new URLSearchParams(window.location.search).get('view');
    if (view && !url.searchParams.has('view')) url.searchParams.set('view', view);
    return url;
  };

  class BohoCollection extends HTMLElement {
    connectedCallback() {
      this.abort = new AbortController();
      const signal = this.abort.signal;
      this.quick = this.querySelector('[data-quick]');

      let saved = null;
      try { saved = localStorage.getItem('boho-collection-cols'); } catch (e) { /* private mode */ }
      this.setColumns(['2', '3', '4'].includes(saved) ? saved : this.dataset.cols);

      this.addEventListener('click', (event) => this.onClick(event), { signal });
      this.addEventListener('submit', (event) => {
        if (!event.target.matches('[data-filter-form]')) return;
        event.preventDefault();
        this.applyForm(event.target);
      }, { signal });
      this.addEventListener('change', (event) => {
        if (event.target.matches('[data-sort]')) this.applyForm(event.target.form);
        if (event.target.matches('[data-variant-select]')) this.showVariantPrice(event.target.value);
      }, { signal });
      window.addEventListener('popstate', () => this.load(window.location.href, false), { signal });
      document.addEventListener('boho:cart:added', () => {
        if (this.quick.open) this.quick.close();
      }, { signal });

      this.watchScroll();
    }

    disconnectedCallback() {
      this.abort.abort();
      if (this.observer) this.observer.disconnect();
    }

    onClick(event) {
      const target = event.target;
      const modified = event.metaKey || event.ctrlKey || event.shiftKey;

      const cols = target.closest('[data-set-cols]');
      if (cols) {
        this.setColumns(cols.dataset.setCols);
        try { localStorage.setItem('boho-collection-cols', cols.dataset.setCols); } catch (e) { /* private mode */ }
        return;
      }
      if (target.closest('[data-filters-open]')) return this.querySelector('[data-filters]').showModal();
      const close = target.closest('[data-dialog-close]');
      if (close) return close.closest('dialog').close();

      const nav = target.closest('a[data-nav]');
      if (nav && !modified) {
        event.preventDefault();
        return this.load(nav.href, true);
      }
      const more = target.closest('a[data-load-more]');
      if (more && !modified) {
        event.preventDefault();
        return this.loadMore(more);
      }
      const quick = target.closest('[data-boho-quick-view]');
      if (quick) return this.openQuick(quick);

      if (target.matches('dialog')) {
        const box = target.getBoundingClientRect();
        const inside = event.clientX >= box.left && event.clientX <= box.right &&
                       event.clientY >= box.top && event.clientY <= box.bottom;
        if (!inside) target.close();
      }
    }

    setColumns(n) {
      this.dataset.cols = n;
      this.querySelectorAll('[data-set-cols]').forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.setCols === String(n)));
      });
    }

    applyForm(form) {
      const url = new URL(form.action);
      for (const [key, value] of new FormData(form)) {
        if (value !== '') url.searchParams.append(key, value);
      }
      const sort = this.querySelector('[data-sort]');
      if (sort) url.searchParams.set('sort_by', sort.value);
      this.load(url.href, true);
    }

    async fetchResults(href, signal) {
      const url = withView(href);
      url.searchParams.set('section_id', this.dataset.sectionId);
      const response = await fetch(url, { signal });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
      const results = doc.querySelector('[data-results]');
      if (!results) throw new Error('Results markup missing');
      return results;
    }

    begin() {
      if (this.request) this.request.abort();
      this.request = new AbortController();
      this.setAttribute('aria-busy', 'true');
      this.querySelector('[data-error-box]').hidden = true;
      return this.request;
    }

    fail(error) {
      if (error.name === 'AbortError') return;
      const box = this.querySelector('[data-error-box]');
      box.textContent = this.dataset.error;
      box.hidden = false;
    }

    async load(href, push) {
      const request = this.begin();
      try {
        const fresh = await this.fetchResults(href, request.signal);
        const current = this.querySelector('[data-results]');
        const open = current.querySelector('dialog[open]');
        const hadFocus = current.contains(document.activeElement);
        if (open) open.close();
        current.replaceWith(fresh);
        if (push) history.pushState({}, '', withView(href));
        this.setColumns(this.dataset.cols);
        this.watchScroll();
        this.querySelector('[data-announce]').textContent = fresh.dataset.countText;
        if (hadFocus) {
          const focusTarget = fresh.querySelector('[data-filters-open], [data-sort]');
          if (focusTarget) focusTarget.focus({ preventScroll: true });
        }
      } catch (error) {
        this.fail(error);
      } finally {
        if (this.request === request) this.removeAttribute('aria-busy');
      }
    }

    async loadMore(link) {
      if (this.hasAttribute('aria-busy')) return;
      const request = this.begin();
      try {
        const fresh = await this.fetchResults(link.href, request.signal);
        const grid = this.querySelector('[data-grid]');
        const items = Array.from(fresh.querySelectorAll('[data-grid] > li'));
        const hadFocus = document.activeElement === link;
        grid.append(...items);
        const next = fresh.querySelector('[data-more]');
        const holder = link.closest('[data-more]');
        if (next) holder.replaceWith(next); else holder.remove();
        if (hadFocus && items[0]) {
          const first = items[0].querySelector('a:not([tabindex="-1"])');
          if (first) first.focus({ preventScroll: true });
        }
        this.watchScroll();
      } catch (error) {
        if (this.observer) this.observer.disconnect();
        this.fail(error);
      } finally {
        if (this.request === request) this.removeAttribute('aria-busy');
      }
    }

    watchScroll() {
      if (this.observer) this.observer.disconnect();
      if (this.dataset.infinite !== 'true') return;
      const link = this.querySelector('[data-load-more]');
      if (!link) return;
      this.observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) this.loadMore(link);
      }, { rootMargin: '400px' });
      this.observer.observe(link);
    }

    async openQuick(button) {
      if (button.getAttribute('aria-busy') === 'true') return;
      button.setAttribute('aria-busy', 'true');
      try {
        const url = new URL(button.dataset.bohoQuickView, window.location.origin);
        url.searchParams.set('section_id', 'boho-product-card-render');
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
        const body = doc.querySelector('[data-quick-body]');
        if (!body) throw new Error('Quick view markup missing');
        this.quick.querySelector('[data-quick-content]').replaceChildren(body);
        this.quick.showModal();
      } catch (error) {
        // The product page always works, so fall back to it.
        window.location.href = button.dataset.bohoQuickView;
      } finally {
        button.removeAttribute('aria-busy');
      }
    }

    showVariantPrice(id) {
      this.quick.querySelectorAll('[data-variant-price]').forEach((price) => {
        price.hidden = price.dataset.variantPrice !== id;
      });
    }
  }

  customElements.define('boho-collection', BohoCollection);
})();
