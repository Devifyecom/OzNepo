/* OzNepo boho: Buy 1 / 2 / 3 selector. It only sets the quantity; the normal add to cart button adds it. */
(() => {
  if (customElements.get('boho-tiers')) return;

  class BohoTiers extends HTMLElement {
    connectedCallback() {
      this.product = this.closest('boho-product');
      this.input = this.product && this.product.querySelector('[data-qty-input]');
      if (!this.input) return;
      this.abort = new AbortController();
      const signal = this.abort.signal;
      this.addEventListener('change', (event) => {
        const radio = event.target.closest('[data-tier-qty]');
        if (!radio) return;
        this.input.value = radio.dataset.tierQty;
        this.input.dispatchEvent(new Event('input', { bubbles: true }));
        this.input.dispatchEvent(new Event('change', { bubbles: true }));
      }, { signal });
      // The plus and minus buttons and typing change the quantity too, so keep the tiers in step.
      this.input.addEventListener('input', () => this.sync(), { signal });
      this.input.addEventListener('change', () => this.sync(), { signal });
      this.product.addEventListener('click', (event) => {
        if (event.target.closest('[data-qty]')) setTimeout(() => this.sync(), 0);
      }, { signal });
      this.sync();
    }

    disconnectedCallback() {
      if (this.abort) this.abort.abort();
    }

    sync() {
      const value = String(Number(this.input.value));
      this.querySelectorAll('[data-tier-qty]').forEach((radio) => {
        radio.checked = radio.dataset.tierQty === value;
      });
    }
  }

  customElements.define('boho-tiers', BohoTiers);
})();
