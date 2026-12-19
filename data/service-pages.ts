export type ServiceSlug =
  | "seo"
  | "social-media"
  | "video-production"
  | "web-development"
  | "paid-ads"
  | "logo-brand-design";

export interface ServiceDeliverableBlock {
  number: string;
  title: string;
  description: string;
}

export interface ServiceWorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceClientReference {
  name: string;
  industry: string;
  scope: string;
  websiteUrl?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface ServiceExtraSection {
  id: string;
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  ctaLabel?: string;
  ctaHref?: string;
}

export interface ServiceFAQItem {
  question: string;
  answer: string;
}

export interface RelatedServiceItem {
  title: string;
  href: string;
  description: string;
}

export interface ServicePageContent {
  slug: ServiceSlug;
  canonicalUrl: string;
  navLabel: string;
  breadcrumbName: string;
  seoTitle: string;
  metaDescription: string;
  serviceType: string;
  eyebrow: string;
  h1: string;
  heroSummary: string;
  heroNote?: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  capabilitiesEyebrow: string;
  capabilitiesHeading: string;
  capabilitiesIntro: string;
  deliverables: ServiceDeliverableBlock[];
  extraSection?: ServiceExtraSection;
  processEyebrow: string;
  processHeading: string;
  processIntro: string;
  workflowSteps: ServiceWorkflowStep[];
  audienceEyebrow: string;
  audienceHeading: string;
  audienceParagraphs: string[];
  clientReferences: ServiceClientReference[];
  faqEyebrow: string;
  faqHeading: string;
  faqs: ServiceFAQItem[];
  relatedServices: RelatedServiceItem[];
  finalCtaEyebrow: string;
  finalCtaHeading: string;
  finalCtaDescription: string;
}

export const SERVICE_PAGES: Record<ServiceSlug, ServicePageContent> = {
  seo: {
    slug: "seo",
    canonicalUrl: "https://ninetoninehub.com/seo",
    navLabel: "SEO Services",
    breadcrumbName: "SEO Services in Dubai",
    seoTitle: "SEO Services in Dubai for Business Growth | Nine to Nine Hub",
    metaDescription:
      "Nine to Nine Hub offers technical SEO, keyword strategy, on-page optimisation and Google Business Profile management in Dubai. Get a free quote.",
    serviceType: "Search Engine Optimization & Local SEO",
    eyebrow: "// ORGANIC SEARCH & LOCAL VISIBILITY",
    h1: "SEO Services in Dubai",
    heroSummary:
      "Nine to Nine Hub helps businesses across Dubai and the UAE improve how customers discover their websites on Google. We pair technical website optimisation and keyword mapping with Google Business Profile management to strengthen organic search and Google Maps visibility.",
    primaryCtaLabel: "Request an SEO Proposal",
    secondaryCtaLabel: "Explore SEO Deliverables",
    secondaryCtaHref: "#service-capabilities",
    capabilitiesEyebrow: "// WHAT OUR SEO SERVICE COVERS",
    capabilitiesHeading: "Technical SEO, On-Page Structure & Local Maps",
    capabilitiesIntro:
      "Search visibility depends on clean site architecture, clear page topics and accurate local business signals working together.",
    deliverables: [
      {
        number: "01",
        title: "Technical SEO & Site Health",
        description:
          "We inspect how search crawlers access your pages, resolve indexing and structure issues, improve metadata consistency and ensure important content loads in server-rendered HTML.",
      },
      {
        number: "02",
        title: "Keyword Strategy & Mapping",
        description:
          "We research how buyers in Dubai and across the UAE search for your services, then map distinct search topics to dedicated pages so pages reinforce rather than compete with each other.",
      },
      {
        number: "03",
        title: "On-Page Optimisation",
        description:
          "We refine page titles, meta descriptions, heading hierarchy, internal links and body copy so both visitors and search engines understand each page immediately.",
      },
      {
        number: "04",
        title: "Google Business Profile & Maps Visibility",
        description:
          "We set up and optimise your Google Business Profile, align name, address and phone details (NAP synchronisation), apply geotagged content practices and support review management workflows.",
      },
    ],
    processEyebrow: "// SEARCH WORKFLOW",
    processHeading: "How We Plan and Execute SEO Campaigns",
    processIntro:
      "Rather than chasing shortcuts, our Dubai SEO team works through a structured sequence designed for steady organic search visibility.",
    workflowSteps: [
      {
        step: "01",
        title: "Technical & Search Review",
        description:
          "We examine your current website structure, indexability, metadata and existing keyword footprint across Dubai and UAE searches.",
      },
      {
        step: "02",
        title: "Priority & Keyword Plan",
        description:
          "We map high-intent service keywords to dedicated URLs and prioritise technical fixes that remove crawling or rendering blockers first.",
      },
      {
        step: "03",
        title: "On-Page & Local Implementation",
        description:
          "We update headings, internal link paths, structured data and your Google Business Profile details so local and organic signals stay aligned.",
      },
      {
        step: "04",
        title: "Search Visibility Tracking",
        description:
          "We monitor organic search impressions, click behaviour and local listing activity, explaining next priorities in plain language.",
      },
    ],
    audienceEyebrow: "// BUILT FOR UAE BUSINESSES",
    audienceHeading: "Verified Search Work for Regional Brands",
    audienceParagraphs: [
      "Our SEO and Google Business Profile services support hospitality, travel and charter, corporate advisory and commercial service brands looking to strengthen organic discovery across the UAE.",
      "Within our UAE portfolio, Nine to Nine Hub has delivered search engine optimization for Go Bus Tourism and combined search optimization with Google Business Profile management for Tiger Yacht.",
    ],
    clientReferences: [
      {
        name: "Go Bus Tourism",
        industry: "Travel & Tourism",
        scope: "Search Engine Optimization & digital visibility strategy",
      },
      {
        name: "Tiger Yacht",
        industry: "Travel & Tourism",
        scope: "Search Engine Optimization & Google Business Profile (GMB)",
      },
    ],
    faqEyebrow: "// SEO QUESTIONS",
    faqHeading: "SEO Services in Dubai: Frequently Asked Questions",
    faqs: [
      {
        question: "Do you handle both website SEO and Google Business Profile?",
        answer:
          "Yes. Our SEO work covers technical website optimisation, keyword mapping and on-page improvements alongside Google Business Profile setup, local map pack optimisation and NAP consistency.",
      },
      {
        question: "Can you optimise my existing website without rebuilding it?",
        answer:
          "In most cases, yes. We review your current website first, fix technical barriers and improve headings, metadata, internal linking and page content where it already stands.",
      },
      {
        question: "Do you guarantee first-page Google rankings?",
        answer:
          "No. Search rankings depend on competition, website history and Google algorithm updates, so nobody can honestly guarantee a specific ranking position. We set clear priorities and share progress transparently.",
      },
      {
        question: "How does SEO work alongside web development and content?",
        answer:
          "When SEO and web development are planned together by our team, page speed, heading hierarchy and dedicated service routes are built cleanly from day one rather than fixed afterward.",
      },
    ],
    relatedServices: [
      {
        title: "Web Development",
        href: "/web-development",
        description: "Fast, responsive layouts structured cleanly for search crawlers and enquiries.",
      },
      {
        title: "Paid Advertising",
        href: "/paid-ads",
        description: "Capture immediate search demand on Google alongside long-term organic SEO.",
      },
      {
        title: "Packages & Overview",
        href: "/digital-marketing-services-dubai#packages",
        description: "Compare standalone Basic and Advanced SEO options with full growth retainers.",
      },
    ],
    finalCtaEyebrow: "// IMPROVE ORGANIC DISCOVERY",
    finalCtaHeading: "Ready for an SEO Review of Your Website?",
    finalCtaDescription:
      "Share your domain and business goals with our Dubai team to receive a tailored proposal covering technical SEO, on-page structure and Google Business Profile visibility.",
  },

  "social-media": {
    slug: "social-media",
    canonicalUrl: "https://ninetoninehub.com/social-media",
    navLabel: "Social Media Marketing",
    breadcrumbName: "Social Media Marketing",
    seoTitle: "Social Media Marketing Agency in Dubai | Nine to Nine Hub",
    metaDescription:
      "Grow your UAE brand with social media marketing in Dubai: posters, carousels, reels, monthly calendars, scheduling and community management.",
    serviceType: "Social Media Management & Content Creation",
    eyebrow: "// SOCIAL CHANNELS & BRAND CONSISTENCY",
    h1: "Social Media Marketing in Dubai",
    heroSummary:
      "Nine to Nine Hub manages social media channels for Dubai and GCC businesses that want a consistent, on-brand presence. From custom posters, carousels and short-form reels to monthly content calendars, scheduling and community engagement, our team handles end-to-end execution.",
    primaryCtaLabel: "Plan Your Social Calendar",
    secondaryCtaLabel: "See Social Deliverables",
    secondaryCtaHref: "#service-capabilities",
    capabilitiesEyebrow: "// WHAT OUR SOCIAL SERVICE INCLUDES",
    capabilitiesHeading: "Content Creation, Scheduling & Community Management",
    capabilitiesIntro:
      "Consistent social media combines planned visual storytelling with reliable daily publishing and responsive audience interaction.",
    deliverables: [
      {
        number: "01",
        title: "Posters, Carousels & Feed Curation",
        description:
          "We design custom branded posters and high-clarity carousels shaped around your offers, brand palette and target audience across UAE feeds.",
      },
      {
        number: "02",
        title: "Short-Form Reels & Creative Assets",
        description:
          "Our creative and video team plans, edits and formats short-form reels tailored for vertical viewing alongside visual graphics for regular feed cadence.",
      },
      {
        number: "03",
        title: "Monthly Content Calendars & Scheduling",
        description:
          "Every campaign follows a monthly content calendar with planned topics, seasonal timing and consistent post scheduling so your channels stay active.",
      },
      {
        number: "04",
        title: "Community Engagement & Multi-Platform Handling",
        description:
          "We support DM handling, active audience engagement, Instagram automation workflows and channel management across Instagram, Facebook, Google Business Profile, YouTube, TikTok and LinkedIn (in enterprise retainers).",
      },
    ],
    processEyebrow: "// EDITORIAL CADENCE",
    processHeading: "How We Manage Your Social Media Channels",
    processIntro:
      "We align visual design, video shoots and publishing rhythm into a single monthly workflow with clear approval checkpoints.",
    workflowSteps: [
      {
        step: "01",
        title: "Channel & Brand Alignment",
        description:
          "We review your active profiles, visual identity and audience across Dubai and the wider GCC to set clear content pillars.",
      },
      {
        step: "02",
        title: "Monthly Content Calendar",
        description:
          "We map upcoming posts, posters, carousels and reel concepts into an organised schedule tied to your business promotions.",
      },
      {
        step: "03",
        title: "Design, Editing & Publishing",
        description:
          "Our designers and editors produce feed graphics and short reels, then schedule posts and maintain profile presentation.",
      },
      {
        step: "04",
        title: "Engagement & Monthly Review",
        description:
          "We monitor audience interactions, support DM engagement and refine future creative formats based on monthly editorial insights.",
      },
    ],
    audienceEyebrow: "// ACTIVE BRAND MANAGEMENT",
    audienceHeading: "Social Media Campaigns Across Diverse UAE Sectors",
    audienceParagraphs: [
      "Our social media management supports restaurants, food retail, commercial construction suppliers, travel agencies, yacht charters and corporate advisory firms operating in the UAE.",
      "Nine to Nine Hub manages multi-format content calendars, posters, carousels and multi-platform handling for clients including Beyond Numbers, BlueMoon, Curry Xpress, Kanz Al Arab, Noor Altrhal, Taza Biryani, Taza Meat Shop and Tiger Yacht.",
    ],
    clientReferences: [
      {
        name: "Taza Biryani & Curry Xpress",
        industry: "Restaurants",
        scope: "Social media management, content strategy, posters & carousels",
      },
      {
        name: "BlueMoon & Kanz Al Arab",
        industry: "Construction",
        scope: "Commercial social media handling, posters & carousels",
      },
      {
        name: "Beyond Numbers",
        industry: "Corporate / Tax",
        scope: "Dedicated account handling, posters & carousels",
      },
      {
        name: "Tiger Yacht & Noor Altrhal",
        industry: "Travel & Tourism",
        scope: "Multi-platform content creation & Instagram automation",
      },
    ],
    faqEyebrow: "// SOCIAL MEDIA QUESTIONS",
    faqHeading: "Social Media Marketing: Frequently Asked Questions",
    faqs: [
      {
        question: "Which platforms can Nine to Nine Hub manage?",
        answer:
          "Depending on your plan and audience, we handle Instagram, Facebook, Google Business Profile, YouTube, TikTok and LinkedIn (included in our Ultimate Enterprise package). We recommend the platforms where your buyers spend time.",
      },
      {
        question: "Do you create all the posters, carousels and reels?",
        answer:
          "Yes. Graphic design, feed curation, monthly content calendars and video editing are built into our social media deliverables, paired with on-site video shoots in our growth packages.",
      },
      {
        question: "What deliverables are included in your social media retainers?",
        answer:
          "Our Starter, Business Scale and Ultimate Enterprise retainers scale from 8 posters and 6 reels up to 12 posters and 12 reels per month, alongside monthly strategy, community management and weekly in-person client visits.",
      },
      {
        question: "Can paid social advertising run alongside organic channel management?",
        answer:
          "Yes. Our paid advertising specialists can run targeted Meta and TikTok campaigns alongside your organic content calendar, with ad spend handled separately by the client.",
      },
    ],
    relatedServices: [
      {
        title: "Video Production",
        href: "/video-production",
        description: "On-site shoots and dynamic reels designed specifically for social feeds.",
      },
      {
        title: "Paid Advertising",
        href: "/paid-ads",
        description: "Promote high-performing creative on Meta and TikTok to targeted UAE audiences.",
      },
      {
        title: "Growth Packages",
        href: "/digital-marketing-services-dubai#packages",
        description: "Compare Starter, Business Scale and Ultimate Enterprise retainer deliverables.",
      },
    ],
    finalCtaEyebrow: "// STAY CONSISTENT ONLINE",
    finalCtaHeading: "Want a Cohesive Social Presence in Dubai?",
    finalCtaDescription:
      "Tell our team which platforms matter most to your business and we will prepare a social media proposal aligned with your goals.",
  },

  "video-production": {
    slug: "video-production",
    canonicalUrl: "https://ninetoninehub.com/video-production",
    navLabel: "Video Production",
    breadcrumbName: "Video Production",
    seoTitle: "Video Production Company in Dubai | Nine to Nine Hub",
    metaDescription:
      "Video production in Dubai by Nine to Nine Hub: on-site shoots, creative scripting, editing, motion graphics and promotional reels. Get a quote.",
    serviceType: "Video Production, Editing & Promotional Reels",
    eyebrow: "// ON-SITE SHOOTS & REELS",
    h1: "Video Production in Dubai",
    heroSummary:
      "Nine to Nine Hub produces promotional reels and branded video content for businesses across Dubai and the UAE. From creative scripting and visual direction to on-site shooting, editing and motion graphics, we prepare video assets ready for Reels, YouTube and social campaigns.",
    primaryCtaLabel: "Book a Video Consultation",
    secondaryCtaLabel: "Review Video Capabilities",
    secondaryCtaHref: "#service-capabilities",
    capabilitiesEyebrow: "// PRODUCTION CAPABILITIES",
    capabilitiesHeading: "Scripting, On-Site Filming, Editing & Motion Graphics",
    capabilitiesIntro:
      "Strong commercial video connects thoughtful pre-production planning with crisp editing tailored for modern social and web platforms.",
    deliverables: [
      {
        number: "01",
        title: "Creative Scripting & Visual Direction",
        description:
          "Before cameras arrive on location, we plan the concept direction, hook structure and shot sequence so every shoot day stays focused on clear brand messaging.",
      },
      {
        number: "02",
        title: "On-Site Video Shooting",
        description:
          "Our production crew conducts on-site shoots using professional equipment to capture authentic restaurant kitchens, travel experiences, corporate environments and customer-facing spaces.",
      },
      {
        number: "03",
        title: "Professional Editing & Motion Graphics",
        description:
          "We transform raw footage into paced edits with clean colour balance, sound finishing, typography overlays and motion graphics.",
      },
      {
        number: "04",
        title: "Promotional Reels & Channel Distribution",
        description:
          "Final cuts are formatted specifically for Instagram Reels, YouTube and multi-platform social campaigns so creative assets integrate directly into your broader marketing plan.",
      },
    ],
    extraSection: {
      id: "outdoor-shoots",
      eyebrow: "// ON-LOCATION PHOTO & VIDEO",
      heading: "Outdoor Shoots",
      paragraphs: [
        "Outdoor shoots are photo and video sessions planned and filmed on location for a brand's website, social media channels and ads.",
        "Nine to Nine Hub aligns on-location filming and visual framing with your broader content plan so the resulting photo and video assets fit seamlessly across your social feeds, website pages and ad campaigns.",
      ],
      ctaLabel: "Enquire About Outdoor Shoots",
      ctaHref: "/contact",
    },
    processEyebrow: "// STUDIO TO FEED WORKFLOW",
    processHeading: "How Our Video Production Process Works",
    processIntro:
      "Having scripting, filming, editing and social distribution under one roof keeps creative turnaround focused and consistent.",
    workflowSteps: [
      {
        step: "01",
        title: "Concept & Brief",
        description:
          "We define what the videos need to communicate, where they will be published and which products or spaces take priority.",
      },
      {
        step: "02",
        title: "Scripting & Shot Planning",
        description:
          "Our team prepares visual direction and structured shot lists so filming at your Dubai venue runs smoothly.",
      },
      {
        step: "03",
        title: "On-Site Shoot Day",
        description:
          "We film raw scenes on location with our production equipment, capturing multiple angles and reel-ready sequences.",
      },
      {
        step: "04",
        title: "Editing, Motion & Delivery",
        description:
          "We edit the footage, add motion graphics and deliver polished promotional reels prepared for publication.",
      },
    ],
    audienceEyebrow: "// PRODUCTION IN PRACTICE",
    audienceHeading: "Verified Video Work Across UAE Restaurants, Travel & Corporate Brands",
    audienceParagraphs: [
      "Video lets prospective customers experience your food, venue, fleet or advisory service before they ever send an enquiry. Nine to Nine Hub handles video shooting, editing and promotion as standalone shoots or part of ongoing retainers.",
      "Our video production portfolio spans dining, food retail, travel and corporate services, with completed campaigns for Taza Biryani, Taza Meat Shop, Curry Xpress, Vasanta Bhavan, Noor Altrhal, Tiger Yacht and DocView.",
    ],
    clientReferences: [
      {
        name: "Taza Biryani & Taza Meat Shop",
        industry: "Restaurants & Food Retail",
        scope: "Video production, on-site shoots & promotional reels",
      },
      {
        name: "Curry Xpress & Vasanta Bhavan",
        industry: "Restaurants",
        scope: "Dining video shooting, editing & reel campaigns",
      },
      {
        name: "Noor Altrhal & Tiger Yacht",
        industry: "Travel & Tourism",
        scope: "Travel & charter video production & promotion",
      },
      {
        name: "DocView",
        industry: "Corporate Services",
        scope: "Corporate video production supporting performance campaigns",
      },
    ],
    faqEyebrow: "// VIDEO PRODUCTION QUESTIONS",
    faqHeading: "Video Production: Frequently Asked Questions",
    faqs: [
      {
        question: "Do you handle both the on-site filming and post-production editing?",
        answer:
          "Yes. Our team handles concept direction, scripting, raw on-site shooting, professional editing and motion graphics under one workflow.",
      },
      {
        question: "How many shoot days are included in your ongoing retainers?",
        answer:
          "Our Starter Growth package includes 1 day of on-site video shooting alongside 6 edited reels per month, while Business Scale and Ultimate Enterprise include 2 shoot days with 8 or 12 edited reels respectively. Standalone video shoots are also available.",
      },
      {
        question: "What platforms are the finished videos formatted for?",
        answer:
          "Every deliverable is prepared for Reels, YouTube and social media campaigns, and can also be paired with targeted video promotion.",
      },
      {
        question: "Can we combine video production with social media and paid ads?",
        answer:
          "Yes. Many UAE clients bundle video shoots with our social media management and Meta or TikTok paid campaigns so fresh visual assets continuously feed organic and paid channels.",
      },
    ],
    relatedServices: [
      {
        title: "Social Media Marketing",
        href: "/social-media",
        description: "Turn regular video shoots into a steady calendar of reels, posters and carousels.",
      },
      {
        title: "Paid Advertising",
        href: "/paid-ads",
        description: "Use short-form promotional videos inside Meta and TikTok ad campaigns.",
      },
      {
        title: "Portfolio & Case Studies",
        href: "/portfolio",
        description: "Explore the restaurants, travel operators and corporate brands we film for.",
      },
    ],
    finalCtaEyebrow: "// PLAN YOUR NEXT SHOOT",
    finalCtaHeading: "Ready to Plan Promotional Videos for Your Brand?",
    finalCtaDescription:
      "Tell us about your venue, products or upcoming campaign and our Dubai production team will outline a tailored video proposal.",
  },

  "web-development": {
    slug: "web-development",
    canonicalUrl: "https://ninetoninehub.com/web-development",
    navLabel: "Web Development",
    breadcrumbName: "Web Development",
    seoTitle: "Web Development Company in Dubai | Nine to Nine Hub",
    metaDescription:
      "Custom web design, UX architecture, responsive websites and backend integration in Dubai by Nine to Nine Hub. Request a free project quote.",
    serviceType: "Custom Web Design & Website Development",
    eyebrow: "// UX ARCHITECTURE & WEB ENGINEERING",
    h1: "Web Development in Dubai",
    heroSummary:
      "Nine to Nine Hub designs and develops custom, responsive websites for Dubai and UAE businesses. We bring custom web design, UX architecture, mobile-friendly development, high-converting page layouts and backend integration together so visitors understand your offer and enquire easily.",
    primaryCtaLabel: "Discuss Your Website Project",
    secondaryCtaLabel: "Explore Web Deliverables",
    secondaryCtaHref: "#service-capabilities",
    capabilitiesEyebrow: "// WEB DEVELOPMENT DELIVERABLES",
    capabilitiesHeading: "Custom Web Design, Responsive Builds & Backend Integration",
    capabilitiesIntro:
      "Every marketing campaign sends buyers to your website, so layout clarity, mobile usability and clean engineering work together.",
    deliverables: [
      {
        number: "01",
        title: "Custom Web Design & Visual Identity Alignment",
        description:
          "We design bespoke layouts tailored to your brand palette and positioning, paired with companion Logo & Brand Design when a company is refreshing its visual identity.",
      },
      {
        number: "02",
        title: "UX Architecture & High-Converting Layouts",
        description:
          "Pages are structured around logical navigation, scannable sections and accessible contact CTAs that guide UAE visitors toward sending an enquiry.",
      },
      {
        number: "03",
        title: "Responsive & Mobile-Friendly Development",
        description:
          "We build with modern web engineering including Next.js and responsive layouts tested across mobile phones, tablets and desktop viewports.",
      },
      {
        number: "04",
        title: "Backend & Infrastructure Integration",
        description:
          "From contact form endpoints and analytics setup to structured operational back-ends such as travel itinerary and admin workflows, we connect the infrastructure your business needs.",
      },
    ],
    processEyebrow: "// BUILD METHODOLOGY",
    processHeading: "How We Design and Launch Your Website",
    processIntro:
      "Our design and web engineering specialists coordinate page structure, SEO fundamentals and interactive quality before launch.",
    workflowSteps: [
      {
        step: "01",
        title: "Scope & UX Planning",
        description:
          "We map your required pages, target customer journeys, enquiry paths and technical or backend needs.",
      },
      {
        step: "02",
        title: "Interface & Layout Design",
        description:
          "We craft custom responsive layouts that present your services clearly across desktop and mobile screens.",
      },
      {
        step: "03",
        title: "Frontend & Backend Build",
        description:
          "Our developers build the site architecture, connect forms and infrastructure, and verify clean server-rendered headings and metadata.",
      },
      {
        step: "04",
        title: "Testing & Go-Live",
        description:
          "We verify cross-device responsiveness, form behaviour and search crawlability prior to launch.",
      },
    ],
    audienceEyebrow: "// LAUNCHED UAE WEBSITES",
    audienceHeading: "Verified Web Projects Delivered by Nine to Nine Hub",
    audienceParagraphs: [
      "Whether a business needs a focused corporate presence or a multi-service digital platform integrated with operational workflows, we build around practical business requirements.",
      "Completed website builds in our portfolio include Noor Altrhal (custom travel website design, brand logo, infrastructure setup, itinerary and backend support), Kanz Al Arab (website design and logo identity) and BlueMoon (website design paired with content strategy).",
    ],
    clientReferences: [
      {
        name: "Noor Altrhal",
        industry: "Travel & Tourism",
        scope: "Website design, logo design, infrastructure setup, itinerary & backend support",
        websiteUrl: "https://nooraltrhal.com",
      },
      {
        name: "Kanz Al Arab",
        industry: "Construction",
        scope: "Website design, logo design & social media handling",
        websiteUrl: "https://kanzalarab.ae",
      },
      {
        name: "BlueMoon",
        industry: "Construction",
        scope: "Website design, social media management & content strategy",
        websiteUrl: "https://bluemoonsteelfab.ae",
      },
    ],
    faqEyebrow: "// WEB DEVELOPMENT QUESTIONS",
    faqHeading: "Web Development: Frequently Asked Questions",
    faqs: [
      {
        question: "Do you build custom websites rather than relying on generic templates?",
        answer:
          "Yes. Every website project is built around custom web design, tailored UX architecture and responsive mobile-friendly development fitted to your brand and business objectives.",
      },
      {
        question: "Can you also design our brand logo alongside a new website?",
        answer:
          "Yes. Several of our web clients, including Noor Altrhal and Kanz Al Arab, paired Logo & Brand Design directly with their custom website build.",
      },
      {
        question: "Are the websites built with SEO structure in mind?",
        answer:
          "Yes. We collaborate closely with our SEO specialists so clean heading hierarchy, descriptive metadata, canonical tags and server-rendered text are built into your site from the start.",
      },
      {
        question: "Can you handle backend integration as well as frontend design?",
        answer:
          "Yes. Beyond responsive UI development, our scope includes backend and infrastructure integration tailored to how your team captures enquiries or manages operations.",
      },
    ],
    relatedServices: [
      {
        title: "SEO Services in Dubai",
        href: "/seo",
        description: "Align site architecture, headings and on-page copy with UAE search demand.",
      },
      {
        title: "Paid Advertising",
        href: "/paid-ads",
        description: "Send paid Google, Meta and TikTok traffic to responsive, focused landing layouts.",
      },
      {
        title: "Portfolio & Case Studies",
        href: "/portfolio",
        description: "Inspect live websites delivered for Noor Altrhal, Kanz Al Arab and BlueMoon.",
      },
    ],
    finalCtaEyebrow: "// BUILD YOUR PLATFORM",
    finalCtaHeading: "Planning a New Website for Your UAE Brand?",
    finalCtaDescription:
      "Share your goals and required pages with our team and we will send a custom web development proposal.",
  },

  "paid-ads": {
    slug: "paid-ads",
    canonicalUrl: "https://ninetoninehub.com/paid-ads",
    navLabel: "Paid Advertising",
    breadcrumbName: "Paid Advertising",
    seoTitle: "Paid Ads and PPC Agency in Dubai | Nine to Nine Hub",
    metaDescription:
      "Google Ads, Meta Ads and TikTok Ads management in Dubai by Nine to Nine Hub: targeting, A/B testing and optimisation. Client covers ad spend.",
    serviceType: "Paid Advertising & Performance Marketing",
    eyebrow: "// PAID ACQUISITION & CAMPAIGN OPTIMISATION",
    h1: "Paid Advertising in Dubai",
    heroSummary:
      "Nine to Nine Hub plans, launches and optimises paid advertising campaigns across Google Ads, Meta Ads (Instagram and Facebook) and TikTok Ads for Dubai and UAE businesses. We focus on audience targeting, ad creative A/B testing and ongoing campaign optimisation, with advertising spend handled separately by the client.",
    heroNote:
      "Transparent billing note: All paid media budgets (advertising spend) are paid directly and handled separately by the client.",
    primaryCtaLabel: "Request a Paid Ads Proposal",
    secondaryCtaLabel: "Explore Ad Platforms",
    secondaryCtaHref: "#service-capabilities",
    capabilitiesEyebrow: "// ADVERTISING CAPABILITIES",
    capabilitiesHeading: "Google Ads, Meta Ads, TikTok Ads & Creative Testing",
    capabilitiesIntro:
      "Effective paid acquisition matches the right platform and audience segmentation with tested creative and clear enquiry funnels.",
    deliverables: [
      {
        number: "01",
        title: "Multi-Platform Campaign Setup",
        description:
          "We configure and structure paid campaigns on Google Ads, Meta (Instagram and Facebook) and TikTok tailored to your target locations, offers and buyer intent.",
      },
      {
        number: "02",
        title: "Audience Segmentation & Targeting",
        description:
          "Campaigns are segmented by geography across Dubai and the UAE, audience interests and search intent so budgets concentrate on relevant prospective customers.",
      },
      {
        number: "03",
        title: "Ad Creative A/B Testing",
        description:
          "We test messaging variations, static posters and short-form video creatives to identify which combinations drive stronger engagement and qualified enquiries.",
      },
      {
        number: "04",
        title: "Ongoing Optimisation & Lead Funnels",
        description:
          "We continuously review campaign metrics to refine bids, audiences and companion Lead Generation funnels, keeping you clearly informed of how campaigns perform. Ad spend is always handled separately by the client.",
      },
    ],
    processEyebrow: "// CAMPAIGN EXECUTION",
    processHeading: "How We Manage Paid Ad Campaigns",
    processIntro:
      "Every campaign starts with clear goals, disciplined setup and steady optimisation rather than guesswork.",
    workflowSteps: [
      {
        step: "01",
        title: "Objective & Platform Selection",
        description:
          "We align on whether enquiries come best from active Google searches or visual discovery on Meta and TikTok.",
      },
      {
        step: "02",
        title: "Targeting, Funnels & Creative",
        description:
          "We set up campaign structure, audience segments and paired ad creatives or promotional reels ready for testing.",
      },
      {
        step: "03",
        title: "A/B Testing & Launch",
        description:
          "We launch controlled ad variations to compare creative hooks and audience responsiveness under your separate media budget.",
      },
      {
        step: "04",
        title: "Review & Budget Refinement",
        description:
          "We monitor performance data, refine targeting and creative assets, and report campaign progress transparently.",
      },
    ],
    audienceEyebrow: "// PERFORMANCE MARKETING IN ACTION",
    audienceHeading: "Paid Media & Lead Generation for Dubai Businesses",
    audienceParagraphs: [
      "Paid advertising works for UAE companies that want immediate campaign visibility on Google search results or across Instagram, Facebook and TikTok feeds while longer-term organic SEO builds momentum.",
      "Within our verified portfolio, Nine to Nine Hub delivers performance marketing and lead generation campaigns for DocView alongside ongoing paid ads management across our Starter, Business Scale and Ultimate Enterprise marketing packages (with ad spend handled separately by the client).",
    ],
    clientReferences: [
      {
        name: "DocView",
        industry: "Corporate Services",
        scope: "Performance marketing, lead generation funnels & video production",
      },
    ],
    faqEyebrow: "// PAID ADS QUESTIONS",
    faqHeading: "Paid Advertising: Frequently Asked Questions",
    faqs: [
      {
        question: "Which paid advertising platforms does Nine to Nine Hub manage?",
        answer:
          "We set up and optimise paid campaigns across Google Ads, Meta Ads (Facebook and Instagram) and TikTok Ads.",
      },
      {
        question: "Is the advertising budget included in your management fee or package?",
        answer:
          "No. Across both standalone campaigns and our Starter, Business Scale and Ultimate Enterprise packages, advertising spend is handled separately by the client directly with the ad platforms.",
      },
      {
        question: "Do you guarantee a fixed return on ad spend or number of leads?",
        answer:
          "No. Advertising outcomes depend on market competition, offer strength, landing experience and media budget, so nobody can honestly guarantee specific ROAS or lead volume. We focus on careful targeting, A/B testing and clear reporting.",
      },
      {
        question: "Can paid ads be paired with video production and web pages?",
        answer:
          "Yes. Our team produces promotional reels for Meta and TikTok campaigns and builds conversion-focused website layouts so ads and landing pages work seamlessly together.",
      },
    ],
    relatedServices: [
      {
        title: "SEO Services in Dubai",
        href: "/seo",
        description: "Build lasting organic Google search visibility alongside paid search campaigns.",
      },
      {
        title: "Video Production",
        href: "/video-production",
        description: "Produce scroll-stopping video ads and reels for Meta and TikTok campaigns.",
      },
      {
        title: "Packages & Overview",
        href: "/digital-marketing-services-dubai#packages",
        description: "See how Paid Ads Management integrates into our monthly growth packages.",
      },
    ],
    finalCtaEyebrow: "// LAUNCH TARGETED CAMPAIGNS",
    finalCtaHeading: "Ready to Plan Your Next Paid Campaign in Dubai?",
    finalCtaDescription:
      "Tell us your business goals and preferred platforms, and our team will prepare a tailored paid advertising proposal.",
  },

  "logo-brand-design": {
    slug: "logo-brand-design",
    canonicalUrl: "https://ninetoninehub.com/logo-brand-design",
    navLabel: "Logo & Brand Design",
    breadcrumbName: "Logo & Brand Design",
    seoTitle: "Logo and Brand Design in Dubai | Nine to Nine Hub",
    metaDescription:
      "Logo and brand design in Dubai by Nine to Nine Hub: unique logo suites, brand guidelines, typography, colour palettes and marketing collateral.",
    serviceType: "Logo Design & Brand Visual Identity",
    eyebrow: "// VISUAL IDENTITY & BRANDING",
    h1: "Logo and Brand Design in Dubai",
    heroSummary:
      "Logo and brand design creates a business's visual identity, including its logo, typography, colours and marketing materials. Nine to Nine Hub designs cohesive brand systems for companies across Dubai and the UAE so your digital channels and marketing collateral stay recognisable.",
    primaryCtaLabel: "Request a Branding Proposal",
    secondaryCtaLabel: "Explore Branding Deliverables",
    secondaryCtaHref: "#service-capabilities",
    capabilitiesEyebrow: "// BRANDING DELIVERABLES",
    capabilitiesHeading: "Logo Suites, Brand Guidelines & Visual Identity Systems",
    capabilitiesIntro:
      "Every branding engagement is structured around practical, consistent visual assets your team can apply across websites, social media and marketing collateral.",
    deliverables: [
      {
        number: "01",
        title: "Unique Logo Suite Design",
        description:
          "Bespoke vector logo design shaped around your business positioning and designed for clear legibility across digital screens and marketing formats.",
      },
      {
        number: "02",
        title: "Brand Visual Identity Systems and Brand Guidelines",
        description:
          "Structured brand visual identity systems and practical brand guidelines that keep your visual presentation consistent across every customer touchpoint.",
      },
      {
        number: "03",
        title: "Typography and Colour Palettes",
        description:
          "Thoughtfully paired typography systems and cohesive brand colour palettes built for readability and strong visual recall.",
      },
      {
        number: "04",
        title: "Marketing Collateral and Graphic Assets",
        description:
          "Supporting graphic assets and branded marketing collateral prepared to align your brand identity across social posts, carousels and website layouts.",
      },
    ],
    processEyebrow: "// BRANDING APPROACH",
    processHeading: "How We Approach Logo and Brand Design",
    processIntro:
      "Our design process connects brand positioning with practical visual systems ready for use across websites and marketing campaigns.",
    workflowSteps: [
      {
        step: "01",
        title: "Brand Understanding",
        description:
          "We learn about your business, industry, audience in the UAE and where your brand identity will be applied.",
      },
      {
        step: "02",
        title: "Visual Direction",
        description:
          "We explore visual structure, typography pairing and colour direction suited to your market positioning.",
      },
      {
        step: "03",
        title: "Identity System Design",
        description:
          "We craft your logo suite, typography, colour palette and supporting graphic assets as a unified visual system.",
      },
      {
        step: "04",
        title: "Guidelines & Asset Delivery",
        description:
          "We organise brand guidelines and final visual assets so your team can apply them consistently across channels.",
      },
    ],
    audienceEyebrow: "// BRANDING PORTFOLIO",
    audienceHeading: "Verified Logo and Branding Projects in the UAE",
    audienceParagraphs: [
      "Nine to Nine Hub supports businesses across travel and tourism, construction and hospitality in building consistent visual identities alongside their digital marketing.",
      "Our portfolio includes logo design projects for BlueMoon, Kanz Al Arab and Noor Altrhal, as well as branding and ongoing creative work for Taza Biryani.",
    ],
    clientReferences: [
      {
        name: "BlueMoon",
        industry: "Construction",
        scope: "Logo design, website design, social media management & content strategy",
        websiteUrl: "https://bluemoonsteelfab.ae",
        imageUrl: "/images/portfolio/blue.webp",
        imageAlt: "BlueMoon logo - client of Nine to Nine Hub",
      },
      {
        name: "Kanz Al Arab",
        industry: "Construction",
        scope: "Logo design, website design & social media handling",
        websiteUrl: "https://kanzalarab.ae",
        imageUrl: "/images/websites/kanzalarablogo.webp",
        imageAlt: "Kanz Al Arab logo - client of Nine to Nine Hub",
      },
      {
        name: "Noor Altrhal",
        industry: "Travel & Tourism",
        scope: "Brand logo design, website design & full travel digital ecosystem",
        websiteUrl: "https://nooraltrhal.com",
        imageUrl: "/images/websites/noorlogo.webp",
        imageAlt: "Noor Altrhal logo - client of Nine to Nine Hub",
      },
      {
        name: "Taza Biryani",
        industry: "Restaurants",
        scope: "Branding, social media management, content strategy, posters & carousels",
      },
    ],
    faqEyebrow: "// BRANDING QUESTIONS",
    faqHeading: "Logo and Brand Design: Frequently Asked Questions",
    faqs: [
      {
        question: "What does logo and brand design include at Nine to Nine Hub?",
        answer:
          "Our branding scope covers unique logo suite design, brand visual identity systems and brand guidelines, typography and colour palettes, and marketing collateral and graphic assets.",
      },
      {
        question: "Do you provide brand guidelines with the visual identity?",
        answer:
          "Yes. Brand visual identity systems and brand guidelines are part of our deliverables so your logo, typography and colours stay consistent across digital channels.",
      },
      {
        question: "Can we combine logo design with website development and social media?",
        answer:
          "Yes. Clients such as Noor Altrhal, Kanz Al Arab and BlueMoon combined logo and visual identity work directly with custom website design and social media management.",
      },
      {
        question: "How do I request a quote for logo and brand design?",
        answer:
          "Send us your project details through the contact page and our Dubai team will review your needs and prepare a free proposal.",
      },
    ],
    relatedServices: [
      {
        title: "Web Development",
        href: "/web-development",
        description: "Launch a custom, responsive website styled seamlessly around your new visual identity.",
      },
      {
        title: "Social Media Marketing",
        href: "/social-media",
        description: "Apply your brand typography, colours and graphic assets across posters and carousels.",
      },
      {
        title: "All Services Overview",
        href: "/digital-marketing-services-dubai",
        description: "Compare standalone branding with full-funnel digital marketing retainers.",
      },
    ],
    finalCtaEyebrow: "// SHAPE YOUR BRAND IDENTITY",
    finalCtaHeading: "Ready to Build a Cohesive Visual Identity in Dubai?",
    finalCtaDescription:
      "Share your business goals with our Dubai team to request a free proposal for logo and brand design.",
  },
};

export const CORE_SERVICE_LINKS = [
  { name: "All Services Overview", href: "/digital-marketing-services-dubai" },
  { name: "SEO Services in Dubai", href: "/seo" },
  { name: "Social Media Marketing", href: "/social-media" },
  { name: "Video Production", href: "/video-production" },
  { name: "Web Development", href: "/web-development" },
  { name: "Logo & Brand Design", href: "/logo-brand-design" },
  { name: "Paid Advertising", href: "/paid-ads" },
] as const;
