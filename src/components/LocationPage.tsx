import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/data/siteConfig";
import { OG_IMAGE, PHOTOS } from "@/data/photos";
import { LOCATIONS, type LocationData } from "@/data/locations";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQ";
import CallCTA, { RelatedLinks } from "@/components/CallCTA";
import HeroBackground from "@/components/HeroBackground";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  imageObjectJsonLd,
  serviceJsonLd,
} from "@/lib/schema";

/**
 * Template for the 20 /locations/{slug}/ pages. All copy comes from
 * src/data/locations.ts — this file only lays it out, mirroring the
 * service-page pattern (src/app/facial-peshawar/page.tsx).
 *
 * Two deliberate differences from the service pages:
 * - No hero caption: every heroText ends "Walk in, or call or
 *   WhatsApp to book.", and that shared tail + the call/WhatsApp
 *   buttons + the 7-word building caption would form a 15-word run
 *   identical on all 20 pages (qa.ts §10). The photo is the salon
 *   building itself, and the page says so in the route text.
 * - Group headings carry the area name ("Hair — Hayatabad"): the
 *   service labels are shared across pages, so the area name in
 *   each heading keeps every 15-word window in the services
 *   section page-specific.
 * - The quick-facts heading starts with the area name for the
 *   same reason.
 */
const photo = (slug: string) => PHOTOS.find((p) => p.slug === slug)!;
const HERO = photo("sansha-beauty-lounge-building-exterior-hayatabad");

export function locationMetadata(loc: LocationData): Metadata {
  const url = `${SITE.url}/locations/${loc.slug}/`;
  return {
    title: loc.title,
    description: loc.description,
    alternates: { canonical: url },
    openGraph: {
      title: loc.title,
      description: loc.description,
      url,
      siteName: SITE.fullName,
      locale: "en",
      type: "website",
      images: [
        {
          url: `${SITE.url}${OG_IMAGE.url}`,
          width: OG_IMAGE.width,
          height: OG_IMAGE.height,
          alt: OG_IMAGE.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: loc.title,
      description: loc.description,
      images: [`${SITE.url}${OG_IMAGE.url}`],
    },
  };
}

export default function LocationPage({ location }: { location: LocationData }) {
  const loc = location;
  const related = loc.related.map(
    (slug) => LOCATIONS.find((l) => l.slug === slug)!,
  );
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations/" },
    { name: loc.shortName },
  ];
  return (
    <div>
      <HeroBackground photo={HERO}>
        <Breadcrumbs items={crumbs} />
        <p className="lux-eyebrow-on-dark mt-4">{loc.eyebrow}</p>
        <h1 className="lux-h1 mt-3">{loc.h1}</h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-200">
          {loc.heroText}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={SITE.phoneHref} className="btn-lux w-full sm:w-auto">
            Call {SITE.phoneDisplay}
          </a>
          <a
            href={SITE.whatsappHref}
            className="btn-whatsapp w-full sm:w-auto"
          >
            WhatsApp {SITE.whatsappDisplay}
          </a>
        </div>
      </HeroBackground>

      <div className="mx-auto max-w-3xl px-4 py-12">
        <div className="lux-card border-amber-200 bg-amber-50 p-6">
          <p className="text-lg font-bold text-brand-900">
            {loc.shortName} — quick facts
          </p>
          <ul className="mt-3 space-y-2 leading-relaxed text-slate-700">
            {loc.quickFacts.map((f) => (
              <li key={f.label}>
                <strong>{f.label}:</strong> {f.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="page-content">
          <h2>{loc.aboutHeading}</h2>
          {loc.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          <h2>{loc.routeHeading}</h2>
          <p>{loc.route}</p>

          <h2>{loc.servicesHeading}</h2>
          <p>{loc.servicesIntro}</p>
          {loc.groups.map((g) => (
            <div key={g.heading}>
              <h3>
                {g.heading} — {loc.shortName}
              </h3>
              <p>{g.intro}</p>
              <ul>
                {g.services.map((s) => (
                  <li key={s.label}>
                    <Link href={s.href}>{s.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <FAQSection faqs={loc.faqs} />
        </div>

        <div className="mt-12">
          <CallCTA heading={loc.ctaHeading} text={loc.ctaText} />
        </div>

        <div className="mt-8">
          <RelatedLinks
            heading={`Other areas near ${loc.shortName}`}
            links={related.map((r) => ({
              href: `/locations/${r.slug}/`,
              label: `Beauty salon near ${r.name}`,
            }))}
          />
        </div>
      </div>

      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(loc.faqs)} />
      <JsonLd
        data={serviceJsonLd({
          name: `Beauty salon for ${loc.shortName}, Peshawar`,
          description: loc.description,
          url: `${SITE.url}/locations/${loc.slug}/`,
        })}
      />
      <JsonLd
        data={imageObjectJsonLd({
          url: `${SITE.url}/images/${HERO.slug}-${HERO.nativeW}.jpg`,
          caption: HERO.caption,
          width: HERO.nativeW,
          height: HERO.nativeH,
        })}
      />
    </div>
  );
}
