import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Facebook,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import HeroWireframeBackground from "@/components/HeroWireframeBackground";
import SectionReveal from "@/components/SectionReveal";
import { COMPANY_INFO } from "@/data/company";
import { SERVICES_DATA } from "@/data/services";
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  getOrganizationSchema,
  getWebsiteSchema,
} from "@/lib/schema";
import { slugify } from "@/lib/slugify";

const PAGE_URL = "https://ninetoninehub.com/about-nine-to-nine-hub-uae";
const PAGE_TITLE = "About Nine To Nine Hub UAE | Digital Marketing & Technology Agency";
const PAGE_DESCRIPTION =
  "Learn about Nine To Nine Hub UAE, a Dubai-based digital marketing and technology agency offering SEO, social media, advertising, web development, branding and video production.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ninetoninehub.com"),
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: COMPANY_INFO.brandIdentifier,
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "https://ninetoninehub.com/images/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "Nine To Nine Hub UAE, Digital Marketing & Technology Agency in Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["https://ninetoninehub.com/images/og-home.jpg"],
  },
};

const serviceDescById = Object.fromEntries(
  SERVICES_DATA.map((service) => [service.id, service.shortDescription])
);

const IDENTITY_SERVICES = [
  {
    name: "SEO",
    description: serviceDescById["seo-search-engine-optimization"],
    href: "/seo",
  },
  {
    name: "Social Media Marketing",
    description: serviceDescById["social-media-management"],
    href: "/social-media",
  },
  {
    name: "Paid Advertising",
    description: serviceDescById["ads-management"],
    href: "/paid-ads",
  },
  {
    name: "Web Development",
    description: serviceDescById["website-creation"],
    href: "/web-development",
  },
  {
    name: "Branding and Logo Design",
    description: serviceDescById["logo-visual-design"],
    href: "/logo-brand-design",
  },
  {
    name: "Video Production",
    description: serviceDescById["video-promotion"],
    href: "/video-production",
  },
  {
    name: "Outdoor Photography and Video Shoots",
    description: serviceDescById["outdoor-shoots"],
    href: "/video-production#outdoor-shoots",
  },
  {
    name: "Lead Generation",
    description: serviceDescById["lead-generation"],
    href: "/paid-ads",
  },
  {
    name: "Digital Marketing Strategy",
    description:
      "As a digital marketing agency in Dubai, we plan every service around your goals, your audience and your budget.",
    href: "/digital-marketing-services-dubai",
  },
] as const;

const IDENTITY_FAQS = [
  {
    question: "What is Nine To Nine Hub UAE?",
    answer:
      "Nine To Nine Hub UAE is a UAE-based digital marketing and technology agency headquartered in Dubai, United Arab Emirates.",
  },
  {
    question: "Where is Nine To Nine Hub UAE located?",
    answer:
      "Our office is located at Office No. B3-11, Best Benefit Center, Abu Baker Al Siddique St, Dubai, United Arab Emirates.",
  },
  {
    question: "What services does Nine To Nine Hub UAE offer?",
    answer:
      "We offer SEO, social media marketing, paid advertising, web development, branding, video production, outdoor shoots, lead generation and digital marketing strategy.",
  },
  {
    question: "How can I contact Nine To Nine Hub UAE?",
    answer:
      "You can contact us at info@ninetoninehub.com or +971 50 128 2100.",
  },
  {
    question: "Does Nine To Nine Hub UAE recruit in India?",
    answer:
      "Yes. Recruitment opportunities are available in both Dubai and India. The company's business headquarters are in Dubai, UAE.",
  },
  {
    question: "What is the official website of Nine To Nine Hub UAE?",
    answer: "Our official website is https://ninetoninehub.com/.",
  },
  {
    question:
      "Is Nine To Nine Hub UAE the same as other businesses called 9to9 or Nine to Nine?",
    answer:
      "No. Nine To Nine Hub UAE is a UAE-based digital marketing and technology agency. Our only official website is ninetoninehub.com. We are not affiliated with other businesses or websites that use similar names.",
  },
] as const;

const identityGraphJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    getOrganizationSchema(),
    getWebsiteSchema(),
    {
      "@type": "AboutPage",
      "@id": "https://ninetoninehub.com/about-nine-to-nine-hub-uae#aboutpage",
      url: PAGE_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      isPartOf: {
        "@id": WEBSITE_ID,
      },
      about: {
        "@id": ORGANIZATION_ID,
      },
      publisher: {
        "@id": ORGANIZATION_ID,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: IDENTITY_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

const BUSINESS_IDENTITY_ROWS = [
  { label: "Official Name", value: COMPANY_INFO.brandName },
  { label: "Brand Identifier", value: COMPANY_INFO.brandIdentifier },
  { label: "Business Category", value: COMPANY_INFO.category },
  { label: "Country", value: "United Arab Emirates" },
  { label: "City", value: "Dubai" },
] as const;

export default function AboutNineToNineHubUaePage() {
  return (
    <div className="pt-24 min-h-screen bg-[#F8F1E7] overflow-x-hidden w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(identityGraphJsonLd) }}
      />

      {/* HERO SECTION */}
      <section className="relative py-16 sm:py-24 bg-[#FCF9F5] border-b border-[#5B0F18]/12 overflow-hidden">
        <HeroWireframeBackground />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              {
                name: "About Nine To Nine Hub UAE",
                href: "/about-nine-to-nine-hub-uae",
              },
            ]}
            className="mb-8"
          />

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-6 h-[2px] bg-[#5B0F18]" />
              <span className="text-[11px] sm:text-[12px] font-sans tracking-[0.22em] text-[#5B0F18] uppercase font-semibold">
                // OFFICIAL UAE ENTITY PROFILE
              </span>
            </div>

            <h1 className="text-[38px] sm:text-[54px] lg:text-[68px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.08] mb-6">
              About Nine To Nine Hub UAE
            </h1>

            <p className="text-[16px] sm:text-[18px] lg:text-[19px] text-[#6F6261] font-sans font-normal leading-relaxed max-w-2xl">
              {COMPANY_INFO.brandIdentifier} is the brand identifier of{" "}
              <span className="text-[#24191A] font-medium">
                {COMPANY_INFO.brandName}
              </span>
              , a UAE-based {COMPANY_INFO.category} in Dubai, United Arab Emirates.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 1 — WHO WE ARE & SECTION 2 — OUR BUSINESS IDENTITY */}
      <section className="relative py-16 sm:py-24 bg-[#F8F1E7] border-b border-[#5B0F18]/12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Section 1 — Who We Are */}
          <div className="lg:col-span-7">
            <SectionReveal>
              <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase font-medium block mb-3">
                // AGENCY PROFILE
              </span>
              <h2
                id="who-we-are"
                className="text-[30px] sm:text-[38px] lg:text-[44px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.15] mb-6"
              >
                Who We Are
              </h2>
              <div className="space-y-5 text-[15px] sm:text-[17px] text-[#24191A] font-sans leading-relaxed font-normal">
                <p>
                  Nine To Nine Hub UAE is a digital marketing and technology agency
                  based in Dubai, United Arab Emirates. We help businesses build
                  their digital presence through marketing, creative and technology
                  solutions.
                </p>
                <p className="text-[#6F6261]">
                  Our approach brings strategy, creativity and technology together to
                  support businesses with their digital marketing and online growth
                  requirements.
                </p>
              </div>
            </SectionReveal>
          </div>

          {/* Section 2 — Our Business Identity */}
          <div className="lg:col-span-5">
            <SectionReveal delay={0.1}>
              <div className="p-7 sm:p-8 rounded-3xl bg-white border border-[#5B0F18]/15 shadow-soft-card">
                <span className="text-[10px] sm:text-[11px] font-sans tracking-widest text-[#5B0F18] uppercase font-medium block mb-2">
                  // VERIFIED DETAILS
                </span>
                <h2
                  id="our-business-identity"
                  className="text-[24px] sm:text-[28px] font-display font-semibold text-[#24191A] mb-6 leading-snug"
                >
                  Our Business Identity
                </h2>
                <dl className="divide-y divide-[#5B0F18]/10 text-[14px] sm:text-[15px] font-sans">
                  {BUSINESS_IDENTITY_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                    >
                      <dt className="text-[#6F6261] font-medium">{row.label}</dt>
                      <dd className="text-[#24191A] font-semibold sm:text-right">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                  <div className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <dt className="text-[#6F6261] font-medium">Official Website</dt>
                    <dd className="sm:text-right">
                      <a
                        href={COMPANY_INFO.websiteUrl}
                        className="text-[#5B0F18] font-semibold underline underline-offset-4 hover:text-[#430B12]"
                      >
                        https://ninetoninehub.com/
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* SECTION 3 — OUR SERVICES */}
      <section className="relative py-16 sm:py-24 bg-[#FCF9F5] border-b border-[#5B0F18]/12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <SectionReveal className="mb-12 max-w-3xl">
            <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase font-medium block mb-3">
              // CAPABILITIES
            </span>
            <h2
              id="our-services"
              className="text-[30px] sm:text-[38px] lg:text-[44px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.15] mb-4"
            >
              Our Services
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#6F6261] font-sans leading-relaxed">
              Explore the core digital marketing and technology services delivered by{" "}
              {COMPANY_INFO.brandIdentifier}.
            </p>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {IDENTITY_SERVICES.map((service) => (
              <div
                key={service.name}
                className="p-6 rounded-2xl bg-white border border-[#5B0F18]/15 hover:border-[#5B0F18]/40 shadow-soft-card flex flex-col justify-between transition-all"
              >
                <div>
                  <h3
                    id={slugify(service.name)}
                    className="text-[20px] sm:text-[22px] font-display font-semibold text-[#24191A] mb-2.5 leading-snug"
                  >
                    {service.name}
                  </h3>
                  <p className="text-[14px] sm:text-[15px] text-[#6F6261] font-sans leading-relaxed mb-5">
                    {service.description}
                  </p>
                </div>
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-1.5 text-[13px] font-sans font-semibold text-[#5B0F18] hover:underline underline-offset-4"
                >
                  <span>Explore {service.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — LOCATION & CONTACT, SECTION 5 — SOCIALS, SECTION 6 — RECRUITMENT */}
      <section className="relative py-16 sm:py-24 bg-[#F8F1E7] border-b border-[#5B0F18]/12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Section 4 — Our Location and Contact */}
          <div className="p-7 sm:p-8 rounded-3xl bg-white border border-[#5B0F18]/15 shadow-soft-card flex flex-col justify-between">
            <div>
              <span className="text-[10px] sm:text-[11px] font-sans tracking-widest text-[#5B0F18] uppercase font-medium block mb-2">
                // DUBAI HEADQUARTERS
              </span>
              <h2
                id="location-and-contact"
                className="text-[24px] sm:text-[28px] font-display font-semibold text-[#24191A] mb-5 leading-snug"
              >
                Our Location and Contact
              </h2>
              <p className="text-[15px] font-sans font-semibold text-[#5B0F18] mb-3">
                {COMPANY_INFO.brandIdentifier}
              </p>
              <div className="space-y-4 text-[14px] sm:text-[15px] font-sans text-[#24191A]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#5B0F18] shrink-0 mt-1" aria-hidden="true" />
                  <address className="not-italic leading-relaxed">
                    {COMPANY_INFO.address}
                  </address>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#5B0F18] shrink-0" aria-hidden="true" />
                  <a
                    href={`tel:${COMPANY_INFO.whatsapp}`}
                    className="hover:text-[#5B0F18] hover:underline font-medium"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#5B0F18] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="hover:text-[#5B0F18] hover:underline font-medium"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="w-4 h-4 text-[#5B0F18] shrink-0" aria-hidden="true" />
                  <a
                    href={COMPANY_INFO.websiteUrl}
                    className="text-[#5B0F18] hover:underline font-semibold"
                  >
                    https://ninetoninehub.com/
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Section 5 — Official Social Profiles */}
          <div className="p-7 sm:p-8 rounded-3xl bg-white border border-[#5B0F18]/15 shadow-soft-card flex flex-col justify-between">
            <div>
              <span className="text-[10px] sm:text-[11px] font-sans tracking-widest text-[#5B0F18] uppercase font-medium block mb-2">
                // VERIFIED CHANNELS
              </span>
              <h2
                id="official-social-profiles"
                className="text-[24px] sm:text-[28px] font-display font-semibold text-[#24191A] mb-5 leading-snug"
              >
                Official Social Profiles
              </h2>
              <p className="text-[14px] text-[#6F6261] font-sans leading-relaxed mb-6">
                Connect with {COMPANY_INFO.brandIdentifier} on our official social media
                channels.
              </p>
              <ul className="space-y-3.5 text-[14px] font-sans">
                <li>
                  <a
                    href={COMPANY_INFO.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FCF9F5] border border-[#5B0F18]/15 hover:border-[#5B0F18] text-[#24191A] hover:text-[#5B0F18] transition-colors"
                  >
                    <span className="inline-flex items-center gap-3 font-medium">
                      <span className="w-8 h-8 rounded-full bg-[#5B0F18] text-[#F8F1E7] flex items-center justify-center">
                        <Instagram className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span>Instagram</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#5B0F18]" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY_INFO.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FCF9F5] border border-[#5B0F18]/15 hover:border-[#5B0F18] text-[#24191A] hover:text-[#5B0F18] transition-colors"
                  >
                    <span className="inline-flex items-center gap-3 font-medium">
                      <span className="w-8 h-8 rounded-full bg-[#5B0F18] text-[#F8F1E7] flex items-center justify-center">
                        <Linkedin className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#5B0F18]" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY_INFO.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FCF9F5] border border-[#5B0F18]/15 hover:border-[#5B0F18] text-[#24191A] hover:text-[#5B0F18] transition-colors"
                  >
                    <span className="inline-flex items-center gap-3 font-medium">
                      <span className="w-8 h-8 rounded-full bg-[#5B0F18] text-[#F8F1E7] flex items-center justify-center">
                        <Facebook className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span>Facebook</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#5B0F18]" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Section 6 — Recruitment Locations */}
          <div className="p-7 sm:p-8 rounded-3xl bg-white border border-[#5B0F18]/15 shadow-soft-card flex flex-col justify-between">
            <div>
              <span className="text-[10px] sm:text-[11px] font-sans tracking-widest text-[#5B0F18] uppercase font-medium block mb-2">
                // HIRING LOCATIONS
              </span>
              <h2
                id="career-opportunities"
                className="text-[24px] sm:text-[28px] font-display font-semibold text-[#24191A] mb-5 leading-snug"
              >
                Career Opportunities
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#6F6261] font-sans leading-relaxed mb-6">
                Nine To Nine Hub UAE is headquartered in Dubai, United Arab Emirates,
                with recruitment opportunities available in both Dubai and India.
              </p>
            </div>
            <Link
              href="/career"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#5B0F18] hover:bg-[#430B12] text-[#F8F1E7] font-sans text-[13px] font-semibold tracking-wider transition-all shadow-wine"
            >
              <span>Explore Careers</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7 — FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" className="relative py-16 sm:py-24 bg-[#FCF9F5]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="mb-12 max-w-3xl">
            <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase font-medium block mb-3">
              // BRAND &amp; ENTITY CLARITY
            </span>
            <h2
              id="frequently-asked-questions"
              className="text-[30px] sm:text-[38px] lg:text-[44px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.15]"
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {IDENTITY_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="p-6 sm:p-7 rounded-2xl bg-white border border-[#5B0F18]/12 hover:border-[#5B0F18]/35 transition-all shadow-soft-card"
              >
                <h3
                  id={slugify(faq.question)}
                  className="text-[19px] sm:text-[21px] font-display font-semibold text-[#24191A] mb-3 leading-snug"
                >
                  {faq.question}
                </h3>
                <p className="text-[14px] sm:text-[15px] text-[#6F6261] font-sans leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
