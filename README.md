# ASMS — Admission Support for Medical Students

A responsive, multi-page static website starter for discovering medical student opportunities and accessing application support.

## Included
- 13 pages: Home, master directory, six category/research hubs, opportunity detail template, Support, About, Guides and FAQ.
- One shared header on all 13 pages: logo, centered links with an **Opportunities** dropdown, and the EN / AR switch. Below 660px wide the bar wraps onto two rows (logo and switch, then the links) instead of collapsing into a menu button, so every link stays visible. Search lives in the homepage hero and on the directory pages, not in the header.
- Keyword search, category/filter chips, sorting, local bookmarks, opportunity detail tabs and FAQ accordions.
- WhatsApp and Telegram contact links using **+201013385097**.
- Client-side inquiry form validation. The form does not send data: connect a backend or form service before treating it as a submission channel.
- Locally stored generated visual assets in `assets/images/`.

## Important content accuracy note
The opportunity records in `js/data.js` are clearly marked sample/illustrative entries. They are not verified live openings, confirmed awards, or real endorsements. Before publishing, replace each sample with a current opportunity and verify its organizer, official application URL, eligibility, fees, funding and deadline. Never imply ASMS guarantees selection or funding.

## Header / navigation
The same `<header class="navbar">` block sits at the top of every page, so a change to it has to be repeated in all 13 HTML files.
- The current page is marked with `aria-current="page"` on its link; the six category pages also mark the **Opportunities** button with `aria-current="true"`.
- The dropdown opens on click and closes on a second click, on a click anywhere else, or on Esc (`js/main.js`, section "Opportunities dropdown in the header").
- Styling for the whole bar lives in `css/style.css`, section "Header / navbar", including the wrap rules at the bottom of that section.

## Arabic / English language toggle
Every page has an EN / AR switch in the header. English stays the default. The choice is saved in the browser (`localStorage` key `asms-lang`) and kept while the visitor moves between pages. Arabic sets `dir="rtl"` on the document and loads an Arabic font (Noto Sans Arabic) at that point.

- **Interface text:** `js/i18n.js` holds the Arabic, keyed by the exact English string used in the HTML or in `js/main.js`. If you change English wording, update the matching key there.
- **Opportunity content:** every record in `js/data.js` has an `ar` block (title, overview, requirements, benefits, steps, and the display labels). A field missing from `ar` falls back to the English value.
- **Search, filters and sorting** always use the English values in `data.js`; only what is displayed is translated, so filters and search work in both languages.

## Run locally
Open `index.html` in a browser, or use a static server:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Edit opportunities
Edit `js/data.js`. Each record uses:
- `id`, `title`, `organization`, `location`, `category`
- `duration`, `funding`, `deadline`, `date`, `tags`
- `overview`, `requirements`, `benefits`, `steps`
- `official` (the official provider URL), `image` (filename under `assets/images/`)

Keep category names consistent with the page filters. Use ISO dates (`YYYY-MM-DD`) for `date` and confirmed deadline values; if a deadline is rolling or unknown, state that clearly in the display field.

## Update social URLs
Edit the footer in the HTML shell (the generated pages each contain their own footer) and add only official social profile URLs. The WhatsApp contact is `https://wa.me/201013385097`; Telegram is `https://t.me/+201013385097`.

## Deploy to GitHub Pages
1. Create a GitHub repository and upload the contents of this folder (not the ZIP itself).
2. In repository Settings → Pages, select the deployment branch and root folder.
3. Wait for the published URL and test all pages.

## Deploy to Cloudflare Pages
1. Push this folder to a GitHub repository.
2. In Cloudflare Pages, create a project and connect the repository.
3. Framework preset: **None**. Build command: leave blank. Build output directory: `/`.
4. Deploy. All pages are static HTML and use relative asset paths.

## Before launch checklist
- Replace `https://example.com` in the JSON-LD with the real public domain.
- Update sitemap.xml with the actual domain and verified page URLs.
- Add a privacy notice and terms appropriate to your actual data practices.
- Connect a secure backend if you need inquiry form delivery or analytics.
- Verify all opportunity details and official links.
