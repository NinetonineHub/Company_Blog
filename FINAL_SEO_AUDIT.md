# Final SEO Audit Report — Nine To Nine Hub UAE

**Branch:** `seo/uae-brand-identity`  
**Audit Date:** 2026-12-22  
**Target Domain:** `https://ninetoninehub.com/`  
**Scope:** Final validation and quality assurance for Steps 0–5 (UAE Brand Identity, AEO/GEO Preservation, Dedicated Identity Page, Schema Consolidation, and Technical SEO) against the built local Next.js 14.2.35 production application (`npm run build` / `next start`). Live Hostinger production deployment is **not yet performed**.

---

## A. Project Summary (Steps 0–5)

1. **Step 0 — Codebase & Live Domain Audit (`AUDIT.md`)**
   - Documented framework (Next.js 14.2.35), existing brand/naming/address inconsistencies, schemas, canonicals, redirects, and all AEO/GEO improvements to preserve.
2. **Step 1 — UAE Brand Identity Consistency**
   - Standardized the brand name to **Nine To Nine Hub**, brand identifier to **Nine To Nine Hub UAE**, and category to **Digital Marketing & Technology Agency** in `data/company.ts`, shared layout/navigation components, pages, metadata, and `public/llms.txt`.
   - Updated the Dubai address to `Office No. B3-11, Best Benefit Center, Abu Baker Al Siddique St, Dubai, United Arab Emirates` and social profile URLs (`instagram.com/9to9_hub/`, `linkedin.com/company/135603915/`, `facebook.com/profile.php?id=61591326836698`, `youtube.com/@9to9hub`) while preserving India and Dubai Careers pages.
3. **Step 2 — Homepage SEO Identity & Metadata**
   - Updated homepage SEO `<title>`, meta `<description>`, single `<h1>` (`Digital Marketing & Technology Agency in Dubai, UAE`), visible UAE identity statement, Open Graph / Twitter tags (including `en_AE` locale and `/images/og-home.jpg`), and hero layout/skyline design.
4. **Step 3 — Dedicated UAE Brand Identity Page (`/about-nine-to-nine-hub-uae`)**
   - Created `app/about-nine-to-nine-hub-uae/page.tsx` with canonical `https://ninetoninehub.com/about-nine-to-nine-hub-uae`, `AboutPage` + `FAQPage` (7 FAQs) structured data, breadcrumb navigation, and internal links from `/`, `/about`, `components/Footer.tsx`, and `app/sitemap.ts`.
5. **Step 4 — Global Organization & WebSite Schema Consolidation**
   - Created `lib/schema.ts` exporting shared `ORGANIZATION_ID`, `WEBSITE_ID`, `getOrganizationSchema()`, and `getWebsiteSchema()`.
   - Consolidated every page's JSON-LD into a clean `@graph` containing one `ProfessionalService` (`#organization`) and one `WebSite` (`#website`) alongside each page's specific schema nodes, removing conflicting `GeoCoordinates` and duplicate inline company definitions.
6. **Step 5 — Technical SEO Audit & Improvements**
   - Updated `app/sitemap.ts` to use actual modification/posting dates (`HOMEPAGE_LAST_UPDATED_ISO` = `2026-12-21`, identity page = `2026-12-21`, and job `datePosted` = `2026-09-09`) instead of `now = new Date()`, omitting `lastModified` where no content date is tracked.
   - Removed root `alternates.canonical` inheritance from `app/layout.tsx` so 404/unmatched routes do not falsely canonicalize to the homepage.
   - Added a single-hop 301 rule in `next.config.mjs` for `www.ninetoninehub.com/services` → `https://ninetoninehub.com/digital-marketing-services-dubai`.

---

## B. Brand Identity (Verified Source: `data/company.ts`)

| Field | Official Value |
| --- | --- |
| **Official Company Name** | `Nine To Nine Hub` |
| **Brand Identifier** | `Nine To Nine Hub UAE` |
| **Business Category** | `Digital Marketing & Technology Agency` |
| **Website URL** | `https://ninetoninehub.com/` |
| **Official Logo URL** | `https://ninetoninehub.com/images/websites/9-9logo.webp` |
| **Dubai Address** | `Office No. B3-11, Best Benefit Center, Abu Baker Al Siddique St, Dubai, United Arab Emirates` |
| **Phone / WhatsApp** | `+971 50 128 2100` (`https://wa.me/971501282100`) |
| **Email** | `info@ninetoninehub.com` |
| **Working Hours** | Monday–Saturday, `09:30–18:30`; Sunday closed |
| **Instagram** | `https://www.instagram.com/9to9_hub/` |
| **LinkedIn** | `https://www.linkedin.com/company/135603915/` |
| **Facebook** | `https://www.facebook.com/profile.php?id=61591326836698` |
| **YouTube** | `https://youtube.com/@9to9hub` |

