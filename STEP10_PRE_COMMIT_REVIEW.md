# Step 10 — Final Pre-Commit Approval Review

**Branch:** `seo/uae-brand-identity`  
**Base Commit:** `48910ee` (`Update homepage hero, team and services sections`)  
**Review Date:** 2026-12-22  
**Status:** Pre-commit verification complete; nothing has been staged, committed, pushed, merged, or deployed.

---

## 1. Branch & Git Status Summary

- **Current Branch:** `seo/uae-brand-identity`
- **Staged Files (`git diff --cached --name-only`):** None (`0` files staged)
- **Tracked Modified Files:** `42` (`788 insertions(+), 988 deletions(-)`)
- **Untracked Items:** `9` pre-existing entries from Steps 0–9 plus this `STEP10_PRE_COMMIT_REVIEW.md` report (`10` total in repo working tree):
  - `app/about-nine-to-nine-hub-uae/page.tsx`
  - `components/Breadcrumbs.tsx`
  - `components/TrustSection.tsx`
  - `data/trust.ts`
  - `lib/schema.ts`
  - `lib/slugify.ts`
  - `public/images/og-home.jpg`
  - `AUDIT.md`
  - `FINAL_SEO_AUDIT.md`
  - `STEP7_FINAL_REVIEW.md`
  - `STEP10_PRE_COMMIT_REVIEW.md`

---

## 2. Full File Inventory

### Tracked Modified Files (42)

