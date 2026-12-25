# Boho redesign changelog

Original theme backup: `/Users/apple/Desktop/theme-backup/`

## Phase 1: layout and shared styles

New files:

| File | Purpose |
|---|---|
| `layout/theme.boho.liquid` | Layout for boho templates. Reads the same color schemes and fonts as `theme.liquid` |
| `assets/boho-base.css` | Shared styles: spacing, type scale, buttons, forms, arch masks, texture, focus states |
| `sections/boho-header-group.json` | Header section group, empty until Phase 2 |
| `sections/boho-footer-group.json` | Footer section group, empty until Phase 2 |

Edits to existing files: **none**.

Note: `theme.boho.liquid` contains a copy of the font and color-variable block from `theme.liquid`, with three changes: the hardcoded-hex rules are left out, the `body` selector is scoped to `.boho-body`, and `--font-button-weight` uses `var(--font-heading-weight-bold)` (see `EXISTING_ISSUES.md` #6).

## Phase 2: global components

New files:

| File | Purpose |
|---|---|
| `sections/boho-announcement-bar.liquid` | Rotating, dismissible announcement bar |
| `sections/boho-header.liquid` | Sticky header, mega menu, mobile drawer, search, account, cart count, Organization/WebSite JSON-LD |
| `sections/boho-footer.liquid` | Menu columns, brand blurb, newsletter, social links, payment icons, country selector, policy links |
| `sections/boho-cart-drawer.liquid` | Slide-out cart: shipping progress bar, upsell product, editable quantities, order note, trust line, empty state |
| `snippets/boho-product-card.liquid` | Product card: hover image, badges, rating, price, color swatches, quick add |
| `snippets/boho-badge.liquid` | Sold out / custom / Bestseller / New / Low stock, from real product data |
| `snippets/boho-price.liquid` | Price, compare-at price, savings percentage |
| `snippets/boho-rating.liquid` | Stars from `reviews.*` metafields, hidden without real reviews |
| `snippets/boho-image.liquid` | Responsive lazy-loaded image |
| `snippets/boho-icon.liquid` | Line icon set |
| `snippets/boho-payment-icons.liquid` | Icons for payment methods enabled in Shopify |
| `assets/boho-base.js` | Announcement bar and header behavior |
| `assets/boho-cart.js`, `assets/boho-cart.css` | Cart drawer behavior and styles |

Changes to files created in Phase 1: the two section groups now contain their sections, `theme.boho.liquid` loads `boho-base.js` and renders the cart drawer, and `boho-base.css` has the component styles.

Edits to existing files: **none**.

## Phase 3: homepage

New files:

| File | Purpose |
|---|---|
| `templates/index.boho.json` | New homepage. Preview with `?view=boho` |
| `sections/boho-hero.liquid` | Hero with desktop/mobile image or video |
| `sections/boho-usp-strip.liquid` | Four trust points |
| `sections/boho-categories.liquid` | Arch category tiles, shown once their collections exist (`bags`, `home-decor`, `fashion`, `jewelry`) |
| `sections/boho-bestsellers.liquid` | Product carousel |
| `sections/boho-brand-story.liquid` | Image and text split |
| `sections/boho-product-spotlight.liquid` | Signature product with add to cart |
| `sections/boho-shop-the-look.liquid` | Lifestyle image with product hotspots |
| `sections/boho-new-arrivals.liquid` | Newest products grid |
| `sections/boho-social-proof.liquid` | Reviews, photo gallery, app blocks. Hidden until real content is added |
| `sections/boho-values.liquid` | Brand values, optional stats |
| `sections/boho-newsletter.liquid` | Email signup |
| `snippets/boho-section-head.liquid` | Shared section heading |
| `assets/boho-home.css` | Homepage styles, loaded only on the homepage template |

Changes to files created earlier: `theme.boho.liquid` loads `boho-home.css` on index, `boho-base.js` has the carousel and hero video control.

Edits to existing files: **none**.

## Phase 4: collection page

New files:

| File | Purpose |
|---|---|
| `templates/collection.boho.json` | New collection template. Preview with `?view=boho` |
| `sections/boho-collection-banner.liquid` | Title, description, optional arch image, breadcrumbs |
| `sections/boho-collection-grid.liquid` | Filters, sorting, product count, 2/3/4 column toggle, promo tiles, load more or infinite scroll |
| `sections/boho-product-card-render.liquid` | Quick view content, fetched on demand |
| `sections/boho-seo-text.liquid` | Text below the grid, per collection via metafield `boho.seo_text`. Hidden while empty |
| `snippets/boho-breadcrumbs.liquid` | Breadcrumbs with BreadcrumbList JSON-LD |
| `assets/boho-collection.js`, `assets/boho-collection.css` | Collection behavior and styles |

Changes to files created earlier: the product card has a quick view option and shows Add to cart for any one-variant product, `boho-cart.js` emits `boho:cart:added`, `theme.boho.liquid` loads `boho-collection.css` on collections, `boho-base.css` styles the quick view link.

Edits to existing files: **none**. Uploaded to the OzNepo Boho Preview theme.

## Phase 5: product page

New files:

| File | Purpose |
|---|---|
| `templates/product.boho.json` | New product template. Preview with `?view=boho` |
| `sections/boho-main-product.liquid` | Product info as reorderable, hideable blocks: title, rating, price, subheadline, benefits, variants, stock, buy buttons, delivery, trust, payments, accordions, app blocks |
| `sections/boho-pdp-features.liquid` | "Why you'll love it" |
| `sections/boho-pdp-comparison.liquid` | Hemp vs synthetic table, shown on products whose title contains "Bag Pack" |
| `sections/boho-pdp-reviews.liquid` | Slot for a reviews app. Hidden until an app block is added |
| `sections/boho-pdp-faq.liquid` | FAQ accordion with FAQPage JSON-LD. Hidden while empty |
| `sections/boho-complete-the-look.liquid` | Complementary products from Search & Discovery |
| `sections/boho-related-products.liquid` | Related products |
| `sections/boho-recently-viewed.liquid` | Recently viewed products, stored in the shopper's browser |
| `snippets/boho-gallery.liquid` | Thumbnails, zoom, mobile swipe, video |
| `snippets/boho-variant-picker.liquid` | Color swatches and option buttons, sold-out marking |
| `snippets/boho-size-guide.liquid` | Size guide modal. Hidden while empty |
| `snippets/boho-sticky-atc.liquid` | Mobile sticky add to cart |
| `assets/boho-product.js`, `assets/boho-product.css` | Product page behavior and styles |
| `METAFIELDS.md` | How to create and fill in the `boho.*` metafields (project document, not part of the theme) |

Changes to files created earlier: `theme.boho.liquid` loads `boho-product.css` on products, `boho-product-card-render.liquid` also renders a product card for recently viewed.

Edits to existing files: **none**. Uploaded to the OzNepo Boho Preview theme. Not tested against real data, because the store has none yet: product video and filled-in `boho.*` metafields.

## Phase 6: About page, 404, newsletter popup, copy

New files:

| File | Purpose |
|---|---|
| `templates/page.boho-about.json` | About template. Preview: `/pages/our-story?view=boho-about`. Body text comes from the page in Shopify Admin |
| `templates/404.boho.json` | New 404 page, ready for go-live (see below) |
| `templates/page.boho-404.json` | Same 404 design as a page template, only so it can be previewed: `/pages/our-story?view=boho-404` |
| `sections/boho-rich-page.liquid` | Story page layout |
| `sections/boho-404.liquid` | 404 message, search and product row |
| `sections/boho-newsletter-popup.liquid` | Signup popup: delayed, remembers being closed, never opens over the cart |
| `assets/boho-popup.js`, `assets/boho-popup.css`, `assets/boho-pages.css` | Popup and page styles and behavior |
| `COPY_DECK.md` | All store copy, SEO titles and descriptions, microcopy (project document, not part of the theme) |

Changes to files created earlier: the footer group includes the popup, `theme.boho.liquid` loads page styles on pages and 404, `boho-values` and `boho-newsletter` can be used on pages.

Edits to existing files: **none**. Uploaded to the OzNepo Boho Preview theme. The popup form was not submitted in testing, to avoid creating a test subscriber.

## Phase 7: translations, accessibility, speed

No new theme files. Changes to `boho-` files:

- Badge, savings, quick view, breadcrumb and newsletter fallback labels read from the `boho.*` translation keys
- Quick view photo strip is keyboard-scrollable; description images without alt text get the product title
- Off-screen gallery photos load after the first photo, or as soon as the gallery is touched; hover photos are not downloaded on touch devices; the "Why you'll love it" photo waits until it is near the screen

Results on the preview theme:

- axe-core, WCAG 2.1 A and AA rules: 0 violations on all six pages at 375px and 1440px, and with cart, menu, search, quick view, zoom and popup open. Automated testing does not cover every WCAG criterion
- Lighthouse accessibility: 100 on homepage, collection and both product pages tested (current live homepage 82, current live product page 81)
- Lighthouse mobile performance, typical of 12 runs per page (single runs vary by 10-20 points): homepage about 88, collection about 88, Natural Bag Pack about 82, Wild West Boho about 75. Layout shift 0. Same-day reference, 3 runs each on the live theme: homepage 82, Natural Bag Pack 89
- **Below the 85 target: both product pages tested.** To re-measure after go-live, since preview themes are not served exactly like the live theme

## Phase 8: handover

New project documents: `SETUP_GUIDE.md` (setup, go-live checklist, image sizes, A/B tests) and `DIFF_REPORT.md`. No theme files changed.

Compared the live theme (`188161524025`) with the preview theme on 17 Dec 2026: identical except the `boho` files, the approved locale insertion and `templates/index.json`. The live `index.json` still equals our backup; the preview's is the 9-section version from `8377f5d`, without the product grid. **The preview must not be published before `index.json` is swapped** (step 2 of the go-live checklist).

## Go-live preparation, 17 Dec 2026

- Replaced `templates/index.json` and `templates/404.json` on the preview theme and in this folder, after approval (see "Approved edits to existing files"). Both notes below about swapping them are now done.
- Fixed in `assets/boho-home.css`: the carousel track is now positioned, so screen-reader labels on off-screen cards no longer cause sideways scrolling on the homepage.
- Tested on the preview at the normal homepage URL and a missing URL: new pages render, missing URLs still return status 404, add to cart works, no sideways scroll at 375, 768, 1024 or 1440px.
- Not published. The store owner publishes.

## Phase 9: cart, search and contact pages (18 Dec 2026)

New files: `sections/boho-main-cart.liquid`, `sections/boho-search.liquid`, `sections/boho-contact.liquid`, `assets/boho-cart-page.js`, `templates/cart.boho.json`, `templates/search.boho.json`, `templates/page.boho-contact.json`. Changed boho files: `assets/boho-pages.css` (page styles), `layout/theme.boho.liquid` (loads them on cart and search).

Tested on the preview theme: cart quantities, remove, note and drawer sync; search results, no results, blank and escaped markup; contact form fields identical to the old page (not submitted, to avoid emailing the store); no sideways scroll at 375, 768, 1024 and 1440px; axe-core 0 violations. The contact form was not submitted.

Known difference: the new search page has no filters or sorting.

## Go-live note for the 404 page

Shopify always serves `templates/404.json` for missing URLs and ignores `?view=`. Making the new 404 live means replacing the contents of `404.json` with those of `404.boho.json`. That is an edit to an existing file and needs separate approval.

## Go-live note for the homepage

`templates/index.json` was edited in Shopify admin on 17 Dec 2026, after our backup was taken (commit `8377f5d` on `origin/main`, 25 sections reduced to 9). At go-live:

- Save a fresh copy of `index.json` immediately before the swap, and roll back to **that copy**.
- Do **not** restore `index.json` from `theme-backup/`. That would undo the admin edit.

## Preview theme

Uploaded 17 Dec 2026 as **OzNepo Boho Preview** (unpublished, ID `193266614585`, store `tuivfn-j1.myshopify.com`), with `index.json` taken from `origin/main` at `8377f5d`. No other theme was changed. To remove it: Shopify Admin > Online Store > Themes > OzNepo Boho Preview > Delete.

## Project documents

`REDESIGN_PLAN.md`, `EXISTING_ISSUES.md`, `CHANGELOG.md`, `METAFIELDS.md`, `COPY_DECK.md`, `SETUP_GUIDE.md`, `DIFF_REPORT.md`. These sit in the project root and are not part of the Shopify theme.

## Approved edits to existing files

| Date | File | Change | How to undo |
|---|---|---|---|
| 17 Dec 2026 | `locales/en.default.json` | One insertion directly after the opening `{`: a `"boho":{...},` block with 7 labels. Diff shown and approved first. Verified that removing the block reproduces the backup byte for byte | Delete the `"boho":{...},` block, or copy `theme-backup/locales/en.default.json` back if nothing else has changed in the file since. Do this only after removing the `boho-` files, which use these labels |
| 17 Dec 2026 | `templates/index.json` | Replaced with the contents of `index.boho.json`. Diff shown and approved first | Copy back from `../theme-backup-before-go-live/project-folder/templates/` (the preview theme's previous copy is in `preview-theme/templates/` next to it) |
| 17 Dec 2026 | `templates/404.json` | Replaced with the contents of `404.boho.json`. Diff shown and approved first | Copy back from `../theme-backup-before-go-live/project-folder/templates/` |
| 18 Dec 2026 | `templates/product.json` | Replaced with the contents of `product.boho.json`, so every product on the default template gets the new design. Diff shown and approved first. Removes the old product box blocks (quantity breaks, cross-sells, order timeline, hardcoded review blocks), and the old editorial story, testimonials and app sections | Copy back `../theme-backup-before-go-live/product-json/product.json.live-from-github` (the version on GitHub just before the change), or `git revert` the commit |
| 18 Dec 2026 | `templates/cart.json` | Replaced with the contents of `cart.boho.json`. Removes the old cart items and footer sections and the hardcoded green checkout button color. Diff shown and approved first | Copy back `../theme-backup-before-go-live/cart-search-contact/cart.json.live-from-github` |
| 18 Dec 2026 | `templates/search.json` | Replaced with the contents of `search.boho.json`. The new search page has no filters or sort | Copy back `.../search.json.live-from-github` |
| 18 Dec 2026 | `templates/page.contact.json` | Replaced with the contents of `page.boho-contact.json` | Copy back `.../page.contact.json.live-from-github` |
| 18 Dec 2026 | `templates/collection.json` | Replaced with the contents of `collection.boho.json` (filters, sort, quick view, promo tile, SEO text). Diff shown and approved first. Old numbered pagination became a Show me more button | Copy back from `../theme-backup-before-go-live/collection/collection.json.live-from-github` and push |
| 18 Dec 2026 | `templates/list-collections.json` | Replaced with the contents of `list-collections.boho.json` (arch tiles, product counts, hide-by-handle setting). New files: `sections/boho-list-collections.liquid`, `templates/list-collections.boho.json`; styles appended to `boho-pages.css`. Diff shown and approved first | Copy back from `../theme-backup-before-go-live/list-collections/list-collections.json.live-from-github` and push |
| 18 Dec 2026 | `templates/page.json` | Replaced with the contents of `page.boho.json` (Boho layout, breadcrumbs, readable long text). New file `templates/page.boho.json`; long-text styles appended to `boho-pages.css`. Used by Our Story and the Data Sharing page. The fuller About template `page.boho-about` still has to be picked per page in Shopify Admin. Policy pages under /policies/ are rendered by Shopify and still use the old layout. Diff shown and approved first | Copy back from `../theme-backup-before-go-live/page-json/page.json.live-from-github` and push |
| 19 Dec 2026 | `layout/theme.liquid` | Policy pages (`/policies/...`, drawn by Shopify, cannot use a template or another layout) now get the Boho header, footer, CSS, JS and cart drawer through conditionals on `request.page_type == 'policy'`. 19 lines added, 9 changed, none removed. Policy text styles appended to `boho-pages.css`. Diff shown and approved first | Copy back from `../theme-backup-before-go-live/theme-liquid/theme.liquid.live-from-github` and push |
| 19 Dec 2026 | `templates/blog.json` | Replaced with the contents of `blog.boho.json` (story cards, topic chips, numbered pages, empty state). New files: `sections/boho-blog.liquid`, `sections/boho-article.liquid`, `assets/boho-article.js`, `templates/blog.boho.json`, `templates/article.boho.json`; styles appended to `boho-pages.css`. `templates/article.json` is deliberately NOT replaced yet: the blog has no stories, so the Boho story page is untested. Test it with `?view=boho` once a story exists, then swap. Diff shown and approved first | Copy back from `../theme-backup-before-go-live/blog/blog.json.live-from-github` and push |
| 19 Dec 2026 | `templates/product.json` | Added the Boho reviews wall (hidden until a real review exists) and the Boho review invite (write-a-review form that emails the store) after the reviews container. 8 lines added, none removed. New file `sections/boho-review-invite.liquid`, styles appended to `boho-testimonials.css`. Diff shown and approved first | Copy back from `../theme-backup-before-go-live/reviews/product.json.live-from-github` and push |
| 19 Dec 2026 | `templates/index.json` | `"disabled": true` added to the homepage Lumin Review section (`lumin_review_JpKrdi`), because it held six identical sample reviews dated before the store existed and typed-in scores (4.8, 16 and 731 reviews). One line added. Diff shown and approved first | Copy back from `../theme-backup-before-go-live/reviews/index.json.live-from-github`, or switch the section back on in the theme editor |

## Rollback

1. In Shopify Admin, set any product, collection or page using a `boho` template back to its previous template.
2. Delete every file with `boho` in its name from `assets/`, `layout/`, `sections/`, `snippets/` and `templates/`.
3. Delete the project documents listed above if you don't want to keep them.
4. Undo the approved edit to `locales/en.default.json` (see "Approved edits to existing files").
5. Confirm: `diff -r /Users/apple/Desktop/OzNepo /Users/apple/Desktop/theme-backup` prints nothing for theme files (add `-x .git` to ignore git history; see the go-live note about `index.json`).

## Policy pages (18 Dec 2026)

Shopify renders `/policies/...` itself with `layout/theme.liquid`, and a theme cannot change that, so those five pages keep the old header and footer. Option A: each policy becomes a regular Page that uses the Boho page template.

- New `snippets/boho-policy-url.liquid`: prints the Page address (`/pages/<policy handle>`) when a Page with that handle exists and has content, otherwise the normal `/policies/` address.
- `sections/boho-footer.liquid` (menu links and the bottom policy row) and `sections/boho-main-product.liquid` (shipping and returns links) use it. Both are Boho files created by this project. No existing theme file changed.
- Until the Pages exist nothing changes for shoppers (checked on the preview theme: all links stay on `/policies/`).
- Paste-ready policy text and steps are in `~/Desktop/OzNepo-policy-pages/` (outside this public repository).
- To undo: delete the Pages in Admin, or restore the four lines in the two sections to `{{ policy.url }}` style links.

## Reviews wall (19 Dec 2026)

New files only, no existing file changed: `sections/boho-testimonials.liquid` and `assets/boho-testimonials.css`.

- A section for real customer reviews, added as blocks in the theme editor (Add section > Boho reviews wall) on the homepage, product pages or any page. Each review has text, name, location, optional 0-5 stars, optional photo, optional product and an optional "Verified purchase" label that is off by default.
- It ships with no reviews and stays hidden on the live store until a review has text. No sample reviews or names are included on purpose: the store has no reviews app, and invented reviews would be fake.
- On product pages it shows only reviews linked to that product plus general ones (both can be switched off in the section settings). On the homepage each review links to its product.
- No review structured data is output (search engines do not accept self-written reviews as rich results).
- Tested on the preview theme with temporary placeholder reviews (homepage, three products, 375-1440px, axe 0 violations); the placeholders were removed afterwards and are not in the repository.

## Product page price and sample reviews (25 Dec 2026)

- `templates/product.json`: removed `"disabled": true` from the Price block (so the sale price, the crossed-out compare-at price and the "You save 35%" badge show again) and added `"disabled": true` to the `Lumin-review` section (six sample reviews and typed-in 4.8 / 731 score). Diff shown and approved first. Original saved in `../theme-backup-before-go-live/price-fix/`.
- Context: the four bags were set to AUD 94.25 with compare-at AUD 145.00 in Shopify Admin on 25 Dec, and the automatic discount "35% of discount" was switched off so it does not stack.
- To undo: copy the saved file back and push, or switch the two items in the theme editor.


## Buy 1 / 2 / 3 selector, not yet switched on (25 Dec 2026)

- New `assets/boho-tiers.js` (custom element `boho-tiers`) and a new `tiers` block in `sections/boho-main-product.liquid`, with styles appended to `assets/boho-product.css`. Also added to `templates/product.boho.json`.
- Three radio tiers set the product quantity. Prices are the variant price and compare-at price multiplied by the quantity, so every tier is 35% off the original. No discount code or app is used.
- Inert on the live store: `templates/product.json` is not changed, so nothing shows until the block is added there.
- Needs before going live: the SMART Discounts bundle "test" must be off, otherwise it stacks on top of the tier prices.
