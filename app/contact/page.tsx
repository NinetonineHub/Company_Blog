import type { Metadata } from "next";
import React from "react";
import ContactSection from "@/components/ContactSection";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  metadataBase: new URL("https://ninetoninehub.com"),
  title: "Contact Digital Marketing Agency Dubai | Nine to Nine Hub",
  description:
    "Contact our digital marketing agency in Dubai for SEO, social media, video and web projects. Send an inquiry, call or WhatsApp us for a free proposal.",
  alternates: {
    canonical: "https://ninetoninehub.com/contact",
  },
  openGraph: {
    title: "Contact Digital Marketing Agency Dubai | Nine to Nine Hub",
    description:
      "Contact our digital marketing agency in Dubai for SEO, social media, video and web projects. Send an inquiry, call or WhatsApp us for a free proposal.",
    url: "https://ninetoninehub.com/contact",
    siteName: "Nine to Nine Hub",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Digital Marketing Agency Dubai | Nine to Nine Hub",
    description:
      "Contact our digital marketing agency in Dubai for SEO, social media, video and web projects. Send an inquiry, call or WhatsApp us for a free proposal.",
  },
};

export default function ContactPage() {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Digital Marketing Agency Dubai | Nine to Nine Hub",
    description:
      "Contact our digital marketing agency in Dubai for SEO, social media, video and web projects. Send an inquiry, call or WhatsApp us for a free proposal.",
    url: "https://ninetoninehub.com/contact",
    isPartOf: {
      "@type": "WebSite",
      name: "Nine to Nine Hub",
      url: "https://ninetoninehub.com",
    },
  };

  const professionalServiceSchema = {
    "@context": "https://schema.org",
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
    geo: {
      "@type": "GeoCoordinates",
      latitude: 25.275608286390266,
      longitude: 55.328580084656615,
    },
    openingHoursSpecification: [COMPANY_INFO.businessHours.schemaSpec],
    hasMap: COMPANY_INFO.mapUrl,
    sameAs: COMPANY_INFO.sameAs,
  };

  const breadcrumbSchema = {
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
        name: "Contact",
        item: "https://ninetoninehub.com/contact",
      },
    ],
  };

  return (
    <div className="pt-24 min-h-screen bg-[#F8F1E7]">
      {/* Structured Data: ContactPage, ProfessionalService, BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(professionalServiceSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <ContactSection />
    </div>
  );
}