1. `app/about/page.tsx` — UAE identity wording, consolidated `#organization`/`#website` `@graph`, removed conflicting `geo`, `Breadcrumbs`
2. `app/api/contact/route.ts` — Email sender display name updated to `"Nine To Nine Hub Website"` (technical API identifier untouched)
3. `app/blog/[slug]/page.tsx` — Consolidated `@graph` (`#organization`, `#website`, `WebPage`, `BlogPosting`), `Breadcrumbs`
4. `app/blog/page.tsx` — Consolidated `@graph` (`#organization`, `#website`, `Blog`), `Breadcrumbs`
5. `app/career/[slug]/page.tsx` — Fallback title & UAE casing, consolidated `@graph` (`WebPage`, `JobPosting`), `Breadcrumbs`
6. `app/career/page.tsx` — Consolidated `@graph` (`WebPage`), UAE brand wording
7. `app/contact/page.tsx` — UAE identity wording, consolidated `@graph` (`ContactPage`), removed conflicting `geo` & `hasMap`
8. `app/digital-marketing-services-dubai/page.tsx` — UAE casing, consolidated `@graph` (`#organization` with `OfferCatalog`, `#website`, `WebPage`, `ItemList`), removed conflicting `geo`, `Breadcrumbs`
9. `app/globals.css` — Added `.eyebrow-heading` and `scroll-margin-top` rules for anchored headings
10. `app/layout.tsx` — Global metadata casing & agency identity, font preloads optimization, `Skip to main content` link (`#main`), GA4 `afterInteractive` script, removed root `alternates.canonical` inheritance
11. `app/logo-brand-design/page.tsx` — Updated `openGraph.siteName` casing
12. `app/page.tsx` — UAE identity title/description/H1 metadata, `/images/og-home.jpg` OG & Twitter tags, `en_AE` locale, consolidated `@graph` (`#organization`, `#website`, `WebPage`, `FAQPage`), link to `/about-nine-to-nine-hub-uae`, client logo alt casing, `TrustSection`, heading IDs
13. `app/paid-ads/page.tsx` — Updated `openGraph.siteName` casing
14. `app/portfolio/page.tsx` — Brand casing, consolidated `@graph` (`CollectionPage`), `Breadcrumbs`
15. `app/seo/page.tsx` — Updated `openGraph.siteName` casing
16. `app/sitemap.ts` — Added `/about-nine-to-nine-hub-uae`; replaced `now = new Date()` with actual `HOMEPAGE_LAST_UPDATED_ISO` (`2026-12-21`), identity date (`2026-12-21`), and `job.datePosted` (`2026-09-09`)
17. `app/social-media/page.tsx` — Updated `openGraph.siteName` casing
18. `app/video-production/page.tsx` — Updated `openGraph.siteName` casing
19. `app/web-development/page.tsx` — Updated `openGraph.siteName` casing
20. `components/AboutSection.tsx` — Updated `Nine To Nine Hub UAE` positioning & link to `/about-nine-to-nine-hub-uae`
21. `components/CareerSection.tsx` — UAE headquarters clarification while keeping India (`9`) and UAE (`3`) roles intact, defaulted UAE tab, casing cleanup, `Breadcrumbs`
22. `components/ContactSection.tsx` — Updated Dubai address, brand casing, `Breadcrumbs`
23. `components/Footer.tsx` — Brand casing, aria labels, YouTube profile link, link to `/about-nine-to-nine-hub-uae`
24. `components/GrowthPackagesSection.tsx` — Image alt text brand casing
25. `components/Hero.tsx` — `<h1>Digital Marketing & Technology Agency in Dubai, UAE</h1>`, UAE intro (`#hero-intro`), `div` tagline, priority `next/image` skyline visual
26. `components/JobApplicationForm.tsx` — Default UAE option (keeping India intact), brand casing in subtitle & placeholder
27. `components/Navbar.tsx` — `Nine To Nine Hub Home` aria-label, mobile brand identifier
28. `components/ObfuscatedEmail.tsx` — Default `ariaLabel` casing
29. `components/OrgChartSection.tsx` — Brand casing (`Rias` and `Khishore` descriptions)
30. `components/PartnershipSection.tsx` — Fixed heading casing (`AI-Powered Solutions for Every Business`), subtext casing, `slugify` IDs
31. `components/PortfolioSection.tsx` — `slugify` IDs on portfolio `<h3>` headings
32. `components/ServiceDetailTemplate.tsx` — Consolidated `@graph` (`#organization`, `#website`, `WebPage`, `Service`), `Breadcrumbs`, fallback `alt` casing
33. `components/ServicesSection.tsx` — Homepage intro copy, `HOMEPAGE_SERVICES_TABLE_ROWS` summary table & definitions, `slugify` IDs
34. `data/blog.ts` — Brand casing across published article text & CTA links (header comment preserved)
35. `data/company.ts` — Official name, UAE identifier, category, Dubai address (`Office No. B3-11, Best Benefit Center, Abu Baker Al Siddique St, Dubai, United Arab Emirates`), phone, email, logo URL, clean 4 social URLs
36. `data/home-content.ts` — `HOMEPAGE_LAST_UPDATED_ISO` (`2026-12-21`), UAE homepage intro text, 9-service table data & definitions
37. `data/home-faq.ts` — Standardized `Nine To Nine Hub` casing, FAQ answers 1 & 2, updated office address in FAQ 3
38. `data/portfolio.ts` — Updated 12 client `altText` strings to `Nine To Nine Hub`
39. `data/service-pages.ts` — Updated service-page title suffixes, meta descriptions, copy, FAQs, and alt text to `Nine To Nine Hub`
40. `data/services.ts` — Updated Outdoor Shoots `shortDescription` to `Nine To Nine Hub`
41. `next.config.mjs` — Added 1-hop `www.ninetoninehub.com/services` → `/digital-marketing-services-dubai` (`301`), `www` → apex (`301`), `/images/*` cache header
42. `public/llms.txt` — Updated UAE agency identity, Dubai address, service list, and clean social links

### New Untracked Source, Assets & Reports

- **Source & Assets:** `app/about-nine-to-nine-hub-uae/page.tsx`, `components/Breadcrumbs.tsx`, `components/TrustSection.tsx`, `data/trust.ts`, `lib/schema.ts`, `lib/slugify.ts`, `public/images/og-home.jpg`
- **Audit & Review Reports:** `AUDIT.md`, `FINAL_SEO_AUDIT.md`, `STEP7_FINAL_REVIEW.md`, `STEP10_PRE_COMMIT_REVIEW.md`

---

## 3. Project Verification Checklist

