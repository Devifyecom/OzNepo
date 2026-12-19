# Diff report

Theme files in this project compared, byte for byte, with the backup taken before any work began (`../theme-backup/`). Generated 17 Dec 2026.

## Summary

| | Files |
|---|---|
| Existing files, unchanged | 618 |
| Existing files, changed by this project | 13 (each approved first, shown below) |
| Existing files, deleted or renamed | 0 |
| New files, all with `boho` in the name | 71 |

## The thirteen changed files

The two template changes were made at go-live preparation, after approval. Originals are saved in `../theme-backup-before-go-live/`.

- `templates/index.json`: contents replaced with those of `templates/index.boho.json` (the new homepage)
- `templates/404.json`: contents replaced with those of `templates/404.boho.json` (the new 404 page)
- `templates/product.json` (18 Dec 2026): contents replaced with those of `templates/product.boho.json`. Original saved in `../theme-backup-before-go-live/product-json/`
- `templates/cart.json`, `templates/search.json`, `templates/page.contact.json` (18 Dec 2026): contents replaced with those of `cart.boho.json`, `search.boho.json` and `page.boho-contact.json`. Originals saved in `../theme-backup-before-go-live/cart-search-contact/`
- `templates/collection.json` (18 Dec 2026): contents replaced with those of `collection.boho.json`. Original saved in `../theme-backup-before-go-live/collection/`
- `templates/list-collections.json` (18 Dec 2026): contents replaced with those of `list-collections.boho.json`. Original saved in `../theme-backup-before-go-live/list-collections/`
- `templates/page.json` (18 Dec 2026): contents replaced with those of `page.boho.json`. Original saved in `../theme-backup-before-go-live/page-json/`
- `layout/theme.liquid` (19 Dec 2026): policy pages only. When `request.page_type == 'policy'` it loads the Boho header and footer groups, Boho CSS and JS and the Boho cart drawer instead of the old ones (19 added lines, 9 changed, none deleted; every other page type renders as before). Original saved in `../theme-backup-before-go-live/theme-liquid/`
- `templates/blog.json` (19 Dec 2026): contents replaced with those of `blog.boho.json`. Original saved in `../theme-backup-before-go-live/blog/`
- `templates/product.json` and `templates/index.json` (19 Dec 2026, second change to each): `product.json` gains two sections (`wall`, `invite`, 8 lines); `index.json` gets `"disabled": true` on the Lumin Review section (1 line). Originals saved in `../theme-backup-before-go-live/reviews/`

Files edited by other people in the Shopify theme editor after this project's first push (`templates/index.json` section visibility, `sections/header-group.json`) are theirs and are not counted here.

### Translations

`locales/en.default.json`: one insertion directly after the opening `{`. Approved before it was made. Removing the inserted text reproduces the original byte for byte.

```diff
- {"accessibility":{ ...rest of file unchanged... }
+ {"boho":{"badges":{"bestseller":"Bestseller","new":"New","low_stock":"Low stock"},"price":{"you_save":"You save"},"product_card":{"quick_view":"Quick view"},"breadcrumbs":{"label":"Breadcrumb"},"newsletter":{"success":"You are on the list."}},"accessibility":{ ...rest of file unchanged... }
```

`config/settings_data.json` is unchanged.

## New files

### assets/ (12)

- `assets/boho-base.css`
- `assets/boho-base.js`
- `assets/boho-cart.css`
- `assets/boho-cart.js`
- `assets/boho-collection.css`
- `assets/boho-collection.js`
- `assets/boho-home.css`
- `assets/boho-pages.css`
- `assets/boho-popup.css`
- `assets/boho-popup.js`
- `assets/boho-product.css`
- `assets/boho-product.js`

### layout/ (1)

- `layout/theme.boho.liquid`

### sections/ (32)

- `sections/boho-404.liquid`
- `sections/boho-announcement-bar.liquid`
- `sections/boho-bestsellers.liquid`
- `sections/boho-brand-story.liquid`
- `sections/boho-cart-drawer.liquid`
- `sections/boho-categories.liquid`
- `sections/boho-collection-banner.liquid`
- `sections/boho-collection-grid.liquid`
- `sections/boho-complete-the-look.liquid`
- `sections/boho-footer-group.json`
- `sections/boho-footer.liquid`
- `sections/boho-header-group.json`
- `sections/boho-header.liquid`
- `sections/boho-hero.liquid`
- `sections/boho-main-product.liquid`
- `sections/boho-new-arrivals.liquid`
- `sections/boho-newsletter-popup.liquid`
- `sections/boho-newsletter.liquid`
- `sections/boho-pdp-comparison.liquid`
- `sections/boho-pdp-faq.liquid`
- `sections/boho-pdp-features.liquid`
- `sections/boho-pdp-reviews.liquid`
- `sections/boho-product-card-render.liquid`
- `sections/boho-product-spotlight.liquid`
- `sections/boho-recently-viewed.liquid`
- `sections/boho-related-products.liquid`
- `sections/boho-rich-page.liquid`
- `sections/boho-seo-text.liquid`
- `sections/boho-shop-the-look.liquid`
- `sections/boho-social-proof.liquid`
- `sections/boho-usp-strip.liquid`
- `sections/boho-values.liquid`

### snippets/ (13)

- `snippets/boho-badge.liquid`
- `snippets/boho-breadcrumbs.liquid`
- `snippets/boho-gallery.liquid`
- `snippets/boho-icon.liquid`
- `snippets/boho-image.liquid`
- `snippets/boho-payment-icons.liquid`
- `snippets/boho-price.liquid`
- `snippets/boho-product-card.liquid`
- `snippets/boho-rating.liquid`
- `snippets/boho-section-head.liquid`
- `snippets/boho-size-guide.liquid`
- `snippets/boho-sticky-atc.liquid`
- `snippets/boho-variant-picker.liquid`

### templates/ (6)

- `templates/404.boho.json`
- `templates/collection.boho.json`
- `templates/index.boho.json`
- `templates/page.boho-404.json`
- `templates/page.boho-about.json`
- `templates/product.boho.json`

## Colors and fonts

No new colors or fonts were introduced. All new files were scanned for:

- hex color codes: none
- `rgb()` / `rgba()` values not read from a theme variable or color scheme: none
- `font-family` values not read from a theme variable: none
- Google Fonts, Typekit or other external fonts: none
- inline `style` attributes: none

`layout/theme.boho.liquid` contains `@font-face` output for the two fonts already selected in the theme settings, generated by the same code as in `layout/theme.liquid`.

## Not part of the theme

Documents added to the project root, which are not uploaded to Shopify: `CHANGELOG.md`, `COPY_DECK.md`, `DIFF_REPORT.md`, `EXISTING_ISSUES.md`, `METAFIELDS.md`, `REDESIGN_PLAN.md`, `SETUP_GUIDE.md`.
