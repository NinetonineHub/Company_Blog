import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { HOMEPAGE_INTRO_TEXT } from "@/data/home-content";

export default function Hero() {
  return (
    <section className="relative w-full h-screen supports-[height:100svh]:h-[100svh] bg-[#F8F1E7] border-b border-[#5B0F18]/12 overflow-hidden flex flex-col lg:justify-center select-none">
      {/* Desktop Full-Width Cream + Wine Dubai Skyline Background (Masked cleanly into #F8F1E7) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 mix-blend-multiply pointer-events-none z-0"
        style={{
          WebkitMaskImage:
            "linear-gradient(to left, black 44%, rgba(0,0,0,0.78) 60%, transparent 84%)",
          maskImage:
            "linear-gradient(to left, black 44%, rgba(0,0,0,0.78) 60%, transparent 84%)",
        }}
      >
        <Image
          src="/images/dubai-skyline-hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-right-bottom xl:object-center"
        />
      </div>

      {/* Hero Content Container */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10 w-full pt-24 pb-3 sm:pt-28 sm:pb-4 lg:py-16 shrink-0">
        <div className="max-w-xl xl:max-w-2xl flex flex-col items-start text-left">
          {/* EYEBROW BADGE */}
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#F8F1E7] border border-[#5B0F18]/35 text-[#5B0F18] font-sans text-[10px] sm:text-[11px] lg:text-[12px] font-medium tracking-widest uppercase mb-4 sm:mb-6">
            <span>// DIGITAL MARKETING AGENCY IN DUBAI</span>
          </div>

          {/* MAIN EDITORIAL HEADING */}
          <h1 className="text-[30px] sm:text-[42px] md:text-[46px] lg:text-[54px] xl:text-[60px] font-display font-bold text-[#5B0F18] tracking-tight leading-[1.06]">
            Digital Marketing &amp; Technology Agency in Dubai, UAE
          </h1>
          <div className="mt-3 sm:mt-4 text-[21px] sm:text-[26px] md:text-[28px] lg:text-[34px] xl:text-[38px] font-display font-medium text-[#5B0F18] tracking-tight leading-[1.15]">
            We Engineer Digital Growth
          </div>

          {/* SUPPORTING DESCRIPTION */}
          <p
            id="hero-intro"
            className="mt-3 sm:mt-5 mb-5 sm:mb-7 max-w-lg text-[14px] sm:text-[15px] lg:text-[17px] text-[#24191A] font-sans font-normal leading-relaxed"
          >
            {HOMEPAGE_INTRO_TEXT}
          </p>

          {/* TWO PROMINENT CTA BUTTONS */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-2.5 px-6 py-3 sm:px-7 sm:py-3.5 rounded-full bg-[#5B0F18] hover:bg-[#430B12] text-[#F8F1E7] font-sans text-[12px] sm:text-[13px] lg:text-[14px] font-semibold tracking-wider shadow-wine transition-all transform hover:-translate-y-0.5"
            >
              <span>Get a Free Proposal</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>

            <Link
              href="/digital-marketing-services-dubai"
              className="inline-flex items-center gap-2.5 px-6 py-3 sm:px-7 sm:py-3.5 rounded-full bg-[#F8F1E7] hover:bg-white border border-[#5B0F18]/45 hover:border-[#5B0F18] text-[#5B0F18] font-sans text-[12px] sm:text-[13px] lg:text-[14px] font-semibold tracking-wider transition-all"
            >
              <span>Explore Our Services</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Stacked Skyline Area Below Content (Seamless Top Edge, Clear Burj Khalifa) */}
      <div
        aria-hidden="true"
        className="lg:hidden relative flex-1 w-full min-h-[160px] pointer-events-none"
      >
        <div
          className="absolute inset-0 mix-blend-multiply"
          style={{
            WebkitMaskImage:
              "linear-gradient(to top, black 58%, rgba(0,0,0,0.85) 80%, transparent 100%)",
            maskImage:
              "linear-gradient(to top, black 58%, rgba(0,0,0,0.85) 80%, transparent 100%)",
          }}
        >
          <Image
            src="/images/dubai-skyline-hero.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[76%_bottom] sm:object-[78%_bottom]"
          />
        </div>
      </div>
    </section>
  );
}
