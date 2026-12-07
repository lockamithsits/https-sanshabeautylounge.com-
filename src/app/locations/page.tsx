import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/data/siteConfig";
import { OG_IMAGE, PHOTOS } from "@/data/photos";
import { LOCATIONS } from "@/data/locations";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQSection from "@/components/FAQ";
import CallCTA from "@/components/CallCTA";
import HeroBackground from "@/components/HeroBackground";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  imageObjectJsonLd,
  serviceJsonLd,
} from "@/lib/schema";
import type { Faq } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Areas We Serve in Peshawar | SanSha A Beauty Lounge",
  description:
    "SanSha A Beauty Lounge in Phase 2, Hayatabad, serves 20 areas across Peshawar — find your area, see how to reach the salon, and book by call or WhatsApp.",
  alternates: { canonical: `${SITE.url}/locations/` },
  openGraph: {
    title: "Areas We Serve in Peshawar | SanSha A Beauty Lounge",
    description:
      "SanSha A Beauty Lounge in Phase 2, Hayatabad, serves 20 areas across Peshawar — find your area, see how to reach the salon, and book by call or WhatsApp.",
    url: `${SITE.url}/locations/`,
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
    title: "Areas We Serve in Peshawar | SanSha A Beauty Lounge",
    description:
      "SanSha A Beauty Lounge in Phase 2, Hayatabad, serves 20 areas across Peshawar — find your area, see how to reach the salon, and book by call or WhatsApp.",
    images: [`${SITE.url}${OG_IMAGE.url}`],
  },
};

/** One line per area, drawn from that area's own page — never invented. */
const ONE_LINERS: Record<string, string> = {
  hayatabad:
    "Peshawar's largest planned township, in seven phases along Jamrud Road on the western side of the city.",
  "hayatabad-phase-1":
    "The first phase of the township, on the city side, next to Phase 2.",
  "hayatabad-phase-2":
    "The phase the salon calls home — Shop No. 4, Block A, Deans Hights.",
  "hayatabad-phase-3":
    "One of the seven phases, next to Phase 2 on the far side from the city.",
  "hayatabad-phase-4":
    "A residential phase, further along the township from Phase 2, towards the Karkhano side.",
  "hayatabad-phase-5":
    "One of the seven phases, on the Karkhano side of the township, past Phase 4.",
  "hayatabad-phase-6":
    "One of the seven phases, on the Karkhano side of the township, past Phase 5.",
  "hayatabad-phase-7":
    "The westernmost phase, towards Karkhano Market and the end of the township.",
  "karkhano-market":
    "A big wholesale market on Jamrud Road, at the western edge of Hayatabad.",
  "jamrud-road":
    "One of Peshawar's main roads, running west from the city to the Khyber Pass.",
  "regi-model-town":
    "A planned housing scheme on the northern side of Peshawar, off Warsak Road.",
  "regi-lalma":
    "A residential area on the northern side of Peshawar, next to Regi Model Town.",
  "university-town":
    "The area around the University of Peshawar, on Jamrud Road east of Hayatabad.",
  tehkal:
    "A residential area on Jamrud Road, between the city and Hayatabad.",
  "board-bazar":
    "The wholesale market area around the Board of Intermediate and Secondary Education offices, on Jamrud Road.",
  "dha-peshawar":
    "The Defence Housing Authority housing scheme on the southern side of Peshawar.",
  "peshawar-cantt":
    "The cantonment area on the eastern side of Peshawar, around Saddar.",
  gulbahar:
    "One of Peshawar's older residential areas, on the northern side of the city.",
  saddar:
    "Peshawar's main commercial area, in the Cantt — the city's busiest shopping streets.",
  "warsak-road":
    "The road from Peshawar north-west towards Warsak Dam, passing Regi Model Town and Regi Lalma.",
};

