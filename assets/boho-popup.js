/* OzNepo boho: newsletter popup. No globals. */
(() => {
  if (customElements.get('boho-newsletter-popup')) return;

  const KEY = 'boho-popup-until';
  const PENDING = 'boho-popup-pending';
  const read = (store, key) => { try { return window[store].getItem(key); } catch (e) { return null; } };
  const write = (store, key, value) => {
    try { value === null ? window[store].removeItem(key) : window[store].setItem(key, value); } catch (e) { /* storage blocked */ }
  };

  class BohoNewsletterPopup extends HTMLElement {
    connectedCallback() {
      this.dialog = this.querySelector('dialog');
      this.abort = new AbortController();
      const signal = this.abort.signal;

      this.addEventListener('click', (event) => {
        if (event.target.closest('[data-popup-close]') || event.target === this.dialog) this.dialog.close();
      }, { signal });
      this.addEventListener('submit', () => write('sessionStorage', PENDING, '1'), { signal });
      this.dialog.addEventListener('close', () => {
        if (!this.editor) this.snooze(Number(this.dataset.days));
      }, { signal });

      if (window.Shopify && Shopify.designMode) {
        this.editor = true;
        const mine = (event) => event.detail && event.detail.sectionId === this.dataset.section;
        document.addEventListener('shopify:section:select', (e) => { if (mine(e) && !this.dialog.open) this.dialog.showModal(); }, { signal });
        document.addEventListener('shopify:section:deselect', (e) => { if (mine(e) && this.dialog.open) this.dialog.close(); }, { signal });
        return;
      }

      // Coming back from submitting this form: show the result straight away.
      if (read('sessionStorage', PENDING)) {
        write('sessionStorage', PENDING, null);
        if (this.querySelector('[data-popup-success], [data-popup-error]')) return this.dialog.showModal();
      }
      if (new URLSearchParams(window.location.search).get('customer_posted') === 'true') return this.snooze(365);
      if (Number(read('localStorage', KEY)) > Date.now()) return;
      this.schedule(Number(this.dataset.delay) * 1000);
    }

    disconnectedCallback() {
      this.abort.abort();
      clearTimeout(this.timer);
    }

    snooze(days) {
      clearTimeout(this.timer);
      write('localStorage', KEY, String(Date.now() + days * 864e5));
    }

    schedule(ms) {
      this.timer = setTimeout(() => {
        const typing = document.activeElement && document.activeElement.matches('input, textarea, select');
        if (document.hidden || typing || document.querySelector('dialog[open], details[open].boho-drawer')) return this.schedule(5000);
        this.dialog.showModal();
      }, ms);
    }
  }

  customElements.define('boho-newsletter-popup', BohoNewsletterPopup);
})();
