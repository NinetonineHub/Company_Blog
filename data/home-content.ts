export const HOMEPAGE_LAST_UPDATED_ISO = "2026-12-21";
export const HOMEPAGE_LAST_UPDATED_DISPLAY = "December 21, 2026";

export const HOMEPAGE_INTRO_TEXT =
  "Nine To Nine Hub UAE is a digital marketing and technology agency based in Dubai, United Arab Emirates. We bring social media, SEO, Google Business Profile, video, websites, branding, paid ads, lead generation and outdoor shoots together, built around strategy and measurable results for brands across the UAE.";

export interface HomepageServiceTableRow {
  service: string;
  includes: string;
  href?: string;
  linkLabel: string;
}

export const HOMEPAGE_SERVICES_TABLE_ROWS: HomepageServiceTableRow[] = [
  {
    service: "Social media management",
    includes:
      "Content creation, scheduling, community engagement, posters, carousels, editorial analytics",
    href: "/social-media",
    linkLabel: "/social-media",
  },
  {
    service: "SEO services",
    includes:
      "Technical optimization, keyword mapping, on-page enhancements, organic search visibility",
    href: "/seo",
    linkLabel: "/seo",
  },
  {
    service: "Google Business Profile",
    includes:
      "Profile setup and verification, local map pack optimization, review management, NAP sync",
    href: "/seo",
    linkLabel: "/seo (local SEO section)",
  },
  {
    service: "Video production and reels",
    includes:
      "Scripting, visual direction, on-site shoots, editing, motion graphics, reel distribution",
    href: "/video-production",
    linkLabel: "/video-production",
  },
  {
    service: "Outdoor shoots",
    includes:
      "On-location photo and video shoots for your website, social media and ads",
    href: "/video-production#outdoor-shoots",
    linkLabel: "/video-production (outdoor shoots section)",
  },
  {
    service: "Website development",
    includes:
      "Custom UX/UI design, mobile-responsive builds, high-converting layouts, backend integration",
    href: "/web-development",
    linkLabel: "/web-development",
  },
  {
    service: "Logo and brand design",
    includes:
      "Logo suites, visual identity systems, typography, colour palettes, marketing collateral",
    href: "/logo-brand-design",
    linkLabel: "/logo-brand-design",
  },
  {
    service: "Paid ads management",
    includes:
      "Google, Meta (Instagram and Facebook) and TikTok ad setup, targeting, A/B testing, ROAS optimization",
    href: "/paid-ads",
    linkLabel: "/paid-ads",
  },
  {
    service: "Lead generation",
    includes:
      "Sales funnel design, landing pages, conversion rate optimization, lead intake systems",
    href: "/paid-ads",
    linkLabel: "/paid-ads (lead generation section)",
  },
];

export const HOMEPAGE_SERVICE_DEFINITIONS: Record<string, string> = {
  "social-media-management":
    "Social media management is the planning, creation and publishing of content on a brand's channels, together with replying to followers and tracking results.",
  "seo-search-engine-optimization":
    "SEO, or search engine optimization, is the work of making a website easier for Google to understand so that it appears higher for relevant searches.",
  "google-my-business":
    "A Google Business Profile is the free listing that shows a business on Google Search and Maps; managing it covers setup, verification, local map pack optimization and reviews.",
  "video-promotion":
    "Video production is the process of planning, shooting and editing video, such as reels, brand films and ads, for a brand's website and channels.",
  "outdoor-shoots":
    "Outdoor shoots are photo and video sessions planned and filmed on location for a brand's website, social media channels and ads.",
  "website-creation":
    "Website development is the design and build of a website so that it works on mobile, loads quickly and makes it easy for visitors to contact the business.",
  "logo-visual-design":
    "Logo and brand design creates a business's visual identity, including its logo, typography, colours and marketing materials.",
  "ads-management":
    "Paid ads management is the setup and ongoing optimization of advertising on platforms such as Google, Meta and TikTok to reach chosen audiences.",
  "lead-generation":
    "Lead generation is the process of attracting potential customers and capturing their contact details through landing pages, sales funnels and intake forms.",
};
