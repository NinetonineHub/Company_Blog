# Nine To Nine Hub UAE — Complete Website Audit (Step 0)

**Audit Date:** 2026-12-21
**Scope:** Audit-only inspection of the NineToNineHub codebase and live domain behavior prior to the UAE Brand Identity & Entity SEO implementation. No website code, content, metadata, JSON-LD, routes, redirects, or DNS records were altered during this step.

---

## 1. Detected Framework & Project Structure

- **Framework:** Next.js App Router (`next` `^14.1.3` declared in `package.json`; installed build runtime reports **Next.js `14.2.35`**).
- **Language & Styling:** React `^18.2.0`, TypeScript `^5.4.2`, Tailwind CSS `^3.4.1`, `next/font/local` (Playfair Display & Inter `.woff2`), Framer Motion `^11.0.8`, Three.js / `@react-three/fiber` / `@react-three/drei` (used on `/about`, `/portfolio`, `/digital-marketing-services-dubai`).
- **Node.js / Tooling:** Node.js `v24.14.1` locally; `sharp` `^0.35.5`, `nodemailer` `^10.0.1`, `lucide-react` `^0.354.0`.
- **Routing Architecture (`app/`):**
  - `/` (`app/page.tsx`) — Homepage
  - `/about` (`app/about/page.tsx`)
  - `/digital-marketing-services-dubai` (`app/digital-marketing-services-dubai/page.tsx`)
  - `/seo` (`app/seo/page.tsx`)
  - `/social-media` (`app/social-media/page.tsx`)
  - `/video-production` (`app/video-production/page.tsx`)
  - `/web-development` (`app/web-development/page.tsx`)
  - `/paid-ads` (`app/paid-ads/page.tsx`)
  - `/logo-brand-design` (`app/logo-brand-design/page.tsx`)
  - `/portfolio` (`app/portfolio/page.tsx`)
  - `/blog` (`app/blog/page.tsx`) and 5 static `/blog/[slug]` routes (`app/blog/[slug]/page.tsx`)
  - `/career` (`app/career/page.tsx`) and 12 static `/career/[slug]` routes (`app/career/[slug]/page.tsx`)
  - `/contact` (`app/contact/page.tsx`) + dynamic API route `/api/contact` (`app/api/contact/route.ts`)
  - System/SEO routes: `app/robots.ts` (`/robots.txt`), `app/sitemap.ts` (`/sitemap.xml`), `app/error.tsx`, `app/global-error.tsx`, `public/llms.txt`
- **Inactive / Legacy Artifacts Found in Workspace (Outside Active Next.js App):**
  - `.netlify/` and `out/` contain old static export artifacts (including legacy `.netlify/static/services.txt`, `out/services.txt`) and are excluded by `.gitignore`.
  - `data/team.ts` exports `TEAM_MEMBERS` (8 members) and is consumed by unused/legacy `components/TeamDepartments.tsx`; the active About page uses `components/OrgChartSection.tsx` instead.
  - `components/ObfuscatedEmail.tsx` and `components/Hero3DCanvas.tsx` exist in `components/` but are no longer imported by active pages.

---

## 2. Git Safety, Branch & Working-Tree Status

