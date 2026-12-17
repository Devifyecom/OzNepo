# Existing issues (found during the audit, none fixed)

Listed for your decision. Nothing here has been changed. JSON templates in this theme are minified, so for those the location is the section or setting rather than a useful line number.

## Customer-facing

| # | Issue | Location | Suggested fix |
|---|---|---|---|
| 1 | **Live homepage says "10% Natural fibre content, by weight" and "50 Synthetic dyes in the maison palette".** The section's defaults are 94% and 0, so these look like editing mistakes. "320 artisans" and "5 years of fair-trade certification" should be checked too | `templates/index.json`, section `long_view_Eg4gYR` (defaults in `sections/Long-view.liquid:118-121`) | Enter the true figures in the customizer, or hide the section until you have them |
| 2 | Cart drawer says "Join over 55,000+ satisfied people" (present in the live page HTML) | `config/settings_data.json`, `head_message` | Remove unless you can substantiate it |
| 3 | Three hand-entered testimonials display a "Verified Buyer" badge, and no reviews app is installed. One location is misspelled "Ausrealia" | `templates/index.json`, section `testimonials_section_eFefBE` | Keep only real reviews you can evidence; remove the verified badge if purchases aren't verified; fix the spelling |
| 4 | Hardcoded "4.8 From 136 Reviews" and "758 people purchased" on the default product template | `templates/product.json`, `review` and `review_v1` blocks | Remove, or replace with data from a reviews app. Invented review or sales counts are a consumer-law risk in AU, UK, EU and US |
| 5 | "This offer is for limited time only" on the default product template | `templates/product.json`, `container_text` | Remove unless there is a real end date |
| 6 | Button font weight resolves to an undefined variable | `layout/theme.liquid:168` | Change `var( --heading_font_bold )` to `var(--font-heading-weight-bold)` |
| 7 | Promo popup copy is for a skincare brand ("Your Skin's New Best Friend Just Arrived") | `sections/popup-group.json:78` | Rewrite or disable |
| 8 | Second promo popup contains placeholder "test 2 / Popup" text | `sections/popup-group.json:95` | Delete or disable |
| 9 | About Us page tells a template story about a juice stand founded by "Emma and David", followed by Lorem ipsum | `templates/page.about-us.json:61`, `:87`, `:97` | Replace with the real story (the redesign includes a new About template) |
| 10 | Footer columns are both called "Information" and link to Italian items ("Catalogo", "Abbonamenti") | `sections/footer-group.json`, `footer` section | Rebuild with English menu links |
| 11 | Brand description setting is still LuminTheme's sales copy | `config/settings_data.json`, `brand_headline`, `brand_description` | Replace with OzNepo copy |
| 12 | Four backpack products have empty descriptions; the earrings description is the character `1`; other products show raw supplier spec sheets | Shopify Admin > Products | Replace with the copy that will be in `COPY_DECK.md` |
| 13 | Blue backpack's URL is `/products/yellow-green-bag-pack-oznepo-copy` | Shopify Admin > Products | Optional. If renamed, let Shopify create the 301 redirect and update any hand-bound sections |
| 22 | Published Our Story page says "**Every** OzNepo piece is dreamt up by us and lovingly handcrafted by our talented family of artisans in Kathmandu". The catalog now also has polyester dresses and alloy jewelry with supplier spec sheets, so this may not be true of every piece (found in Phase 6) | Shopify Admin > Online Store > Pages > Our Story | If only the hemp bags are made there, say "Our hemp bags are..." (see the draft in `COPY_DECK.md`, section 3) |
| 23 | The size chart image in the Wild West Boho description loads from the supplier's server (`cf.cjdropshipping.com`), and has no alt text. It will disappear if the supplier moves or deletes it, and it shows shoppers who the supplier is (found in Phase 7) | Shopify Admin > Products > Wild West Boho > Description. Check the other supplier products too | Save the image, upload it to Shopify and insert that copy instead, or move the measurements into the `boho.size_guide` metafield |

## Technical

| # | Issue | Location | Suggested fix |
|---|---|---|---|
| 14 | Collection template references color scheme `scheme-c7656904-...`, which does not exist in the theme settings | `templates/collection.json` (also several GemPages/GP collection templates) | Select an existing scheme in the customizer |
| 15 | Several homepage sections each load Google Fonts (Lora, Inter, Cormorant Garamond, Jost), bypassing theme font settings and adding render-blocking requests | `sections/Editorial-hero.liquid:86`, `Editorial-story.liquid:11`, `oz-collection.liquid:64`, `Atelier.liquid:11`, `Material-library.liquid:11`, `Material-substances.liquid:11`, `Long-view.liquid:11`, `journal.liquid:11` | Use the theme font variables |
| 16 | Cache-first service worker with a fixed cache name, caching `/` and all GET requests. It can serve stale pages or prices if it registers | `assets/sw.js`, `snippets/service-worker.liquid` | Remove it; Shopify's CDN already handles caching |
| 17 | `<meta http-equiv="Cache-Control" content="public, max-age=31536000">` on every page | `layout/theme.liquid:7` | Remove |
| 18 | Inline critical CSS gives `.gradient` (the body class) a purple template gradient until `base.css` overrides it | `layout/theme.liquid:72` | Remove the rule |
| 19 | Deprecated `include` tag for PageFly | `layout/theme.liquid:438` | Use `render`, or remove if PageFly is uninstalled |
| 20 | Unused GemPages / PageFly sections, snippets and templates, plus `assets/base.css.backup` | various `gp-*`, `gem-*`, `pf-*` files | Clean up after confirming no published page uses them |
| 21 | `templates/index.json` is at Shopify's 25-section limit, 15 of them disabled | `templates/index.json` | Delete disabled sections you no longer need |

## Theme Check, existing files

Baseline run on the untouched backup. Not fixed.

| Check | Severity | Count | Examples |
|---|---|---|---|
| MatchingTranslations | error | 16,112 | locale files missing keys |
| ImgWidthAndHeight | error | 84 | `sections/Atelier.liquid:84`, `sections/journal.liquid:108` |
| LiquidHTMLSyntaxError | error | 13 | `sections/header.liquid:143`, `sections/breadcrumbs.liquid:148`, `sections/comparison-table.liquid:485` |
| ParserBlockingScript | error | 3 | |
| TranslationKeyExists | error | 2 | |
| ValidSchema | error | 2 | |
| MissingAsset | error | 1 | |
| UnknownFilter | error | 1 | |
| UndefinedObject | warning | 199 | |
| RemoteAsset | warning | 110 | |
| DeprecatedFilter | warning | 84 | |
| VariableName | warning | 41 | |
| UnusedAssign | warning | 35 | |
| UnclosedHTMLElement | warning | 18 | |
| ValidHTMLTranslation | warning | 12 | |
| DeprecatedTag | warning | 11 | |
| AssetPreload | warning | 5 | |
| HardcodedRoutes | warning | 2 | |
| DeprecateBgsizes | warning | 1 | |

To get the full file-and-line list: `shopify theme check` in the theme folder.
