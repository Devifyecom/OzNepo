# OzNepo Boho Redesign: Audit and Plan

Status: **Step 0 complete. Awaiting approval. No theme code has been written and no existing file has been modified.**

Backup: `/Users/apple/Desktop/theme-backup/` (verified byte-identical with `diff -r` before any work).

---

## 1. Summary of what matters most

1. **OzNepo currently has two different visual identities.** The theme settings define Space Grotesk + Plus Jakarta Sans with white / green / pink schemes. The visible homepage ignores those settings: its custom sections hardcode Lora, Inter, Cormorant Garamond and Jost from Google Fonts, with cream / ink / gold hex colors. "Keep the existing colors and fonts" needs a decision (section 4.3).
2. **`templates/index.json` already has 25 sections (15 disabled), which is Shopify's per-template maximum.** Not one new section can be appended to it. See section 7.2 for the workaround.
3. **The catalog is no longer backpack-only.** Five boho products (dresses, rings, a necklace, earrings) are already published, and some are polyester or alloy. A store-wide "100% handmade, natural materials" message would be false for them. Handmade and material claims will be per product.
4. **The live homepage is publishing wrong numbers**: "10% natural fibre content" and "50 synthetic dyes" (the section's own defaults are 94% and 0). See `EXISTING_ISSUES.md`, item 1. This is live today and independent of the redesign.

## 2. Current structure

| Item | Finding |
|---|---|
| Theme | LuminTheme "Beauty" 16.5.2, built on Shopify Dawn, Online Store 2.0 |
| Live theme name | "OzNepo" (ID 188161524025), same base theme and version |
| Size | 627 files; 133 section files, 148 snippets, 45 template files |
| Main layout | `layout/theme.liquid`, plus GemPages and PageFly layouts |
| Homepage (enabled) | Editorial-hero, Editorial-story, oz-collection, Atelier, Testimonials-section, Material-library, Material-substances, Long-view, journal, one custom-liquid |
| Product page | `product.json` on `main-product` (LuminTheme blocks: quantity breaks, cross-sells, trust features, collapsible care tab). Several alternate GemPages / PageFly / other templates exist |
| Collection page | `collection.json`: banner disabled, standard grid, horizontal filters |
| Header | Scheme `background-1`, mega menu on `main-menu`, static announcement bar (code `OZNEPO26`) |
| Cart | Theme cart drawer; progress bar and upsells exist but are disabled |
| Popups | `popup-group.json` contains a 10% signup popup and two promo popups, one with placeholder "test 2" text |
| Reviews app | **None detected.** Theme has its own manual review / testimonial sections |
| Other apps | GemPages and PageFly code and templates present |
| Existing JSON-LD | Organization + WebSite in `sections/header.liquid`; Product in `sections/main-product.liquid` |
| Store currency | Multi-currency is on. All prices and thresholds will use Shopify money filters, never a typed-in `$` |

### Published catalog (from oznepo.com/products.json)

| Product | Handle | Price | Options | Description today |
|---|---|---|---|---|
| Natural Bag Pack | `natural-bag-pack-oznepo` | 128 | none | **empty** |
| Blue Bag Pack | `yellow-green-bag-pack-oznepo-copy` | 128 | none | **empty** |
| Green Bag Pack | `green-bag-pack-oznepo` | 128 | none | **empty** |
| Yellow Bag Pack | `bag-pack-oznepo` | 128 | none | **empty** |
| Wild West Boho | `wild-west-boho` | 58 | Color, Size S-XL | supplier spec sheet, polyester, "Asian sizes" note |
| Hippie Boho Lace Beach Party Dress | `hippie-boho-lace-beach-party-dress` | 82 | Color, one size | supplier spec sheet |
| Boho Turquoise Cross Chic Necklace | `boho-turquoise-cross-chic-necklace` | 29 | Color | supplier spec sheet, alloy / iron chain |
| Boho Vintage Rings Set | `boho-vintage-rings-set` | 29 | Color | supplier spec sheet, alloy |
| boho color stone earrings | `boho-color-stone-earrings` | 29 | none | the single character `1` |

Published collections: `shop` (5 products), `frontpage` (1). There are no category collections yet for Bags, Home Décor, Fashion, Jewelry, New Arrivals or Sale.

The handle `yellow-green-bag-pack-oznepo-copy` belongs to the Blue bag. It will **not** be changed, since URLs must be preserved.

### Existing "hemp backpack only" copy or logic (report only)

- `templates/index.json`: hero, story, "Six objects" collection, Atelier, Material library/substances and Journal copy are all written around hemp, felt and the Kathmandu atelier.
- `sections/oz-collection.liquid` on the homepage is bound by hand to individual backpack product handles.
- A disabled homepage app/AI block is bound to `bag-pack-oznepo`.
- `templates/product.json` care instructions and bundle offers are shared by every product on the default template, including jewelry.
- I found no Liquid logic that would break when non-backpack products are added.

## 3. CRO weaknesses

Ranked by likely impact.

1. **Empty descriptions on all four flagship $128 backpacks.** The highest-value products give a shopper no materials, size, capacity or care information.
2. **Supplier spec sheets as descriptions** on the other products ("Europe and America", "size of baby", "Asian sizes are 1 to 2 sizes..."). This damages trust and there is no usable size guide.
3. **No category navigation.** Jewelry and fashion exist but there is no clear path to them.
4. **No real review system.** Ratings and testimonials are typed into the theme by hand.
5. **Trust signals are unverifiable or contradictory** (hand-typed "4.8 from 136 reviews", "758 people purchased", "55,000+ satisfied people"). None will be carried into the new templates.
6. **Little path to purchase on the homepage.** Most visible sections are editorial; only three products are shown.
7. **AOV levers are switched off**: free-shipping progress bar, cart upsell, recently viewed. Related products is disabled on the PDP.
8. **Collection page is bare**: no banner or description, no second image on hover, no quick add, no ratings.
9. **Performance**: about eight homepage sections each inject their own Google Fonts stylesheet, on top of the two theme fonts, plus service worker and app remnants.
10. **Accessibility**: white text on the brand pink `#ff7e8d` is 2.4:1 (AA requires 4.5:1).

## 4. Current brand styles

### 4.1 Theme settings (`config/settings_data.json`)

| Scheme ID | Background | Text | Button / label | Text contrast | Button contrast |
|---|---|---|---|---|---|
| `background-1` | `#ffffff` | `#000000` | `#016233` / `#ffffff` | 21.0 | 7.5 pass |
| `background-2` | `#016233` | `#ffffff` | `#ffffff` / `#000000` | 7.5 | 21.0 pass |
| `accent-1` | `#fef5f6` | `#000000` | `#000000` / `#ffffff` | 19.6 | 21.0 pass |
| `accent-2` | `#ffe3e8` | `#000000` | `#ff7e8d` / `#ffffff` | 17.4 | **2.4 fail** |
| `scheme-89a1eca2-c127-4444-bd1e-59754d4f1308` | `#ff7e8d` | `#ffffff` | `#ffffff` / `#ff7e8d` | **2.4 fail** | **2.4 fail** |
| `scheme-0c3a42a9-b282-4f08-b2d3-4ed9f88b2ac7` | `#ffeeee` + pink gradient | `#000000` | `#000000` / `#ffffff` | 18.7 (on solid) | 21.0 pass |
| `scheme-0c41cffb-0729-4ff6-a58c-2b6fcbf8ee7c` | `#000000` | `#fcf7f5` | `#ff7e8d` / `#ffffff` | 19.8 | **2.4 fail** |
| `scheme-3c583410-6056-44d8-af87-da39ab1e2b48` | `#f3fcf2` | `#000000` | `#000000` / `#ffffff` | 20.0 | 21.0 pass |
| `scheme-2a865a5f-cfe4-4860-a558-05e1d75b267d` | `#f7f6ef` | `#000000` | `#000000` / `#ffffff` | 19.4 | 21.0 pass |

New sections will default only to passing schemes: `scheme-2a865a5f` (warm off-white) as the main surface, `background-1` for product areas, `background-2` (green) for emphasis bands, `accent-1` (blush) for soft bands. The three failing schemes remain selectable but will not be defaults where they put text on pink.

| Property | Value |
|---|---|
| Heading font | Space Grotesk 500 (`space_grotesk_n5`), scale 100%, line-height setting 60, letter-spacing setting 6 |
| Body font | Plus Jakarta Sans 400 (`plus_jakarta_sans_n4`), scale 100%, text opacity 80% |
| Weights loaded by the layout | Heading: 500 + bold. Body: 400, bold, italic, bold italic |
| Buttons | Heading font, uppercase, 18px desktop, 1px letter-spacing, 2px border, **26px radius** |
| Variant pills | 40px radius, 1px border at 55% opacity |
| Inputs | 4px radius, 1px border at 55% opacity |
| Product cards | 8px radius, scheme `accent-1`, left-aligned, heading font 16px |
| Media | 10px radius |
| Text boxes / popups | 10px radius |
| Badges | 4px radius |
| Spacing | Page width 1800px, section spacing 0, grid gap 8px |

### 4.2 CSS variables the theme exposes (all new code will use these)

- **Colors** (RGB triplets, used as `rgb(var(--x))`): `--color-background`, `--color-foreground`, `--color-background-contrast`, `--color-shadow`, `--color-button`, `--color-button-text`, `--color-secondary-button`, `--color-secondary-button-text`, `--color-link`, `--color-badge-foreground`, `--color-badge-background`, `--color-badge-border`; plus `--gradient-background`. Scheme classes: `.color-{scheme id}`.
- **Fonts**: `--font-{heading,body}-{family,style,weight,weight-bold,height,spacing}`, `--font-body-scale`, `--font-heading-scale`, `--font-button-{family,weight,style}`, `--button-text-size`, `--button-text-space`, `--font-menu-*`, `--font-product-card-*`, `--font-collapsible-*`.
- **Radius and borders**: `--buttons-radius`, `--buttons-border-width`, `--inputs-radius`, `--variant-pills-radius`, `--media-radius`, `--text-boxes-radius`, `--popup-corner-radius`, `--product-card-corner-radius`, `--badge-corner-radius`, and matching `*-border-*` / `*-shadow-*` sets.
- **Layout**: `--page-width`, `--spacing-sections-{desktop,mobile}`, `--grid-{desktop,mobile}-{vertical,horizontal}-spacing`.
- Note: `--font-button-weight` resolves to an undefined variable today (`EXISTING_ISSUES.md`, item 6). New buttons will use `var(--font-heading-weight-bold)`.

### 4.3 Decision needed: which look is "the OzNepo brand"?

| | A. Theme settings (recommended) | B. Current homepage look |
|---|---|---|
| Fonts | Space Grotesk + Plus Jakarta Sans | Lora + Inter |
| Colors | White, warm off-white `#f7f6ef`, green `#016233`, blush, black | Cream `#f4efe7`, ink `#26221d`, gold `#ab8d5b` |
| Where it is used today | Header, cart, default product and collection styling | Most visible homepage sections |
| Exists as CSS variables / schemes? | Yes | No, hardcoded inside individual sections |
| Compatible with Golden Rule 7 as written? | Yes | **No.** Needs hardcoded hex codes and Google Fonts loading |

I recommend **A**. It is the only option that satisfies Golden Rule 7 unmodified, and `scheme-2a865a5f` (`#f7f6ef`) keeps much of the warm cream feel of the current homepage.

## 5. Architecture

- **One new layout, `layout/theme.boho.liquid`.** New JSON templates declare `"layout": "theme.boho"`. That is how the new header, footer and cart drawer appear without editing `theme.liquid`, `header-group.json` or `footer-group.json`, and how `boho-` CSS/JS stays off every other page.
- **Two new section groups** for the header and footer, editable in the customizer.
- **The homepage is built as `templates/index.boho.json`**, previewable at `?view=boho` on the unpublished theme while the current homepage stays exactly as it is.
- **JSON-LD ownership**: the boho layout does not render the old header, so `boho-header` outputs Organization once. `boho-main-product` outputs Product (via `structured_data`) once. Breadcrumb and FAQ are new.
- **Ratings** read Shopify's standard `reviews.rating` / `reviews.rating_count` metafields and hide when empty. This works with Judge.me, Loox or similar if one is installed later. No placeholder stars.
- **Urgency** comes from real variant inventory only. Delivery estimates come from min/max day settings you enter.

## 6. New files to create

**Layout**
- `layout/theme.boho.liquid`

**Templates**
- `templates/index.boho.json`
- `templates/product.boho.json`
- `templates/collection.boho.json`
- `templates/page.boho-about.json`

**Sections: global**
- `sections/boho-header-group.json`, `sections/boho-footer-group.json`
- `sections/boho-announcement-bar.liquid`
- `sections/boho-header.liquid`
- `sections/boho-footer.liquid`
- `sections/boho-cart-drawer.liquid`
- `sections/boho-newsletter-popup.liquid`

**Sections: homepage and about**
- `sections/boho-hero.liquid`
- `sections/boho-usp-strip.liquid`
- `sections/boho-categories.liquid`
- `sections/boho-bestsellers.liquid`
- `sections/boho-brand-story.liquid`
- `sections/boho-product-spotlight.liquid`
- `sections/boho-shop-the-look.liquid`
- `sections/boho-new-arrivals.liquid`
- `sections/boho-social-proof.liquid`
- `sections/boho-values.liquid`
- `sections/boho-newsletter.liquid`
- `sections/boho-rich-page.liquid`

**Sections: collection**
- `sections/boho-collection-banner.liquid`
- `sections/boho-collection-grid.liquid`
- `sections/boho-seo-text.liquid`

**Sections: product**
- `sections/boho-main-product.liquid`
- `sections/boho-pdp-features.liquid` ("Why you'll love it")
- `sections/boho-pdp-comparison.liquid`
- `sections/boho-pdp-reviews.liquid` (`@app`)
- `sections/boho-pdp-faq.liquid` (with FAQPage JSON-LD)
- `sections/boho-complete-the-look.liquid`
- `sections/boho-related-products.liquid`
- `sections/boho-recently-viewed.liquid`
- `sections/boho-product-card-render.liquid` (Section Rendering API endpoint for recently viewed and quick view)

**Snippets**
- `snippets/boho-product-card.liquid`, `boho-price.liquid`, `boho-badge.liquid`, `boho-rating.liquid`, `boho-icon.liquid`, `boho-image.liquid`, `boho-divider.liquid`, `boho-breadcrumbs.liquid`, `boho-variant-picker.liquid`, `boho-gallery.liquid`, `boho-size-guide.liquid`, `boho-sticky-atc.liquid`, `boho-payment-icons.liquid`

**Assets** (split so each page loads only what it needs)
- `assets/boho-base.css`, `boho-home.css`, `boho-collection.css`, `boho-product.css`, `boho-cart.css`
- `assets/boho-base.js`, `boho-collection.js`, `boho-product.js`, `boho-cart.js`

**Documents** (project root, not uploaded by `shopify theme push`)
- `COPY_DECK.md`, `METAFIELDS.md`, `CHANGELOG.md`, `SETUP_GUIDE.md` (including ranked A/B tests), `EXISTING_ISSUES.md` (already written)

## 7. Existing files to touch

Only two, and neither during the main build.

Not touched at all: `theme.liquid`, `header-group.json`, `footer-group.json`, `product.json`, `collection.json`, `settings_schema.json`, `settings_data.json`, `404.json`, and every existing section, snippet and asset.

### 7.1 `locales/en.default.json` (Phase 7)

- **Reason:** the requested translatable `boho` namespace.
- **Complication:** the file is minified onto a single line, so no "new line" can be appended.
- **Planned change:** a pure insertion directly after the opening `{`. No existing character is altered:
  ```diff
  - {"accessibility":{...rest of file unchanged...}
  + {"boho":{...new keys...},"accessibility":{...rest of file unchanged...}
  ```
- **Verification:** removing the inserted span must reproduce the backup byte for byte. You see the exact diff and approve it before I save.
- **Known side effect:** Theme Check will report the new keys as `MatchingTranslations` in the other locale files (the theme already has 16,112 of these). Shopify falls back to English.

### 7.2 `templates/index.json` (go-live only, separate approval)

- **Reason:** `/` can only be served by `index.json`.
- **Complication:** it is a single line **and already at the 25-section limit**, so the append-only method in the brief cannot work.
- **Planned change:** nothing until you have reviewed `?view=boho` and want it live. Then, with your approval, replace the contents of `index.json` with those of `index.boho.json`.
- **Rollback:** copy `theme-backup/templates/index.json` back. One file, exact original.
- This is the **one exception** to append-only that I am asking for. The alternative is deleting at least 12 of the existing disabled sections to make room, which is more destructive.

No JSON comments or markers are needed in either file; both changes will be recorded in `CHANGELOG.md`.

## 8. Risks

| Risk | Mitigation |
|---|---|
| Header, footer and drawer change only on boho-layout pages, so untouched pages (search, blog, policies, default products) keep the old chrome | Assign boho templates to all published products and collections at launch. Remaining pages can get boho alternate templates later if wanted |
| False advertising claims (handmade, fair trade, natural, review counts, artisan numbers) | Claims are per-product metafields or `[VERIFY]` placeholders, and default to hidden or neutral. No invented reviews, ratings or stats |
| New categories have no products (home décor) and no collections | Category tiles hide until linked to a collection. Setup steps in `SETUP_GUIDE.md` |
| Existing quantity-break bundles on `product.json` are LuminTheme blocks | They stay on `product.json`. `product.boho` will not include them in v1; tell me if any product must keep bundles |
| Apps that inject through `theme.liquid` or GemPages/PageFly snippets | `theme.boho` keeps `content_for_header`; app embeds continue to load. GemPages/PageFly pages keep their own templates |
| Existing service worker serves cache-first | Test previews in a private window |
| Material / color filters | Need the filters enabled in Shopify Search & Discovery and product data filled in. The template renders whichever filters Shopify returns |
| Lighthouse 85+ also depends on apps and image weight | Measure the boho templates on the unpublished theme in Phase 8 and report actual scores |

## 9. Theme Check baseline (run on the untouched backup)

Existing code: about 16,218 errors, of which 16,112 are `MatchingTranslations`. The rest include 84 `ImgWidthAndHeight`, 13 `LiquidHTMLSyntaxError`, 3 `ParserBlockingScript`, 2 `ValidSchema`, 2 `TranslationKeyExists`, 1 `MissingAsset`, 1 `UnknownFilter`. None will be fixed. Target for new `boho-` files: 0 errors.

## 10. Defaults for the unfilled placeholders in the brief

I will use these unless you give me the real values. All are editable in the customizer.

| Placeholder | Default |
|---|---|
| Categories | Bags, Home Décor, Fashion, Jewelry, New Arrivals, Sale |
| Brand story | Hemp bags from Nepal, taken from your current site copy, with artisan details marked `[VERIFY]` |
| Target customer | Women and men 22-45, eco-conscious, travel and festival minded |
| Free shipping threshold | Blank setting; message and progress bar stay hidden until you enter one |
| Returns window | `[VERIFY]` placeholder; I will not state 30 days until you confirm it |
| Discount code | Existing `OZNEPO26` (10%), marked `[VERIFY]` |
| Reviews app | None; app-block ready |
| Backpack descriptions to write | Natural, Blue and Green. They have no description to work from, so dimensions, capacity and materials will be `[VERIFY]` |

## 11. Phases after approval

1. `boho-base.css` + `theme.boho` layout
2. Header, footer, cart drawer, product card
3. Homepage as `index.boho.json`
4. `collection.boho.json`
5. `product.boho.json`
6. Copy deck + locale diff for approval
7. Theme Check, performance, accessibility, no-new-hex / no-new-font scan
8. Backup diff verification, docs, final summary
9. (Separate, only when you say so) homepage go-live swap
