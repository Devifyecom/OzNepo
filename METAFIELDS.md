# Metafields for the boho templates

All of them are optional. If a field is empty, that part of the page is hidden or uses the fallback text set in the theme editor. Nothing breaks.

## How to create them

1. Shopify Admin > **Settings** > **Custom data** (or **Metafields and metaobjects**) > **Products** > **Add definition**.
2. Enter the name, then set **Namespace and key** to exactly the value in the table (for example `boho.materials`).
3. Choose the type, save, and make sure **Storefront access** is on.
4. Open a product and fill it in under **Metafields** at the bottom of the page.

## Product metafields

| Name | Namespace and key | Type | Shows as | Example of the format | If empty |
|---|---|---|---|---|---|
| Subheadline | `boho.subheadline` | Single line text | A line in the product info area | `A roomy everyday backpack in natural hemp` | Block's fallback text, else hidden |
| Benefits | `boho.benefits` | Single line text, **list of values** | Up to 4 points with icons | One point per value: `Padded shoulder straps` | Block's fallback text (one per line), else hidden |
| Materials | `boho.materials` | Rich text or multi-line text | "Materials & care" accordion | `Outer: 100% hemp. Lining: cotton.` | Row's fallback text, else hidden |
| Care | `boho.care` | Rich text or multi-line text | Same accordion, below materials | `Spot clean. Air dry in the shade.` | Left out |
| Dimensions | `boho.dimensions` | Rich text or multi-line text | "Size & dimensions" accordion | `Height 42 cm, width 30 cm, depth 15 cm` | Row's fallback text, else hidden |
| Size guide | `boho.size_guide` | Rich text or multi-line text | "Size guide" link that opens a window | `S: bust 86 cm. M: bust 91 cm.` | Fallback from the Variants block, else no link |
| Artisan story | `boho.artisan_story` | Rich text or multi-line text | "The artisan story" accordion | Who made it, where, and how | Row's fallback text, else hidden |
| Handmade | `boho.handmade` | True or false | "Handmade" trust badge | `true` | Badge hidden |
| FAQ | `boho.faq` | Single line text, **list of values** | FAQ section, with FAQ data for Google | Question, a `\|` character, then the answer: `Will a laptop fit? \| Yes, up to 14 inches.` | Questions added in the theme editor, else section hidden |
| Badge text | `boho.badge_text` | Single line text | Custom badge on product cards | `Last of the batch` | No custom badge |

Avoid a `|` inside an FAQ question or answer: it is the separator.

Only fill in **Handmade**, **Materials** and **Artisan story** with things you can stand behind for that product. These are claims shoppers rely on.

## Collection metafields

Same steps, under **Custom data** > **Collections**.

| Name | Namespace and key | Type | Shows as | If empty |
|---|---|---|---|---|
| SEO text | `boho.seo_text` | Rich text or multi-line text | Text block below the product grid | Section hidden |

## Metafields the theme reads but you don't create

Star ratings come from Shopify's standard `reviews.rating` and `reviews.rating_count`, which review apps such as Judge.me fill in. Stars stay hidden until a product has real reviews. Don't enter these by hand.
