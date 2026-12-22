import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Search,
  Sparkles,
  Video,
  Globe,
  Smartphone,
} from "lucide-react";
import { HOMEPAGE_INTRO_TEXT } from "@/data/home-content";

const FLOATING_FEATURES = [
  {
    label: "SEO & Digital Marketing",
    icon: Search,
    position: "-top-5 left-0 sm:-top-6 sm:-left-6 lg:-left-8",
    floatClass: "animate-float-1",
  },
  {
    label: "Web Development",
    icon: Code2,
    position: "-top-5 right-0 sm:-top-6 sm:-right-4 lg:-right-6",
    floatClass: "animate-float-3",
  },
  {
    label: "Social Media & Branding",
    icon: Sparkles,
    position: "bottom-6 -left-3 sm:bottom-8 sm:-left-8 lg:-left-10",
    floatClass: "animate-float-2",
  },
  {
    label: "Video Production",
    icon: Video,
    position: "-bottom-6 left-12 sm:-bottom-7 sm:left-24 lg:left-24",
    floatClass: "animate-float-1",
  },
] as const;

export default function Hero() {
  return (
    <section className="relative w-full bg-[#F8F1E7] pt-[84px] sm:pt-[88px]">
      {/* Full-Width Official Wine (#5B0F18) Gradient Hero Canvas */}
      <div
        className="relative w-full overflow-hidden border-b border-[#5B0F18]/30 text-[#F8F1E7]"
        style={{
          background:
            "radial-gradient(ellipse 82% 68% at 74% 48%, rgba(128, 25, 38, 0.72) 0%, rgba(91, 15, 24, 0.96) 54%, #450A12 100%), linear-gradient(135deg, #4D0B14 0%, #5B0F18 52%, #6E1520 100%)",
        }}
      >
        {/* Subtle Ambient Wine & Warm Cream Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-[8%] w-[520px] h-[520px] rounded-full bg-[#8C1D2B]/45 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-[-6%] w-[460px] h-[460px] rounded-full bg-[#450A12]/55 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[28%] right-[16%] w-[260px] h-[260px] rounded-full bg-[#F8F1E7]/[0.09] blur-[90px]"
        />

        {/* Subtle Low-Contrast Dotted Digital Wave & Matrix Mesh */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-55"
        >
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(248, 241, 231, 0.42) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              WebkitMaskImage:
                "radial-gradient(ellipse 88% 78% at 55% 60%, black 35%, transparent 90%)",
              maskImage:
                "radial-gradient(ellipse 88% 78% at 55% 60%, black 35%, transparent 90%)",
            }}
          />
          <svg
            viewBox="0 0 1440 520"
            fill="none"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-0 w-full h-[68%] opacity-50"
          >
            <defs>
              <linearGradient id="wineWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F8F1E7" stopOpacity="0.03" />
                <stop offset="42%" stopColor="#F8F1E7" stopOpacity="0.24" />
                <stop offset="76%" stopColor="#E6B8BE" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#F8F1E7" stopOpacity="0.04" />
              </linearGradient>
            </defs>
            <path
              d="M0 300 C 230 175, 450 375, 720 235 C 980 100, 1185 265, 1440 155"
              stroke="url(#wineWaveStroke)"
              strokeWidth="1.4"
              strokeDasharray="2 10"
            />
            <path
              d="M0 340 C 250 205, 470 405, 750 265 C 1010 135, 1210 295, 1440 190"
              stroke="url(#wineWaveStroke)"
              strokeWidth="1.4"
              strokeDasharray="2 9"
            />
            <path
              d="M0 380 C 280 235, 500 435, 780 295 C 1040 165, 1240 325, 1440 225"
              stroke="url(#wineWaveStroke)"
              strokeWidth="1.4"
              strokeDasharray="2 9"
            />
            <path
              d="M0 420 C 310 270, 530 465, 815 330 C 1070 205, 1270 355, 1440 260"
              stroke="url(#wineWaveStroke)"
              strokeWidth="1.2"
              strokeDasharray="2 10"
            />
            <path
              d="M0 460 C 340 305, 565 490, 850 365 C 1100 245, 1300 385, 1440 295"
              stroke="url(#wineWaveStroke)"
              strokeWidth="1"
              strokeDasharray="1.5 11"
            />
          </svg>
        </div>

        {/* Main Hero Two-Column Content Container */}
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10 py-10 sm:py-14 lg:py-20 xl:min-h-[calc(100vh-88px)] xl:flex xl:items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 sm:gap-16 lg:gap-8 xl:gap-12 items-center w-full">
            {/* LEFT SIDE: Preserved Approved UAE SEO Copy & CTAs */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              {/* Small Badge */}
              <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#470A12]/80 border border-[#F8F1E7]/22 text-[#F8F1E7] font-sans text-[8.5px] sm:text-[11px] font-semibold tracking-[0.06em] sm:tracking-[0.14em] uppercase mb-4 sm:mb-5 shadow-xs backdrop-blur-md whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F8F1E7] animate-pulse shrink-0" />
                <span>DIGITAL MARKETING &amp; TECHNOLOGY AGENCY IN DUBAI</span>
              </div>

              {/* Approved SEO Primary H1 Heading */}
              <h1 className="font-display font-bold text-[#F8F1E7] tracking-[-0.02em] leading-[1.06] text-[33px] sm:text-[42px] md:text-[46px] lg:text-[50px] xl:text-[56px]">
                Digital Marketing &amp; Technology Agency in{" "}
                <span className="bg-gradient-to-r from-[#F8F1E7] via-[#F5DCE0] to-[#E6B8BE] bg-clip-text text-transparent">
                  Dubai, UAE
                </span>
              </h1>

              {/* Supporting Tagline */}
              <div className="mt-3.5 sm:mt-4 font-display font-medium text-[#F3DCE0] tracking-tight leading-[1.2] text-[20px] sm:text-[24px] lg:text-[26px]">
                We Engineer Digital Growth
              </div>

              {/* Approved Homepage UAE Entity Description (Speakable Target) */}
              <p
                id="hero-intro"
                className="mt-4 sm:mt-5 max-w-xl text-[15px] sm:text-[16px] lg:text-[16.5px] text-[#F8F1E7]/85 font-sans font-normal leading-relaxed"
              >
                {HOMEPAGE_INTRO_TEXT}
              </p>

              {/* Existing Preserved CTA Buttons */}
              <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 sm:px-7 rounded-full bg-gradient-to-r from-[#F8F1E7] to-[#EDE0D1] hover:from-white hover:to-[#F8F1E7] text-[#5B0F18] font-sans text-[13.5px] sm:text-[14px] font-semibold tracking-wide shadow-[0_14px_34px_rgba(40,4,9,0.28)] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Get a Free Proposal</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/digital-marketing-services-dubai"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 sm:px-7 rounded-full bg-[#470A12]/70 hover:bg-[#3A080E] border border-[#F8F1E7]/35 hover:border-[#F8F1E7]/65 text-[#F8F1E7] font-sans text-[13.5px] sm:text-[14px] font-semibold tracking-wide backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Explore Our Services</span>
                </Link>
              </div>
            </div>

            {/* RIGHT SIDE: 3D Technology-Inspired Website & Mobile Interface Mockup */}
            <div className="lg:col-span-6 relative flex flex-col items-center justify-center pt-4 pb-8 sm:py-8">
              <div className="relative w-full max-w-[540px] mx-auto sm:px-4">
                {/* Glow Aura Grounding the 3D Interface */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-6 rounded-full bg-[#8C1D2B]/45 blur-[95px] -z-10"
                />

                {/* Subtle Floating Wine Glass 3D Tech Cube Accent */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex absolute -top-12 left-1/2 -translate-x-1/2 w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8E2230]/85 via-[#6B131E]/85 to-[#450A12]/95 border border-[#F8F1E7]/35 shadow-[0_14px_36px_rgba(45,5,10,0.45)] rotate-12 items-center justify-center backdrop-blur-md z-20 animate-float-2"
                >
                  <div className="w-6 h-6 rounded-lg border border-[#F8F1E7]/35 bg-[#F8F1E7]/10" />
                </div>

                {/* Desktop Website Interface Preview Card (3D Perspective) */}
                <div className="relative rounded-2xl bg-[#3E080F]/92 border border-[#F8F1E7]/24 shadow-[0_28px_70px_rgba(42,4,9,0.48),0_0_45px_rgba(126,25,38,0.45)] overflow-hidden backdrop-blur-xl lg:[transform:perspective(1200px)_rotateY(-7deg)_rotateX(3deg)]">
                  {/* Browser Top Chrome */}
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#34060C]/90 border-b border-[#F8F1E7]/12">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#9E2A38]/90" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E8CDD1]/55" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#F8F1E7]/30" />
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#4E0C15] border border-[#F8F1E7]/15 text-[10px] font-sans text-[#F8F1E7]/80 tracking-wide">
                      <Globe className="w-2.5 h-2.5 text-[#E8CDD1]/80" />
                      <span>ninetoninehub.com</span>
                    </div>
                    <div className="w-8" />
                  </div>

                  {/* Mockup Interior Content */}
                  <div className="p-4 sm:p-5 space-y-3.5">
                    {/* Mini Mockup Nav Row */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-md bg-[#5B0F18] border border-[#F8F1E7]/30 flex items-center justify-center text-[9px] font-display font-bold text-[#F8F1E7]">
                          9
                        </span>
                        <span className="text-[10px] font-sans font-semibold text-[#F8F1E7]/90 tracking-wider uppercase">
                          Nine To Nine Hub
                        </span>
                      </div>
                      <div className="hidden sm:flex items-center gap-2 text-[9px] font-sans text-[#F8F1E7]/65">
                        <span>SEO</span>
                        <span>Social</span>
                        <span>Web</span>
                        <span className="px-2 py-0.5 rounded-full bg-[#F8F1E7]/15 text-[#F8F1E7]/90">
                          Dubai UAE
                        </span>
                      </div>
                    </div>

                    {/* Featured Wine-Gradient Mockup Banner */}
                    <div className="relative rounded-xl p-4 sm:p-5 bg-gradient-to-br from-[#781723] via-[#5B0F18] to-[#430A11] border border-[#F8F1E7]/22 shadow-inner overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-[#F8F1E7]/12 blur-xl"
                      />
                      <div className="text-[9px] font-sans uppercase tracking-[0.16em] text-[#F8F1E7]/80 mb-1">
                        360° Digital Growth System
                      </div>
                      <div className="text-[16px] sm:text-[18px] font-display font-bold text-[#F8F1E7] leading-snug max-w-[230px]">
                        Strategy, Creative Media &amp; Web Engineering
                      </div>
                      <div className="mt-3 flex items-center gap-2">
                        <span className="inline-block px-3 py-1 rounded-full bg-[#F8F1E7] text-[#5B0F18] text-[9.5px] font-sans font-semibold">
                          Launch Campaign
                        </span>
                        <span className="inline-block px-2.5 py-1 rounded-full bg-[#450A12]/65 border border-[#F8F1E7]/25 text-[#F8F1E7]/90 text-[9.5px] font-sans">
                          UAE Architecture
                        </span>
                      </div>
                    </div>

                    {/* Three Minimal Wine UI Capability Modules */}
                    <div className="grid grid-cols-3 gap-2.5 pr-16 sm:pr-24">
                      {[
                        { title: "Search", bar: "w-4/5" },
                        { title: "Social", bar: "w-3/4" },
                        { title: "Web UI", bar: "w-full" },
                      ].map((panel) => (
                        <div
                          key={panel.title}
                          className="rounded-xl p-2.5 bg-[#4A0B14]/90 border border-[#F8F1E7]/15 space-y-2"
                        >
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#9E2A38]" />
                            <span className="text-[9px] font-sans font-medium text-[#F8F1E7]/85">
                              {panel.title}
                            </span>
                          </div>
                          <div className="h-1.5 rounded-full bg-[#F8F1E7]/15 overflow-hidden">
                            <div
                              className={`h-full rounded-full bg-gradient-to-r from-[#9E2A38] to-[#F8F1E7]/80 ${panel.bar}`}
                            />
                          </div>
                          <div className="h-1 w-2/3 rounded-full bg-[#F8F1E7]/15" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Overlapping Mobile Website Preview Card */}
                <div className="w-[126px] sm:w-[152px] rounded-[22px] bg-[#39070E]/96 border border-[#F8F1E7]/28 shadow-[0_24px_56px_rgba(38,4,8,0.55),0_0_32px_rgba(126,25,38,0.4)] p-2.5 absolute right-1 sm:right-2 -bottom-4 sm:-bottom-5 z-20 lg:[transform:perspective(1200px)_rotateY(-5deg)]">
                  {/* Mobile Speaker Pill */}
                  <div className="w-10 h-1 rounded-full bg-[#F8F1E7]/25 mx-auto mb-2" />

                  <div className="rounded-xl p-2.5 bg-gradient-to-b from-[#781723] to-[#4B0C14] border border-[#F8F1E7]/20 mb-2">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[8px] font-sans uppercase tracking-wider text-[#F8F1E7]/85">
                        Mobile UX
                      </span>
                      <Smartphone className="w-2.5 h-2.5 text-[#F8F1E7]/80" />
                    </div>
                    <div className="text-[11px] font-display font-bold text-[#F8F1E7] leading-tight">
                      Dubai Brand Hub
                    </div>
                    <div className="mt-2 inline-block px-2 py-0.5 rounded-full bg-[#F8F1E7] text-[#5B0F18] text-[8px] font-sans font-semibold">
                      Explore
                    </div>
                  </div>

                  {/* Mobile 2x2 Tile Preview */}
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="h-7 rounded-lg bg-[#4A0B14] border border-[#F8F1E7]/15" />
                    <div className="h-7 rounded-lg bg-[#4A0B14] border border-[#F8F1E7]/15" />
                    <div className="h-7 rounded-lg bg-[#4A0B14] border border-[#F8F1E7]/15" />
                    <div className="h-7 rounded-lg bg-[#4A0B14] border border-[#F8F1E7]/15" />
                  </div>
                </div>

                {/* Desktop & Tablet Subtle Floating Feature Micro-Labels */}
                {FLOATING_FEATURES.map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <div
                      key={feat.label}
                      className={`hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#450911]/90 backdrop-blur-md border border-[#F8F1E7]/24 shadow-[0_10px_28px_rgba(42,4,9,0.38)] z-30 absolute ${feat.position} ${feat.floatClass}`}
                    >
                      <span className="w-5 h-5 rounded-full bg-[#5B0F18] border border-[#F8F1E7]/25 flex items-center justify-center shrink-0">
                        <Icon className="w-2.5 h-2.5 text-[#F8F1E7]" />
                      </span>
                      <span className="text-[10.5px] font-sans font-medium text-[#F8F1E7]/95 whitespace-nowrap">
                        {feat.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Mobile Compact Feature Micro-Labels Below Mockup */}
              <div className="sm:hidden flex flex-wrap items-center justify-center gap-2 mt-8">
                {FLOATING_FEATURES.map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <div
                      key={`m-${feat.label}`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#450911]/90 border border-[#F8F1E7]/22"
                    >
                      <Icon className="w-3 h-3 text-[#F3DCE0]" />
                      <span className="text-[10.5px] font-sans font-medium text-[#F8F1E7]/95">
                        {feat.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
