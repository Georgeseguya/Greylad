# Greylad

Greylad is an independent studio working across pharmaceutical development, technology transfer, practical software, healthcare information, research and writing. Its public website is a static site in `dist/`, deployed through Vercel.

## Website

The homepage keeps the line **“A curious mind. A world of possibilities.”** and gives Pharmaceutics the lead position in the discipline order: **Pharmaceutics, Technology, Health, Research, Writing**.

The current portfolio is presented with clear stage labels:

- **Formulation development and technology transfer** — core technical work in generic medicines, QbD-informed assessments, manufacturing processes and product-site transfer.
- **FD/TT Workspace** — an internal workspace in development for technical assessments, risk reviews, transfer actions and product-development records.
- **Greylad Pharmacy OS** — a deployed build in controlled testing; not an open public launch.
- **VybaCash** — live personal finance product.
- **Uganda Health Data Platform** — independent prototype using fictional data; not an official government system or clinical datastore.
- **Greylad Orders** — preview build for customer orders, payment confirmation, receipts and invoices.

The searchable archive also includes the published book *Beyond the Goal* and a fantasy manuscript in progress. The page retains its responsive navigation, interactive Idea Desk, project detail dialogs, archive filters, team profile tabs and contact links.

## Visual identity

Graphite Grey (`#34363B`), Pearl (`#F6F6F4`) and Silver (`#A8ADB4`) form the website's palette. The concentric-G is the shared Greylad mark and Space Grotesk is the brand typeface.

## Structure

| File | Purpose |
|---|---|
| `dist/index.html` | Public website and page content |
| `dist/styles.css` | Responsive layout and design |
| `dist/app.js` | Interaction logic, archive and optional remote content |
| `dist/content.js` | Editorial archive entries |
| `dist/assets/beyond-the-goal-cover.webp` | Original book-cover image supplied by the author |
| `dist/spiral-g*.svg` and `dist/favicon.svg` | Branding |
| `dist/admin.html` and `dist/admin.js` | Optional private content editor |
| `dist/config.js` | Optional public backend settings; no credentials included |
| `supabase/schema.sql` | Optional content-management schema |
| `tests/site-smoke.mjs` | Automated source and content checks |
| `tests/browser_smoke.py` | Headless Chromium UI interaction checks |
| `.github/workflows/site-checks.yml` | GitHub Actions verification |
| `CHECKS.md` | Release verification record |

## Run locally

Serve `dist/` with a static server:

```bash
python -m http.server 8000 --directory dist
```

Open `http://localhost:8000/`.

## Test

```bash
node --check dist/app.js
node --check dist/content.js
node --check dist/admin.js
node --test tests/site-smoke.mjs
python tests/browser_smoke.py
```

The browser test exercises the actual page controls at desktop and mobile viewport sizes. It checks project details, archive filters, navigation, keyboard interaction and overflow.

## Deployment

The public website is deployed through Vercel on `greylad.me` and `www.greylad.me`. The static output directory is `dist`, as configured in `vercel.json`.

The optional owner content editor can use a dedicated Supabase project. Keep privileged keys on the server; do not put a database service-role key in browser files. The main public site and bundled book cover work independently of that editor.
