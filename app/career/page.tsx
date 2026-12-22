import type { Metadata } from "next";
import React from "react";
import CareerSection from "@/components/CareerSection";
import {
  getOrganizationSchema,
  getWebsiteSchema,
  ORGANIZATION_ID,
  WEBSITE_ID,
} from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL("https://ninetoninehub.com"),
  title: "Digital Marketing Careers Dubai & India | Nine To Nine Hub",
  description:
    "Join Nine To Nine Hub UAE: digital marketing careers in Dubai and India. Open roles in SEO, social media, design and video. Apply online today.",
  alternates: {
    canonical: "https://ninetoninehub.com/career",
  },
  openGraph: {
    title: "Digital Marketing Careers Dubai & India | Nine To Nine Hub",
    description:
      "Join Nine To Nine Hub UAE: digital marketing careers in Dubai and India. Open roles in SEO, social media, design and video. Apply online today.",
    url: "https://ninetoninehub.com/career",
    siteName: "Nine To Nine Hub",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Careers Dubai & India | Nine To Nine Hub",
    description:
      "Join Nine To Nine Hub UAE: digital marketing careers in Dubai and India. Open roles in SEO, social media, design and video. Apply online today.",
  },
};

export default function CareerPage() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationSchema(),
      getWebsiteSchema(),
      {
        "@type": "WebPage",
        "@id": "https://ninetoninehub.com/career#webpage",
        name: "Digital Marketing Careers Dubai & India | Nine To Nine Hub",
        description:
          "Join Nine To Nine Hub UAE: digital marketing careers in Dubai and India. Open roles in SEO, social media, design and video. Apply online today.",
        url: "https://ninetoninehub.com/career",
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
    ],
  };

  return (
    <div className="pt-24 min-h-screen bg-[#F8F1E7]">
      {/* Structured Data: WebPage (NO JobPosting schema on listing page) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />

      <CareerSection />
    </div>
  );
}