- **Official Identity & Casing:** Consistent across all UI, SEO titles, meta descriptions, alt attributes, and SMTP display name (`Nine To Nine Hub` / `Nine To Nine Hub UAE`, `Digital Marketing & Technology Agency`). Only 2 code comments (`components/PortfolioHero3DCanvas.tsx:25`, `data/blog.ts:1`) and 1 technical API JSON key value (`app/api/contact/route.ts:8`) remain unchanged.
- **UAE Address & Contact Details:** Confirmed `Office No. B3-11, Best Benefit Center, Abu Baker Al Siddique St, Dubai, United Arab Emirates`, `+971 50 128 2100`, `info@ninetoninehub.com`, `https://ninetoninehub.com/images/websites/9-9logo.webp`, and clean social links (`instagram.com/9to9_hub/`, `linkedin.com/company/135603915/`, `facebook.com/profile.php?id=61591326836698`, `youtube.com/@9to9hub`).
- **India & Dubai Careers:** All `9` India roles and `3` UAE roles remain intact in `data/careers.ts`, with Dubai clearly stated as company headquarters.
- **Homepage & UAE Identity Page:** Homepage metadata, single H1, UAE statement, and `/about-nine-to-nine-hub-uae` (7 FAQs, non-trailing-slash canonical & OG URL) intact.
- **Schemas, Technical SEO & AEO/GEO:** Unified `#organization` and `#website` `@graph` schemas on every page, zero `GeoCoordinates`, zero dangling `@id`s, `31` sitemap routes, `robots.txt`, single-hop redirects, `Breadcrumbs`, conditional `TrustSection`, and `llms.txt` preserved.
- **Content Rules:** Zero unrelated websites named, linked, or criticized; zero restricted words (`"fake"`, `"scam"`).

---

## 4. Build & Formatting Results

- **`git diff --check`:** Passed cleanly (exit code `0`, zero whitespace/EOL-conflict issues).
- **`npm run build`:** Passed cleanly (exit code `0`); all **40/40** static and SSG pages compiled and generated with zero TypeScript, ESLint, or Next.js build errors.
- **Warnings Observed (Separated):**
  - *Git CLI only:* Standard Windows `core.autocrlf` advisories (`LF will be replaced by CRLF the next time Git touches it`) on modified files.
  - *Next.js / TypeScript / Lint:* Zero warnings.

---

## 5. Recommended Commit Plan (Do Not Execute Until Approved)

- **Include:**
  - All `42` tracked modified source/config/data/content files
  - `app/about-nine-to-nine-hub-uae/page.tsx`
  - `components/Breadcrumbs.tsx`, `components/TrustSection.tsx`
  - `data/trust.ts`
  - `lib/schema.ts`, `lib/slugify.ts`
  - `public/images/og-home.jpg`
  - Audit documents (`AUDIT.md`, `FINAL_SEO_AUDIT.md`, `STEP7_FINAL_REVIEW.md`, and optionally `STEP10_PRE_COMMIT_REVIEW.md`)
- **Exclude (verified absent from working tree / gitignored in `.gitignore`):**
  - Build outputs and caches (`.next/`, `out/`, `.netlify/`, `tsconfig.tsbuildinfo`, `node_modules/`)
  - External verification scripts, diff patches, Chrome user-data dirs, and task logs stored in the local app scratch/system directory (none reside in the repository).
- **Suggested Explicit Staging Commands (for post-approval use):**
  1. Stage tracked modifications and new approved files explicitly (avoiding blind `git add -A` so `.gitignore` rules and intentional selection are verified via `git diff --cached --name-only`).
- **Recommended Commit Message:**
  ```text
  Standardize Nine To Nine Hub UAE identity, AEO/GEO structure, and technical SEO
  ```

---

## 6. Remaining Risks & Post-Deployment TODOs

1. **`data/trust.ts` (`L39`):** Still holds `url: "[TODO: Google reviews link]"` (safely guarded from rendering until the verified Google Reviews URL is supplied).
2. **Post-Deployment Verification Pending:**
   - Verify live `http://` → `https://` and `www.` → apex (`https://ninetoninehub.com/`) redirects on Hostinger CDN/origin.
   - Run external Google Rich Results Test and Schema.org Validator on live deployed pages.
   - Submit updated `https://ninetoninehub.com/sitemap.xml` in Google Search Console & Bing Webmaster Tools and request indexing for `/` and `/about-nine-to-nine-hub-uae`.
   - Align Google Business Profile and social profiles externally.

---

## 7. Final Recommendation

**READY TO COMMIT**

All Steps 0–9 source, schema, brand casing, technical SEO, formatting, and production build (`40/40` pages) checks have passed cleanly. Waiting for your explicit approval before staging, committing, pushing, or deploying.
