import React from "react";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import PartnershipSection from "@/components/PartnershipSection";
import SectionReveal from "@/components/SectionReveal";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Dubai | Nine to Nine Hub",
  description:
    "Digital marketing agency in Dubai offering SEO, social media, video production, web development & paid ads. Get a free proposal today.",
  alternates: {
    canonical: "https://ninetoninehub.com/",
  },
  openGraph: {
    title: "Digital Marketing Agency in Dubai | Nine to Nine Hub",
    description:
      "Digital marketing agency in Dubai offering SEO, social media, video production, web development & paid ads. Get a free proposal today.",
    url: "https://ninetoninehub.com/",
    siteName: "Nine to Nine Hub",
    type: "website",
  },
};

const professionalServiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Nine to Nine Hub",
  url: "https://ninetoninehub.com/",
  logo: "https://ninetoninehub.com/icon.png",
  image: "https://ninetoninehub.com/icon.png",
  description:
    "Digital marketing agency in Dubai offering SEO, social media, video production, web development & paid ads. Get a free proposal today.",
  telephone: "+971 50 128 2100",
  email: "info@ninetoninehub.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Residence - 1072, Block-B, Best Benefit Business Center, Abu Baker Al Siddique St.",
    addressLocality: "Dubai",
    addressRegion: "Dubai",
    addressCountry: "AE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "25.2697",
    longitude: "55.3340",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:00",
  },
  sameAs: [
    "https://www.instagram.com/9to9_hub/?hl=en",
    "https://www.linkedin.com/company/ninetonine-hub/",
    "https://www.facebook.com/profile.php?id=61591326836698",
    "https://youtube.com/@9to9hub?si=Rkyl7-PedmmjZJrT",
  ],
  priceRange: "$$",
};

const TOP_ROW_LOGOS = [
  { id: "gobus", name: "Go Bus Tourism", logo: "/images/portfolio/logo (1).webp", animClass: "animate-float-1", offset: "lg:-translate-y-2" },
  { id: "noor", name: "Noor Altrhal", logo: "/images/portfolio/logo (3).webp", animClass: "animate-float-3", offset: "lg:translate-y-1" },
  { id: "tazameat", name: "Taza Meat Shop", logo: "/images/portfolio/logo (2).webp", animClass: "animate-float-2", offset: "lg:-translate-y-2" },
  { id: "tiger", name: "Tiger Yacht", logo: "/images/portfolio/tiger.webp", animClass: "animate-float-1", offset: "lg:translate-y-1" },
];

const MIDDLE_LEFT_LOGOS = [
  { id: "tazabiryani", name: "Taza Biryani", logo: "/images/portfolio/logo (4).webp", animClass: "animate-float-2", offset: "lg:translate-y-2" },
  { id: "doc", name: "DocView", logo: "/images/portfolio/doc.webp", animClass: "animate-float-3", offset: "lg:-translate-y-1" },
];

const MIDDLE_RIGHT_LOGOS = [
  { id: "curryxpress", name: "Curry Xpress", logo: "/images/portfolio/logo (5).webp", animClass: "animate-float-1", offset: "lg:-translate-y-2" },
  { id: "vasan", name: "Vasanta Bhavan", logo: "/images/portfolio/vasan.webp", animClass: "animate-float-2", offset: "lg:translate-y-1" },
];

const BOTTOM_ROW_LOGOS = [
  { id: "bluemoon", name: "BlueMoon", logo: "/images/portfolio/blue.webp", animClass: "animate-float-3", offset: "lg:translate-y-1" },
  { id: "kanz", name: "Kanz Al Arab", logo: "/images/portfolio/logo (8).webp", animClass: "animate-float-2", offset: "lg:-translate-y-2" },
  { id: "beyond", name: "Beyond Numbers", logo: "/images/portfolio/logo (7).webp", animClass: "animate-float-1", offset: "lg:translate-y-1" },
  { id: "yachtslots", name: "Yacht Slots", logo: "/images/portfolio/slots.webp", animClass: "animate-float-2", offset: "lg:-translate-y-2" },
];

const ALL_CLIENT_LOGOS = [
  ...TOP_ROW_LOGOS,
  ...MIDDLE_LEFT_LOGOS,
  ...MIDDLE_RIGHT_LOGOS,
  ...BOTTOM_ROW_LOGOS,
];

