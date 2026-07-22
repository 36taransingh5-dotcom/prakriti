# Prakriti — Handmade Organic Skincare

A single-page marketing/catalog website for Prakriti, a small handmade organic
skincare business (soaps, face packs, scrubs, hair oil, gift hampers). There is
no cart or payment flow — every "order" action opens WhatsApp with a pre-filled
message, since WhatsApp is the actual order system for the business.

## Key features

- **Product catalog** — rendered client-side from a `products` array in
  `js/main.js` (name, category, price, description, emoji, and a hand-drawn
  inline SVG placeholder image for each item).
- **Category filters** — chip buttons (All / Soaps / Face Packs / Scrubs /
  Hair Care / Gift Hampers) filter the grid instantly with no page reload.
- **WhatsApp ordering** — clicking a product card, or submitting the contact
  form, opens `https://wa.me/<PHONE>` with a pre-filled order/inquiry message.
- **Contact form** — collects name, phone, email and message, then hands the
  data off to WhatsApp instead of submitting anywhere.
- **Placeholder product art** — each product uses a generated inline SVG
  (soap bar / jar / bottle / hamper) instead of a photo, so the site is
  presentable before real product photography exists.
- Responsive layout with a single breakpoint for mobile/tablet.

## Tech stack

- Plain HTML, CSS, and vanilla JavaScript — no framework, no build step, no
  package manager, no dependencies.
- Google Fonts (Anton for display headings, Karla for body text), loaded via
  `<link>` in `index.html`.

## Project structure

```
index.html      Page markup (header, hero, values strip, catalog, story, contact/footer)
css/style.css   All styling (CSS custom properties for the color palette, layout, responsive rules)
js/main.js      Product data, catalog rendering, filters, and WhatsApp ordering logic
```

## Setup / before going live

This site has no build step — but a few placeholders need to be filled in
before launch:

| What | Where | Notes |
|---|---|---|
| **WhatsApp number** | `js/main.js`, `PHONE` constant at the top | Currently a placeholder (`919999999999`). Use country code + number, digits only. Every order button on the site sends a message to this number. |
| **Instagram / Facebook links** | `index.html`, footer section | Currently point to `prakriti.organics` placeholders. |
| **Products & prices** | `js/main.js`, `products` array | Names, prices (₹), weights and descriptions are editable in one place. Add `isNew: true` to show a "NEW" badge. |
| **Product photos** | `js/main.js` | Each product currently uses a hand-drawn SVG illustration (`art`). When real photos are ready, replace `art: soapSVG(...)` with `art: '<img src="images/oatmeal-soap.jpg" alt="">'` and drop photos in an `images/` folder. |
| **Brand story** | `index.html`, `#story` section | Placeholder copy — review before publishing. |
| **Contact details / location** | `index.html` | "Delhi NCR" appears in the values strip and footer. |

## Usage / running locally

No install step is required. Either open `index.html` directly in a browser,
or serve the folder with any static file server, e.g.:

```sh
npx serve .
# or
python3 -m http.server 8000
```

## Deploying (GitHub Pages)

1. Push this repo to GitHub.
2. Repo Settings → Pages → Source: `main` branch, root folder.
3. Site goes live at `https://<username>.github.io/prakriti/`.
