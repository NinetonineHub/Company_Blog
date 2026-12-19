import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowDown, CheckCircle2, HelpCircle, Briefcase } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import HeroWireframeBackground from "@/components/HeroWireframeBackground";
import { COMPANY_INFO } from "@/data/company";
import { ServicePageContent } from "@/data/service-pages";

interface ServiceDetailTemplateProps {
  content: ServicePageContent;
}

export default function ServiceDetailTemplate({ content }: ServiceDetailTemplateProps) {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: content.h1,
    serviceType: content.serviceType,
    description: content.metaDescription,
    url: content.canonicalUrl,
    areaServed: {
      "@type": "City",
      name: "Dubai",
    },
    provider: {
      "@type": "ProfessionalService",
      name: COMPANY_INFO.brandName,
      url: COMPANY_INFO.websiteUrl,
      logo: COMPANY_INFO.logoUrl,
      image: COMPANY_INFO.logoUrl,
      telephone: COMPANY_INFO.phone,
      email: COMPANY_INFO.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: COMPANY_INFO.streetAddress,
        addressLocality: "Dubai",
        addressRegion: "Dubai",
        addressCountry: "AE",
      },
      openingHoursSpecification: COMPANY_INFO.businessHours.schemaSpec,
      sameAs: COMPANY_INFO.sameAs,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://ninetoninehub.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: "https://ninetoninehub.com/digital-marketing-services-dubai",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: content.breadcrumbName,
        item: content.canonicalUrl,
      },
    ],
  };

  return (
    <div className="pt-24 min-h-screen bg-[#F8F1E7] overflow-x-hidden w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* 1. SERVICE HERO SECTION (Lightweight SSR HTML + Wireframe Ambient Background) */}
      <section className="relative py-16 sm:py-24 lg:py-28 bg-[#FCF9F5] border-b border-[#5B0F18]/12 overflow-hidden">
        <HeroWireframeBackground />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          {/* Visible Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-[12px] sm:text-[13px] font-sans text-[#6F6261] flex-wrap">
              <li>
                <Link href="/" className="hover:text-[#5B0F18] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#5B0F18]/40">
                /
              </li>
              <li>
                <Link
                  href="/digital-marketing-services-dubai"
                  className="hover:text-[#5B0F18] transition-colors"
                >
                  Services
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#5B0F18]/40">
                /
              </li>
              <li>
                <span className="text-[#5B0F18] font-semibold" aria-current="page">
                  {content.breadcrumbName}
                </span>
              </li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-6 h-[2px] bg-[#5B0F18]" />
              <span className="text-[11px] sm:text-[12px] font-sans tracking-[0.22em] text-[#5B0F18] uppercase font-semibold">
                {content.eyebrow}
              </span>
            </div>

            <h1 className="text-[38px] sm:text-[54px] lg:text-[68px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.08] mb-6">
              {content.h1}
            </h1>

            <p className="text-[16px] sm:text-[18px] lg:text-[19px] text-[#6F6261] font-sans font-normal leading-relaxed mb-6">
              {content.heroSummary}
            </p>

            {content.heroNote && (
              <p className="text-[14px] sm:text-[15px] text-[#5B0F18] bg-[#F8F1E7] border border-[#5B0F18]/20 rounded-xl px-4 py-3 font-sans font-medium mb-8 max-w-2xl">
                {content.heroNote}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#5B0F18] hover:bg-[#430B12] text-[#F8F1E7] font-sans text-[12px] sm:text-[13px] lg:text-[14px] font-semibold tracking-wider shadow-wine transition-all transform hover:-translate-y-0.5"
              >
                <span>{content.primaryCtaLabel}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>

              <a
                href={content.secondaryCtaHref}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white border border-[#5B0F18]/30 text-[#5B0F18] hover:bg-[#5B0F18] hover:text-[#F8F1E7] font-sans text-[12px] sm:text-[13px] lg:text-[14px] font-semibold tracking-wider transition-all shadow-xs"
              >
                <span>{content.secondaryCtaLabel}</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITIES & DELIVERABLES */}
      <section
        id="service-capabilities"
        className="relative py-20 sm:py-24 bg-[#F8F1E7] border-b border-[#5B0F18]/12 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <SectionReveal className="mb-12 sm:mb-14 max-w-3xl">
            <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase font-medium block mb-3">
              {content.capabilitiesEyebrow}
            </span>
            <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.15] mb-4">
              {content.capabilitiesHeading}
            </h2>
            <p className="text-[15px] sm:text-[17px] text-[#6F6261] font-sans leading-relaxed">
              {content.capabilitiesIntro}
            </p>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {content.deliverables.map((item, idx) => (
              <SectionReveal key={item.number} delay={idx * 0.05}>
                <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#5B0F18]/15 hover:border-[#5B0F18]/35 shadow-[0_4px_20px_rgba(91,15,24,0.03)] hover:shadow-soft-card transition-all h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[12px] sm:text-[13px] font-sans font-semibold text-[#5B0F18] tracking-widest">
                        // {item.number}
                      </span>
                      <CheckCircle2 className="w-5 h-5 text-[#5B0F18]" />
                    </div>
                    <h3 className="text-[22px] sm:text-[26px] font-display font-semibold text-[#24191A] mb-3 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[14px] sm:text-[15px] text-[#6F6261] font-sans leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2.5 OPTIONAL SUBSECTION (e.g., Outdoor Shoots on /video-production) */}
      {content.extraSection && (
        <section
          id={content.extraSection.id}
          className="relative py-16 sm:py-20 bg-white border-b border-[#5B0F18]/12 scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <SectionReveal className="max-w-4xl">
              <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase font-medium block mb-3">
                {content.extraSection.eyebrow}
              </span>
              <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.15] mb-6">
                {content.extraSection.heading}
              </h2>
              <div className="space-y-4 text-[15px] sm:text-[17px] text-[#6F6261] font-sans leading-relaxed mb-8">
                {content.extraSection.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>
              {content.extraSection.ctaLabel && content.extraSection.ctaHref && (
                <Link
                  href={content.extraSection.ctaHref}
                  className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#5B0F18] hover:bg-[#430B12] text-[#F8F1E7] font-sans text-[12px] sm:text-[13px] font-semibold tracking-wider shadow-wine transition-all"
                >
                  <span>{content.extraSection.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              )}
            </SectionReveal>
          </div>
        </section>
      )}

      {/* 3. SERVICE WORKFLOW */}
      <section className="relative py-20 sm:py-24 bg-[#FCF9F5] border-b border-[#5B0F18]/12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <SectionReveal className="mb-12 sm:mb-14 max-w-3xl">
            <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase font-medium block mb-3">
              {content.processEyebrow}
            </span>
            <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.15] mb-4">
              {content.processHeading}
            </h2>
            <p className="text-[15px] sm:text-[17px] text-[#6F6261] font-sans leading-relaxed">
              {content.processIntro}
            </p>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.workflowSteps.map((step, idx) => (
              <SectionReveal key={step.step} delay={idx * 0.06}>
                <div className="p-6 rounded-2xl bg-white border border-[#5B0F18]/12 hover:border-[#5B0F18]/35 transition-all h-full">
                  <span className="text-[11px] font-sans font-semibold tracking-widest text-[#5B0F18] uppercase block mb-3">
                    STEP {step.step}
                  </span>
                  <h3 className="text-[20px] sm:text-[22px] font-display font-semibold text-[#24191A] mb-2.5 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-[14px] sm:text-[15px] text-[#6F6261] font-sans leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VERIFIED PORTFOLIO REFERENCES */}
      <section className="relative py-20 sm:py-24 bg-[#F8F1E7] border-b border-[#5B0F18]/12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <SectionReveal>
                <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase font-medium block mb-3">
                  {content.audienceEyebrow}
                </span>
                <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.15] mb-6">
                  {content.audienceHeading}
                </h2>
                <div className="space-y-4 text-[15px] sm:text-[16px] lg:text-[17px] text-[#6F6261] font-sans leading-relaxed mb-8">
                  {content.audienceParagraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 text-[#5B0F18] font-sans text-[13px] sm:text-[14px] font-semibold tracking-wide underline underline-offset-4 hover:text-[#430B12] transition-colors"
                >
                  <span>View full UAE client portfolio</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </SectionReveal>
            </div>

            <div className="lg:col-span-6 space-y-4">
              {content.clientReferences.map((client, cIdx) => (
                <SectionReveal key={client.name} delay={cIdx * 0.05}>
                  <div className="p-6 rounded-2xl bg-white border border-[#5B0F18]/15 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start sm:items-center gap-4">
                      {client.imageUrl && (
                        <div className="w-20 h-16 sm:w-24 sm:h-20 rounded-xl bg-[#FCF9F5] border border-[#5B0F18]/12 p-2.5 flex items-center justify-center shrink-0">
                          <img
                            src={client.imageUrl}
                            alt={client.imageAlt || `${client.name} logo - client of Nine to Nine Hub`}
                            width={96}
                            height={80}
                            loading="lazy"
                            decoding="async"
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                      )}
                      <div>
                        <div className="inline-flex items-center gap-2 text-[11px] font-sans uppercase tracking-wider text-[#5B0F18] font-medium mb-1">
                          <Briefcase className="w-3.5 h-3.5" />
                          <span>{client.industry}</span>
                        </div>
                        <h3 className="text-[20px] sm:text-[22px] font-display font-semibold text-[#24191A] mb-1">
                          {client.name}
                        </h3>
                        <p className="text-[13px] sm:text-[14px] text-[#6F6261] font-sans">
                          {client.scope}
                        </p>
                      </div>
                    </div>
                    {client.websiteUrl && (
                      <a
                        href={client.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FCF9F5] border border-[#5B0F18]/20 text-[#5B0F18] hover:bg-[#5B0F18] hover:text-[#F8F1E7] font-sans text-[12px] font-semibold transition-colors shrink-0 w-max"
                      >
                        <span>Visit Site</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICE-SPECIFIC FAQ SECTION */}
      <section className="relative py-20 sm:py-24 bg-[#FCF9F5] border-b border-[#5B0F18]/12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <SectionReveal className="mb-12 max-w-3xl">
            <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase font-medium block mb-3">
              {content.faqEyebrow}
            </span>
            <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.15]">
              {content.faqHeading}
            </h2>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {content.faqs.map((faq, fIdx) => (
              <SectionReveal key={fIdx} delay={fIdx * 0.04}>
                <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#5B0F18]/12 hover:border-[#5B0F18]/35 transition-all h-full">
                  <div className="flex items-start gap-3 mb-3">
                    <HelpCircle className="w-5 h-5 text-[#5B0F18] shrink-0 mt-1" />
                    <h3 className="text-[19px] sm:text-[21px] font-display font-semibold text-[#24191A] leading-snug">
                      {faq.question}
                    </h3>
                  </div>
                  <p className="text-[14px] sm:text-[15px] text-[#6F6261] font-sans leading-relaxed pl-8">
                    {faq.answer}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RELATED SERVICES & FINAL ENQUIRY CTA */}
      <section className="relative py-20 sm:py-24 bg-[#F8F1E7]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <SectionReveal className="mb-10">
            <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase font-medium block mb-3">
              // EXPLORE COMPLEMENTARY SERVICES
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-display font-semibold text-[#24191A] tracking-tight">
              Related Digital Marketing Services
            </h2>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {content.relatedServices.map((rel) => (
              <Link
                key={rel.href}
                href={rel.href}
                className="group p-6 rounded-2xl bg-white border border-[#5B0F18]/15 hover:border-[#5B0F18]/45 hover:shadow-soft-card transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-[20px] sm:text-[22px] font-display font-semibold text-[#24191A] group-hover:text-[#5B0F18] transition-colors mb-2">
                    {rel.title}
                  </h3>
                  <p className="text-[14px] text-[#6F6261] font-sans leading-relaxed mb-4">
                    {rel.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[12px] font-sans font-semibold text-[#5B0F18] uppercase tracking-wider">
                  <span>Explore {rel.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>

          <SectionReveal>
            <div className="rounded-3xl bg-white border border-[#5B0F18]/15 p-8 sm:p-12 text-center shadow-soft-card max-w-4xl mx-auto">
              <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase font-medium block mb-3">
                {content.finalCtaEyebrow}
              </span>
              <h2 className="text-[28px] sm:text-[38px] lg:text-[44px] font-display font-semibold text-[#24191A] mb-4 leading-tight">
                {content.finalCtaHeading}
              </h2>
              <p className="text-[15px] sm:text-[16px] lg:text-[17px] text-[#6F6261] font-sans max-w-2xl mx-auto mb-8 leading-relaxed">
                {content.finalCtaDescription}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 px-9 py-4 rounded-full bg-[#5B0F18] hover:bg-[#430B12] text-[#F8F1E7] font-sans text-[12px] sm:text-[13px] lg:text-[14px] font-semibold tracking-wider shadow-wine transition-all transform hover:-translate-y-0.5"
                >
                  <span>Get a Free Proposal</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
                <Link
                  href="/digital-marketing-services-dubai"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#FCF9F5] border border-[#5B0F18]/25 text-[#5B0F18] hover:bg-[#5B0F18] hover:text-[#F8F1E7] font-sans text-[12px] sm:text-[13px] lg:text-[14px] font-semibold tracking-wider transition-all"
                >
                  <span>View All Services</span>
                </Link>
              </div>

              <p className="text-[12px] sm:text-[13px] text-[#6F6261] font-sans">
                {COMPANY_INFO.address} ·{" "}
                <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#5B0F18] hover:underline">
                  {COMPANY_INFO.email}
                </a>{" "}
                · {COMPANY_INFO.businessHours.days}, {COMPANY_INFO.businessHours.hours}
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
