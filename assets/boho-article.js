/* OzNepo boho: share button for stories. Uses the phone share sheet when there is one, otherwise copies the link. */
(() => {
  if (customElements.get('boho-share')) return;

  class BohoShare extends HTMLElement {
    connectedCallback() {
      this.button = this.querySelector('[data-share]');
      this.status = this.querySelector('[data-share-status]');
      this.abort = new AbortController();
      this.button.addEventListener('click', () => this.share(), { signal: this.abort.signal });
    }

    disconnectedCallback() {
      this.abort.abort();
      clearTimeout(this.timer);
    }

    async share() {
      const url = this.dataset.url;
      try {
        if (navigator.share) {
          await navigator.share({ title: this.dataset.title, url });
          return;
        }
        await navigator.clipboard.writeText(url);
        this.say(this.dataset.done);
      } catch (error) {
        if (error && error.name === 'AbortError') return;
        this.say(url);
      }
    }

    say(text) {
      this.status.textContent = text;
      clearTimeout(this.timer);
      this.timer = setTimeout(() => { this.status.textContent = ''; }, 3000);
    }
  }

  customElements.define('boho-share', BohoShare);
})();
