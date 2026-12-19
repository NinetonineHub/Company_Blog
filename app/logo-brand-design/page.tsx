import React from "react";
import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";
import { SERVICE_PAGES } from "@/data/service-pages";

const content = SERVICE_PAGES["logo-brand-design"];

export const metadata: Metadata = {
  title: content.seoTitle,
  description: content.metaDescription,
  alternates: {
    canonical: content.canonicalUrl,
  },
  openGraph: {
    title: content.seoTitle,
    description: content.metaDescription,
    url: content.canonicalUrl,
    siteName: "Nine to Nine Hub",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: content.seoTitle,
    description: content.metaDescription,
  },
};

export default function LogoBrandDesignServicePage() {
  return <ServiceDetailTemplate content={content} />;
}
