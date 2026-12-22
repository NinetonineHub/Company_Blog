"use client";

import React from "react";
import Link from "next/link";
import { COMPANY_INFO } from "@/data/company";
import { CORE_SERVICE_LINKS } from "@/data/service-pages";
import { ArrowUp, Instagram, Linkedin, Facebook, Youtube } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#5B0F18] text-[#F8F1E7] pt-20 pb-12 overflow-hidden z-10">
      {/* Background subtle radial accent */}
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-full max-w-7xl h-48 bg-white/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#F8F1E7]/15">
          
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" aria-label="Nine To Nine Hub Home" className="inline-block">
              <img
                src="/images/websites/9-9logo.webp"
                alt="Nine To Nine Hub Logo"
                loading="lazy"
                decoding="async"
                width="140"
                height="48"
                className="h-12 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-[12px] sm:text-[13px] lg:text-[14px] font-sans text-[#F8F1E7]/90 tracking-widest uppercase font-medium pt-1">
              {COMPANY_INFO.tagline}
            </p>
            <p className="text-[12px] sm:text-[13px] lg:text-[14px] text-[#F8F1E7]/80 leading-relaxed max-w-sm font-sans font-normal">
              {COMPANY_INFO.brandIdentifier} is a UAE-based {COMPANY_INFO.category} combining strategy, creative media, SEO and web development to grow regional brands.
            </p>

            <div className="flex items-center gap-3 pt-3">
              <a
                href={COMPANY_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#F8F1E7]/10 border border-[#F8F1E7]/20 flex items-center justify-center text-[#F8F1E7] hover:bg-[#F8F1E7] hover:text-[#5B0F18] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-[#F8F1E7]/10 border border-[#F8F1E7]/20 flex items-center justify-center text-[#F8F1E7] hover:bg-[#F8F1E7] hover:text-[#5B0F18] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-[#F8F1E7]/10 border border-[#F8F1E7]/20 flex items-center justify-center text-[#F8F1E7] hover:bg-[#F8F1E7] hover:text-[#5B0F18] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.socials.youtube}
                target="_blank"
                rel="noopener"
                aria-label="Nine To Nine Hub on YouTube"
                className="w-9 h-9 rounded-full bg-[#F8F1E7]/10 border border-[#F8F1E7]/20 flex items-center justify-center text-[#F8F1E7] hover:bg-[#F8F1E7] hover:text-[#5B0F18] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-[12px] sm:text-[13px] lg:text-[14px] font-sans text-[#F8F1E7] tracking-widest uppercase mb-4 font-medium">
              // NAVIGATION
            </p>
            <ul className="space-y-2.5 text-[12px] sm:text-[13px] lg:text-[14px] font-sans font-normal">
              <li>
                <Link href="/" className="text-[#F8F1E7]/80 hover:text-white transition-colors">
                  HOME
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#F8F1E7]/80 hover:text-white transition-colors">
                  ABOUT
                </Link>
              </li>
              <li>
                <Link href="/about-nine-to-nine-hub-uae" className="text-[#F8F1E7]/80 hover:text-white transition-colors">
                  ABOUT NINE TO NINE HUB UAE
                </Link>
              </li>
              <li>
                <Link href="/digital-marketing-services-dubai" className="text-[#F8F1E7]/80 hover:text-white transition-colors">
                  SERVICES
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-[#F8F1E7]/80 hover:text-white transition-colors">
                  PORTFOLIO
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-[#F8F1E7]/80 hover:text-white transition-colors">
                  BLOG
                </Link>
              </li>
              <li>
                <Link href="/career" className="text-[#F8F1E7]/80 hover:text-white transition-colors">
                  CAREER
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#F8F1E7]/80 hover:text-white transition-colors">
                  CONTACT
                </Link>
              </li>
            </ul>
          </div>

          {/* Dedicated Services Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-[12px] sm:text-[13px] lg:text-[14px] font-sans text-[#F8F1E7] tracking-widest uppercase mb-4 font-medium">
              // SERVICES
            </p>
            <ul className="space-y-2.5 text-[12px] sm:text-[13px] lg:text-[14px] font-sans font-normal">
              {CORE_SERVICE_LINKS.map((serviceLink) => (
                <li key={serviceLink.href}>
                  <Link
                    href={serviceLink.href}
                    className="text-[#F8F1E7]/80 hover:text-white transition-colors"
                  >
                    {serviceLink.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Contact Summary */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-[12px] sm:text-[13px] lg:text-[14px] font-sans text-[#F8F1E7] tracking-widest uppercase mb-4 font-medium">
              // UAE OPERATIONAL HQ
            </p>
            <p className="text-[12px] sm:text-[13px] lg:text-[14px] text-[#F8F1E7]/85 font-sans leading-relaxed font-normal">
              {COMPANY_INFO.address}
            </p>
            <p className="text-[12px] sm:text-[13px] lg:text-[14px] text-[#F8F1E7]/80 font-sans pt-1 font-normal">
              TEL:{" "}
              <a
                href={`tel:${COMPANY_INFO.whatsapp}`}
                className="text-white font-medium hover:underline transition-colors"
              >
                {COMPANY_INFO.phone}
              </a>
            </p>
            <p className="text-[12px] sm:text-[13px] lg:text-[14px] text-[#F8F1E7]/80 font-sans font-normal">
              MAIL:{" "}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="text-white font-medium hover:underline transition-colors"
              >
                {COMPANY_INFO.email}
              </a>
            </p>
            <p className="text-[12px] sm:text-[13px] lg:text-[14px] text-[#F8F1E7]/80 font-sans font-normal leading-relaxed">
              HOURS:{" "}
              <span className="text-[#F8F1E7]/95 font-medium">
                {COMPANY_INFO.businessHours.days}, {COMPANY_INFO.businessHours.hours};{" "}
                {COMPANY_INFO.businessHours.closedDay}
              </span>
            </p>
            <div className="pt-4">
              <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] lg:text-[12px] font-sans px-3.5 py-1.5 rounded-full bg-[#F8F1E7]/10 border border-[#F8F1E7]/20 text-[#F8F1E7] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                ACCEPTING NEW UAE CLIENT BRANDS
              </span>
            </div>
          </div>

        </div>

        {/* Bottom copyright & back to top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] sm:text-[13px] lg:text-[14px] font-sans font-normal text-[#F8F1E7]/70">
          <span>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. ALL RIGHTS RESERVED.
          </span>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[#F8F1E7] hover:text-white transition-colors font-sans font-medium text-[12px] sm:text-[13px] lg:text-[14px]"
          >
            <span>BACK TO TOP</span>
            <div className="w-8 h-8 rounded-full bg-[#F8F1E7]/10 border border-[#F8F1E7]/25 flex items-center justify-center text-[#F8F1E7]">
              <ArrowUp className="w-4 h-4" />
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
}
