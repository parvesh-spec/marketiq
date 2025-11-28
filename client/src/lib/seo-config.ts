export interface PageSEO {
  title: string;
  description: string;
  keywords: string[];
  canonical: string;
  ogImage?: string;
  ogType?: string;
  noindex?: boolean;
}

export const SITE_CONFIG = {
  siteName: "MarketIQ",
  siteUrl: "https://marketiq.click",
  defaultOgImage: "/favicon.jpeg",
  company: {
    name: "GLINETECH TECHNOLOGY PRIVATE LIMITED",
    brand: "MarketIQ",
    email: "support@marketiq.click",
    phone: "+91 70427 40180",
    address: {
      street: "454 SURYA VIHAR PART 2",
      locality: "Amarnagar",
      city: "Faridabad",
      state: "Haryana",
      postalCode: "121003",
      country: "India"
    },
    socialLinks: {
      website: "https://marketiq.click"
    }
  }
};

export const PAGE_SEO: Record<string, PageSEO> = {
  home: {
    title: "MarketIQ - Digital Marketing Agency India | Meta Ads, Google Ads, Lead Generation",
    description: "MarketIQ is a leading digital marketing agency in India offering Meta Ads, Google Ads, Lead Generation, Website Development, and CRM Automation services. Get 10x ROI on your marketing.",
    keywords: [
      "digital marketing agency India",
      "Meta Ads agency",
      "Google Ads management",
      "lead generation services",
      "website development company",
      "marketing automation",
      "Faridabad digital marketing"
    ],
    canonical: "/",
    ogType: "website"
  },
  
  services: {
    title: "Digital Marketing Services | Meta Ads, Google Ads, SEO, Web Development - MarketIQ",
    description: "Explore our comprehensive digital marketing services including Meta Ads management, Google Ads campaigns, SEO optimization, website development, and lead generation solutions.",
    keywords: [
      "digital marketing services",
      "Meta Ads services",
      "Google Ads management services",
      "SEO services India",
      "web development services",
      "lead generation company"
    ],
    canonical: "/services",
    ogType: "website"
  },
  
  contact: {
    title: "Contact MarketIQ | Get Free Marketing Consultation",
    description: "Contact MarketIQ for a free digital marketing consultation. We help businesses grow with Meta Ads, Google Ads, lead generation, and website development services.",
    keywords: [
      "contact digital marketing agency",
      "marketing consultation",
      "free marketing audit",
      "digital marketing quote"
    ],
    canonical: "/contact",
    ogType: "website"
  },
  
  websiteDevelopment: {
    title: "Professional Website Development ₹15,000 | 24 Hours Delivery - MarketIQ",
    description: "Get a professional, conversion-focused website for just ₹15,000 with 24-hour delivery. Includes domain, hosting, SEO optimization, WhatsApp integration, and complete tracking setup.",
    keywords: [
      "website development company",
      "affordable website design",
      "professional website India",
      "business website development",
      "website development Faridabad",
      "24 hour website delivery"
    ],
    canonical: "/services/website-development",
    ogType: "product"
  },
  
  leadGeneration: {
    title: "Lead Generation Services for Financial Services | Meta Ads & Google Ads - MarketIQ",
    description: "End-to-end lead generation services for stock market, trading, and financial services. G2 verified Google Ads, Meta Ads campaigns with leads delivered to Telegram, WhatsApp, or custom forms.",
    keywords: [
      "lead generation services",
      "financial services marketing",
      "stock market lead generation",
      "G2 verified Google Ads",
      "Meta Ads for finance",
      "Telegram channel leads",
      "WhatsApp lead generation"
    ],
    canonical: "/services/lead-generation",
    ogType: "product"
  },
  
  privacyPolicy: {
    title: "Privacy Policy - MarketIQ",
    description: "Read MarketIQ's privacy policy to understand how we collect, use, and protect your personal information.",
    keywords: ["privacy policy", "data protection"],
    canonical: "/privacy-policy",
    noindex: true
  },
  
  termsOfService: {
    title: "Terms of Service - MarketIQ",
    description: "Read MarketIQ's terms of service for using our digital marketing and technology services.",
    keywords: ["terms of service", "terms and conditions"],
    canonical: "/terms-of-service",
    noindex: true
  },
  
  refundPolicy: {
    title: "Refund Policy - MarketIQ",
    description: "Read MarketIQ's refund policy for our digital marketing and website development services.",
    keywords: ["refund policy", "money back policy"],
    canonical: "/refund-policy",
    noindex: true
  }
};

export function getPageSEO(page: keyof typeof PAGE_SEO): PageSEO {
  return PAGE_SEO[page] || PAGE_SEO.home;
}

export function getFullCanonicalUrl(path: string): string {
  if (!path) return SITE_CONFIG.siteUrl;
  
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_CONFIG.siteUrl}${normalizedPath}`;
}
