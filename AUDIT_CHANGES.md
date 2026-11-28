# SBB Mouldings website — audit fixes (27 Nov 2026)

Prepared by Cogniq Works. Based on the SBB team's feedback deck (13 Nov) and the full site audit.
The project builds cleanly (`npm run build`), with no new lint warnings.

## How to deploy

1. Replace the project files with this folder (or copy it over a checkout of `main` on a new branch).
2. `npm install` — adds one new package, **nodemailer** (sends the form emails).
3. Create `.env.local` on the server from **`.env.example`** and fill in:
   - `NEXT_PUBLIC_SITE_URL` — the final domain (e.g. `https://www.sbbmoulding.com`)
   - `SMTP_*`, `MAIL_FROM`, `CONTACT_TO`, `CAREERS_TO` — for the contact and careers forms (AWS SES SMTP works)
   - `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`, `RECAPTCHA_SECRET_KEY` — reCAPTCHA v3, same as Polimatrix (optional but recommended)
4. `npm run build && npm start` (the site must run as a Node server — the forms use an API route).
5. After going live: submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and send one test enquiry and one test job application.

## One place for company facts — `src/lib/site.ts`

Phone, email, social links, unit addresses, home-page stats, certificates and client list now live in **one file**.
Footer, contact page, stats, client logos, certificates and structured data all read from it.
Anything marked `TODO(SBB)` is waiting for SBB. Empty values are hidden on the site automatically
(e.g. no phone number or social icons show until real ones are added).

## SBB feedback (deck, 13 Nov)

| # | Feedback | Done |
|---|---|---|
| 1 | Logo: "MOULDINGS" | Logo SVGs (dark + white), footer PNG, splash screen, new favicon/app icon and social-share image all read **SBB MOULDINGS** |
| 2 | 04 units | Stat tile shows 04; unit counts updated in text and FAQs. Unit 4 address slot ready (hidden until SBB confirms) |
| 3 | 20+ moulding machines and 5 assembly lines | Two tiles: 20+ Moulding Machines, 05 Assembly Lines |
| 4 | 20+ direct & indirect clients, automotive / non-automotive | Wide tile with that label |
| 5 | Add clients Amber, NTF, KGAPL, Akabishi, Uno Minda, Lumax, Sanko Gosei, Panasonic, Voltas | Added to the home logo strip and the new clients section; grouped Automotive / Non-Automotive. Name tiles until logo files arrive |
| 6 | Decorative panels — "not our products" | Marble-tile photo removed; section retitled "Cassette AC decorative panels" with a cassette-panel image |
| 7 | Keep only the directors | Mr. Narshi Chauhan and Mr. Lalit Bansal shown side by side as two cards (the old one-at-a-time slider hid the second director); Mr. Bansal shows initials until his photo arrives; About FAQ updated; stray ":" in bio removed |
| 8 | Add Careers | New `/careers` page with application form (CV upload, emailed to `CAREERS_TO`); added to menu and footer |
| 9 | Industries and Clients are the same | Merged into **Industries & Clients** (`/industries`); `/clients` redirects (308) to `/industries#clients` |
| 10 | Slogan "Moulding your trust" | Added as **"Moulding Your Trust"**: text tagline under the logo (header and footer), splash screen, home intro and CTA banner, social-share image, home meta description and Organization schema (`slogan`). When the designed logo + slogan lock-up arrives, replace the logo files and set `showTaglineWithLogo: false` in `src/lib/site.ts` |
| 11 | VSA certified by MSIL | Third certificate card + mentioned in Home and Quality FAQs |

## Site-wide fixes

- **Contact form now works.** It used to discard every enquiry (`preventDefault` only). New `/api/enquiry` route (same pattern as Polimatrix `/api/rfq`): validation, honeypot, reCAPTCHA v3, rate limit, optional drawing upload (PDF/image/DWG/DXF/STEP, 10 MB), email with reply-to set to the customer.
- **Dead buttons fixed.** Every "Request a Quote / Contact Our Team / Request Our Quality Documentation / Schedule a Facility Audit / Request a Product Catalogue / Discuss Your Component / Become a Partner / Talk to us" now links to the contact form with the enquiry type pre-selected (`/contact-us?enquiry=…`).
- **Expired certificate dates can't show.** "Valid until" is hidden automatically once the date passes (ISO/IATF dates of 26 Oct 2026 are now hidden). Update the dates in `site.ts` when renewed certificates arrive.
- **SEO:** unique title + description per page; canonical URLs; Open Graph/Twitter share tags and image; one H1 per page; Organization, LocalBusiness (per unit), BreadcrumbList and FAQPage structured data; `sitemap.xml` and `robots.txt`; branded 404 page.
- **Stat counters** now render real numbers in the HTML (Google saw "00+" before), then animate.
- **Footer:** all `#` links fixed; Gallery link removed; email/phone are clickable; social icons hidden until real URLs are set; copyright year automatic.
- **Header:** menu no longer wraps at 1440 px; "Packaging & Traceability" label; button no longer nested inside a link.
- **Run-together heading words fixed** ("ManufacturingCapabilities", "Integrated PackagingSolutions", "Built Into theProduction Process", "Growing ThroughManufacturing Excellence", "Tonnage Capabilitiesof", etc.).
- **Spelling:** "SBB Moldings" → "SBB Mouldings"; `/packaging-tracebility` → `/packaging-traceability` (old URL redirects).
- **Splash screen:** shows once per visit for ~1 s instead of 3 s on every page load.
- **India map:** the wrongly highlighted states (UP, Gujarat, Telangana, Tamil Nadu, North-East) are now neutral; only the Haryana pin remains.
- **Weight:** `public/` folder 164 MB → 19 MB (images recompressed/resized, hero video 16 MB → 3 MB, logo SVG 3.8 MB → 0.27 MB, unused template files removed).
- **Accessibility:** descriptive alt text, decorative images marked, loop copies in carousels hidden from screen readers, form labels/required markers, keyboard-playable hero video.

## Page-specific

- **Home:** new stats; clients strip from `site.ts`; facility text says four units.
- **About Us:** two directors only; empty grey milestone image box hidden until photos exist.
- **Quality:** stock handshake photo removed; three certificate cards (ISO, IATF, MSIL VSA).
- **Industries & Clients:** clients section with Automotive / Non-Automotive grids + "Why they work with us".
- **Contact Us:** working form with Enquiry Type dropdown and file upload; "Get directions" Google Maps link per unit.
- **Packaging & Traceability:** garbled barcode sentence rewritten; duplicate "Traceability" step renamed "Warehousing".
- **Blog:** Lorem Ipsum removed; holding page ("coming soon"), hidden from search and menus until real articles exist.

## Still needed from SBB (search the code for `TODO(SBB)`)

- Renewed ISO 9001 / IATF 16949 certificate numbers and expiry dates; MSIL VSA details (and permission to use the Maruti logo)
- Unit 4 address, size, year and function
- Real phone number(s); social media URLs
- Which companies "KGAPL" and "Akabishi" are (and the spelling of Akabishi), so their logos can be added. The other seven client logos were added on 28 Nov 2026 from the clients' own websites (Panasonic and Voltas from Wikimedia Commons); they are in `public/client-logo/`
- Individual photos of both directors (currently the same photo is used)
- Real photos to replace stock images: Our Work (car interiors, AC installation/repair photos), Packaging cards, Industries cards, hero video (confirm it is genuine SBB footage)
- Current job openings (optional)
- Designed logo + slogan lock-up ("SBB Mouldings — Moulding Your Trust"), in SVG: dark version (header) and white version (footer/splash)


change