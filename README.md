# NEON: International Export & Import Marketplace (Products page)

A responsive B2B Products page where international buyers can discover products, compare them, review trade information and prepare enquiries. Built for the Klanvision internship assignment. **Scope: frontend.**

## Features
- Live search, filters, sorting and product comparison
- Cart with quantities checked against the minimum order quantity (MOQ)
- Save for later, with move to cart and remove
- Quotation and enquiry forms with inline validation
- Whole-page language switching: English, Hindi, Telugu, Tamil, Arabic (right to left) and French
- Animations: product flies to the cart, heart burst on save, and scroll effects in supported browsers
- Cart, saved items, enquiries and preferences persist after a refresh

## Tech stack
| Area | Tool |
|---|---|
| UI | React with Vite |
| Styling | Plain CSS with custom properties |
| Icons | lucide-react |
| Image search | TensorFlow.js with MobileNet |
| Document search | pdfjs-dist, mammoth |
| Exchange rates | Frankfurter API |
| Translation | Google Translate web endpoint (unofficial) |
| Storage | Browser localStorage |

## Getting started
Requires Node.js (a current LTS release) and npm.
```bash
cd frontend
npm install
npm run dev       # development server
npm run build     # production build
npm run preview   # serve the production build
```

## Sections
| No. | Content |
|---|---|
| 01–02 | Hero, smart search, suggestions, recent searches |
| 03–08 | Categories; featured, popular, trending, new and recommended products |
| 09–12 | Suppliers, worldwide sourcing, export and import products |
| 13–18 | Industrial, agriculture, electronics, automotive, medical and consumer showcases |
| 19–28 | Filters, comparison, preview, specifications, compliance, MOQ, packaging, availability, wishlist, recently viewed |
| 29–38 | Quotation, bulk and sourcing forms; trade, HS code, Incoterms 2020, shipping, customs, payment, inspection |
| 39–46 | Why NEON, network, partners, quality, trade process, testimonials, industries, stories |
| 47–56 | Product discovery, image search, matching, data sheets, currency, language, tracking, dashboards |
| 57–64 | Registration, selling, partnership, assistance, contact, FAQ, footer |

## Pages (hash routes)
`#/product/:id`, `#/quote/:id`, `#/category/:id`, `#/categories`, `#/manufacturers`, `#/dropshipping`, `#/cart`, `#/saved` (same page as the cart), `#/signin`, `#/register`, `#/about`, `#/help`, `#/sell`, `#/enquiry/:subject`

## Folder structure
```
frontend/
  public/
    world-dots.svg   hero map
    products/        product pictures
  src/
    components/      sections, pages and shared UI
    data/            catalogue and trade content
    lib/             storage, cart, translation, animation, validation and file reading
    App.jsx          layout and routing
    polish.css       shared visual effects
```

## Product pictures
The included pictures are original illustrations. `node scripts/fetch-photos.mjs` (run inside `frontend`) downloads freely licensed photos from Wikimedia Commons and records credits in `PHOTO_CREDITS.md`. To use a photo, add `public/products/<id>.jpg` (ids 1–16, in the order of `src/data/catalog.js`). Use only images you have permission to use. A missing picture falls back to the illustration, then to a named tile.

## Quality
- Responsive layouts for desktop, tablet and mobile
- Inline form validation, country selection, keyboard focus styles and reduced-motion support
- Error boundary for unexpected failures

## Known limitations
- No backend: entries stay in the browser and are not sent. Sign-in is not secure authentication. Roles, approval and uploads to a server are not implemented.
- Products and suppliers are sample entries. No supplier is verified, and prices are indicative.
- Testimonials, partners and success stories are left empty until genuine ones exist.
- Discovery and matching use keyword matching. Image search recognises general objects only.
- Document search reads PDF (first five pages), DOCX and TXT.
- Translation is machine translation, needs internet and sends page text to Google. The endpoint is unofficial and may be rate-limited or stop working. Search matches English words only.
- No automated tests.
