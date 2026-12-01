# SBB Mouldings website — audit fixes (27 Nov 2026, updated 1 Dec 2026)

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
| 2 | Units | Corrected on 1 Dec 2026: SBB has **three** units (Bawal Sector-3, Sangwari, Bawal Sector-14). Stat tile shows 03; all text, FAQs, page descriptions and structured data say three; the empty Unit 4 slot is removed |
| 3 | 20+ moulding machines and 5 assembly lines | Two tiles: 20+ Moulding Machines, 05 Assembly Lines |
| 4 | 20+ direct & indirect clients, automotive / non-automotive | Wide tile with that label |
| 5 | Add clients Amber, NTF, KGAPL, Akabishi, Uno Minda, Lumax, Sanko Gosei, Panasonic, Voltas | Added to the home logo strip and the new clients section; grouped Automotive / Non-Automotive. Name tiles until logo files arrive |
| 6 | Decorative panels — "not our products" | Marble-tile photo removed; section retitled "Cassette AC decorative panels" with a cassette-panel image |
| 7 | Keep only the directors | Mr. Narshi Chauhan and Mr. Lalit Bansal shown side by side as two cards (the old one-at-a-time slider hid the second director); Mr. Bansal shows initials until his photo arrives; About FAQ updated; stray ":" in bio removed |
| 8 | Add Careers | New `/careers` page with application form (CV upload, emailed to `CAREERS_TO`); added to menu and footer |
| 9 | Industries and Clients are the same | Merged into **Industries & Clients** (`/industries`); `/clients` redirects (308) to `/industries#clients` |
| 10 | Slogan "Moulding your trust" | Added as **"Moulding Your Trust"**: text tagline under the logo (header and footer), splash screen, home intro and CTA banner, social-share image, home meta description and Organization schema (`slogan`). The designed logo + slogan lock-up replaced the text tagline on 1 Dec (see below) |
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

- **Home:** new stats; clients strip from `site.ts`; facility text says three units.
- **About Us:** two directors only; empty grey milestone image box hidden until photos exist.
- **Quality:** stock handshake photo removed; three certificate cards (ISO, IATF, MSIL VSA).
- **Industries & Clients:** clients section with Automotive / Non-Automotive grids + "Why they work with us".
- **Contact Us:** working form with Enquiry Type dropdown and file upload; "Get directions" Google Maps link per unit.
- **Packaging & Traceability:** garbled barcode sentence rewritten; duplicate "Traceability" step renamed "Warehousing".
- **Blog:** Lorem Ipsum removed; holding page ("coming soon"), hidden from search and menus until real articles exist.

## Still needed from SBB (search the code for `TODO(SBB)`)

- Renewed ISO 9001 / IATF 16949 certificate numbers and expiry dates; MSIL VSA details (and permission to use the Maruti logo)
- Real phone number(s); social media URLs
- Which companies "KGAPL" and "Akabishi" are (and the spelling of Akabishi), so their logos can be added. The other seven client logos were added on 28 Nov 2026 from the clients' own websites (Panasonic and Voltas from Wikimedia Commons); they are in `public/client-logo/`
- Individual photos of both directors (currently the same photo is used)
- Real photos to replace stock images: Our Work (car interiors, AC installation/repair photos), Packaging cards, Industries cards, hero video (confirm it is genuine SBB footage)
- Current job openings (optional)
- Designed logo + slogan lock-up ("SBB Mouldings — Moulding Your Trust"), in SVG: dark version (header) and white version (footer/splash)

## New logo, 1 Dec 2026 (designer's files)

SBB's new logo + slogan lock-up ("SBB MOULDINGS — Moulding Your Trust") is now used across the site, from the designer's files (cleaned up).

- **Header:** `public/sbb-logo.svg` (navy, horizontal).
- **Footer and splash screen:** `public/sbb-logo-white.svg` (white, horizontal). The slogan was mid-grey in the designer's file and hard to read on the blue footer; it is now a light blue-grey (`#DCE8EE`).
- **Stacked versions** (emblem above the name) are in `public/brand/` for later use (not used on the site yet).
- **Clean-up of the designer's SVGs:** the files were up to 4 MB each, because Figma had embedded the full 4096 px artwork (twice in the navy files). They are now 160–225 KB. The wording is true vector; the glossy emblem is a high-resolution image inside the SVG. A thin sliver of other artwork at the emblem's edge was removed, and the navy slogan grey is the same in every version (`#494949`).
- **Favicon, app icon, Apple touch icon:** made from the new navy emblem on a white tile, so they show in both light and dark browser tabs (`src/app/favicon.ico`, `icon.png`, `apple-icon.png`).
- **Social-share image** (`public/og-image.png`): new white lock-up on a navy gradient.
- `showTaglineWithLogo` is now `false` in `src/lib/site.ts`, because the slogan is part of the logo. The text tagline no longer shows under the header/footer logo or on the splash screen.
- Splash screen logo frame widened to suit the horizontal lock-up.
- Old logo files removed: `shreelogo.svg`, `shree_logowhite.svg`, `shreelogowhite.png`.

## Brand colours matched to the logo, 1 Dec 2026

The site's blues now match the logo's navy (`#153A4C`).

- `--primary` `#0057b8` → **`#164760`** (buttons, highlighted heading words, active FAQ, Industries cards, links).
- `--primary-light` `#569ff2` → **`#3C7C98`** (steel blue: the light end of the CTA-banner and footer gradients).
- All hard-coded blue shades (about 30, across 47 files) are mapped to the same navy family: mid blues → `#164760`, deep blues → `#153A4C`, bright blues → `#3C7C98`. Pale blue backgrounds are now navy-grey tints (`#EEF4F7`, `#DCE8EE`, `#F3F7F9`, `#D9E6EC`). Blue shadows use navy. Tailwind `blue-500` / `blue-100` are replaced by `primary-light` / `slate-200`.
- The blue (hover/active) state of the four Quality icons (`public/quality/*-blue.svg`) is now navy.
- Not changed: photos, client logos, and the IATF certification mark.

## Brighter look: logo option 10 + navy/orange scheme, 1 Dec 2026 (replaces the navy-only colours above)

Management asked for a brighter look. Chosen: **logo option 10** (orange emblem, navy "SBB MOULDINGS") with orange as the site's accent colour.

- **Logos:** `public/sbb-logo.svg` = orange emblem + navy name (header). `public/sbb-logo-white.svg` = orange emblem + white name + light slogan (footer, splash). Stacked versions in `public/brand/`.
- **Accent colour:** `--primary` → **`#E3601B`** (industrial orange, same as the emblem); `--primary-light` → **`#F28A3A`**. All buttons, highlighted heading words, active FAQ, feature cards, industry tiles, CTA banners and the Quality icons' active state are orange. Darker orange `#B8470C` replaces the deep navy accents.
- **Navy kept as the anchor:** the logo name and the footer stay navy (footer gradient fixed to `#2E6A85` → `#153A4C` in `Footer.tsx`). Pale navy-grey section backgrounds are unchanged.
- **Favicon, app icon, Apple touch icon:** orange emblem on a white tile. **Social-share image:** two-tone white lock-up on navy with an orange base line.
- **Buttons use a deeper orange** (`--button` `#C94E0E`, hover `#A8400B`; Tailwind `bg-button` / `text-button`) so white button text meets the 4.5:1 readability guideline. Applies to the header and page "Request a Quote" buttons, the contact/careers Send buttons, and the orange text on white buttons inside orange banners. Everything else keeps the brighter `#E3601B`.
- To change the accent later, edit `--primary` / `--primary-light` in `src/app/globals.css` and search the code for `#E3601B`.
