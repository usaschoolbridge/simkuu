import { siteConfig } from "@/config/site";

/** Renders a JSON-LD <script> tag. Pass any valid Schema.org object. */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// ── Schema builders ──────────────────────────────────────────────────────────

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: "Simkuu Inc.",
    url: siteConfig.url,
    address: {
      "@type": "PostalAddress",
      streetAddress: "2093 Philadelphia Pike, Suite 1234",
      addressLocality: "Claymont",
      addressRegion: "DE",
      postalCode: "19703",
      addressCountry: "US",
    },
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/icons/icon-512x512.png`,
      width: 512,
      height: 512,
    },
    description: siteConfig.description,
    email: "support@simkuu.com",
    foundingDate: "2024",
    sameAs: [
      "https://twitter.com/simkuu",
      "https://instagram.com/simkuu",
      "https://linkedin.com/company/simkuu",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "support@simkuu.com",
      telephone: "+1-805-236-0454",
      availableLanguage: ["English"],
      hoursAvailable: "Mo-Su 00:00-23:59",
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    publisher: { "@id": `${siteConfig.url}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${siteConfig.url}/plans?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export type SchemaPlan = {
  id: string;
  name: string;
  price: number; // dollars
  dataAmount: string;
  carrierName: string;
  inStock: boolean;
};

/**
 * Product + Offer schema for real plans pulled from the database.
 * No ratings are included on purpose: only add AggregateRating once there is a
 * verifiable review source.
 */
export function plansProductSchema({ name, description, url, plans }: {
  name: string; description: string; url: string; plans: SchemaPlan[];
}) {
  if (plans.length === 0) return null;
  const prices = plans.map((p) => p.price);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${siteConfig.url}${url}#product`,
    name,
    description,
    brand: { "@type": "Brand", name: siteConfig.name },
    category: "eSIM mobile plan",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: Math.min(...prices).toFixed(2),
      highPrice: Math.max(...prices).toFixed(2),
      offerCount: plans.length,
      offers: plans.map((p) => ({
        "@type": "Offer",
        name: `${p.name} (${p.dataAmount}, ${p.carrierName})`,
        price: p.price.toFixed(2),
        priceCurrency: "USD",
        url: `${siteConfig.url}${url}`,
        availability: p.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
        seller: { "@id": `${siteConfig.url}/#organization` },
      })),
    },
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.href}`,
    })),
  };
}

export function articleSchema({
  title, description, slug, datePublished, dateModified, authorName, image, path,
}: {
  title: string; description: string; slug: string; image?: string;
  datePublished: string; dateModified?: string; authorName: string;
  /** Page path; defaults to /blog/{slug}. */
  path?: string;
}) {
  const pageUrl = `${siteConfig.url}${path ?? `/blog/${slug}`}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": pageUrl,
    headline: title,
    description,
    image: image ?? `${siteConfig.url}/og?title=${encodeURIComponent(title)}&sub=${encodeURIComponent(`${siteConfig.name} Blog`)}`,
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: { "@type": "Organization", name: authorName, url: siteConfig.url },
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
      "@type": "Organization",
      name: siteConfig.name,
      logo: { "@type": "ImageObject", url: `${siteConfig.url}/icons/icon-512x512.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
  };
}

export function howToSchema({ name, description, steps, path }: {
  name: string; description: string; steps: string[]; path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    url: `${siteConfig.url}${path}`,
    step: steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })),
  };
}

export function reviewSchema(reviews: { author: string; rating: number; reviewBody: string; datePublished: string }[]) {
  return reviews.map(r => ({
    "@context": "https://schema.org",
    "@type": "Review",
    reviewBody: r.reviewBody,
    reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
    author: { "@type": "Person", name: r.author },
    datePublished: r.datePublished,
    itemReviewed: { "@id": `${siteConfig.url}/#organization` },
  }));
}

export function serviceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "eSIM Provider",
    name: "USA eSIM Plans",
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: { "@type": "Country", name: "United States" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "USA eSIM Plans",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "T-Mobile eSIM" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Verizon eSIM" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "AT&T eSIM" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "MVNO eSIM" } },
      ],
    },
  };
}
