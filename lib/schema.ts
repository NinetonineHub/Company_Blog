import { COMPANY_INFO } from "@/data/company";

export const ORGANIZATION_ID = "https://ninetoninehub.com/#organization";
export const WEBSITE_ID = "https://ninetoninehub.com/#website";

const ORGANIZATION_DESCRIPTION =
  "Nine To Nine Hub UAE is a UAE-based Digital Marketing & Technology Agency: SEO, social media, ads, web, branding and video production.";

const OFFER_CATALOG_SERVICES = [
  "Social media management",
  "SEO services",
  "Google Business Profile management",
  "Video production and reels",
  "Outdoor shoots",
  "Website development",
  "Logo and brand design",
  "Paid ads management",
  "Lead generation",
] as const;

export function getOrganizationSchema(options?: {
  includeOfferCatalog?: boolean;
}) {
  return {
    "@type": "ProfessionalService",
    "@id": ORGANIZATION_ID,
    name: COMPANY_INFO.brandName,
    alternateName: COMPANY_INFO.brandIdentifier,
    url: COMPANY_INFO.websiteUrl,
    logo: COMPANY_INFO.logoUrl,
    image: COMPANY_INFO.logoUrl,
    description: ORGANIZATION_DESCRIPTION,
    telephone: COMPANY_INFO.phone,
    email: COMPANY_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY_INFO.streetAddress,
      addressLocality: "Dubai",
      addressRegion: "Dubai",
      addressCountry: "AE",
    },
    areaServed: {
      "@type": "Country",
      name: "United Arab Emirates",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: COMPANY_INFO.phone,
      email: COMPANY_INFO.email,
      contactType: "customer service",
    },
    openingHoursSpecification: COMPANY_INFO.businessHours.schemaSpec,
    sameAs: [
      COMPANY_INFO.socials.facebook,
      COMPANY_INFO.socials.instagram,
      COMPANY_INFO.socials.linkedin,
      COMPANY_INFO.socials.youtube,
    ],
    priceRange: "$$",
    ...(options?.includeOfferCatalog
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Digital Marketing Services in Dubai",
            itemListElement: OFFER_CATALOG_SERVICES.map((serviceName) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: serviceName,
              },
            })),
          },
        }
      : {}),
  };
}

export function getWebsiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: COMPANY_INFO.brandIdentifier,
    alternateName: COMPANY_INFO.brandName,
    url: COMPANY_INFO.websiteUrl,
    description: ORGANIZATION_DESCRIPTION,
    publisher: {
      "@id": ORGANIZATION_ID,
    },
  };
}
