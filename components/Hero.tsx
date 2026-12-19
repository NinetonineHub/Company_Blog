import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative bg-[#FCF9F5] pt-28 sm:pt-36 lg:pt-40 border-b border-[#5B0F18]/12 overflow-hidden flex flex-col justify-between select-none">
      {/* Ambient Radial Wine Glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[radial-gradient(circle_at_50%_50%,rgba(91,15,24,0.08)_0%,rgba(248,241,231,0)_70%)] pointer-events-none z-0" />

      {/* Fine Tech Grid Overlay Texture */}
      <div className="absolute inset-0 bg-tech-grid opacity-25 pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 w-full py-12 sm:py-16 lg:py-20 flex flex-col items-center text-center">
        {/* TOP: EYEBROW BADGE */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#5B0F18]/18 text-[#5B0F18] font-sans text-[10px] sm:text-[11px] lg:text-[12px] font-medium tracking-widest uppercase shadow-xs mb-6 sm:mb-8">
          <span className="w-2 h-2 rounded-full bg-[#5B0F18] animate-pulse" />
          <span>// DIGITAL MARKETING AGENCY IN DUBAI</span>
        </div>

        {/* MAIN HEADING */}
        <div className="w-full max-w-5xl mx-auto mb-6 sm:mb-8">
          <h1 className="text-[40px] sm:text-[58px] lg:text-[76px] xl:text-[80px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.08] text-center uppercase">
            Digital Marketing Agency in Dubai
          </h1>
          <p className="mt-2 sm:mt-3 text-[28px] sm:text-[42px] lg:text-[54px] xl:text-[60px] font-display font-semibold text-[#5B0F18] tracking-tight leading-[1.12] text-center uppercase">
            We Engineer Digital Growth
          </p>
        </div>

        {/* SUPPORTING DESCRIPTION & CTAS */}
        <div className="max-w-2xl mx-auto flex flex-col items-center">
          <p className="text-[16px] sm:text-[18px] lg:text-[19px] text-[#6F6261] font-sans font-normal leading-relaxed mb-8 sm:mb-10 text-center">
            Nine to Nine Hub is a digital marketing agency in Dubai, UAE. SEO, social media, video production, web development and paid ads, built around strategy and measurable results.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-[#5B0F18] hover:bg-[#430B12] text-[#F8F1E7] font-sans text-[12px] sm:text-[13px] lg:text-[14px] font-semibold tracking-wider shadow-wine transition-all transform hover:-translate-y-0.5"
            >
              <span>Get a Free Proposal</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>

            <Link
              href="/digital-marketing-services-dubai"
              className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-white border border-[#5B0F18]/30 text-[#5B0F18] hover:bg-[#5B0F18] hover:text-[#F8F1E7] font-sans text-[12px] sm:text-[13px] lg:text-[14px] font-semibold tracking-wider transition-all shadow-xs"
            >
              <span>Explore Our Services</span>
            </Link>
          </div>
        </div>
      </div>

      {/* SOFT INTENTIONAL VISUAL TRANSITION ELEMENT */}
      <div className="w-full flex items-center justify-center py-6 border-t border-[#5B0F18]/12 bg-[#FCF9F5] relative z-10">
        <div className="flex items-center gap-3 text-[10px] sm:text-[11px] lg:text-[12px] font-sans font-medium text-[#6F6261] tracking-widest uppercase">
          <span className="w-6 h-[1px] bg-[#5B0F18]" />
          <span>NINE TO NINE HUB // UAE</span>
          <span className="w-6 h-[1px] bg-[#5B0F18]" />
        </div>
      </div>
    </section>
  );
}
