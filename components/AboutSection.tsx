"use client";

import React from "react";
import SectionReveal from "./SectionReveal";
import OrgChartSection from "./OrgChartSection";
import Link from "next/link";
import { ArrowUpRight, Target, Eye } from "lucide-react";

export default function AboutSection() {
  return (
    <div className="bg-[#F8F1E7]">
      {/* 1. WHO WE ARE SECTION */}
      <section className="relative py-20 sm:py-24 border-b border-[#5B0F18]/12 bg-[#FCF9F5]">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10">
          <SectionReveal className="text-center md:text-left">
            <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase font-medium block mb-3">
              // WHO WE ARE
            </span>
            <h2 className="text-[34px] sm:text-[42px] lg:text-[48px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.18] mb-6">
              Who We Are
            </h2>
            <div className="space-y-4 text-[16px] sm:text-[17px] lg:text-[18px] text-[#6F6261] font-sans leading-relaxed font-normal">
              <p>
                Nine To Nine Hub (Nine To Nine Hub UAE) is a UAE-based Digital
                Marketing &amp; Technology Agency in Dubai, United Arab Emirates. We
                help regional businesses reach new buyers and grow revenue. Our team
                brings strategy, creative content and modern technology together under
                one roof.
              </p>
              <p>
                We provide{" "}
                <Link
                  href="/digital-marketing-services-dubai"
                  className="text-[#5B0F18] font-semibold underline underline-offset-4 hover:text-[#430B12] transition-colors"
                >
                  SEO
                </Link>
                ,{" "}
                <Link
                  href="/digital-marketing-services-dubai"
                  className="text-[#5B0F18] font-semibold underline underline-offset-4 hover:text-[#430B12] transition-colors"
                >
                  social media management
                </Link>
                , video production and{" "}
                <Link
                  href="/digital-marketing-services-dubai"
                  className="text-[#5B0F18] font-semibold underline underline-offset-4 hover:text-[#430B12] transition-colors"
                >
                  web development
                </Link>
                . Our specialists align every marketing channel with your business
                targets. This unified method removes roadblocks and keeps all
                campaigns running smoothly.
              </p>
              <p>
                We work with restaurants, travel agencies, construction brands and
                corporate advisory firms. Each client gets a clear plan made for the
                UAE market. We focus on real sales and strong brand growth rather than
                vanity numbers.
              </p>
              <p>
                Clear communication sits at the center of our work. You get weekly
                progress notes, direct answers and plain facts you can trust. We
                share our results openly and explain data in simple terms without
                confusing buzzwords.
              </p>
              <p>
                Our goal is to turn audience attention into lasting customer
                loyalty. We treat your marketing budget with the same care as our own.{" "}
                <Link
                  href="/portfolio"
                  className="text-[#5B0F18] font-semibold underline underline-offset-4 hover:text-[#430B12] transition-colors"
                >
                  See our client work
                </Link>{" "}
                to explore recent campaigns delivered across Dubai and the UAE.
              </p>
              <p>
                Whether launching a new brand or scaling up sales, we provide the
                right support.{" "}
                <Link
                  href="/about-nine-to-nine-hub-uae"
                  className="text-[#5B0F18] font-semibold underline underline-offset-4 hover:text-[#430B12] transition-colors"
                >
                  About Nine To Nine Hub UAE
                </Link>{" "}
                shares our official UAE entity profile, or{" "}
                <Link
                  href="/contact"
                  className="text-[#5B0F18] font-semibold underline underline-offset-4 hover:text-[#430B12] transition-colors"
                >
                  contact our team
                </Link>{" "}
                today to discuss your next growth goals.
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 2. VISION + MISSION SECTION */}
      <section className="relative py-20 sm:py-28 border-b border-[#5B0F18]/12 bg-[#F8F1E7]">
        {/* Subtle Ambient Radial Lighting */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#5B0F18]/5 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          <SectionReveal className="mb-14 text-center max-w-3xl mx-auto">
            <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase font-medium block mb-3">
              // OUR PURPOSE
            </span>
            <h2 className="text-[34px] sm:text-[42px] lg:text-[52px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.15]">
              Our Vision and Mission
            </h2>
          </SectionReveal>

          {/* Two-Column Solid Wine #5B0F18 Editorial Panels */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* COMPANY VISION */}
            <SectionReveal>
              <div className="h-full p-8 sm:p-10 rounded-3xl bg-[#5B0F18] text-[#F8F1E7] border border-[#5B0F18] shadow-wine-lg flex flex-col justify-between group transition-all">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans text-[#F8F1E7]/80 font-medium uppercase tracking-widest">
                      COMPANY VISION
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#F8F1E7]/15 border border-[#F8F1E7]/20 flex items-center justify-center text-[#F8F1E7]">
                      <Eye className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-[24px] sm:text-[28px] lg:text-[32px] font-display font-semibold text-[#F8F1E7] mb-4">
                    OUR VISION
                  </h3>

                  <p className="text-[16px] sm:text-[18px] lg:text-[19px] text-[#F8F1E7] font-sans leading-relaxed font-normal">
                    &ldquo;To be the premier ROI-driven digital growth partner
                    for SMEs and enterprises in the UAE.&rdquo;
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#F8F1E7]/20 text-[10px] sm:text-[11px] lg:text-[12px] font-sans text-[#F8F1E7]/80 flex items-center gap-2 font-medium tracking-widest uppercase">
                  <span className="w-2 h-2 rounded-full bg-[#F8F1E7]" />
                  ARCHITECTING UAE DIGITAL FUTURES
                </div>
              </div>
            </SectionReveal>

            {/* OUR MISSION */}
            <SectionReveal delay={0.1}>
              <div className="h-full p-8 sm:p-10 rounded-3xl bg-[#5B0F18] text-[#F8F1E7] border border-[#5B0F18] shadow-wine-lg flex flex-col justify-between group transition-all">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans text-[#F8F1E7]/80 font-medium uppercase tracking-widest">
                      OUR MISSION
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#F8F1E7]/15 border border-[#F8F1E7]/20 flex items-center justify-center text-[#F8F1E7]">
                      <Target className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-[24px] sm:text-[28px] lg:text-[32px] font-display font-semibold text-[#F8F1E7] mb-4">
                    OUR MISSION
                  </h3>

                  <p className="text-[16px] sm:text-[18px] lg:text-[19px] text-[#F8F1E7] font-sans leading-relaxed font-normal">
                    &ldquo;To deliver measurable revenue growth through
                    transparent, high-performance marketing execution.&rdquo;
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#F8F1E7]/20 text-[10px] sm:text-[11px] lg:text-[12px] font-sans text-[#F8F1E7]/80 flex items-center gap-2 font-medium tracking-widest uppercase">
                  <span className="w-2 h-2 rounded-full bg-[#F8F1E7]" />
                  MEASURABLE REVENUE &amp; PERFORMANCE
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* 3. CORE VALUES SECTION */}
      <section className="relative py-20 sm:py-28 border-b border-[#5B0F18]/12 bg-[#FCF9F5]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          <SectionReveal className="mb-16 text-center max-w-3xl mx-auto">
            <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase font-medium block mb-3">
              // WHAT WE STAND FOR
            </span>
            <h2 className="text-[34px] sm:text-[42px] lg:text-[52px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.15]">
              CORE VALUES
            </h2>
          </SectionReveal>

          {/* Exactly 3 Core Values Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* CARD 01: ABSOLUTE TRANSPARENCY */}
            <SectionReveal>
              <div className="group h-full p-8 sm:p-10 rounded-3xl bg-white border border-[#5B0F18]/15 shadow-soft-card hover:border-[#5B0F18]/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <span className="text-[32px] sm:text-[36px] lg:text-[40px] font-display font-medium text-[#5B0F18] block mb-6">
                    01
                  </span>

                  <h3 className="text-[24px] sm:text-[28px] lg:text-[32px] font-display font-semibold text-[#24191A] mb-4 group-hover:text-[#5B0F18] transition-colors leading-snug">
                    ABSOLUTE TRANSPARENCY
                  </h3>

                  <p className="text-[15px] sm:text-[16px] lg:text-[17px] text-[#6F6261] leading-relaxed font-sans font-normal">
                    &ldquo;We believe in clear reporting and honest
                    communication. You will always know exactly where your budget
                    is going and the exact ROI it generates.&rdquo;
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#5B0F18]/10 text-[10px] sm:text-[11px] lg:text-[12px] font-sans text-[#5B0F18] font-medium tracking-widest uppercase">
                  // CLEAR REPORTING &amp; HONEST ROI
                </div>
              </div>
            </SectionReveal>

            {/* CARD 02: RELENTLESS INNOVATION */}
            <SectionReveal delay={0.1}>
              <div className="group h-full p-8 sm:p-10 rounded-3xl bg-white border border-[#5B0F18]/15 shadow-soft-card hover:border-[#5B0F18]/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <span className="text-[32px] sm:text-[36px] lg:text-[40px] font-display font-medium text-[#5B0F18] block mb-6">
                    02
                  </span>

                  <h3 className="text-[24px] sm:text-[28px] lg:text-[32px] font-display font-semibold text-[#24191A] mb-4 group-hover:text-[#5B0F18] transition-colors leading-snug">
                    RELENTLESS INNOVATION
                  </h3>

                  <p className="text-[15px] sm:text-[16px] lg:text-[17px] text-[#6F6261] leading-relaxed font-sans font-normal">
                    &ldquo;The digital landscape evolves daily. We stay ahead of
                    the curve, utilizing the latest tools and strategies to ensure
                    your brand never falls behind.&rdquo;
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#5B0F18]/10 text-[10px] sm:text-[11px] lg:text-[12px] font-sans text-[#5B0F18] font-medium tracking-widest uppercase">
                  // CUTTING-EDGE DIGITAL STRATEGIES
                </div>
              </div>
            </SectionReveal>

            {/* CARD 03: CLIENT-CENTRIC GROWTH */}
            <SectionReveal delay={0.2}>
              <div className="group h-full p-8 sm:p-10 rounded-3xl bg-white border border-[#5B0F18]/15 shadow-soft-card hover:border-[#5B0F18]/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <span className="text-[32px] sm:text-[36px] lg:text-[40px] font-display font-medium text-[#5B0F18] block mb-6">
                    03
                  </span>

                  <h3 className="text-[24px] sm:text-[28px] lg:text-[32px] font-display font-semibold text-[#24191A] mb-4 group-hover:text-[#5B0F18] transition-colors leading-snug">
                    CLIENT-CENTRIC GROWTH
                  </h3>

                  <p className="text-[15px] sm:text-[16px] lg:text-[17px] text-[#6F6261] leading-relaxed font-sans font-normal">
                    &ldquo;Your success is our success. We treat your business like
                    our own, dedicating ourselves to custom strategies that deliver
                    tangible, long-term expansion.&rdquo;
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#5B0F18]/10 text-[10px] sm:text-[11px] lg:text-[12px] font-sans text-[#5B0F18] font-medium tracking-widest uppercase">
                  // DEDICATED PARTNERSHIP FOR SCALING
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* 4. COMBINED ORGANIZATIONAL FLOWCHART SECTION */}
      <OrgChartSection />

      {/* 5. FINAL CTA */}
      <section className="py-20 bg-white text-center border-t border-[#5B0F18]/12">
        <div className="max-w-4xl mx-auto px-6">
          <SectionReveal>
            <h2 className="text-[34px] sm:text-[42px] font-display font-semibold text-[#24191A] mb-4">
              Ready to Grow Your Brand with Our Dubai Team?
            </h2>
            <p className="text-[15px] sm:text-[16px] lg:text-[17px] text-[#6F6261] mb-8 font-sans max-w-xl mx-auto font-normal">
              Tell us your goals and we will send a free proposal for SEO,
              social media, video production or web development in Dubai.
            </p>
            <div className="flex flex-col items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#5B0F18] text-[#F8F1E7] font-sans text-[12px] sm:text-[13px] lg:text-[14px] font-semibold tracking-wider shadow-wine hover:bg-[#430B12] transition-all"
              >
                <span>Get a Free Proposal</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/career"
                className="text-[13px] sm:text-[14px] font-sans text-[#6F6261] hover:text-[#5B0F18] underline underline-offset-4 transition-colors font-medium"
              >
                Join our team
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
