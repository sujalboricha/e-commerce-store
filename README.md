# E-Cart: HTML + CSS storefront prototype

A 17-page e-commerce frontend built with **HTML5 and CSS3 only**. There is no JavaScript, framework or build step. It is structured so vanilla JavaScript and a backend can be added later without rewriting the markup.

## Open the site

Open `index.html` in a browser, or use the VS Code **Live Server** extension. Every link is relative, so it also works straight from the file system.

## Folder structure

```
E-Commerce-Store/
├── index.html                 Home
├── pages/                     All other pages
│   ├── products.html          Listing with filters, sort, pagination
│   ├── product-details.html   One product (static example)
│   ├── categories.html
│   ├── cart.html
│   ├── wishlist.html
│   ├── checkout.html
│   ├── login.html
│   ├── register.html
│   ├── account.html
│   ├── orders.html
│   ├── order-details.html
│   ├── search.html
│   ├── contact.html
│   ├── faq.html
│   ├── about.html
│   └── 404.html
├── css/
│   ├── style.css              Tokens, reset, typography, layout utilities
│   ├── components.css         Header, footer, buttons, forms, product card, ...
│   └── <page>.css             One file per page (see table below)
└── images/
    ├── logo.png               Your existing logo (not included in this delivery)
    ├── hero-image.png         Your existing hero image (not included)
    ├── products/              product-001.svg ... product-012.svg (+ 3 gallery views)
    ├── categories/            6 category images
    └── banners/               promo and About-page images
```

## Where each type of code belongs

| You want to change... | Edit |
|---|---|
| Colours, spacing, fonts, radii | the variables at the top of `css/style.css` |
| Header, footer, buttons, forms, product card, pagination, filters | `css/components.css` |
| Something that only exists on one page | that page's stylesheet |
| Header or footer content | every HTML file (identical markup, so use find-and-replace) |

Stylesheet order is the same on every page: `style.css`, then `components.css`, then the page file.

| Page | Page stylesheet |
|---|---|
| index.html | home.css |
| products.html | products.css |
| product-details.html | product-details.css |
| categories.html | categories.css |
| cart.html | cart.css |
| wishlist.html | wishlist.css |
| checkout.html | checkout.css |
| login.html, register.html | auth.css (shared) |
| account.html | account.css |
| orders.html, order-details.html | orders.css (shared) |
| search.html | search.css |
| contact.html | contact.css |
| faq.html | faq.css |
| about.html | about.css |
| 404.html | none: it only uses components |

`404.html` has no stylesheet of its own because everything it needs is in `components.css`. Creating an empty `404.css` would add nothing.

## Naming convention

BEM throughout: `block`, `block__element`, `block--modifier` (for example `product-card__add-to-cart`, `badge--sale`, `button--primary`). IDs are used only for unique interaction targets and in-page anchors, never for styling.

## Hooks for JavaScript (later)

| Purpose | Selector |
|---|---|
| Identify a product anywhere | `data-product-id="product-001"` (same ID on cards, cart rows, wishlist rows, order items) |
| Add to cart / wishlist | `[data-action="add-to-cart"]`, `[data-action="wishlist"]` |
| Cart and wishlist removal | `[data-action="remove-from-cart"]`, `[data-action="remove-from-wishlist"]` |
| Quantity controls | `[data-action="increase-quantity"]`, `[data-action="decrease-quantity"]`, `.quantity__input` |
| Address actions | `[data-action="add-address"]`, `edit-address`, `remove-address` with `data-address-id` |
| Containers to render into | `#product-grid`, `#search-results`, `#cart-list`, `#wishlist-list`, `#orders-table`, `#category-grid` |
| Counters and totals | `#header-cart-count`, `#header-wishlist-count`, `#cart-item-count`, `#wishlist-item-count`, `#summary-subtotal`, `#summary-total`, `#checkout-total`, `#product-count`, `#search-result-count`, `#search-term` |
| Forms | `#checkout-form`, `#login-form`, `#register-form`, `#contact-message-form`, `#profile-form`, `#filter-form`, `#search-form`, `#coupon-form` |
| Empty states | `#products-empty`, `#cart-empty`, `#wishlist-empty`, `#orders-empty`, `#search-empty` (remove the `hidden` attribute to show) |
| Product page | `#product-detail`, `#product-form`, `#add-to-cart-button`, `#add-to-wishlist-button` |

Links to a product use `product-details.html?id=product-001` so the page can read the ID from the URL later. The same pattern is used for orders: `order-details.html?order=ORD-10501`.

## Previewing states without JavaScript

Empty states are in the HTML with the `hidden` attribute. To see them, add the ID to the URL:

- `pages/cart.html#cart-empty`
- `pages/wishlist.html#wishlist-empty`
- `pages/orders.html#orders-empty`
- `pages/search.html#search-empty`
- `pages/products.html#products-empty`

This uses the CSS `:target` and `:has()` selectors. It is a design preview only and goes away when JavaScript takes over.

Other pure-CSS behaviour: the product gallery (radio inputs), the mobile filter panel (checkbox), FAQ accordions (`<details>`), checkout choice cards (`:has(:checked)`), and form error borders (`:user-invalid`).

## What is static (and why)

Nothing in this project pretends to work. Each page that shows demonstration data says so in a short note.

- **Cart, wishlist, totals, coupons:** fixed sample values. Header badges (4 and 4) are static.
- **Filters, sorting, search:** the forms submit with GET and reload the page, but results do not change.
- **Login, register, checkout:** native HTML validation runs, then the form submits with GET to the next page so you can see the flow. GET is used only because a static server cannot accept POST. **Passwords end up in the URL**, so switch these forms to `method="post"` and a real endpoint when you add a backend.
- **Payments:** only payment-method choices are shown. No card or UPI details are collected.
- **Product details:** one example product (`product-001`). Cards link to it with a different `?id=`, but the content does not change until JavaScript loads the product.
- **Pagination:** all 12 sample products fit on one page, so Previous/Next are shown disabled.
- **Footer social links** point to each platform's home page, not real E-Cart accounts.

## Images

The product, category and banner images are **local SVG illustrations created for this prototype**, all at 4:5 (products) or 4:3 (categories). They are placeholders for real photography. To swap one in, add a photo with the same base name and change the extension in the HTML (for example `product-001.svg` to `product-001.jpg`). Keep the same aspect ratio and the layout will not shift.

`images/logo.png` and `images/hero-image.png` are referenced from your existing project and were not regenerated. Both must exist at those paths.

## External dependencies

- Google Fonts (Inter), imported at the top of `css/style.css`. The site falls back to the system sans-serif if it cannot load.
- No scripts, icon fonts or CDNs. Icons are inline SVG.

## Design notes

- The palette is exactly the one specified. One extra shade, `--color-accent-strong` (#A9553A), is a darker step of the terracotta. It is used for sale badges, the promo banner and small accent text so they meet WCAG AA contrast with white text. The original `#C66A4A` is used for stars, bars and borders.
- Muted text (#756F64) is about 4.9:1 on the card surface and 4.4:1 on the page background. Small muted text is therefore placed on surface-coloured cards where possible.
- Layout is mobile-first with breakpoints at 40em, 48em, 62em and 80em. It was checked at 320, 375, 390, 430, 768, 1024, 1440 and 1600px with no horizontal overflow.
- Your base stylesheet note: if you reuse an older `style.css` that has a bare `nav { position: fixed }` rule, scope it (`header nav`) or the breadcrumbs and anything else using `<nav>` will be affected. This project avoids the problem because it contains no such rule.