const FAQS: Faq[] = [
  {
    question: "Where is SanSha A Beauty Lounge?",
    answer:
      "Shop No. 4, Block A, Deans Hights, Phase 2, Hayatabad, Peshawar 25124 — that is where SanSha A Beauty Lounge is. Clients come from all 20 areas listed on this page — every phase of Hayatabad, and the areas around it. Walk in, or call 091-5839119 or WhatsApp 0313 9333377 to book.",
  },
  {
    question: "Can I just walk in?",
    answer:
      "Walk in during opening hours — open daily 11:00 am – 7:30 pm, 7 days a week. If a wedding or Eid is coming, or you want a set time, book ahead on call or WhatsApp and the salon will keep your slot. Say what you want when you book, and the salon confirms the time and the price.",
  },
  {
    question: "How much does a service cost?",
    answer:
      "No price list is published — every service is priced on its own, and the salon tells you the price when you book. Call 091-5839119 or WhatsApp 0313 9333377, say which service you want, and ask the price before your visit, so the cost is clear when you come in.",
  },
];

const photo = (slug: string) => PHOTOS.find((p) => p.slug === slug)!;
const HERO = photo("sansha-beauty-lounge-building-exterior-hayatabad");

export default function LocationsHubPage() {
  return (
    <div>
      <HeroBackground photo={HERO} caption={HERO.caption}>
        <Breadcrumbs
          items={[{ name: "Home", path: "/" }, { name: "Locations" }]}
        />
        <p className="lux-eyebrow-on-dark mt-4">Peshawar · 20 areas</p>
        <h1 className="lux-h1 mt-3">Areas we serve in Peshawar</h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-200">
          SanSha A Beauty Lounge sits in Phase 2, Hayatabad — and clients
          come to it from 20 areas across Peshawar. Find your area below,
          see how to reach the salon, and walk in or book by call or
          WhatsApp.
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
        <div className="page-content">
          <h2>All 20 areas</h2>
          <p>
            The salon has one address — Shop No. 4, Block A, Deans Hights,
            Phase 2, Hayatabad — and clients travel to it from every part
            of the city listed here. There is no branch in any of these
            areas: each page below tells you what the area is like and how
            to reach the salon from it, by road and landmark.
          </p>
          <ul>
            {LOCATIONS.map((loc) => (
              <li key={loc.slug}>
                <Link href={`/locations/${loc.slug}/`}>
                  Beauty salon near {loc.name}
                </Link>{" "}
                — {ONE_LINERS[loc.slug]}
              </li>
            ))}
          </ul>

          <h2>Find us</h2>
          <p>
            <strong>Address:</strong> {SITE.streetAddress},{" "}
            {SITE.addressLocality}, {SITE.addressRegion} {SITE.postalCode},{" "}
            {SITE.country}
          </p>
          <p>
            <strong>Call:</strong>{" "}
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a> ·{" "}
            <strong>WhatsApp:</strong>{" "}
            <a href={SITE.whatsappHref}>{SITE.whatsappDisplay}</a> ·{" "}
            <strong>Email:</strong>{" "}
            <a href={SITE.emailHref}>{SITE.email}</a>
          </p>
          <p>
            <strong>Hours:</strong> {SITE.hoursLong}.
          </p>
        </div>

        <div className="mt-12">
          <FAQSection faqs={FAQS} />
        </div>

        <div className="mt-12">
          <CallCTA
            heading="Visit the salon"
            text="Walk in during opening hours — the salon is open daily 11:00 am – 7:30 pm, 7 days a week. Or call or WhatsApp and we will keep a time for you."
          />
        </div>
      </div>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Locations" },
        ])}
      />
      <JsonLd data={faqJsonLd(FAQS)} />
      <JsonLd
        data={serviceJsonLd({
          name: "Beauty salon serving 20 areas in Peshawar",
          description:
            "SanSha A Beauty Lounge in Phase 2, Hayatabad, serves 20 areas across Peshawar — hair, facials, makeup, waxing, nails and laser.",
          url: `${SITE.url}/locations/`,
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