- **Starting branch:** `main` (`HEAD` at `48910ee Update homepage hero, team and services sections`).
- **Branch created safely:** `seo/uae-brand-identity` via `git checkout -b seo/uae-brand-identity` (Note: sandboxed `.git/refs/heads` creation failed with `cannot lock ref`, so branch creation was run outside the sandbox without `stash`, `reset`, `commit`, or `push`).
- **Staged files:** None (`0` staged changes).
- **Preserved uncommitted AEO & GEO changes (`23` modified tracked files + `5` untracked paths):**
  - Modified: `app/about/page.tsx`, `app/blog/[slug]/page.tsx`, `app/blog/page.tsx`, `app/career/[slug]/page.tsx`, `app/career/page.tsx`, `app/contact/page.tsx`, `app/digital-marketing-services-dubai/page.tsx`, `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `app/portfolio/page.tsx`, `components/CareerSection.tsx`, `components/ContactSection.tsx`, `components/Footer.tsx`, `components/Hero.tsx`, `components/PartnershipSection.tsx`, `components/PortfolioSection.tsx`, `components/ServiceDetailTemplate.tsx`, `components/ServicesSection.tsx`, `data/home-content.ts`, `data/home-faq.ts`, `next.config.mjs`, `public/llms.txt`
  - Untracked (from AEO & GEO Tasks 3–10): `components/Breadcrumbs.tsx`, `components/TrustSection.tsx`, `data/trust.ts`, `lib/` (`lib/slugify.ts`), `public/images/og-home.jpg`
  - Added in Step 0: `AUDIT.md` (this document).

---

## 3. Complete Codebase Search Results

Scanned **76** active source, data, config, and public text files (excluding `node_modules/`, `.next/`, `.git/`, `.netlify/`, `out/`, `.vscode/`, and `.env*`).

### 3A. Summary by Pattern Category
| Category | Matched Lines | Notes |
| --- | --- | --- |
| `India` / `Indian` | **68 lines** across **6 files** | Exclusively in Career section, career metadata, job data (`9` India roles), and job application form |
| Brand Name & Domain Variants | **306 lines** across **42 files** | Predominantly `"Nine to Nine Hub"` and domain `"ninetoninehub.com"` |
| Address / Location (`Best Benefit`, `Abu Baker`, `1072`, `B3-11`, `Dubai`, `UAE`, `GCC`) | **606 lines** across **40 files** | `15` specific street-address / country-name hits; **0** hits for `B3-11` |
| Phone Numbers & Emails | **19 lines** across **7 files** | `+971 50 128 2100` / `wa.me/971501282100`, `info@ninetoninehub.com` (plus internal recipient fallbacks in API) |
| Social & Map URLs | **22 lines** across **6 files** | Instagram, LinkedIn, Facebook, YouTube, WhatsApp, Google Maps |
| JSON-LD (`application/ld+json` / `@type`) | **72 lines** across **13 files** | `ProfessionalService`, `WebSite`, `WebPage`, `AboutPage`, `ContactPage`, `CollectionPage`, `FAQPage`, `Service`, `JobPosting`, `Blog`, `BlogPosting`, `ItemList`, `BreadcrumbList`, `Organization` |

---

### 3B. Complete `India` / `Indian` References (68 Matching Lines Across 6 Files)

> **Critical Finding:** All 68 matches of `India` appear on the Careers routes/data (`0` `"Indian"` matches anywhere). The Careers page currently defaults to the **India** tab (`useState<"India" | "UAE">("India")`) and markets **"Digital Marketing Careers in Dubai & India"** across metadata, `H1`, body copy, `WebPage` schema, and `9` India job routes vs `3` Dubai job routes.

1. **`app/career/page.tsx`** — Page metadata & `WebPage` JSON-LD (Company recruiting presence):
   - Line 7: `title: "Digital Marketing Careers Dubai & India | Nine to Nine Hub",`
   - Line 9: `"Join Nine to Nine Hub: digital marketing careers in Dubai and India. Open roles in SEO, social media, design and video. Apply online today.",`
   - Line 14: `title: "Digital Marketing Careers Dubai & India | Nine to Nine Hub",` (Open Graph)
   - Line 16: `"Join Nine to Nine Hub: digital marketing careers in Dubai and India. Open roles in SEO, social media, design and video. Apply online today.",` (Open Graph)
   - Line 24: `title: "Digital Marketing Careers Dubai & India | Nine to Nine Hub",` (Twitter)
   - Line 26: `"Join Nine to Nine Hub: digital marketing careers in Dubai and India. Open roles in SEO, social media, design and video. Apply online today.",` (Twitter)
   - Line 34: `name: "Digital Marketing Careers Dubai & India | Nine to Nine Hub",` (`WebPage` JSON-LD)
   - Line 36: `"Join Nine to Nine Hub: digital marketing careers in Dubai and India. Open roles in SEO, social media, design and video. Apply online today.",` (`WebPage` JSON-LD)

2. **`app/career/[slug]/page.tsx`** — Dynamic job metadata & `JobPosting` location helper:
   - Line 34: `const locationDisplay = job.location === "UAE" ? "Dubai, UAE" : "India";` (in `generateMetadata`)
   - Line 72: `const locationDisplay = job.location === "UAE" ? "Dubai, UAE" : "India";` (in `JobRolePage`)

3. **`components/CareerSection.tsx`** — Careers UI, H1, tab state, and company operations claim:
   - Line 19: `const [activeLocation, setActiveLocation] = useState<"India" | "UAE">("India");` *(Defaults active tab to India!)*
   - Line 21: `const handleLocationToggle = (loc: "India" | "UAE") => {`
   - Line 57: `<span className="text-[#5B0F18]">Dubai & India</span>` (part of H1: `Digital Marketing Careers in Dubai & India`)
   - Line 61: `We have active opportunities across our Dubai headquarters and our India` (`production teams`)
   - Line 194: `Review active vacancies across our Dubai and India locations to find an opening that aligns with your professional background.`
   - Line 243: `Open Positions in Dubai & India` (`<h2>`)
   - Line 246: `{/* LOCATION SELECTOR / TOGGLE: [ INDIA ] [ UAE ] */}`
   - Line 250: `onClick={() => handleLocationToggle("India")}`
   - Line 252: `activeLocation === "India"`
   - Line 257: `<span>INDIA ({INDIA_ROLES.length})</span>`
   - Line 277: `{activeLocation === "UAE" ? "Dubai, UAE" : "India"}`
   - Line 286: `{/* CRITICAL SEO REQUIREMENT: BOTH INDIA AND UAE JOB CARDS EXIST IN SERVER-RENDERED HTML */}`
   - Line 287: `{/* INDIA ROLES PANEL */}`
   - Line 290: `activeLocation === "India" ? "block" : "hidden"`
   - Line 411: `We currently have active openings across our Dubai headquarters (UAE) as well as our India operational divisions.`

4. **`components/JobApplicationForm.tsx`** — Job application form location selector:
   - Line 8: `initialLocation?: "India" | "UAE";`
   - Line 14: `initialLocation = "India",`
   - Line 18: `const [formLocation, setFormLocation] = useState<"India" | "UAE">(initialLocation);`
   - Line 39: `const handleFormLocationChange = (newLoc: "India" | "UAE") => {`
   - Line 331: `onChange={(e) => handleFormLocationChange(e.target.value as "India" | "UAE")}`
   - Line 334: `<option value="India">India</option>`

5. **`data/careers.ts`** — Type definition & `9` India job listings (`city: "India"`, `country: "India"`, `countryCode: "IN"`):
   - Line 5: `location: "India" | "UAE";`
   - Lines 27, 29, 30, 31: `sales-executive-india` (`Sales Executive`, India)
   - Lines 54, 56, 57, 58: `digital-marketing-executive-india` (`Digital Marketing Executive`, India)
   - Lines 81, 83, 84, 85: `seo-specialist-india` (`SEO Specialist`, India)
   - Lines 108, 110, 111, 112: `social-media-manager-india` (`Social Media Manager`, India)
   - Lines 135, 137, 138, 139: `content-writer-india` (`Content Writer`, India)
   - Lines 162, 164, 165, 166: `graphic-designer-india` (`Graphic Designer`, India)
   - Lines 189, 191, 192, 193: `video-editor-india` (`Video Editor`, India)
   - Lines 216, 218, 219, 220: `telecalling-executive-india` (`Telecalling Executive`, India)
   - Lines 243, 245, 246, 247: `admin-executive-india` (`Admin Executive`, India)

*(Unrelated/false-positive check: `components/PortfolioSection.tsx`, `data/portfolio.ts`, `data/blog.ts`, and `app/page.tsx` contain **zero** references to India/Indian.)*

---

### 3C. Company Name & Brand Variants Found
- **`Nine to Nine Hub`** (lowercase `"to"`): Used across nearly every title, description, schema `name`, UI heading/paragraph, `data/company.ts:3` (`brandName`), `data/home-content.ts`, `data/home-faq.ts`, `data/portfolio.ts`, `data/service-pages.ts`, `data/services.ts`, `data/blog.ts`, `public/llms.txt`, and `app/layout.tsx`.
- **`NINE TO NINE HUB`** (all-caps): `data/company.ts:2` (`name`), `components/Footer.tsx:194` (via `COMPANY_INFO.name`), `app/global-error.tsx:53` (`// NINE TO NINE HUB`), `app/about/page.tsx:118` (`// ABOUT NINE TO NINE HUB`), `app/blog/[slug]/page.tsx:160` (`// PARTNER WITH NINE TO NINE HUB`), `app/page.tsx:493` (JSX comment).
- **`Nine To Nine Hub`** (capital `"To"`): **0 occurrences** in the codebase.
- **`Nine To Nine Hub UAE` / `NineToNine Hub UAE`**: **0 occurrences** in the codebase.
- **`NineToNine` / `NineToNineHub` / `9 to 9`**: **0 occurrences** in active source code.
- **`9to9` / `ninetonine` / `9-9`**: Only inside handles/paths (`@9to9_hub`, `@9to9hub`, `linkedin.com/company/ninetonine-hub/`, `9-9logo.webp`) and domain `ninetoninehub.com`.
- **`N2N HUB`**: `data/company.ts:4` (`shortName: "N2N HUB"`, unused in UI).

---

### 3D. Company Addresses, Locations, Phones, Emails & Social URLs Found

#### Addresses & Location Statements
- **Central config (`data/company.ts:9-11`):**
  - `streetAddress: "Residence - 1072, Block-B, Best Benefit Business Center, Abu Baker Al Siddique St."`
  - `headquarters: "Residence - 1072, Block-B, Best Benefit Business Center, Abu Baker Al Siddique St., Dubai, UAE."`
  - `address: "Residence - 1072, Block-B, Best Benefit Business Center, Abu Baker Al Siddique St., Dubai, UAE."`
- **Visible & Schema usages of that address:**
  - `components/ContactSection.tsx:242-244` (`Residence - 1072, Block-B, Best Benefit Business Center, Abu Baker Al Siddique St., Dubai, UAE.`)
  - `components/Footer.tsx:153` (reads `COMPANY_INFO.address`)
  - `data/home-faq.ts:24` (`Residence - 1072, Block-B, Best Benefit Business Center, Abu Baker Al Siddique St., Dubai, UAE.`)
  - `public/llms.txt:22` (`- Address: Residence - 1072, Block-B, Best Benefit Business Center, Abu Baker Al Siddique St., Dubai, UAE.`)
  - JSON-LD `PostalAddress.streetAddress` via `COMPANY_INFO.streetAddress` in `app/page.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`, `app/digital-marketing-services-dubai/page.tsx`, `components/ServiceDetailTemplate.tsx`.
- **Geo coordinates discrepancy inside the codebase:**
  - `data/company.ts:27-28`, `app/about/page.tsx:74-75`, `app/contact/page.tsx:64-65`: `25.275608286390266, 55.328580084656615`
  - `app/page.tsx:86-87` and `app/digital-marketing-services-dubai/page.tsx:56-57`: `25.2697, 55.3340`
- **Service-area copy:**
  - Consistently describes serving **Dubai, the UAE, and the GCC** (`app/page.tsx`, `Hero.tsx`, `AboutSection.tsx`, `ServicesSection.tsx`, `data/service-pages.ts`).
  - Homepage schema sets `areaServed: { "@type": "City", "name": "Dubai" }` (`app/page.tsx:90-91`, `components/ServiceDetailTemplate.tsx:23-24`).

#### Phones & Emails
- Public Phone / WhatsApp (consistent everywhere): `+971 50 128 2100` (`tel:+971501282100`, `https://wa.me/971501282100`) — `data/company.ts:12-14`, `components/Footer.tsx:158-162`, `components/ContactSection.tsx:277-312`, `components/WhatsAppButton.tsx:9`, `data/home-faq.ts:24`, `public/llms.txt:24`, schemas. *(Placeholders in form inputs `placeholder="+971 50 128 2100"` also match).*
- Public Email (consistent everywhere): `info@ninetoninehub.com` — `data/company.ts:6`, `components/Footer.tsx:167-170`, `components/ContactSection.tsx:259-262`, `data/home-faq.ts:24`, `public/llms.txt:25`, schemas, and unused `components/ObfuscatedEmail.tsx`.
- Internal server-only recipient fallback (`app/api/contact/route.ts:61`): `"info@ninetoninehub.com,sales@ninetoninehub.com,Gm@ninetoninehub.com,rias@ninetoninehub.com"`.

#### Social & Map URLs
- **Instagram:**
  - Clean: `https://www.instagram.com/9to9_hub/` (`app/page.tsx:102` only)
  - With `?hl=en`: `https://www.instagram.com/9to9_hub/?hl=en` (`data/company.ts:34,40`, `components/Footer.tsx:45`, `public/llms.txt:30`, `/about`, `/contact`, `/digital-marketing-services-dubai`, `ServiceDetailTemplate`)
- **LinkedIn:**
  - Slug URL everywhere: `https://www.linkedin.com/company/ninetonine-hub/` (`data/company.ts:35,41`, `app/page.tsx:103`, `components/Footer.tsx:54`, `public/llms.txt:31`, `/about`, `/contact`, `/digital-marketing-services-dubai`, `ServiceDetailTemplate`)
  - Proposed numeric URL `https://www.linkedin.com/company/135603915/`: **0 occurrences**
- **Facebook (consistent everywhere):** `https://www.facebook.com/profile.php?id=61591326836698`
- **YouTube:**
  - Clean: `https://youtube.com/@9to9hub` (`app/page.tsx:104`, `components/Footer.tsx:73`)
  - With `?si=...`: `https://youtube.com/@9to9hub?si=Rkyl7-PedmmjZJrT` (`data/company.ts:37,43` — inherited by `/about`, `/contact`, `/digital-marketing-services-dubai`, `ServiceDetailTemplate`)
  - Omitted from `public/llms.txt:27-31`.
- **Google Maps (`data/company.ts:15,31`):** `https://maps.app.goo.gl/p4Ao3gL9KcJm4sEJA` and embed `https://maps.google.com/maps?q=25.275608286390266,55.328580084656615&z=15&output=embed`.

---

## 4. Structured Data & Entity Inventory

No third-party plugin or library generates schema automatically; all JSON-LD blocks are authored directly inside Next.js `app/` pages and two shared components (`components/Breadcrumbs.tsx`, `components/ServiceDetailTemplate.tsx`).

| File & Lines | Schema `@type` | `@id` | `name` / `alternateName` | `url` | Address / Contact / `sameAs` | Conflicts / Duplicates |
| --- | --- | --- | --- | --- | --- | --- |
| `app/page.tsx:66-171` (`@graph` #1) | `ProfessionalService` | `https://ninetoninehub.com/#organization` | `"Nine to Nine Hub"` / *(no alternateName)* | `https://ninetoninehub.com/` | `COMPANY_INFO` streetAddress (`Residence - 1072...`), phone/email, clean 4 `sameAs`, `geo: 25.2697, 55.3340` | Clean unified hub entity on homepage, but uses old `Residence - 1072` address & old LinkedIn slug; inner pages do **not** link to `@id: #organization` |
| `app/page.tsx:120-128` (`@graph` #2) | `WebSite` | `https://ninetoninehub.com/#website` | `"Nine to Nine Hub"` / none | `https://ninetoninehub.com/` | `publisher: { "@id": ".../#organization" }` | No conflict locally |
| `app/page.tsx:130-154` (`@graph` #3) | `WebPage` | `https://ninetoninehub.com/#webpage` | `"Digital Marketing Agency in Dubai \| Nine to Nine Hub"` | `https://ninetoninehub.com/` | References `#website` & `#organization`, `speakable` | No conflict locally |
| `app/page.tsx:156-168` (`@graph` #4) | `FAQPage` | *(none)* | *(none)* | *(none)* | 8 Q&As from `HOME_FAQS` (answer #3 has `Residence - 1072`) | Address in answer #3 conflicts with proposed `B3-11` |
| `app/about/page.tsx:42-52` | `AboutPage` | *(none)* | Title string | `https://ninetoninehub.com/about` | Inline `isPartOf: WebSite { url: "https://ninetoninehub.com" }` (no `@id`) | Unlinked to `#website` / `#organization` `@id` |
| `app/about/page.tsx:56-79` | `ProfessionalService` | *(none)* | `"Nine to Nine Hub"` / none | `https://ninetoninehub.com/` | `Residence - 1072`, phone/email, `COMPANY_INFO.sameAs` (`?hl=en`, `?si=`), `geo: 25.2756, 55.3285` | **Duplicate entity without `@id`**; differs from `/` on `geo` coords and `sameAs` tracking params |
| `app/contact/page.tsx:32-42` | `ContactPage` | *(none)* | Title string | `https://ninetoninehub.com/contact` | Inline `isPartOf: WebSite` (no `@id`) | Unlinked to `#website` `@id` |
| `app/contact/page.tsx:46-70` | `ProfessionalService` | *(none)* | `"Nine to Nine Hub"` / none | `https://ninetoninehub.com/` | `Residence - 1072`, phone/email, `COMPANY_INFO.sameAs` (`?hl=en`, `?si=`), `geo: 25.2756, 55.3285`, `hasMap`, `openingHoursSpecification` wrapped in `[array]` | **Duplicate entity without `@id`**; differs from `/` on `geo` and `sameAs` params |
| `app/digital-marketing-services-dubai/page.tsx:36-62` | `ProfessionalService` | *(none)* | `"Nine to Nine Hub"` / none | `https://ninetoninehub.com/digital-marketing-services-dubai` *(page URL!)* | `Residence - 1072`, phone/email, `COMPANY_INFO.sameAs` (`?hl=en`, `?si=`), `geo: 25.2697, 55.3340` | **Duplicate entity without `@id`**; sets `url` to `/digital-marketing-services-dubai` instead of org root |
| `app/digital-marketing-services-dubai/page.tsx:64-116` | `ItemList` | *(none)* | `"Digital Marketing Services in Dubai"` | *(none)* | 8 service `ListItem`s (omits #9 Outdoor Shoot) | Partial list vs 9 homepage services |
| `components/ServiceDetailTemplate.tsx:15-42` (`×6` routes) | `Service` + inline `provider: ProfessionalService` | *(none)* | H1 + provider `"Nine to Nine Hub"` | Service canonical + provider `https://ninetoninehub.com/` | `Residence - 1072`, phone/email, `COMPANY_INFO.sameAs` (`?hl=en`, `?si=`) | Repeats standalone inline `ProfessionalService` without `@id: ".../#organization"` on all 6 service routes |
| `app/portfolio/page.tsx:41-51` | `CollectionPage` | *(none)* | Title string | `https://ninetoninehub.com/portfolio` | Inline `isPartOf: WebSite { url: "https://ninetoninehub.com" }` | Unlinked to `#website` `@id` |
| `app/career/page.tsx:31-41` | `WebPage` | *(none)* | `"Digital Marketing Careers Dubai & India \| Nine to Nine Hub"` | `https://ninetoninehub.com/career` | Inline `isPartOf: WebSite { url: "https://ninetoninehub.com" }` | Promotes `"Dubai & India"` in schema `name` & `description` |
| `app/career/[slug]/page.tsx:75-103` (`×12` routes) | `JobPosting` + `hiringOrganization: Organization` | *(none)* | Org `"Nine to Nine Hub"`, `sameAs: "https://ninetoninehub.com"` | *(none)* | `logo: ".../9-9logo.webp"`, `jobLocation` (`IN` for 9 roles, `AE` for 3) | Standalone `Organization` without `@id: ".../#organization"` |
| `app/blog/page.tsx:31-58` | `Blog` (`@graph`) | `https://ninetoninehub.com/blog#blog` | `"Nine to Nine Hub Digital Marketing Blog"` | `https://ninetoninehub.com/blog` | `publisher: Organization` (no `@id`), `logo: ".../9-9logo.webp"` | Standalone `Organization` publisher without `@id` |
| `app/blog/[slug]/page.tsx:69-90` (`×5` routes) | `BlogPosting` (`@graph`) | `https://ninetoninehub.com/blog/{slug}#article` | Post title / `publisher: Organization` | `https://ninetoninehub.com/blog/{slug}` | `publisher: Organization` (no `@id`), `logo: ".../9-9logo.webp"` | Standalone `Organization` publisher without `@id` |
| `components/Breadcrumbs.tsx:32-42` (`14` inner route types) | `BreadcrumbList` | *(none)* | Trail item names | Absolute `https://ninetoninehub.com/...` | `position` `1..N` | Consistent; zero `LocalBusiness` type used anywhere (`0` occurrences) |

---

## 5. Official Identity Discrepancy Table

| Field | Proposed Official Value | Existing Website Value | File & Location | Conflict? |
| --- | --- | --- | --- | --- |
| **Official Name** | `Nine To Nine Hub` | `Nine to Nine Hub` (`brandName`, UI, titles, schemas) & `NINE TO NINE HUB` (`name`, footer copyright) | `data/company.ts:2-3`, `app/layout.tsx`, `app/page.tsx`, all pages | **Yes** — `"to"` lowercase vs `"To"` capitalized; inconsistent casing with all-caps `NINE TO NINE HUB` |
| **Brand Identifier** | `Nine To Nine Hub UAE` | *(Not present anywhere)* | Nowhere (`0` matches codebase-wide) | **Yes** — Missing (`alternateName` and UAE brand identifier absent) |
| **Website URL** | `https://ninetoninehub.com/` | `https://ninetoninehub.com/` (`COMPANY_INFO.websiteUrl`, `app/layout.tsx`), `https://ninetoninehub.com` (no trailing slash in `app/page.tsx` `openGraph.url`, built canonical tag, and inner inline `WebSite`/`Organization` schemas) | `data/company.ts:7`, `app/page.tsx:30`, `app/about/page.tsx:52`, `app/blog/page.tsx:45`, `app/career/[slug]/page.tsx:90` | **Minor formatting / Live `www` conflict** — Built `/` canonical strips trailing `/`; live `https://www.ninetoninehub.com` returns `200 OK` pre-deploy |
| **Email** | `info@ninetoninehub.com` | `info@ninetoninehub.com` (all public pages/schemas; plus internal API fallback aliases) | `data/company.ts:6`, `Footer.tsx`, `ContactSection.tsx`, `data/home-faq.ts:24`, `public/llms.txt:25` | **No** (public matches everywhere) |
| **Phone** | `+971 50 128 2100` | `+971 50 128 2100` (`whatsappLink`: `https://wa.me/971501282100`) | `data/company.ts:12-14`, `Footer.tsx`, `ContactSection.tsx`, `WhatsAppButton.tsx`, `data/home-faq.ts:24`, `public/llms.txt:24` | **No** |
| **Address** | `Office No. B3-11, Best Benefit Center, Abu Baker Al Siddique St, Dubai, United Arab Emirates` | `Residence - 1072, Block-B, Best Benefit Business Center, Abu Baker Al Siddique St., Dubai, UAE.` (`streetAddress`: `Residence - 1072, Block-B, Best Benefit Business Center, Abu Baker Al Siddique St.`) | `data/company.ts:9-11`, `ContactSection.tsx:242-244`, `data/home-faq.ts:24`, `public/llms.txt:22`, all `PostalAddress` JSON-LD | **Yes** — Different suite (`Office No. B3-11` vs `Residence - 1072, Block-B`), building name (`Best Benefit Center` vs `Best Benefit Business Center`), period on `St.`, country wording (`United Arab Emirates` vs `UAE.`) |
| **Category** | `Digital Marketing & Technology Agency` | `"Digital Marketing Agency in Dubai"` / `"UAE digital growth agency"` / `ProfessionalService` schema | `app/page.tsx`, `Hero.tsx`, `data/company.ts:46-48`, schemas | **Yes** — Exact category string `"Digital Marketing & Technology Agency"` not used |
| **Instagram** | `https://www.instagram.com/9to9_hub/` | `https://www.instagram.com/9to9_hub/` in `app/page.tsx:102`; `https://www.instagram.com/9to9_hub/?hl=en` in `data/company.ts`, `Footer.tsx`, `public/llms.txt`, inner schemas | `data/company.ts:34,40`, `app/page.tsx:102`, `Footer.tsx:45`, `public/llms.txt:30` | **Yes** — `?hl=en` query param still in `data/company.ts` & inner pages |
| **LinkedIn** | `https://www.linkedin.com/company/135603915/` | `https://www.linkedin.com/company/ninetonine-hub/` everywhere | `data/company.ts:35,41`, `app/page.tsx:103`, `Footer.tsx:54`, `public/llms.txt:31` | **Yes** — Slug URL vs numeric company ID URL |
| **Facebook** | `https://www.facebook.com/profile.php?id=61591326836698` | `https://www.facebook.com/profile.php?id=61591326836698` | `data/company.ts:36,42`, `app/page.tsx:101`, `Footer.tsx:63`, `public/llms.txt:29` | **No** |
| **Google Business Profile URL** | *(Treated as Unknown)* | `data/trust.ts:32` has `"[TODO: Google reviews link]"`; `data/company.ts:15` has `https://maps.app.goo.gl/p4Ao3gL9KcJm4sEJA` | `data/trust.ts:32`, `data/company.ts:15`, `app/contact/page.tsx:70` | **Unknown / Needs verification** |
| **Logo URL** | *(Treated as Unknown)* | `https://ninetoninehub.com/images/websites/9-9logo.webp` referenced in `data/company.ts:8` (`319×400` WEBP; `9-9logo.png` also exists) | `data/company.ts:8`, `Navbar.tsx:95`, `Footer.tsx:28`, schemas | **Unknown / Pending official confirmation** |

---

## 6. Metadata, Technical SEO, Redirects & Asset Audit

### 6A. Homepage Metadata & Heading Audit (`app/page.tsx` & Built `.next/server/app/index.html`)
- **Title:** `Digital Marketing Agency in Dubai | Nine to Nine Hub` (`<title>`)
- **Meta Description:** `Digital marketing agency in Dubai offering SEO, social media, video production, web development & paid ads. Get a free proposal today.`
- **Canonical (`index.html`):** `<link rel="canonical" href="https://ninetoninehub.com"/>` *(Next.js normalized `/` from `alternates.canonical: "https://ninetoninehub.com/"`)*
- **Open Graph:** `og:title`, `og:description`, `og:site_name="Nine to Nine Hub"`, `og:type="website"`, `og:url="https://ninetoninehub.com"`, `og:image="https://ninetoninehub.com/images/og-home.jpg"` (`1200×630`). **Note:** `og:locale` is omitted in `app/page.tsx` (root `app/layout.tsx` sets `en_US`, but `app/page.tsx`'s `openGraph` object overrides `openGraph` without `locale`).
- **Twitter:** `twitter:card="summary_large_image"`, `twitter:title`, `twitter:description`, `twitter:image="https://ninetoninehub.com/images/og-home.jpg"`.
- **H1 & Primary Intro:** Exactly **1** `<h1>` (`Digital Marketing Agency in Dubai`); tagline `We Engineer Digital Growth` (`<div>`); intro `#hero-intro` present in SSR HTML.
- **Inner-Page Metadata Gaps Noted:** Only `/about`, `/portfolio`, `/career`, `/career/[slug]`, and `/contact` set `openGraph.locale: "en_US"`; `/digital-marketing-services-dubai`, `/seo`–`/logo-brand-design`, `/blog`, and `/blog/[slug]` omit `og:locale` and `og:image` (except `/blog/[slug]`).

### 6B. `robots.txt` & `sitemap.xml`
- **`app/robots.ts` (`/robots.txt`):** Returns `User-Agent: *`, `Allow: /`, `Disallow: /api/`, `Sitemap: https://ninetoninehub.com/sitemap.xml`. Googlebot, Bingbot, and standard crawlers are **not** blocked in code. *(No static `public/robots.txt` remains.)*
- **`app/sitemap.ts` (`/sitemap.xml`):** Generates **30** URLs (`/` + 12 static inner routes + 5 blog posts + 12 career posts — including the 9 India career URLs). All URLs use `https://ninetoninehub.com/...`.

### 6C. Redirects & HTTPS / `www` Handling
- **Code (`next.config.mjs`):** Has `www.ninetoninehub.com` → `https://ninetoninehub.com/:path*` (`statusCode: 301`) + `/services` → `/digital-marketing-services-dubai` (`statusCode: 301`). Both verified working locally under `next start`.
- **`public/_redirects`:** Contains `/services` → `/digital-marketing-services-dubai 301!` (no `www` rule; Next.js Node server reads `next.config.mjs`).
- **Live Domain Status (`curl -sIL` prior to deployment):**
  - `http://ninetoninehub.com` → `301` → `https://ninetoninehub.com/` → `200 OK` (1 hop)
  - `http://www.ninetoninehub.com` → `301` (Hostinger `hcdn`) → `https://www.ninetoninehub.com/` → `200 OK` (stays on `www`)
  - `https://www.ninetoninehub.com` → `200 OK` (0 redirects; un-deployed `next.config.mjs` change not yet live)

### 6D. Verified Logo & Image Assets (`public/`)
- Active logo rendered by `Navbar`, `Footer`, and schemas: `public/images/websites/9-9logo.webp` (`319×400` WEBP, `17,986` bytes; matching `9-9logo.png` `319×400` PNG, `79,336` bytes). Duplicate copies exist at `public/images/portfolio/9-9logo.webp`/`.png` and `public/images/websites/9.webp`/`.png`.
- Icons: `public/favicon.ico` (`2,798` bytes), `public/icon.png` (`64×64` PNG), `public/apple-icon.png` (`180×180` PNG).
- Hero & OG: `public/images/dubai-skyline-hero.webp` (`1344×756` WEBP, `67,022` bytes), `public/images/og-home.jpg` (`1200×630` JPEG, `51,241` bytes).
- Blog (`6` `.webp` files in `public/images/blog/`) and Portfolio (`public/images/portfolio/`).

---

## 7. New Identity Page Feasibility (`/about-nine-to-nine-hub-uae/`)

- **Route File:** `app/about-nine-to-nine-hub-uae/page.tsx` (in Next.js App Router, this serves `/about-nine-to-nine-hub-uae`; with `trailingSlash: false`, requests with `/` normalize or match cleanly without extra config).
- **Recommended Reusable Components (Keep Fast / No WebGL):**
  - Root shell: `app/layout.tsx`
  - Ambient hero background: `components/HeroWireframeBackground.tsx` (no Three.js/WebGL overhead)
  - Breadcrumbs + schema: `components/Breadcrumbs.tsx` (`Home / About Nine To Nine Hub UAE`)
  - Scroll reveal: `components/SectionReveal.tsx` (safe `opacity: 1` SSR)
  - Visual tokens: Match `ServiceDetailTemplate.tsx` & `app/page.tsx` (`#F8F1E7`, `#FCF9F5`, `#FFFFFF`, `#5B0F18`, `#24191A`, `font-display`, `font-sans`).
- **Existing Verified Public Clients & Partner Names Available to Reference (No Invented Claims):**
  - **12 Clients (`data/portfolio.ts`):** Beyond Numbers (Corporate / Tax), BlueMoon (Construction — `bluemoonsteelfab.ae`), Curry Xpress (Restaurants), Kanz Al Arab (Construction — `kanzalarab.ae`), Noor Altrhal (Travel — `nooraltrhal.com`), Taza Biryani (Restaurants), Taza Meat Shop (Food & Retail), Go Bus Tourism (Travel & Tourism), Vasanta Bhavan (Restaurants), DocView (Corporate Services), Tiger Yacht (Travel & Tourism), Yacht Slots (Travel & Tourism).
  - **Strategic Technology Partner (`components/PartnershipSection.tsx`):** Eyakkar Technologies (`eyakkar.com`).
  - **9 Verified Services (`data/services.ts`):** Social media management, SEO, Google Business Profile management, Video production and reels, Website development, Logo and brand design, Paid ads management, Lead generation, Outdoor shoot.
- **Recommended Homepage & Footer Link Locations:**
  - Homepage `Who We Are` section (`app/page.tsx:429-447`) and Footer `// NAVIGATION` column (`components/Footer.tsx:84-122`), plus `public/llms.txt` under `## Company`.
- **Schema & FAQ Pattern:**
  - Single `@graph` JSON-LD on the page linking `AboutPage` (`about: { "@id": "https://ninetoninehub.com/#organization" }`), `WebPage`, `FAQPage` (from a shared identity FAQ data array so visible & JSON-LD match 1:1), plus `Breadcrumbs` generating `BreadcrumbList` — **without** creating a duplicate un-`@id`'d `ProfessionalService`.
- **Sitemap Integration:** Add `{ url: "${baseUrl}/about-nine-to-nine-hub-uae", ... }` to `staticPages` in `app/sitemap.ts`.

---

## 8. Unknown Information & TODO Items Requiring Confirmation

1. **Google Business Profile (GBP) Official URL:** Confirm whether `https://maps.app.goo.gl/p4Ao3gL9KcJm4sEJA` (currently `COMPANY_INFO.mapUrl`) is the verified GBP profile URL and provide the direct Google Reviews URL for `data/trust.ts` (`[TODO: Google reviews link]`).
2. **Official Canonical Logo URL:** Confirm whether `https://ninetoninehub.com/images/websites/9-9logo.webp` (`319×400`) is the official primary entity logo or if another high-resolution logo asset should be designated.
3. **India Presence & Career Pages Decision:** Confirm how the `9` India career roles (`data/careers.ts`) and `"Dubai & India"` copy (`app/career/page.tsx`, `components/CareerSection.tsx`, `JobApplicationForm.tsx`, `app/career/[slug]/page.tsx`) should be handled for the UAE brand identity project (keep as offshore/production openings clearly secondary to Dubai HQ, switch default tab from `"India"` to `"UAE"`, remove India roles, or `noindex` India routes).
4. **Address Rollout Confirmation:** Confirm replacing `Residence - 1072, Block-B, Best Benefit Business Center, Abu Baker Al Siddique St., Dubai, UAE.` everywhere (including `data/company.ts`, `Footer.tsx`, `ContactSection.tsx`, `data/home-faq.ts`, `public/llms.txt`, and `PostalAddress` JSON-LD) with `Office No. B3-11, Best Benefit Center, Abu Baker Al Siddique St, Dubai, United Arab Emirates`, plus verify which geo coordinates (`25.275608286390266, 55.328580084656615` vs `25.2697, 55.3340`) match `Office No. B3-11`.
5. **Social Handle Confirmation:** Confirm replacing `https://www.linkedin.com/company/ninetonine-hub/` with `https://www.linkedin.com/company/135603915/` and keeping `https://youtube.com/@9to9hub` alongside Instagram, LinkedIn, and Facebook (and adding YouTube to `public/llms.txt` if desired).
6. **`Nine To Nine Hub` Casing Policy:** Confirm whether UI copy should standardize to `Nine To Nine Hub` (capital `To`) everywhere vs keeping `Nine to Nine Hub` in body prose and adding `Nine To Nine Hub` + `Nine To Nine Hub UAE` in `name` / `alternateName`.
7. **Deployment Approval Timing:** Previous AEO & GEO Tasks 1–10 are currently uncommitted in the working tree on branch `seo/uae-brand-identity`; decide whether to commit/deploy Tasks 1–10 first or include them alongside Steps 1–6.

---

## 9. Recommended Implementation Sequence (Steps 1–6)

1. **Step 1 — Central Brand & Entity Config (`data/company.ts` & `data/home-faq.ts` / `public/llms.txt`):** Update `brandName`/`name`, `alternateName` (`Nine To Nine Hub UAE`), category (`Digital Marketing & Technology Agency`), official `B3-11` address, clean `Instagram`/`LinkedIn`/`Facebook`/`YouTube` `sameAs` URLs, verified geo coords, and verified logo/GBP URLs once confirmed.
2. **Step 2 — Structured Data Entity Consolidation:** Update inner-page schemas (`/about`, `/contact`, `/digital-marketing-services-dubai`, `ServiceDetailTemplate`, `/blog`, `/blog/[slug]`, `/career/[slug]`) to reference `@id: "https://ninetoninehub.com/#organization"` and `#website` instead of emitting unlinked duplicate `ProfessionalService` / `Organization` entities, and enrich `#organization` on `/` with `alternateName` and `Organization`/`ProfessionalService` consistency.
3. **Step 3 — Visible Brand, Address, Footer & `llms.txt` Alignment:** Ensure `ContactSection.tsx`, `Footer.tsx`, FAQ answer #3, and `public/llms.txt` reflect the single verified UAE identity details identically.
4. **Step 4 — Careers / India Alignment (`app/career/**`, `CareerSection.tsx`, `data/careers.ts`):** Apply the confirmed India/UAE positioning decision (such as switching default tab to UAE and/or scoping India copy cleanly).
5. **Step 5 — Dedicated Identity Page (`/about-nine-to-nine-hub-uae/`):** Build `app/about-nine-to-nine-hub-uae/page.tsx` using `Breadcrumbs`, `HeroWireframeBackground`, `@graph` entity schema (`#organization`), verified clients/partner & 9 services, add internal links from homepage & footer, and register in `app/sitemap.ts` + `public/llms.txt`.
6. **Step 6 — Final Audit Verification & Build:** Validate all routes, schemas, metadata (`og:locale`, canonicals), `git diff --check`, `npm run build`, and desktop/mobile rendering before committing/deploying.
