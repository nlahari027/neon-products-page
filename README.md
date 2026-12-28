# NEON: Products page

Responsive Products page for NEON, an international export and import marketplace. This submission covers the frontend.

## Tech stack
React, Vite, CSS, lucide-react, TensorFlow.js (MobileNet) for image search.

## Run locally
```bash
cd frontend
npm install
npm run dev
```
Open the address shown in the terminal. For a production build, run `npm run build`.

## Features
- 64 page sections: search, categories, product listings, suppliers, export and import, filters, comparison, specifications, trade information, enquiry forms, trust content, dashboards, FAQ and footer
- Product, category, quotation, sign-in and help pages using hash routes
- Wishlist, recently viewed products and recent searches
- Form validation and responsive layouts

## Folder structure
```
frontend/
  public/          static files
  src/
    components/    page sections and pages
    data/          catalogue and trade content
    lib/           storage and matching helpers
```

## External services
- Frankfurter API for exchange rates
- MobileNet model, downloaded on the first image search

## Current limitations
- No backend: entries are stored in the browser and are not sent to anyone. Login, roles, approval and uploads are not implemented.
- Products and suppliers are sample entries. Prices are indicative.
- Product discovery and matching use keyword matching.
- File search reads PDF (first five pages), DOCX and TXT files.
- Product photos are not added yet; cards show icons.
- Hindi and Telugu translate the hero headline, description and buttons only.