const WHY_US_ITEMS = [
  {
    id: "one-team",
    number: "01",
    title: "One Team for Every Channel",
    description:
      "SEO, social media, video, website development and paid ads are planned together instead of by separate suppliers.",
  },
  {
    id: "dubai-market",
    number: "02",
    title: "Built for the Dubai Market",
    description:
      "We plan campaigns around the audiences you want to reach in Dubai and the wider UAE.",
  },
  {
    id: "clear-reporting",
    number: "03",
    title: "Clear Reporting",
    description:
      "You see what we did, what changed and what we plan to do next, explained in plain language.",
  },
  {
    id: "honest-goals",
    number: "04",
    title: "Honest Goals",
    description:
      "We do not promise overnight rankings. We set realistic targets, measure progress and show you the results.",
  },
  {
    id: "free-proposal",
    number: "05",
    title: "A Free Proposal",
    description:
      "It costs nothing to find out how we would approach your project.",
  },
];

const HOW_WE_WORK_STEPS = [
  {
    id: "discovery",
    number: "01",
    title: "Discovery",
    description:
      "We learn about your business, your customers and your goals, and review your current website and marketing.",
  },
  {
    id: "strategy",
    number: "02",
    title: "Strategy",
    description:
      "We recommend the channels and priorities that fit your goals and your budget.",
  },
  {
    id: "delivery",
    number: "03",
    title: "Delivery",
    description:
      "We build, create and launch, and keep you updated at every step.",
  },
  {
    id: "reporting-and-improvement",
    number: "04",
    title: "Reporting and Improvement",
    description:
      "We track results, share them with you and refine the plan.",
  },
];

