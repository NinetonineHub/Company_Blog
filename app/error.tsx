"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, ArrowLeft } from "lucide-react";

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorBoundaryProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="pt-28 pb-20 min-h-[75vh] bg-[#F8F1E7] flex items-center justify-center px-6 sm:px-8">
      <div
        role="alert"
        className="w-full max-w-xl rounded-3xl bg-white border border-[#5B0F18]/15 p-8 sm:p-12 text-center shadow-soft-card"
      >
        <span className="text-[11px] sm:text-[12px] font-sans tracking-[0.22em] text-[#5B0F18] uppercase font-semibold block mb-3">
          // PAGE ERROR
        </span>

        <h1 className="text-[32px] sm:text-[42px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.15] mb-4">
          Something Went Wrong
        </h1>

        <p className="text-[15px] sm:text-[16px] text-[#6F6261] font-sans font-normal leading-relaxed mb-8">
          We ran into an unexpected issue while loading this page. Please try again or return to the homepage.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#5B0F18] hover:bg-[#430B12] text-[#F8F1E7] font-sans text-[13px] font-semibold tracking-wider shadow-wine transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B0F18] focus-visible:ring-offset-2"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Try again</span>
          </button>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FCF9F5] border border-[#5B0F18]/30 text-[#5B0F18] hover:bg-[#5B0F18] hover:text-[#F8F1E7] font-sans text-[13px] font-semibold tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B0F18] focus-visible:ring-offset-2"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