---

## C. Homepage and UAE Identity Page Validation

### Homepage (`/`)
- **HTTP Status (Local):** `200`
- **Title:** `Nine To Nine Hub UAE | Digital Marketing & Technology Agency`
- **Meta Description:** `Nine To Nine Hub UAE is a UAE-based digital marketing and technology agency: SEO, social media, ads, web, branding and video production.` (136 chars)
- **H1 Count & Text:** `1` — `Digital Marketing & Technology Agency in Dubai, UAE`
- **Visible UAE Identity Statement:** Present in SSR HTML (`Nine To Nine Hub UAE is a digital marketing and technology agency based in Dubai, United Arab Emirates...`)
- **Canonical:** `https://ninetoninehub.com` (Next.js normalizes root `/` trailing slash in resolved `<link rel="canonical">`)
- **Open Graph:** `og:title` and `og:description` match homepage values; `og:image`: `https://ninetoninehub.com/images/og-home.jpg`; `og:site_name`: `Nine To Nine Hub UAE`; `og:locale`: `en_AE`
- **Twitter Card:** `summary_large_image`, matching title, description, and `https://ninetoninehub.com/images/og-home.jpg`
- **Identity Link:** `<a href="/about-nine-to-nine-hub-uae">` present

### UAE Brand Identity Page (`/about-nine-to-nine-hub-uae`)
- **HTTP Status (Local):** `200`
- **Title:** `About Nine To Nine Hub UAE | Digital Marketing & Technology Agency`
- **Meta Description:** `Learn about Nine To Nine Hub UAE, a Dubai-based digital marketing and technology agency offering SEO, social media, advertising, web development, branding and video production.` (176 chars)
- **H1 Count & Text:** `1` — `About Nine To Nine Hub UAE`
- **Canonical & `og:url`:** `https://ninetoninehub.com/about-nine-to-nine-hub-uae` (no trailing slash on both)
- **FAQs:** `7` approved FAQ items rendered and present in `FAQPage` JSON-LD
- **Schemas:** `@graph` (`ProfessionalService`, `WebSite`, `AboutPage`, `FAQPage`) + `BreadcrumbList`
- **Official Contact & Social Links:** Address, phone (`+971 50 128 2100`), email (`info@ninetoninehub.com`), Instagram, LinkedIn, and Facebook verified present
- **Internal Discovery & Sitemap:** Linked from `/`, `/about`, and Footer; included in `/sitemap.xml` **exactly once**

---

## D. Structured Data (Local Validation)

- **Official Entity IDs:**
  - Organization: `https://ninetoninehub.com/#organization` (`ProfessionalService`)
  - WebSite: `https://ninetoninehub.com/#website` (`WebSite`)
- **Across all 31 routes tested locally:**
  - JSON-LD parse errors: `0`
  - Organization definitions per page: **Exactly `1`** (`#organization`)
  - WebSite definitions per page: **Exactly `1`** (`#website`)
  - Dangling `@id` references: **`0`**
  - Conflicting `GeoCoordinates` / `geo` properties in schema: **`0`**
- **Preserved Page-Specific Schemas:**
  - `/` (`ProfessionalService` + `OfferCatalog`, `WebSite`, `WebPage`, `FAQPage`)
  - `/about` (`AboutPage`, `BreadcrumbList`)
  - `/about-nine-to-nine-hub-uae` (`AboutPage`, `FAQPage`, `BreadcrumbList`)
  - `/contact` (`ContactPage`, `BreadcrumbList`)
  - `/digital-marketing-services-dubai` (`ProfessionalService` + `OfferCatalog`, `WebSite`, `WebPage`, `ItemList`, `BreadcrumbList`)
  - `/seo`, `/social-media`, `/video-production`, `/web-development`, `/logo-brand-design`, `/paid-ads` (`WebPage`, `Service`, `BreadcrumbList`)
  - `/portfolio` (`CollectionPage`, `BreadcrumbList`)
  - `/blog` (`Blog`, `BreadcrumbList`)
  - `/blog/[slug]` (`WebPage`, `BlogPosting`, `BreadcrumbList`; no invented individual `author`)
  - `/career` (`WebPage`, `BreadcrumbList`)
  - `/career/[slug]` (`WebPage`, `JobPosting`, `BreadcrumbList`)

