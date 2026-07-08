# Prakriti — Handmade Organic Skincare

A single-page website for Prakriti. No build step, no dependencies — just open
`index.html` in a browser, or host the folder anywhere (GitHub Pages, Netlify, etc.).

## Before going live — things to replace

| What | Where | Notes |
|---|---|---|
| **WhatsApp number** | `js/main.js`, `PHONE` constant at the top | Currently a placeholder (`919999999999`). Use country code + number, digits only. Every order button on the site sends a message to this number. |
| **Instagram / Facebook links** | `index.html`, footer section | Currently point to `prakriti.organics` placeholders. |
| **Products & prices** | `js/main.js`, `products` array | Names, prices (₹), weights and descriptions are editable in one place. Add `isNew: true` to show a "NEW" badge. |
| **Product photos** | `js/main.js` | Each product currently uses a hand-drawn SVG illustration (`art`). When real photos are ready, replace `art: soapSVG(...)` with `art: '<img src="images/oatmeal-soap.jpg" alt="">'` and drop photos in an `images/` folder. |
| **Brand story** | `index.html`, `#story` section | Written from the brief; mom should review the wording. |
| **Contact details / location** | `index.html` | "Delhi NCR" appears in the values strip and footer. |

## How it works

- **Ordering** — there is no cart or payment. Clicking any product (or submitting the
  contact form) opens WhatsApp with a pre-filled message. This is deliberate: for a
  small handmade business, WhatsApp *is* the order system.
- **Filters** — category chips (Soaps / Face Packs / Scrubs / Hair Care / Gift Hampers)
  filter the grid instantly, no page reload.
- **Design** — inspired by the Mr.Pops site: warm cream base, one deep brand color
  (forest green), bold condensed uppercase type (Anton), white product cards with
  hairline gaps, emoji hover reveals, and a solid-color contact footer.

## Run locally

```sh
npx serve .
# or
python3 -m http.server 8000
```

## Deploy free on GitHub Pages

1. Create a repo (e.g. `prakriti`) and push this folder.
2. Repo Settings → Pages → Source: `master` branch, root folder.
3. Site goes live at `https://<username>.github.io/prakriti/`.
