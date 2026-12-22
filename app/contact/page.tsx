import type { Metadata } from "next";
import React from "react";
import ContactSection from "@/components/ContactSection";
import {
  ORGANIZATION_ID,
  WEBSITE_ID,
  getOrganizationSchema,
  getWebsiteSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL("https://ninetoninehub.com"),
  title: "Contact Digital Marketing Agency Dubai | Nine To Nine Hub",
  description:
    "Contact Nine To Nine Hub UAE, a Digital Marketing & Technology Agency in Dubai for SEO, social media, video and web projects. Send an inquiry, call or WhatsApp us for a free proposal.",
  alternates: {
    canonical: "https://ninetoninehub.com/contact",
  },
  openGraph: {
    title: "Contact Digital Marketing Agency Dubai | Nine To Nine Hub",
    description:
      "Contact Nine To Nine Hub UAE, a Digital Marketing & Technology Agency in Dubai for SEO, social media, video and web projects. Send an inquiry, call or WhatsApp us for a free proposal.",
    url: "https://ninetoninehub.com/contact",
    siteName: "Nine To Nine Hub",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Digital Marketing Agency Dubai | Nine To Nine Hub",
    description:
      "Contact Nine To Nine Hub UAE, a Digital Marketing & Technology Agency in Dubai for SEO, social media, video and web projects. Send an inquiry, call or WhatsApp us for a free proposal.",
  },
};

export default function ContactPage() {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationSchema(),
      getWebsiteSchema(),
      {
        "@type": "ContactPage",
        "@id": "https://ninetoninehub.com/contact#contactpage",
        name: "Contact Digital Marketing Agency Dubai | Nine To Nine Hub",
        description:
          "Contact Nine To Nine Hub UAE, a Digital Marketing & Technology Agency in Dubai for SEO, social media, video and web projects. Send an inquiry, call or WhatsApp us for a free proposal.",
        url: "https://ninetoninehub.com/contact",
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
      {/* Structured Data: Official Entity Graph + ContactPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      <ContactSection />
    </div>
  );
}
