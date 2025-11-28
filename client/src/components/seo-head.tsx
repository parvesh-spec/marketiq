import { useEffect } from "react";
import { PageSEO, SITE_CONFIG, getFullCanonicalUrl } from "@/lib/seo-config";

interface SEOHeadProps {
  seo: PageSEO;
  schemas?: object[];
}

export function SEOHead({ seo, schemas = [] }: SEOHeadProps) {
  useEffect(() => {
    document.title = seo.title;
    
    updateMetaTag("description", seo.description);
    updateMetaTag("keywords", seo.keywords.join(", "));
    
    if (seo.noindex) {
      updateMetaTag("robots", "noindex, nofollow");
    } else {
      updateMetaTag("robots", "index, follow");
    }
    
    updateLinkTag("canonical", getFullCanonicalUrl(seo.canonical));
    
    updateMetaTag("og:title", seo.title, "property");
    updateMetaTag("og:description", seo.description, "property");
    updateMetaTag("og:type", seo.ogType || "website", "property");
    updateMetaTag("og:url", getFullCanonicalUrl(seo.canonical), "property");
    updateMetaTag("og:image", `${SITE_CONFIG.siteUrl}${seo.ogImage || SITE_CONFIG.defaultOgImage}`, "property");
    updateMetaTag("og:site_name", SITE_CONFIG.siteName, "property");
    updateMetaTag("og:locale", "en_IN", "property");
    
    updateMetaTag("twitter:card", "summary_large_image", "name");
    updateMetaTag("twitter:title", seo.title, "name");
    updateMetaTag("twitter:description", seo.description, "name");
    updateMetaTag("twitter:image", `${SITE_CONFIG.siteUrl}${seo.ogImage || SITE_CONFIG.defaultOgImage}`, "name");
    
    schemas.forEach((schema, index) => {
      const scriptId = `schema-${index}`;
      let script = document.getElementById(scriptId) as HTMLScriptElement;
      
      if (!script) {
        script = document.createElement("script");
        script.id = scriptId;
        script.type = "application/ld+json";
        document.head.appendChild(script);
      }
      
      script.textContent = JSON.stringify(schema);
    });
    
    return () => {
      const existingSchemas = document.querySelectorAll('script[type="application/ld+json"]');
      existingSchemas.forEach((script) => {
        if (script.id.startsWith("schema-")) {
          script.remove();
        }
      });
    };
  }, [seo, schemas]);

  return null;
}

function updateMetaTag(name: string, content: string, attribute: "name" | "property" = "name") {
  let meta = document.querySelector(`meta[${attribute}="${name}"]`) as HTMLMetaElement;
  
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attribute, name);
    document.head.appendChild(meta);
  }
  
  meta.content = content;
}

function updateLinkTag(rel: string, href: string) {
  let link = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement;
  
  if (!link) {
    link = document.createElement("link");
    link.rel = rel;
    document.head.appendChild(link);
  }
  
  link.href = href;
}