> **External Validation Status (Pending):** Google Rich Results Test and Schema.org Validator checks require live public URLs after deployment and have **not** been executed against the undeployed local server. Local verification confirms syntactic JSON-LD validity and graph integrity; Google Rich Result eligibility (such as `JobPosting` and `FAQPage` enhancements) remains to be verified post-deployment on live URLs (`/`, `/about-nine-to-nine-hub-uae`, `/seo`, `/blog/white-friday-uae`, `/career/seo-specialist-india`).

---

## E. Technical SEO Summary (Local Verification)

- **`/robots.txt` (`app/robots.ts`):** HTTP `200`; `User-Agent: *`, `Allow: /`, `Disallow: /api/`, `Sitemap: https://ninetoninehub.com/sitemap.xml`. Googlebot, Bingbot, and standard resources (`/_next/static/`, `/images/`) are accessible; AI crawlers (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`) inherit wildcard `*` policy with no blanket overrides added.
- **`/sitemap.xml` (`app/sitemap.ts`):** HTTP `200`; **31** total unique HTTPS URLs on `https://ninetoninehub.com`; `lastmod` emitted on 14 routes with real dates (`/` and `/about-nine-to-nine-hub-uae`: `2026-12-21`; 12 job pages: `2026-09-09`) and omitted on the 17 routes without tracked dates.
- **Redirects (`next.config.mjs`, tested locally via `Host` headers):**
  - `www.ninetoninehub.com/` → `301` → `https://ninetoninehub.com`
  - `www.ninetoninehub.com/about` → `301` → `https://ninetoninehub.com/about`
  - `www.ninetoninehub.com/seo?utm_source=qa` → `301` → `https://ninetoninehub.com/seo?utm_source=qa`
  - `www.ninetoninehub.com/services` → `301` → `https://ninetoninehub.com/digital-marketing-services-dubai` (1-hop)
  - `ninetoninehub.com/services` → `301` → `/digital-marketing-services-dubai`
  - Trailing slash inner URLs (`/about/`, `/about-nine-to-nine-hub-uae/`) → `308` → non-trailing-slash paths
  - **External Dependency:** HTTP → HTTPS redirects (`http://ninetoninehub.com/` and `http://www.ninetoninehub.com/`) and production `www` forwarding depend on Hostinger CDN / origin configuration in production and must be verified live after deployment.
- **Canonicals & Indexability:** `31/31` routes return `index, follow` (`0` `noindex`/`nofollow`), `1` canonical tag matching the sitemap route, `0` canonicals on HTTP `404` (`/non-existent-seo-check-page`).
- **Internal Links:** `0` broken internal targets (`31` unique internal paths resolved `200`), `0` internal `http://` or `www.` or `/services` links.

---

## F. All-Route SEO Results (31 Sitemap Routes)

Every route returned HTTP `200`, `1` canonical matching its route, `robots: index, follow`, `1` H1, `0` JSON-LD parse errors, `1` `#organization`, `1` `#website`, `0` GeoCoordinates, `0` dangling `@id`s.

| # | Route | Title (truncated if >55 chars) | Schema Types | Breadcrumb |
| --- | --- | --- | --- | --- |
| 1 | `/` | Nine To Nine Hub UAE \| Digital Marketing & Technology Agency | ProfessionalService, WebSite, WebPage, FAQPage | N/A |
| 2 | `/about` | Digital Marketing Team in Dubai \| About Nine To Nine Hub | ProfessionalService, WebSite, AboutPage, BreadcrumbList | Yes |
| 3 | `/about-nine-to-nine-hub-uae` | About Nine To Nine Hub UAE \| Digital Marketing & Technology... | ProfessionalService, WebSite, AboutPage, FAQPage, BreadcrumbList | Yes |
| 4 | `/digital-marketing-services-dubai` | Digital Marketing Services in Dubai \| Nine To Nine Hub | ProfessionalService, WebSite, WebPage, ItemList, BreadcrumbList | Yes |
| 5 | `/seo` | SEO Services in Dubai for Business Growth \| Nine to Nine Hub | ProfessionalService, WebSite, WebPage, Service, BreadcrumbList | Yes |
| 6 | `/social-media` | Social Media Marketing Agency in Dubai \| Nine to Nine Hub | ProfessionalService, WebSite, WebPage, Service, BreadcrumbList | Yes |
| 7 | `/video-production` | Video Production Company in Dubai \| Nine to Nine Hub | ProfessionalService, WebSite, WebPage, Service, BreadcrumbList | Yes |
| 8 | `/web-development` | Web Development Company in Dubai \| Nine to Nine Hub | ProfessionalService, WebSite, WebPage, Service, BreadcrumbList | Yes |
| 9 | `/logo-brand-design` | Logo and Brand Design in Dubai \| Nine to Nine Hub | ProfessionalService, WebSite, WebPage, Service, BreadcrumbList | Yes |
| 10 | `/paid-ads` | Paid Ads and PPC Agency in Dubai \| Nine to Nine Hub | ProfessionalService, WebSite, WebPage, Service, BreadcrumbList | Yes |
| 11 | `/portfolio` | Digital Marketing Portfolio Dubai \| Nine To Nine Hub | ProfessionalService, WebSite, CollectionPage, BreadcrumbList | Yes |
| 12 | `/blog` | Digital Marketing Blog & UAE Campaign Guides \| Nine To Nine Hub | ProfessionalService, WebSite, Blog, BreadcrumbList | Yes |
| 13 | `/career` | Digital Marketing Careers Dubai & India \| Nine To Nine Hub | ProfessionalService, WebSite, WebPage, BreadcrumbList | Yes |
| 14 | `/contact` | Contact Digital Marketing Agency Dubai \| Nine To Nine Hub | ProfessionalService, WebSite, ContactPage, BreadcrumbList | Yes |
| 15 | `/blog/white-friday-uae` | White Friday UAE 2026: Marketing Plan for Small Business | ProfessionalService, WebSite, WebPage, BlogPosting, BreadcrumbList | Yes |
| 16 | `/blog/cyber-monday-marketing-uae` | Cyber Monday Marketing UAE: 5 Proven Steps to Boost Sales | ProfessionalService, WebSite, WebPage, BlogPosting, BreadcrumbList | Yes |
| 17 | `/blog/uae-national-day-marketing` | UAE National Day Marketing: 7 Amazing Ideas to Boost Sales | ProfessionalService, WebSite, WebPage, BlogPosting, BreadcrumbList | Yes |
| 18 | `/blog/dsf-marketing-dubai` | DSF Marketing Dubai: 7 Proven Ways to Win Sales in 2026 | ProfessionalService, WebSite, WebPage, BlogPosting, BreadcrumbList | Yes |
| 19 | `/blog/new-year-marketing-uae` | New Year Marketing UAE: 7 Proven Offers to Start 2027 Strong | ProfessionalService, WebSite, WebPage, BlogPosting, BreadcrumbList | Yes |
| 20 | `/career/sales-executive-india` | Sales Executive (India) \| Careers at Nine To Nine Hub | ProfessionalService, WebSite, WebPage, JobPosting, BreadcrumbList | Yes |
| 21 | `/career/digital-marketing-executive-india` | Digital Marketing Executive (India) \| Careers at Nine To... | ProfessionalService, WebSite, WebPage, JobPosting, BreadcrumbList | Yes |
| 22 | `/career/seo-specialist-india` | SEO Specialist (India) \| Careers at Nine To Nine Hub | ProfessionalService, WebSite, WebPage, JobPosting, BreadcrumbList | Yes |
| 23 | `/career/social-media-manager-india` | Social Media Manager (India) \| Careers at Nine To Nine Hub | ProfessionalService, WebSite, WebPage, JobPosting, BreadcrumbList | Yes |
| 24 | `/career/content-writer-india` | Content Writer (India) \| Careers at Nine To Nine Hub | ProfessionalService, WebSite, WebPage, JobPosting, BreadcrumbList | Yes |
| 25 | `/career/graphic-designer-india` | Graphic Designer (India) \| Careers at Nine To Nine Hub | ProfessionalService, WebSite, WebPage, JobPosting, BreadcrumbList | Yes |
| 26 | `/career/video-editor-india` | Video Editor (India) \| Careers at Nine To Nine Hub | ProfessionalService, WebSite, WebPage, JobPosting, BreadcrumbList | Yes |
| 27 | `/career/telecalling-executive-india` | Telecalling Executive (India) \| Careers at Nine To Nine Hub | ProfessionalService, WebSite, WebPage, JobPosting, BreadcrumbList | Yes |
| 28 | `/career/admin-executive-india` | Admin Executive (India) \| Careers at Nine To Nine Hub | ProfessionalService, WebSite, WebPage, JobPosting, BreadcrumbList | Yes |
| 29 | `/career/admin-dubai` | Admin Executive (Dubai, UAE) \| Careers at Nine To Nine Hub | ProfessionalService, WebSite, WebPage, JobPosting, BreadcrumbList | Yes |
| 30 | `/career/sales-executive-dubai` | Sales Executive (Dubai, UAE) \| Careers at Nine To Nine Hub | ProfessionalService, WebSite, WebPage, JobPosting, BreadcrumbList | Yes |
| 31 | `/career/videographer-dubai` | Videographer (Dubai, UAE) \| Careers at Nine To Nine Hub | ProfessionalService, WebSite, WebPage, JobPosting, BreadcrumbList | Yes |

**Failed Routes:** `0`

---

## G. Build and Regression Testing

- **`git diff --check`**: Exited `0` (zero whitespace/conflict errors).
- **`npm run build`**: Exited `0` (`next build` compiled cleanly and generated 40/40 static/SSG routes).
- **Headless Chrome Desktop (`1440×900`) & Mobile (`390×844`) Regression Checks**:
  - Tested 10 key routes (`/`, `/about`, `/about-nine-to-nine-hub-uae`, `/contact`, `/career`, `/career/seo-specialist-india`, `/digital-marketing-services-dubai`, `/seo`, `/blog`, `/blog/white-friday-uae`) — 20 viewport runs total:
    - Horizontal overflow (`scrollWidth > innerWidth`): `0` failures (`scrollWidth`: `1434px` desktop, `390px` mobile)
    - Broken images (`naturalWidth === 0`): `0` across all 20 runs
    - Console errors / JS exceptions: `0` across all 20 runs
    - Navigation links (`header a`): `9` links rendered cleanly
  - **Functional UI Checks:**
    - `/career`: Both **UAE** and **India** location filter buttons present and interactive (`foundIndiaBtn: true`, `foundDubaiBtn: true`), all 12 role links rendered, application form present (8 fields + submit button).
    - `/career/seo-specialist-india`: Role application form present (8 fields + submit button).
    - `/contact`: Inquiry form present (7 fields + submit button), clickable `mailto:info@ninetoninehub.com`, `tel:+971501282100`, and `wa.me/971501282100` links verified.

---

## H. Pending Production Tasks (Post-Approval)

All items below remain **Pending** until changes are reviewed, committed, pushed, and deployed:

- [ ] Review and approve all changes on branch `seo/uae-brand-identity`, then commit, push, and deploy to Hostinger.
- [ ] Test live `www`-to-apex redirects (`http://www.ninetoninehub.com/` and `https://www.ninetoninehub.com/` → `https://ninetoninehub.com/`).
- [ ] Test live HTTP-to-HTTPS redirects (`http://ninetoninehub.com/` → `https://ninetoninehub.com/`).
- [ ] Submit updated `https://ninetoninehub.com/sitemap.xml` in Google Search Console.
- [ ] Submit updated `https://ninetoninehub.com/sitemap.xml` in Bing Webmaster Tools.
- [ ] Run external schema validation (Google Rich Results Test & Schema.org Validator) against live deployed URLs (`/`, `/about-nine-to-nine-hub-uae`, `/seo`, `/blog/white-friday-uae`, `/career/seo-specialist-india`).
- [ ] Request indexing in Google Search Console for `https://ninetoninehub.com/` and the new `https://ninetoninehub.com/about-nine-to-nine-hub-uae`.
- [ ] Update Google Business Profile and official social profiles (Instagram, LinkedIn, Facebook, YouTube) so brand name, category, and Dubai address match consistently.
- [ ] Confirm and replace the official Google reviews URL placeholder (`[TODO: Google reviews link]` in `data/trust.ts`) and verify any remaining logo or location details if needed.
