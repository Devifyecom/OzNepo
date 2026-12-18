# OzNepo boho redesign: setup guide

How to set up the new design, put it live, and take it down again if you want to. No code needed.

- [1. Before going live](#1-before-going-live)
- [2. Store setup](#2-store-setup)
- [3. Go-live checklist](#3-go-live-checklist)
- [4. If something is wrong: how to go back](#4-if-something-is-wrong-how-to-go-back)
- [5. Editing it day to day](#5-editing-it-day-to-day)
- [6. Image sizes](#6-image-sizes)
- [7. A/B tests worth running](#7-ab-tests-worth-running)
- [8. What the redesign does not cover](#8-what-the-redesign-does-not-cover)

## Where things are

| | |
|---|---|
| New design | Theme **OzNepo Boho Preview** (unpublished) |
| Current store | Theme **OzNepo** (live) |
| Customize the new design | Online Store > Themes > OzNepo Boho Preview > **Edit theme** |
| See the new homepage | https://oznepo.com/?preview_theme_id=193266614585&view=boho |

**OzNepo Boho Preview is ready to publish** (17 Dec 2026). The new homepage and 404 page are in place and tested. Section 3 has the few steps to do straight after you click Publish.

---

## 1. Before going live

These are about what the store says to customers. They matter more than anything in the theme.

- [ ] **Read the "Hemp or synthetic?" table** on a backpack page. Remove anything that isn't true of your bags.
- [ ] **Check the Our Story page.** It says every piece is handcrafted in Kathmandu. The dresses and jewelry come from a supplier.
- [ ] **Confirm the homepage line "OzNepo began with a bag".** Change it if that isn't how it started.
- [ ] **Write the backpack descriptions.** All four are empty. Drafts are in `COPY_DECK.md`, section 4. Fill in or delete every `[VERIFY]` first.
- [ ] **Fix the earrings description.** It is currently the character `1`.
- [ ] **Add a size guide** to clothing that runs small.
- [ ] **Re-upload the dress size chart** so it no longer loads from your supplier's server (`EXISTING_ISSUES.md` #23).
- [ ] **Check that your shipping, returns and refund policies are filled in** under Settings > Policies. The product page links to them.
- [ ] **Review `EXISTING_ISSUES.md` #2, #3 and #4.** These are review counts, a customer count and "Verified Buyer" badges on your current theme that don't appear to come from real data. The new templates don't use them, but old pages can still show them.

## 2. Store setup

Everything here can be done before go-live. The new design works without any of it; each step switches something on.

### Menu

Content > Menus > **Main menu**. The new header reads this menu. A suggested order:

1. Shop
2. Bags
3. Fashion
4. Jewelry
5. Our Story
6. Contact

Nest items under a top-level item and it becomes a dropdown. The footer reads the menu called **Footer menu**.

Menus are shared by all themes, so **changes here show on your live store immediately.**

### Collections

Products > Collections > Create collection. The homepage category tiles look for these exact handles (the handle is the last part of the collection's URL) and appear by themselves once the collection exists.

| Collection | Handle | Put in it |
|---|---|---|
| Bags | `bags` | The four backpacks |
| Fashion | `fashion` | The two dresses |
| Jewelry | `jewelry` | Necklace, rings, earrings |
| Home Décor | `home-decor` | Create it when you have products for it |

Give each one a photo and a description (descriptions are written in `COPY_DECK.md`, section 5).

The Bestsellers row uses your **Shop** collection. Set that collection's sort order to **Best selling** so the name is true.

### Filters and recommendations

Install or open Shopify's free **Search & Discovery** app.

- **Filters:** only Availability is on today. Add Price, Color and Product type and they appear on the new collection page automatically.
- **Complete the look:** choose *complementary products* for a product and that row appears on its page.
- **You may also love:** works already. You can override Shopify's picks here.

### Free shipping bar

1. Settings > Shipping: create the free shipping rate first.
2. Theme editor > cart drawer > **Threshold per currency**. Enter for example `AUD:150, USD:100, CAD:140`.

The bar stays hidden for any currency you don't list. Keep these numbers and the shipping rates in step.

### Cart suggestion

Theme editor > cart drawer > **Product to suggest**. Something small works best, such as the earrings.

### Delivery estimate

Theme editor > open a product page > Product > **Delivery** block. Enter your fastest and slowest real delivery in days, including the time it takes you to ship. It stays hidden at 0.

Bags from Nepal and dresses from a supplier may take very different times. There is one estimate for all products on the template, so use a range that is true for both, or leave it off.

### Product details

Materials, dimensions, FAQs, artisan story and the Handmade badge are filled in per product. Steps are in `METAFIELDS.md`.

### Reviews

Install a reviews app (Judge.me has a free plan). Then in the theme editor, on a product page, add the app's block to the **Boho reviews** section. Stars appear once a product has real reviews.

### Signup popup and discount

The popup is on, opens after 15 seconds and offers no discount. To offer one, first set up an automated email that actually sends the code to new subscribers, **then** change the popup's heading and text. Wording is in `COPY_DECK.md`, section 7.

Your old theme mentions the code `OZNEPO26`. Check it is active under Discounts before you use it anywhere.

---

## 3. Go-live checklist

About 20 minutes. Do it at a quiet time of day, and do the steps in order.

**Before publishing**

- [ ] 1. Section 1 above is done.
- [x] 2. *(Done 17 Dec 2026.)* **Homepage:** on OzNepo Boho Preview, replace the contents of `templates/index.json` with the contents of `templates/index.boho.json`. If you have edited the new homepage in the theme editor, that edited version is the one to copy.
- [x] 3. *(Done 17 Dec 2026.)* **404 page:** on OzNepo Boho Preview, replace the contents of `templates/404.json` with the contents of `templates/404.boho.json`.
- [x] 4. *(Done 17 Dec 2026.)* Check the preview: the plain homepage (without `view=boho`) should now be the new one, and a made-up URL should show "Looks like you took the scenic route".
- [ ] 5. Make sure nobody has edited the live theme since this guide was written. On 17 Dec 2026 the live theme and the preview were identical apart from the new files, the translations insertion and the homepage. **Any change made to the live theme after that date is not in the preview and would be lost.**

**Publishing**

- [ ] 6. Online Store > Themes > OzNepo Boho Preview > **Publish**. Your current theme moves to the theme library, untouched. Don't delete it: it is your way back.

**Straight after publishing**

Shopify only lets you pick a template once the theme that contains it is live, so these come after.

- [ ] 7. Products: select all products > set **Theme template** to `boho`.
- [ ] 8. Collections: open each collection > Theme template > `boho`.
- [ ] 9. Pages > Our Story > Theme template > `boho-about`.

**Check it**

In a private window, on your phone:

- [ ] 10. Homepage loads, menu opens, search works.
- [ ] 11. A backpack: photos swipe, add to cart opens the cart.
- [ ] 12. The dress: choose a color and size, add it, confirm the cart shows that color and size.
- [ ] 13. Go through to checkout and confirm shipping rates appear. Place a real or test order if you can.
- [ ] 14. Sign up to the newsletter with your own email and confirm you appear under Customers.
- [ ] 15. Check that your analytics and ad pixels are still recording.

**The following week**

- [ ] 16. Run the homepage and a product page through https://pagespeed.web.dev. The product pages scored under our target of 85 on the preview, and the live numbers are the ones that count.

## 4. If something is wrong: how to go back

**Online Store > Themes > find "OzNepo" in the theme library > Publish.**

That's all. Your old theme comes back exactly as it was, with its old homepage and 404 page. Products and collections set to the `boho` template automatically show their old design, because the old theme has no template by that name. Orders, products and customers are not affected.

To remove the redesign from the code permanently, see "Rollback" in `CHANGELOG.md`.

## 5. Editing it day to day

Online Store > Themes > **Edit theme**. Use the page dropdown at the top to switch between homepage, product, collection and page templates.

| I want to | Where |
|---|---|
| Change the top bar messages | Header > Boho announcement |
| Change the hero photo or headline | Homepage > Boho hero |
| Reorder or hide a homepage section | Homepage > drag it, or click the eye icon |
| Move the photo hotspots | Homepage > Boho shop the look > a hotspot |
| Show a customer review on the homepage | Homepage > Boho social proof. Hidden until you add one. Real reviews only |
| Reorder what's on a product page | Product > Boho product > drag the blocks |
| Edit the FAQ for all products | Product > Boho FAQ > add questions |
| Edit the FAQ for one product | That product's `boho.faq` metafield |
| Turn off the popup | Footer > Boho signup popup > untick **Show the popup** |
| Change the About text | Online Store > Pages > Our Story |
| Mark a product as a bestseller | Add the tag `bestseller` to the product |

**When you add a new product or collection, set its Theme template to `boho`.** Otherwise it opens in the old design.

## 6. Image sizes

JPG is fine. Shopify resizes and converts them for each device. Aim for under 500 KB per file, and add alt text describing the photo.

| Where | Size in pixels | Shape |
|---|---|---|
| Hero, desktop | 2400 x 1350 | 16:9, landscape |
| Hero, phone | 1080 x 1350 | 4:5, portrait |
| Category tiles | 1200 x 1600 | 3:4, portrait |
| Brand story | 1200 x 1500 | 4:5, portrait |
| Shop the look | 1600 x 1200 | 4:3 or taller |
| Collection banner | 1200 x 1500 | 4:5, portrait |
| "Why you'll love it" | 1200 x 1500 | 4:5, portrait |
| About page photo | 1200 x 1500 | 4:5, portrait |
| Popup photo (desktop only) | 800 x 1000 | 4:5, portrait |
| Customer photo gallery | 1080 x 1080 | Square |
| Product photos | 1600 x 2000 | 4:5, portrait, same shape for every photo of a product |

Arched frames crop the top corners, so keep faces and product tops away from them.

## 7. A/B tests worth running

Ranked by likely effect on sales for the effort. None of these is a promised win; that is why you test them.

| # | Test | Version A | Version B | Measure | Effort |
|---|---|---|---|---|---|
| 1 | Backpack descriptions | Empty, as today | The drafts from the copy deck with real sizes and materials | Add-to-cart rate on backpacks | Low. Arguably just do it |
| 2 | First product photo | Bag on its own | Bag worn by a person | Add-to-cart rate | Low |
| 3 | Free shipping threshold | No free shipping | Free shipping a little above your average order value | Average order value **and** profit per order | Low |
| 4 | Delivery estimate | Hidden | Shown, with true dates | Checkout completion, "where is my order" emails | Low |
| 5 | Size guide for dresses | In the description | Size guide link beside the size buttons | Returns for wrong size | Low |
| 6 | Cart suggestion | None | Earrings or rings | Average order value | Low |
| 7 | Popup offer | No discount | 10% off the first order | Signups **and** profit, since some buyers would have paid full price | Medium |
| 8 | Homepage hero | "Made for the long way home" with lifestyle photo | A backpack-led photo and "Shop hemp bags" button | Clicks to product pages | Medium |
| 9 | Order of homepage sections | Bestsellers before brand story | Brand story before bestsellers | Clicks to product pages | Low |
| 10 | Popup timing | After 15 seconds | After 40 seconds | Signups and bounce rate | Low |

**How to run them on a smaller store:** change one thing at a time and give each version at least two full weeks and ideally 100 or more orders. With less traffic than that, a difference is probably chance. Don't compare a sale week or December with a normal week.

## 8. What the redesign does not cover

So nothing surprises you after launch:

- **These pages keep the old design**, including the old header and footer: blog, policy pages, the all-collections list, customer account pages and anything built in GemPages or PageFly. Checkout is Shopify's own and is unaffected. (The cart, search and contact pages got the new design on 18 Dec 2026.)
- **Search results** have no filters or sorting.
- **The quantity-discount bundles** on your current product template are not in the new product template.
- **Translations:** the new text is in English. Other languages show English until you translate them with Shopify's free Translate & Adapt app.
- **One preview-only template**, `page.boho-404`, exists so you could see the 404 design. Don't assign it to a page. It can be deleted after go-live.
