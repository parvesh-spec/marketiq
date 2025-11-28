import { SITE_CONFIG } from "./seo-config";

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": SITE_CONFIG.company.brand,
    "legalName": SITE_CONFIG.company.name,
    "url": SITE_CONFIG.siteUrl,
    "logo": `${SITE_CONFIG.siteUrl}/favicon.jpeg`,
    "email": SITE_CONFIG.company.email,
    "telephone": SITE_CONFIG.company.phone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": SITE_CONFIG.company.address.street,
      "addressLocality": SITE_CONFIG.company.address.city,
      "addressRegion": SITE_CONFIG.company.address.state,
      "postalCode": SITE_CONFIG.company.address.postalCode,
      "addressCountry": "IN"
    },
    "sameAs": [
      SITE_CONFIG.company.socialLinks.website
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": SITE_CONFIG.company.phone,
      "contactType": "customer service",
      "email": SITE_CONFIG.company.email,
      "availableLanguage": ["English", "Hindi"]
    }
  };
}

export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": SITE_CONFIG.siteName,
    "url": SITE_CONFIG.siteUrl,
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${SITE_CONFIG.siteUrl}/services?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `${SITE_CONFIG.siteUrl}${item.url}`
    }))
  };
}

export function generateServiceSchema(service: {
  name: string;
  description: string;
  url: string;
  price?: string;
  priceRange?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.name,
    "description": service.description,
    "url": `${SITE_CONFIG.siteUrl}${service.url}`,
    "provider": {
      "@type": "Organization",
      "name": SITE_CONFIG.company.brand,
      "url": SITE_CONFIG.siteUrl
    },
    ...(service.price && {
      "offers": {
        "@type": "Offer",
        "price": service.price,
        "priceCurrency": "INR"
      }
    }),
    ...(service.priceRange && {
      "priceRange": service.priceRange
    }),
    "areaServed": {
      "@type": "Country",
      "name": "India"
    }
  };
}

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": SITE_CONFIG.siteUrl,
    "name": SITE_CONFIG.company.brand,
    "image": `${SITE_CONFIG.siteUrl}/favicon.jpeg`,
    "telephone": SITE_CONFIG.company.phone,
    "email": SITE_CONFIG.company.email,
    "url": SITE_CONFIG.siteUrl,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": SITE_CONFIG.company.address.street,
      "addressLocality": SITE_CONFIG.company.address.city,
      "addressRegion": SITE_CONFIG.company.address.state,
      "postalCode": SITE_CONFIG.company.address.postalCode,
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "28.4089",
      "longitude": "77.3178"
    },
    "priceRange": "₹₹",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "09:00",
      "closes": "18:00"
    }
  };
}

export function generateProductSchema(product: {
  name: string;
  description: string;
  url: string;
  price: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "description": product.description,
    "url": `${SITE_CONFIG.siteUrl}${product.url}`,
    "image": product.image || `${SITE_CONFIG.siteUrl}/favicon.jpeg`,
    "brand": {
      "@type": "Brand",
      "name": SITE_CONFIG.company.brand
    },
    "offers": {
      "@type": "Offer",
      "price": product.price,
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": SITE_CONFIG.company.brand
      }
    }
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}
