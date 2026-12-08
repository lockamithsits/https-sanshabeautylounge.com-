import { SITE } from "@/data/siteConfig";

/**
 * Typed JSON-LD helpers. Schema must match visible content exactly —
 * nothing is output here that the page does not also show.
 *
 * Deliberately OMITTED: Review / AggregateRating (the honest Google
 * figure 3.9★ / 92 reviews is visible TEXT only — never schema),
 * priceRange (no prices confirmed — G2), geo (coordinates
 * unconfirmed — G11). openingHoursSpecification is 10:00–19:30 daily
 * (opening corrected to 10:00 2026-12-08, owner's word; G1).
 */

export interface BreadcrumbItem {
  name: string;
  /** Path with trailing slash. Omit for the current page. */
  path?: string;
}

export function scriptJson(data: unknown): string {
  return JSON.stringify(data);
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "BeautySalon"],
    "@id": `${SITE.url}/#organization`,
    name: SITE.fullName,
    slogan: SITE.tagline,
    url: SITE.url,
    telephone: SITE.phoneHref.replace("tel:", ""),
    email: SITE.email,
    description: `SanSha Beauty Lounge — beauty salon in Phase 2, Hayatabad, Peshawar. Bridal and party makeup, haircuts, blow-dry, hair colour and balayage, keratin and protein treatments, facials, waxing and threading, manicure and pedicure, and laser hair removal.`,
    logo: `${SITE.url}/images/logo-light.jpg`,
    image: `${SITE.url}/images/haircut-short-style-sansha-hayatabad-330.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.streetAddress,
      addressLocality: SITE.addressLocality,
      addressRegion: SITE.addressRegion,
      postalCode: SITE.postalCode,
      addressCountry: SITE.addressCountry,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "19:30",
      },
    ],
    areaServed: [
      {
        "@type": "City",
        name: SITE.city,
      },
      {
        "@type": "AdministrativeArea",
        name: SITE.region,
      },
    ],
    sameAs: [SITE.instagram, SITE.facebook, SITE.tiktok],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.fullName,
    inLanguage: "en",
  };
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(item.path ? { item: `${SITE.url}${item.path}` } : {}),
    })),
  };
}

export function faqJsonLd(
  faqs: { question: string; answer: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export function serviceJsonLd(opts: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: opts.url,
    provider: {
      "@id": `${SITE.url}/#organization`,
    },
    areaServed: {
      "@type": "City",
      name: SITE.city,
    },
  };
}

/**
 * Review schema — ONLY for reviews that are real, visible on the page,
 * and byte-matching the visible quote text. No reviewRating (the Google
 * dump gives no per-review star count) and NO aggregateRating anywhere
 * (the 3.9★ / 92 figure stays visible text only).
 */
export function reviewJsonLd(reviews: { name: string; text: string }[]) {
  return reviews.map((r) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    author: {
      "@type": "Person",
      name: r.name,
    },
    reviewBody: r.text,
    itemReviewed: {
      "@id": `${SITE.url}/#organization`,
    },
  }));
}

export function imageObjectJsonLd(opts: {
  url: string;
  caption: string;
  width: number;
  height: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl: opts.url,
    caption: opts.caption,
    width: opts.width,
    height: opts.height,
  };
}