const HOMEPAGE_FAQS = [
  {
    id: "what-does-nine-to-nine-hub-do",
    question: "What does Nine to Nine Hub do?",
    answer:
      "Nine to Nine Hub is a digital marketing agency in Dubai. We provide SEO, social media marketing, video production, web development and paid ads.",
  },
  {
    id: "where-is-nine-to-nine-hub-located",
    question: "Where is Nine to Nine Hub located?",
    answer:
      "Our office is at Residence - 1072, Block-B, Best Benefit Business Center, Abu Baker Al Siddique St., Dubai, UAE. You can call us on +971 50 128 2100 or email info@ninetoninehub.com.",
  },
  {
    id: "how-do-i-get-a-quote",
    question: "How do I get a quote?",
    answer:
      "Contact us for a free proposal. We review your business, your goals and your current website, then recommend the services and the plan that fit.",
  },
  {
    id: "can-i-combine-several-services",
    question: "Can I combine several services?",
    answer:
      "Yes. Many projects work best when SEO, social media, video, website development and ads are planned together. Our team handles all five, so everything stays consistent.",
  },
  {
    id: "can-you-improve-existing-website-rankings",
    question: "Can you improve my existing website's Google rankings?",
    answer:
      "Yes. We start with a technical review of your website, fix the issues that hold it back and then build content around the searches your customers make.",
  },
  {
    id: "do-you-guarantee-results",
    question: "Do you guarantee results?",
    answer:
      "No. Nobody can guarantee rankings, leads or sales. We set clear goals, measure progress and report results in plain language.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ProfessionalService Structured Data (JSON-LD) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceJsonLd) }}
      />

      {/* 1. Interactive 3D Canvas Hero Section */}
      <Hero />

      {/* 1.5 TRUSTED BY BUSINESSES ACROSS THE UAE — CINEMATIC FLOATING LOGO SHOWCASE */}
      <section className="relative py-20 sm:py-28 bg-[#F8F1E7] border-b border-[#5B0F18]/12 overflow-hidden select-none">
        {/* Subtle Ambient Wine Depth Glow */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#5B0F18]/5 rounded-full blur-[150px] pointer-events-none" />

        {/* Section Heading */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 text-center mb-12 sm:mb-16 relative z-10">
          <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase font-medium block mb-3">
            // SELECTED CLIENTS
          </span>
          <h2 className="text-[34px] sm:text-[42px] lg:text-[52px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.15]">
            TRUSTED BY BUSINESSES ACROSS THE UAE
          </h2>
        </div>

        {/* Desktop Orbital Floating Layout (lg+) — Balanced Symmetrical Matrix */}
        <div className="hidden lg:block max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          {/* Top Row (4 Logos: Go Bus Tourism, Noor Altrhal, Taza Meat Shop, Tiger Yacht) */}
          <div className="flex items-center justify-center gap-8 xl:gap-12 mb-10">
            {TOP_ROW_LOGOS.map((client) => (
              <div key={client.id} className={`${client.animClass} ${client.offset}`}>
                <div className="group relative p-1 sm:p-1.5 rounded-[20px] border border-[#5B0F18]/35 hover:border-[#5B0F18] bg-transparent hover:shadow-[0_0_0_1px_rgba(91,15,24,0.25),0_0_25px_rgba(91,15,24,0.28),0_0_50px_rgba(91,15,24,0.12)] hover:scale-[1.05] transition-all duration-400 ease-out flex items-center justify-center cursor-pointer">
                  <img
                    src={client.logo}
                    alt={`${client.name} logo - client of Nine to Nine Hub.`}
                    width={200}
                    height={80}
                    decoding="async"
                    className="h-16 sm:h-20 lg:h-24 w-auto max-w-[160px] sm:max-w-[200px] lg:max-w-[240px] object-contain rounded-[18px]"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Middle Row (2 Logos Left — CENTER FOCAL CARD — 2 Logos Right) */}
          <div className="flex items-center justify-center gap-8 xl:gap-12 mb-10">
            {/* Middle Left: Taza Biryani & DocView */}
            <div className="flex items-center gap-8 xl:gap-12">
              {MIDDLE_LEFT_LOGOS.map((client) => (
                <div key={client.id} className={`${client.animClass} ${client.offset}`}>
                  <div className="group relative p-1 sm:p-1.5 rounded-[20px] border border-[#5B0F18]/35 hover:border-[#5B0F18] bg-transparent hover:shadow-[0_0_0_1px_rgba(91,15,24,0.25),0_0_25px_rgba(91,15,24,0.28),0_0_50px_rgba(91,15,24,0.12)] hover:scale-[1.05] transition-all duration-400 ease-out flex items-center justify-center cursor-pointer">
                    <img
                      src={client.logo}
                      alt={`${client.name} logo - client of Nine to Nine Hub.`}
                      width={200}
                      height={80}
                      decoding="async"
                      className="h-16 sm:h-20 lg:h-24 w-auto max-w-[160px] sm:max-w-[200px] lg:max-w-[240px] object-contain rounded-[18px]"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Center Statement Focal Card */}
            <div className="relative px-10 xl:px-14 py-8 rounded-3xl bg-white/80 backdrop-blur-md border border-[#5B0F18]/20 shadow-soft-card text-center min-w-[280px] xl:min-w-[320px] transform hover:scale-[1.02] transition-transform duration-300">
              <div className="w-10 h-1 bg-[#5B0F18] mx-auto mb-3 rounded-full" />
              <p role="text" className="text-[24px] sm:text-[28px] lg:text-[32px] font-display font-semibold text-[#24191A] tracking-tight leading-tight">
                REAL BRANDS. <br />
                <span className="text-[#5B0F18]">REAL GROWTH.</span>
              </p>
              <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans text-[#6F6261] uppercase tracking-widest block mt-2 font-medium">
                // UAE PORTFOLIO IMPACT
              </span>
            </div>

            {/* Middle Right: Curry Xpress & Vasanta Bhavan */}
            <div className="flex items-center gap-8 xl:gap-12">
              {MIDDLE_RIGHT_LOGOS.map((client) => (
                <div key={client.id} className={`${client.animClass} ${client.offset}`}>
                  <div className="group relative p-1 sm:p-1.5 rounded-[20px] border border-[#5B0F18]/35 hover:border-[#5B0F18] bg-transparent hover:shadow-[0_0_0_1px_rgba(91,15,24,0.25),0_0_25px_rgba(91,15,24,0.28),0_0_50px_rgba(91,15,24,0.12)] hover:scale-[1.05] transition-all duration-400 ease-out flex items-center justify-center cursor-pointer">
                    <img
                      src={client.logo}
                      alt={`${client.name} logo - client of Nine to Nine Hub.`}
                      width={200}
                      height={80}
                      decoding="async"
                      className="h-16 sm:h-20 lg:h-24 w-auto max-w-[160px] sm:max-w-[200px] lg:max-w-[240px] object-contain rounded-[18px]"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Row (4 Logos: BlueMoon, Kanz Al Arab, Beyond Numbers, Yacht Slots) */}
          <div className="flex items-center justify-center gap-8 xl:gap-12">
            {BOTTOM_ROW_LOGOS.map((client) => (
              <div key={client.id} className={`${client.animClass} ${client.offset}`}>
                <div className="group relative p-1 sm:p-1.5 rounded-[20px] border border-[#5B0F18]/35 hover:border-[#5B0F18] bg-transparent hover:shadow-[0_0_0_1px_rgba(91,15,24,0.25),0_0_25px_rgba(91,15,24,0.28),0_0_50px_rgba(91,15,24,0.12)] hover:scale-[1.05] transition-all duration-400 ease-out flex items-center justify-center cursor-pointer">
                  <img
                    src={client.logo}
                    alt={`${client.name} logo - client of Nine to Nine Hub.`}
                    width={200}
                    height={80}
                    decoding="async"
                    className="h-16 sm:h-20 lg:h-24 w-auto max-w-[160px] sm:max-w-[200px] lg:max-w-[240px] object-contain rounded-[18px]"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet Composition (< lg) — Clean Symmetric Flex Grid */}
        <div className="lg:hidden max-w-5xl mx-auto px-6 sm:px-8 relative z-10 space-y-10">
          {/* Mobile Center Statement */}
          <div className="relative px-8 py-6 rounded-3xl bg-white/80 backdrop-blur-md border border-[#5B0F18]/20 shadow-soft-card text-center max-w-sm mx-auto">
            <div className="w-8 h-1 bg-[#5B0F18] mx-auto mb-2 rounded-full" />
            <p role="text" className="text-[24px] sm:text-[28px] font-display font-semibold text-[#24191A] tracking-tight leading-tight">
              REAL BRANDS. <br />
              <span className="text-[#5B0F18]">REAL GROWTH.</span>
            </p>
            <span className="text-[10px] sm:text-[11px] font-sans text-[#6F6261] uppercase tracking-widest block mt-2 font-medium">
              // UAE PORTFOLIO IMPACT
            </span>
          </div>

          {/* Mobile Grid of all 12 logos */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 max-w-2xl mx-auto">
            {ALL_CLIENT_LOGOS.map((client) => (
              <div key={`m-${client.id}`} className={`${client.animClass} w-[calc(50%-8px)] sm:w-[calc(25%-18px)] flex justify-center`}>
                <div className="group relative p-1 rounded-[20px] border border-[#5B0F18]/35 hover:border-[#5B0F18] bg-transparent hover:shadow-[0_0_0_1px_rgba(91,15,24,0.25),0_0_25px_rgba(91,15,24,0.28),0_0_50px_rgba(91,15,24,0.12)] hover:scale-[1.05] transition-all duration-400 ease-out flex items-center justify-center w-full h-24 sm:h-28">
                  <img
                    src={client.logo}
                    alt={`${client.name} logo - client of Nine to Nine Hub.`}
                    width={200}
                    height={80}
                    decoding="async"
                    className="h-14 sm:h-18 w-auto max-w-full object-contain rounded-[16px]"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SECTION: WHO WE ARE (Open Composition - Soft Background) */}
      <section className="relative py-28 bg-[#FCF9F5] border-b border-[#5B0F18]/12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          <SectionReveal className="max-w-4xl mb-16">
            <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase block mb-3 font-medium">
              // WHO WE ARE
            </span>
            <h2 className="text-[38px] sm:text-[54px] lg:text-[68px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.12] mb-8">
              About Nine to Nine Hub: <br />
              <span className="text-[#5B0F18]">
                We Build the Future of Digital Growth
              </span>
            </h2>
            <p className="text-[16px] sm:text-[18px] lg:text-[19px] text-[#24191A] font-normal leading-relaxed font-sans mb-6">
              Nine to Nine Hub is a digital marketing agency in Dubai. We combine data-driven marketing, video production, SEO and web development to help brands grow across the UAE and GCC, with measurable results and a higher return on investment.
            </p>
            <p className="text-[15px] sm:text-[16px] lg:text-[17px] text-[#6F6261] leading-relaxed font-sans font-normal">
              Operating from Dubai, UAE, Nine to Nine Hub merges data-driven marketing with video production. We combine search optimization and modern web technology to build scalable digital growth engines.
            </p>
          </SectionReveal>

          {/* Open Composition Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-[#5B0F18]/12">
            <SectionReveal delay={0.1}>
              <div className="space-y-2">
                <span className="text-[32px] sm:text-[36px] lg:text-[40px] font-display font-medium text-[#24191A]">UAE</span>
                <p className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans text-[#6F6261] uppercase font-medium">Operational Headquarters</p>
                <p className="text-[13px] sm:text-[14px] lg:text-[15px] text-[#6F6261] leading-relaxed pt-1 font-sans font-normal">
                  Headquartered in Dubai, serving the UAE and GCC.
                </p>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.2}>
              <div className="space-y-2">
                <span className="text-[32px] sm:text-[36px] lg:text-[40px] font-display font-medium text-[#5B0F18]">360°</span>
                <p className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans text-[#6F6261] uppercase font-medium">Full-Funnel Agency Ecosystem</p>
                <p className="text-[13px] sm:text-[14px] lg:text-[15px] text-[#6F6261] leading-relaxed pt-1 font-sans font-normal">
                  Full-funnel digital marketing, from creative to conversion.
                </p>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.3}>
              <div className="space-y-2">
                <span className="text-[32px] sm:text-[36px] lg:text-[40px] font-display font-medium text-[#24191A]">8</span>
                <p className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans text-[#6F6261] uppercase font-medium">Core Service Offerings</p>
                <p className="text-[13px] sm:text-[14px] lg:text-[15px] text-[#6F6261] leading-relaxed pt-1 font-sans font-normal">
                  Core digital marketing services.
                </p>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* 3. SECTION: WHAT WE DO (8 Official Services) */}
      <ServicesSection />

      {/* 4. SECTION: SELECTED UAE PROJECTS (9 Real Clients) */}
      <PortfolioSection />

      {/* 4.5. SECTION: NEW PARTNERSHIP (Eyakkar Technologies) */}
      <PartnershipSection />

      {/* 5. SECTION: WHY NINE TO NINE HUB */}
      <section className="relative py-28 bg-[#F8F1E7] border-t border-[#5B0F18]/12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          <SectionReveal className="mb-16 text-center max-w-3xl mx-auto">
            <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase block mb-3 font-medium">
              // AGENCY DIFFERENTIATORS
            </span>
            <h2 className="text-[34px] sm:text-[42px] lg:text-[52px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.15]">
              Why Choose Nine to Nine Hub?
            </h2>
            <p className="text-[#6F6261] text-[15px] sm:text-[16px] lg:text-[17px] font-sans font-normal mt-4">
              Strategy, creative media, web technology and plain-language reporting brought together under one Dubai team.
            </p>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 xl:gap-6">
            {WHY_US_ITEMS.map((item, idx) => (
              <SectionReveal
                key={item.id}
                delay={idx * 0.08}
                className={idx === 4 ? "sm:col-span-2 lg:col-span-1" : ""}
              >
                <div className="p-5 xl:p-6 rounded-2xl bg-white border border-[#5B0F18]/12 hover:border-[#5B0F18]/40 transition-all h-full flex flex-col justify-between hover:shadow-soft-card">
                  <div>
                    <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans text-[#5B0F18] font-medium block mb-3 uppercase">
                      // {item.number}
                    </span>
                    <h3 className="text-[20px] sm:text-[22px] xl:text-[24px] font-display font-semibold text-[#24191A] mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[13px] sm:text-[14px] xl:text-[15px] text-[#6F6261] leading-relaxed font-sans font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5.5. SECTION: HOW WE WORK */}
      <section className="relative py-28 bg-[#FCF9F5] border-t border-[#5B0F18]/12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          <SectionReveal className="mb-16 max-w-3xl">
            <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase block mb-3 font-medium">
              // OUR PROCESS
            </span>
            <h2 className="text-[34px] sm:text-[42px] lg:text-[52px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.15]">
              How We Work
            </h2>
            <p className="text-[#6F6261] text-[15px] sm:text-[16px] lg:text-[17px] font-sans font-normal mt-4">
              A clear four-step workflow designed to keep strategy, production and reporting aligned with your business goals.
            </p>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_WE_WORK_STEPS.map((step, idx) => (
              <SectionReveal key={step.id} delay={idx * 0.08}>
                <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#5B0F18]/12 hover:border-[#5B0F18]/40 transition-all h-full flex flex-col justify-between hover:shadow-soft-card">
                  <div>
                    <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans text-[#5B0F18] font-medium block mb-3 uppercase tracking-wider">
                      // STEP {step.number}
                    </span>
                    <h3 className="text-[22px] sm:text-[24px] font-display font-semibold text-[#24191A] mb-3 leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-[14px] sm:text-[15px] text-[#6F6261] leading-relaxed font-sans font-normal">
                      {step.description}
                    </p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5.75. SECTION: HOMEPAGE FAQ */}
      <section className="relative py-28 bg-[#F8F1E7] border-t border-[#5B0F18]/12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          <SectionReveal className="mb-14 max-w-3xl">
            <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase block mb-3 font-medium">
              // ANSWERS &amp; CLARITY
            </span>
            <h2 className="text-[34px] sm:text-[42px] lg:text-[52px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.15]">
              Frequently Asked Questions
            </h2>
            <p className="text-[#6F6261] text-[15px] sm:text-[16px] lg:text-[17px] font-sans font-normal mt-4">
              Straight answers about our digital marketing agency in Dubai, our office details and how we plan client campaigns.
            </p>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HOMEPAGE_FAQS.map((faq, idx) => (
              <SectionReveal key={faq.id} delay={idx * 0.05}>
                <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#5B0F18]/12 hover:border-[#5B0F18]/35 transition-all h-full hover:shadow-soft-card">
                  <h3 className="text-[20px] sm:text-[22px] font-display font-semibold text-[#24191A] mb-3 leading-snug">
                    {faq.question}
                  </h3>
                  <p className="text-[14px] sm:text-[15px] text-[#6F6261] leading-relaxed font-sans font-normal">
                    {faq.answer}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SECTION: FINAL CTA Banner */}
      <section className="relative py-28 bg-[#FCF9F5] border-t border-[#5B0F18]/12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 text-center">
          <SectionReveal>
            <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase block mb-3 font-medium">
              // READY TO SCALE YOUR BRAND IN THE UAE?
            </span>
            <h2 className="text-[38px] sm:text-[54px] lg:text-[68px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.12] mb-4 max-w-4xl mx-auto">
              Ready to Grow Your Brand <br />
              <span className="text-[#5B0F18]">
                in Dubai?
              </span>
            </h2>
            <p className="text-[12px] sm:text-[13px] font-sans tracking-widest text-[#5B0F18] uppercase font-semibold mb-6">
              LET&apos;S BUILD WHAT&apos;S NEXT.
            </p>
            <p className="text-[#6F6261] max-w-xl mx-auto text-[15px] sm:text-[16px] lg:text-[17px] font-sans font-normal mb-10">
              Partner with Nine to Nine Hub for social media management, SEO, video production, paid ads and web development in Dubai.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="group relative inline-flex items-center gap-3 px-9 py-4 rounded-full bg-[#5B0F18] hover:bg-[#430B12] text-[#F8F1E7] font-sans text-[12px] sm:text-[13px] lg:text-[14px] font-semibold tracking-wider shadow-wine transition-all transform hover:-translate-y-0.5"
              >
                <span>Get a Free Proposal</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
              
              <Link
                href="/career"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white border border-[#5B0F18]/25 text-[#5B0F18] font-sans text-[12px] sm:text-[13px] lg:text-[14px] font-semibold tracking-wider hover:bg-[#5B0F18] hover:text-[#F8F1E7] transition-all shadow-sm"
              >
                <span>JOIN OUR TEAM</span>
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
