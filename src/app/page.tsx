import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/data/siteConfig";
import { OG_IMAGE, PHOTOS } from "@/data/photos";
import { REVIEWS } from "@/data/reviews";
import {HOME_GALLERY, SERVICE_GALLERY} from "@/data/serviceGallery";
import JsonLd from "@/components/JsonLd";
import FAQSection from "@/components/FAQ";
import CallCTA from "@/components/CallCTA";
import Photo from "@/components/Photo";
import HeroBackground from "@/components/HeroBackground";
import { breadcrumbJsonLd, faqJsonLd, imageObjectJsonLd } from "@/lib/schema";
import type { Faq } from "@/lib/faq";

export const metadata: Metadata = {
  title: "SanSha Beauty Lounge | Beauty Salon in Hayatabad, Peshawar",
  description:
    "SanSha Beauty Lounge — walk-in beauty salon in Hayatabad, Peshawar, open 10 am–7:30 pm. Bridal & party makeup, hair, keratin, facials. Call 091-5839119.",
  alternates: { canonical: SITE.url },
  openGraph: {
    title: "SanSha Beauty Lounge | Beauty Salon in Hayatabad, Peshawar",
    description:
      "SanSha Beauty Lounge — walk-in beauty salon in Hayatabad, Peshawar, open 10 am–7:30 pm. Bridal & party makeup, hair, keratin, facials. Call 091-5839119.",
    url: SITE.url,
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
    title: "SanSha Beauty Lounge | Beauty Salon in Hayatabad, Peshawar",
    description:
      "SanSha Beauty Lounge — walk-in beauty salon in Hayatabad, Peshawar, open 10 am–7:30 pm. Bridal & party makeup, hair, keratin, facials. Call 091-5839119.",
    images: [`${SITE.url}${OG_IMAGE.url}`],
  },
};

const FAQS: Faq[] = [
  {
    question: "Where is SanSha Beauty Lounge?",
    answer:
      "SanSha Beauty Lounge is at Shop No. 4, Block A, Deans Hights, Phase 2, Hayatabad, Peshawar 25124, Pakistan. The salon is in Phase 2 of Hayatabad, close to the main Phase 2 market. Call 091-5839119 or message on WhatsApp if you need directions before you come.",
  },
  {
    question: "Do I need an appointment or can I walk in?",
    answer:
      "You can walk in — the salon is a walk-in salon at Shop No. 4, Block A, Deans Hights, Phase 2, Hayatabad. For bridal makeup or a longer treatment, a call or a WhatsApp message first keeps a time for you, so you do not have to wait.",
  },
  {
    question: "How do I book — call or WhatsApp?",
    answer:
      "Both. Call 091-5839119 to book, or send the salon a WhatsApp message at 0313 9333377 with your service and the day you want to come. The salon will confirm your slot. For bridal makeup, WhatsApp is the easiest way to book, because you can share your event date and function in one message.",
  },
  {
    question: "What services do you offer?",
    answer:
      "Bridal and party makeup, haircuts, blow-dry, hair wash and styling, keratin and protein treatments, hair colour, balayage, dye and streaks, laser hair removal, facials, waxing and threading, and manicure and pedicure. Every service is done at the salon in Phase 2, Hayatabad — call or WhatsApp for today's price.",
  },
  {
    question: "What are your opening hours?",
    answer:
      "SanSha Beauty Lounge is open daily 10:00 am – 7:30 pm, 7 days a week — walk in during opening hours, or call 091-5839119 or WhatsApp 0313 9333377 first to keep a time. For bridal makeup or a longer treatment, booking ahead is the safer choice so you do not have to wait.",
  },
  {
    question: "Can I book more than one service in one visit?",
    answer:
      "Yes — message the salon on WhatsApp at 0313 9333377 with the services you want and the day you plan to come, and it will arrange them in one visit where possible. For a bridal booking with hair and makeup, or a longer visit, booking ahead keeps your whole slot together.",
  },
];

const photo = (slug: string) =>
  PHOTOS.find((p) => p.slug === slug) ??
  SERVICE_GALLERY.find((g) => g.slug === slug)!;
const HERO = photo("sansha-beauty-lounge-hero-medusa");

/**
 * Service categories — SanSha's 16 services grouped into six
 * categories (luxury black home redesign, owner order 2026-12-08).
 * Each card links to the category's main service page. The images
 * are the owner's service illustrations, labelled "Illustration"
 * on the card — five are from the 7 on home; Waxing uses the
 * leg-waxing illustration already shown on home. The 7-best grid
 * below shows all seven.
 */
const CATEGORIES = [
  {
    label: "Hair",
    tagline: "Cut, colour, styling and keratin",
    services: ["Haircut & Styling", "Hair Colour & Balayage", "Keratin Treatment", "Hair Treatment"],
    href: "/hair-salon-peshawar/",
    photo: "balayage-hair-colour-sansha-hayatabad",
  },
  {
    label: "Nails",
    tagline: "Manicure, pedicure and nails",
    services: ["Manicure", "Pedicure", "Acrylic & Gel Nails"],
    href: "/mani-pedi-peshawar/",
    photo: "acrylic-gel-nails-sansha-hayatabad",
  },
  {
    label: "Brows & Lashes",
    tagline: "Lash extensions, brow tinting and threading",
    services: ["Lash Extensions", "Eyebrow Tinting", "Threading"],
    href: "/lashes-peshawar/",
    photo: "lash-extensions-sansha-hayatabad",
  },
  {
    label: "Makeup",
    tagline: "Bridal, party and everyday makeup",
    services: ["Bridal Makeup", "Party Makeup", "Bridal Mehndi"],
    href: "/bridal-makeup-peshawar/",
    photo: "bridal-makeup-sansha-hayatabad",
  },
  {
    label: "Waxing",
    tagline: "Waxing for arms, legs, face and underarms",
    services: ["Waxing"],
    href: "/waxing-peshawar/",
    photo: "leg-waxing-sansha-hayatabad",
  },
  {
    label: "Facial & Skin",
    tagline: "Facials, laser and massage",
    services: ["Facial", "Face Laser", "Body Laser", "Massage"],
    href: "/facial-peshawar/",
    photo: "spa-facial-treatment-sansha-hayatabad",
  },
];

/** Home reviews — six verbatim Google reviews. The Aiman Hayat
 *  review stays on /reviews/ only: it contains "hygienic" and
 *  "painless", which QA flags outside a review quote on any other
 *  route. Staff names appear only inside these <blockquote> quotes. */
const HOME_REVIEWS = REVIEWS.filter((r) =>
  [
    "anam usman",
    "Sumira Afridi",
    "farah n05",
    "komal butt",
    "Beena Fatima",
    "WAQAS AHMED",
  ].includes(r.name),
);

/** Our recent work: 14 real photos of the salon's work — bridal
 * looks, hair colour, curls and mehndi — each tagged with the
 * service it shows. */
const COLLECTIONS: { slug: string; service: string }[] = [
  { slug: "bridal-makeup-nath-sansha-hayatabad", service: "Bridal Makeup" },
  { slug: "bridal-makeup-hairdo-sansha-hayatabad", service: "Bridal Makeup" },
  { slug: "bridal-makeup-green-lehenga-sansha-hayatabad", service: "Bridal Makeup" },
  { slug: "bridal-makeup-red-sansha-hayatabad", service: "Bridal Makeup" },
  { slug: "bridal-makeup-maroon-velvet-sansha-hayatabad", service: "Bridal Makeup" },
  { slug: "party-makeup-purple-saree-sansha-hayatabad", service: "Party Makeup" },
  { slug: "party-makeup-purple-saree-door-sansha-hayatabad", service: "Party Makeup" },
  { slug: "bridal-mehndi-hands-sansha-hayatabad", service: "Bridal Mehndi" },
  { slug: "bridal-mehndi-feet-sansha-hayatabad", service: "Bridal Mehndi" },
  { slug: "hair-colour-red-sansha-hayatabad", service: "Hair Colour & Balayage" },
  { slug: "hair-colour-highlights-sansha-hayatabad", service: "Hair Colour & Balayage" },
  { slug: "hair-curls-blowdry-sansha-hayatabad", service: "Hair Salon" },
  { slug: "haircut-short-bob-sansha-hayatabad", service: "Hair Salon" },
  { slug: "hair-blowdry-smooth-sansha-hayatabad", service: "Hair Salon" },
];

/** Inside the salon: 14 new interior photos the owner supplied
 * 2026-11-20 — styling chairs, laser room, facial/waxing/pedicure
 * rooms and product shelves — each tagged with the service it shows. */
const INSIDE_SALON: { slug: string; service: string }[] = [
  { slug: "salon-hair-styling-floor-sansha-hayatabad", service: "Hair Salon" },
  { slug: "salon-hair-chairs-mirror-sansha-hayatabad", service: "Hair Salon" },
  { slug: "salon-hair-floor-wide-sansha-hayatabad", service: "Hair Salon" },
  { slug: "salon-hair-products-shelf-sansha-hayatabad", service: "Hair Salon" },
  { slug: "salon-laser-treatment-room-sansha-hayatabad", service: "Laser Hair Removal" },
  { slug: "salon-hair-chairs-close-sansha-hayatabad", service: "Hair Salon" },
  { slug: "salon-hair-styling-station-sansha-hayatabad", service: "Hair Salon" },
  { slug: "salon-bridal-lehenga-sansha-hayatabad", service: "Bridal Makeup" },
  { slug: "salon-facial-room-bed-sansha-hayatabad", service: "Facials" },
  { slug: "salon-waxing-room-bed-sansha-hayatabad", service: "Waxing & Threading" },
  { slug: "salon-pedicure-room-chairs-sansha-hayatabad", service: "Manicure & Pedicure" },
  { slug: "salon-facial-room-sink-sansha-hayatabad", service: "Facials" },
  { slug: "salon-facial-room-towels-sansha-hayatabad", service: "Facials" },
  { slug: "salon-hair-colour-products-sansha-hayatabad", service: "Hair Colour & Balayage" },
];

export default function HomePage() {
  return (
    <div className="bg-brand-950 text-slate-200">
      {/* Hero — the owner's Medusa portrait as the background. */}
      <HeroBackground
        photo={HERO}
        caption={HERO.caption}
      >
          <p className="lux-eyebrow-on-dark">Luxury Beauty Studio · Hayatabad, Peshawar</p>
          <h1 className="lux-h1 mt-3">
            <span className="block text-2xl font-bold tracking-normal text-amber-200 sm:text-3xl">
              Welcome to
            </span>
            SanSha Beauty Lounge
          </h1>
          <p className="mt-3 text-base font-semibold text-amber-200">
            {SITE.tagline} — Beauty salon in Hayatabad, Peshawar, open daily 10:00 am – 7:30 pm.
          </p>
          <p className="lede mt-4 max-w-xl text-slate-200">
            Bridal and party makeup, hair, keratin, facials, waxing, laser and mani-pedi — all under one roof in Phase 2, Hayatabad.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={SITE.phoneHref} className="btn-lux">
              Call {SITE.phoneDisplay}
            </a>
            <a href={SITE.whatsappHref} className="btn-whatsapp">
              WhatsApp {SITE.whatsappDisplay}
            </a>
          </div>
          <p className="mt-4 text-sm font-semibold text-amber-200">
            Walk-in salon — no appointment needed for most services.
            For bridal makeup, booking ahead keeps your time.
          </p>
      </HeroBackground>

      {/* Trust strip — facts only, three claims. */}
      <section className="border-b border-white/10 bg-brand-950">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-2 px-4 py-5 text-center text-sm font-semibold text-[#f6f1e7]">
          <span>Walk-in salon</span>
          <span>16 services under one roof</span>
          <span>Open daily 10:00 am – 7:30 pm</span>
        </div>
      </section>

      {/* Our Services — six category cards. */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="lux-eyebrow-on-dark">Our Services</p>
        <h2 className="lux-h2-dark mt-2">
          Sixteen services, one salon.
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-slate-300">
          Bridal, hair, skin, nails and laser — every service below is
          done at the salon in Phase 2, Hayatabad. Walk in during
          opening hours, or call or WhatsApp to book your slot. Prices
          depend on the service, so call or WhatsApp for today&apos;s price.
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => (
            <article
              key={c.label}
              className="lux-card-dark lux-lift flex min-h-11 flex-col overflow-hidden hover:border-accent-500"
            >
              <Link href={c.href} className="flex flex-col">
                <div className="lux-img-zoom">
                  <Photo
                    photo={photo(c.photo)}
                    sizes="(max-width: 640px) 100vw, 400px"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <span className="flex flex-col p-5">
                  <span className="text-xl font-bold text-[#f6f1e7]">
                    {c.label}
                  </span>
                  <span className="mt-1 text-xs font-semibold tracking-wide text-amber-300 uppercase">
                    Illustration
                  </span>
                  <span className="mt-1 text-sm leading-relaxed text-slate-300">
                    {c.tagline}
                  </span>
                  <span className="mt-3 flex flex-wrap gap-2">
                    {c.services.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200"
                      >
                        {s}
                      </span>
                    ))}
                  </span>
                  <span className="mt-3 text-sm font-semibold text-accent-400">
                    View {c.label} →
                  </span>
                </span>
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/gallery/"
            className="inline-flex min-h-12 items-center justify-center rounded-button border border-accent-500 px-6 text-base font-bold text-amber-300 transition-colors hover:bg-accent-500 hover:text-brand-950"
          >
            View all services
          </Link>
        </div>
      </section>

      {/* Our services in pictures — the owner's 7 service
          illustrations (owner order 2026-12-08). The other 29
          illustrations live on the gallery page. The intro says
          plainly that these are pictures of the service, not photos
          of this salon's work — the salon's real photos of its work
          are in "Our Work" further down the page. */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="lux-eyebrow-on-dark">Illustrations</p>
        <h2 className="lux-h2-dark mt-2">
          Our services in pictures
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-slate-300">
          See what each service looks like before you book. The pictures
          below show the service itself — a bridal look, a keratin
          treatment, a facial — so you can choose what you want. They
          are not photos of our salon or our clients; real photos of
          our work are in{" "}
          <Link href="#recent-work" className="font-medium text-amber-300 underline hover:text-amber-200">
            Our Work
          </Link>{" "}
          further down this page. These seven are below. The
          other 29 services are pictured in the{" "}
          <Link href="/gallery/" className="font-medium text-amber-300 underline hover:text-amber-200">
            salon gallery
          </Link>
          .
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {HOME_GALLERY.map((g) => {
            const card = (
              <>
                <div className="lux-img-zoom">
                  <Photo
                    photo={g}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <span className="flex flex-col p-4">
                  <span className="text-base font-bold text-[#f6f1e7]">
                    {g.service}
                  </span>
                  <span className="mt-1 text-xs font-semibold tracking-wide text-amber-300 uppercase">
                    Illustration
                  </span>
                  <span className="mt-1 text-sm leading-relaxed text-slate-300">
                    {g.text}
                  </span>
                  {g.href && (
                    <span className="mt-2 text-sm font-semibold text-accent-400">
                      Learn more →
                    </span>
                  )}
                </span>
              </>
            );
            const booking = (
              <div className="mt-auto flex flex-wrap items-center gap-1 border-t border-white/10 px-4 py-1 text-sm font-semibold">
                <a
                  href={SITE.phoneHref}
                  className="inline-flex min-h-11 items-center text-accent-400 hover:text-amber-300"
                >
                  Call to book
                </a>
                <span aria-hidden="true" className="text-slate-500">
                  ·
                </span>
                <a
                  href={SITE.whatsappHref}
                  className="inline-flex min-h-11 items-center text-accent-400 hover:text-amber-300"
                >
                  WhatsApp
                </a>
              </div>
            );
            const cardClass =
              "lux-card-dark lux-lift flex min-h-11 flex-col overflow-hidden hover:border-accent-500";
            return g.href ? (
              <article key={g.slug} className={cardClass}>
                <Link href={g.href} className="flex flex-col">
                  {card}
                </Link>
                {booking}
              </article>
            ) : (
              <article key={g.slug} className={cardClass}>
                {card}
                {booking}
              </article>
            );
          })}
        </div>
      </section>

      {/* Why SanSha — the salon, in its own words, plus four facts. */}
      <section className="bg-brand-900">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center">
          <div>
            <p className="lux-eyebrow-on-dark">Inside the salon</p>
            <h2 className="lux-h2-dark mt-2">
              Why SanSha
            </h2>
            <p className="mt-4 leading-relaxed text-slate-300">
              SanSha Beauty Lounge is a walk-in beauty salon in Phase 2,
              Hayatabad, Peshawar. Sixteen services — bridal and party
              makeup, hair, keratin, facials, waxing, laser and
              mani-pedi — all done at the salon. Walk in during opening
              hours, or call or WhatsApp to keep a time.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-brand-950 p-5">
                <p className="text-base font-bold text-[#f6f1e7]">Walk-in salon</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                  Walk in during opening hours — no appointment needed for most services.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-brand-950 p-5">
                <p className="text-base font-bold text-[#f6f1e7]">Sixteen services, one roof</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                  Bridal, hair, skin, nails and laser, all at the salon in Phase 2.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-brand-950 p-5">
                <p className="text-base font-bold text-[#f6f1e7]">Real photos, real work</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                  The photos on this site are the salon&apos;s own — bridal looks, hair colour, and the rooms themselves.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-brand-950 p-5">
                <p className="text-base font-bold text-[#f6f1e7]">Open every day</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                  10:00 am – 7:30 pm, seven days a week.
                </p>
              </div>
            </div>
            <p className="mt-6">
              <Link href="/gallery/" className="font-medium text-amber-300 underline hover:text-amber-200">
                See inside the salon →
              </Link>
            </p>
          </div>
          <div className="lux-img-zoom rounded-2xl">
            <Photo
              photo={photo("salon-hair-styling-floor-sansha-hayatabad")}
              sizes="(max-width: 640px) 100vw, 680px"
              className="w-full rounded-2xl object-cover"
              caption="The styling floor at SanSha Beauty Lounge, Phase 2, Hayatabad."
            />
          </div>
        </div>
      </section>

      {/* Our Work — 14 real photos of the salon's work, plus the
          14 interior photos. Real photos only; the illustrations
          are in the section above. */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="lux-eyebrow-on-dark">Our Work</p>
        <h2 className="lux-h2-dark mt-2">
          Real beauty. Real results.
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-slate-300">
          Real photos of our work — bridal looks, hair colour, curls
          and mehndi — taken at SanSha Beauty Lounge in Phase 2,
          Hayatabad, Peshawar.
        </p>
        <div className="mt-6">
          <Link
            href="/gallery/"
            className="inline-flex min-h-12 items-center justify-center rounded-button border border-accent-500 px-6 text-base font-bold text-amber-300 transition-colors hover:bg-accent-500 hover:text-brand-950"
          >
            View gallery
          </Link>
        </div>
        <div id="recent-work" className="mt-10 scroll-mt-40">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {COLLECTIONS.map(({ slug, service }) => {
              const p = photo(slug);
              return (
                <figure key={slug}>
                  <div className="lux-img-zoom rounded-xl">
                    <Photo
                      photo={p}
                      sizes="(max-width: 640px) 50vw, 320px"
                      className="aspect-[4/3] w-full rounded-xl object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-xs leading-relaxed text-slate-400">
                    <span className="font-semibold text-[#f6f1e7]">{service}</span>
                    {" — "}
                    {p.caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
        <h3 className="mt-14 text-2xl font-bold text-[#f6f1e7]">
          Inside the salon
        </h3>
        <p className="mt-3 max-w-2xl leading-relaxed text-slate-300">
          See the salon before you visit — the styling floor, the laser
          room, the facial, waxing and pedicure rooms, and the shelves
          of products we use. All fourteen photos were taken inside
          SanSha Beauty Lounge in Phase 2, Hayatabad, Peshawar.
        </p>
        <div id="inside-the-salon" className="mt-6 scroll-mt-40">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {INSIDE_SALON.map(({ slug, service }) => {
              const p = photo(slug);
              return (
                <figure key={slug}>
                  <div className="lux-img-zoom rounded-xl">
                    <Photo
                      photo={p}
                      sizes="(max-width: 640px) 50vw, 320px"
                      className="aspect-[4/3] w-full rounded-xl object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-xs leading-relaxed text-slate-400">
                    <span className="font-semibold text-[#f6f1e7]">{service}</span>
                    {" — "}
                    {p.caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
        <p className="mt-8">
          <Link href="/gallery/" className="font-medium text-amber-300 underline hover:text-amber-200">
            See all 47 photos in the salon gallery →
          </Link>
        </p>
      </section>

      {/* What our clients say — six verbatim Google reviews.
          Honest figure, plain text: 3.9★ / 92. */}
      <section className="bg-brand-900">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="lux-eyebrow-on-dark">Reviews</p>
          <h2 className="lux-h2-dark mt-2">
            What our clients say
          </h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            {SITE.ratingValue}★ on Google ({SITE.reviewCount} reviews) — the
            six reviews below are word-for-word from Google, exactly as
            our clients wrote them.{" "}
            <Link href="/reviews/" className="font-medium text-amber-300 underline hover:text-amber-200">
              Read all 12 reviews
            </Link>
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_REVIEWS.map((r) => (
              <blockquote
                key={r.name}
                className="lux-card-dark lux-lift p-5"
              >
                <p className="text-sm font-semibold text-accent-400">
                  {r.service} · {r.when}
                </p>
                <p className="mt-2 leading-relaxed text-slate-200">“{r.text}”</p>
                <footer className="mt-3 text-sm font-semibold text-[#f6f1e7]">
                  {r.name} <span className="font-normal text-slate-400">— via Google</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <CallCTA
          heading="Your Beauty Deserves SanSha."
          text="Call or WhatsApp us — tell us the service and the day you want to come, and we will confirm your slot."
        />
      </section>

      {/* What a visit looks like */}
      <section className="bg-brand-900">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="lux-eyebrow-on-dark">Your visit</p>
          <h2 className="lux-h2-dark mt-2">
            What does a visit to SanSha look like?
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-300">
            A visit starts the way you like: walk in, or send a message
            first. Tell the salon which service you want and which day you
            plan to come, and it will confirm your slot and your price.
            Then come to the salon in Phase 2, Hayatabad — the treatment
            is done there, at the salon.
          </p>
          <ol className="mt-6 max-w-3xl list-decimal space-y-3 pl-6 leading-relaxed text-slate-300">
            <li>
              <strong className="text-[#f6f1e7]">Walk in, or message first.</strong> For a short
              service, walking in is fine. For bridal makeup or a longer
              treatment, a message first keeps a time for you so you do
              not have to wait.
            </li>
            <li>
              <strong className="text-[#f6f1e7]">Say the service and the day.</strong> Tell the salon
              what you want — a haircut, a facial, a waxing, a bridal
              sitting — and the day you plan to come.
            </li>
            <li>
              <strong className="text-[#f6f1e7]">The salon confirms your slot and your price.</strong>{" "}
              You will know what is booked and what it costs before the
              day.
            </li>
            <li>
              <strong className="text-[#f6f1e7]">Come to Phase 2, Hayatabad.</strong> The{" "}
              <Link href="/contact/" className="inline-flex min-h-11 items-center font-medium text-amber-300 underline hover:text-amber-200">
                contact page
              </Link>{" "}
              has the address and the map. The salon is open daily 10:00 am – 7:30 pm, 7 days a week.
            </li>
            <li>
              <strong className="text-[#f6f1e7]">Book the next visit when you are ready.</strong>{" "}
              After your visit, message again to arrange the next one —
              there is no standing booking unless you ask for one.
            </li>
          </ol>
          <p className="mt-6 max-w-3xl leading-relaxed text-slate-300">
            You do not need to bring anything special. If you have a
            photo of a look you like — a haircut, a colour, a makeup look
            — bring it on your phone. It helps the salon understand what
            you want faster than words alone.
          </p>
        </div>
      </section>

      {/* Bridal & wedding */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="lux-eyebrow-on-dark">Weddings</p>
            <h2 className="lux-h2-dark mt-2">
              Bridal &amp; wedding makeup
            </h2>
            <p className="mt-4 leading-relaxed text-slate-300">
              One salon for every function of your wedding — barat, walima,
              nikah, mehndi and engagement. Each look is booked separately,
              with a hairdo, and wedding season runs October to February,
              so book as soon as your date is fixed.
            </p>
            <ul className="mt-4 space-y-2 leading-relaxed text-slate-300">
              <li>
                <Link href="/bridal-makeup-peshawar/" className="inline-flex min-h-11 items-center font-medium text-amber-300 underline hover:text-amber-200">
                  Bridal makeup for barat and walima
                </Link>{" "}
                — the fuller look for the whole wedding day
              </li>
              <li>
                <Link href="/bridal-makeup-peshawar/" className="inline-flex min-h-11 items-center font-medium text-amber-300 underline hover:text-amber-200">
                  Nikah and mehndi makeup
                </Link>{" "}
                — softer looks for the smaller functions
              </li>
              <li>
                <Link href="/bridal-mehndi-peshawar/" className="inline-flex min-h-11 items-center font-medium text-amber-300 underline hover:text-amber-200">
                  Bridal mehndi for the mehndi function
                </Link>{" "}
                — henna for the bride and her guests
              </li>
              <li>
                <Link href="/party-makeup-peshawar/" className="inline-flex min-h-11 items-center font-medium text-amber-300 underline hover:text-amber-200">
                  Party makeup for engagements
                </Link>{" "}
                — lighter looks with a hairdo
              </li>
            </ul>
            <p className="mt-4 leading-relaxed text-slate-300">
              Prices depend on the function and the look — call{" "}
              <a href={SITE.phoneHref} className="font-medium text-amber-300 underline">{SITE.phoneDisplay}</a>{" "}
              or WhatsApp{" "}
              <a href={SITE.whatsappHref} className="font-medium text-amber-300 underline">{SITE.whatsappDisplay}</a>{" "}
              for your package.
            </p>
          </div>
          <div className="lux-img-zoom rounded-2xl">
            <Photo
              photo={photo("bridal-makeup-green-lehenga-sansha-hayatabad")}
              sizes="(max-width: 640px) 100vw, 680px"
              className="w-full rounded-2xl object-cover"
              caption="A bride in a light green lehenga with henna on her hands."
            />
          </div>
        </div>
      </section>

      {/* Hair */}
      <section className="bg-brand-900">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="lux-eyebrow-on-dark">Hair</p>
          <h2 className="lux-h2-dark mt-2">
            Hair — cuts, colour, keratin
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-300">
            Haircuts, blow-dry, hair wash and styling, plus keratin and
            protein treatments and hair colour — dye, balayage, streaks and
            highlights. Walk in for a cut, or book your slot on WhatsApp.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="lux-img-zoom rounded-2xl">
              <Photo
                photo={photo("hair-curls-blowdry-sansha-hayatabad")}
                sizes="(max-width: 640px) 100vw, 680px"
                className="w-full rounded-2xl object-cover"
                caption="Long hair curled, seen from behind."
              />
            </div>
            <div className="lux-img-zoom rounded-2xl">
              <Photo
                photo={photo("haircut-short-bob-sansha-hayatabad")}
                sizes="(max-width: 640px) 100vw, 680px"
                className="w-full rounded-2xl object-cover"
                caption="A short bob haircut with a side fringe."
              />
            </div>
            <div className="lux-img-zoom rounded-2xl">
              <Photo
                photo={photo("hair-blowdry-smooth-sansha-hayatabad")}
                sizes="(max-width: 640px) 100vw, 680px"
                className="w-full rounded-2xl object-cover"
                caption="Long hair blow-dried with soft waves."
              />
            </div>
            <div className="lux-img-zoom rounded-2xl">
              <Photo
                photo={photo("hair-colour-red-sansha-hayatabad")}
                sizes="(max-width: 640px) 100vw, 680px"
                className="w-full rounded-2xl object-cover"
                caption="Long hair coloured red, styled with soft waves."
              />
            </div>
          </div>
          <p className="mt-6 leading-relaxed text-slate-300">
            <Link href="/hair-salon-peshawar/" className="font-medium text-amber-300 underline hover:text-amber-200">
              Hair salon in Hayatabad
            </Link>{" "}
            ·{" "}
            <Link href="/keratin-treatment-peshawar/" className="font-medium text-amber-300 underline hover:text-amber-200">
              Keratin treatment for frizzy hair
            </Link>{" "}
            ·{" "}
            <Link href="/hair-colour-peshawar/" className="font-medium text-amber-300 underline hover:text-amber-200">
              Hair colour and balayage
            </Link>
          </p>
        </div>
      </section>

      {/* Skin & grooming + laser */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="lux-eyebrow-on-dark">Skin</p>
        <h2 className="lux-h2-dark mt-2">
          Skin &amp; grooming
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-slate-300">
          Facials, waxing and threading, manicure and pedicure — and
          laser hair removal for face, arms, legs and full body. Laser
          and waxing are two different methods of hair removal; the{" "}
          <Link href="/laser-hair-removal-peshawar/" className="font-medium text-amber-300 underline hover:text-amber-200">
            laser hair removal page
          </Link>{" "}
          explains the difference.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="lux-img-zoom rounded-2xl">
            <Photo
              photo={photo("spa-facial-treatment-sansha-hayatabad")}
              sizes="(max-width: 640px) 100vw, 400px"
              className="w-full rounded-2xl object-cover"
              caption="A facial with a steamer."
            />
          </div>
          <div className="lux-img-zoom rounded-2xl">
            <Photo
              photo={photo("facial-mask-sansha-hayatabad")}
              sizes="(max-width: 640px) 100vw, 400px"
              className="w-full rounded-2xl object-cover"
              caption="A face mask during a facial."
            />
          </div>
          <div className="lux-img-zoom rounded-2xl">
            <Photo
              photo={photo("face-laser-sansha-hayatabad")}
              sizes="(max-width: 640px) 100vw, 400px"
              className="w-full rounded-2xl object-cover"
              caption="A laser device on the upper lip."
            />
          </div>
        </div>
        <p className="mt-6 leading-relaxed text-slate-300">
          <Link href="/facial-peshawar/" className="font-medium text-amber-300 underline hover:text-amber-200">
            Facials in Hayatabad
          </Link>{" "}
          ·{" "}
          <Link href="/waxing-peshawar/" className="font-medium text-amber-300 underline hover:text-amber-200">
            Waxing and threading
          </Link>{" "}
          ·{" "}
          <Link href="/mani-pedi-peshawar/" className="font-medium text-amber-300 underline hover:text-amber-200">
            Manicure and pedicure
          </Link>
        </p>
      </section>

      {/* How much do services cost? */}
      <section className="bg-brand-900">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="lux-eyebrow-on-dark">Prices</p>
          <h2 className="lux-h2-dark mt-2">
            How much do services cost?
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-300">
            There is no price list on this site, because the price of a
            service depends on what you book. A haircut is not priced
            like a bridal sitting, and a facial is not priced like a
            course of laser. The salon gives you the price when you ask
            — call or WhatsApp for today&apos;s price.
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-300">
            What changes the price:
          </p>
          <ul className="mt-2 max-w-3xl list-disc space-y-2 pl-6 leading-relaxed text-slate-300">
            <li>
              <strong className="text-[#f6f1e7]">The service.</strong> Makeup, hair, skin, nails and
              laser are different jobs with different prices.
            </li>
            <li>
              <strong className="text-[#f6f1e7]">The function, for makeup.</strong> A barat sitting
              is not priced like a nikah sitting — see{" "}
              <Link href="/bridal-makeup-peshawar/" className="inline-flex min-h-11 items-center font-medium text-amber-300 underline hover:text-amber-200">
                bridal makeup sittings
              </Link>{" "}
              for how that works.
            </li>
            <li>
              <strong className="text-[#f6f1e7]">Hair length and thickness, for hair work.</strong>{" "}
              Longer, thicker hair takes more time and more product.
            </li>
            <li>
              <strong className="text-[#f6f1e7]">The area, for laser and waxing.</strong> A small
              area and a large area are different sizes of job.
            </li>
            <li>
              <strong className="text-[#f6f1e7]">How many services you book in one visit.</strong>{" "}
              Each service is priced on its own.
            </li>
          </ul>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-300">
            Ask for the price when you book, in the same message where
            you send the service and the day. That way you know what
            your visit covers and what it costs before you come.
          </p>
        </div>
      </section>

      {/* Who is the salon for? */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="lux-eyebrow-on-dark">Who it&rsquo;s for</p>
        <h2 className="lux-h2-dark mt-2">
          Who is the salon for?
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-slate-300">
          SanSha is for anyone in Peshawar who wants salon work done
          well — a bride in wedding week, a guest getting ready for a
          family event, a student heading to a university farewell, or
          someone keeping up a regular routine of hair, skin and nails.
          You do not need a special occasion to come: a haircut, a
          blow-dry or a waxing is an everyday visit here.
        </p>
        <p className="mt-4 max-w-3xl leading-relaxed text-slate-300">
          The services on this site are the services the salon offers;
          if you want a service that is not listed here, ask on
          WhatsApp before you come, and the salon will tell you
          honestly whether it does it.{" "}
          <Link href="/reviews/" className="font-medium text-amber-300 underline hover:text-amber-200">
            Read what clients say
          </Link>{" "}
          about their visits.
        </p>
        <h3 className="mt-8 text-xl font-bold text-[#f6f1e7]">
          What the salon does not offer
        </h3>
        <p className="mt-3 max-w-3xl leading-relaxed text-slate-300">
          No home service, and no medical treatments — the salon is a
          walk-in beauty salon, and the services on this site are the
          services it offers. If a service is not listed here, ask
          before you come rather than assuming it is available.
        </p>
      </section>

      {/* Where we are */}
      <section className="bg-brand-900">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="lux-eyebrow-on-dark">Location</p>
          <h2 className="lux-h2-dark mt-2">
            Where we are
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-300">
            The salon is in Phase 2, Hayatabad, Peshawar — at Shop No. 4,
            Block A, Deans Hights, close to the main Phase 2 market.
            Clients come to the salon, and the map further down this
            page shows where to find us. Walk in, or call or WhatsApp
            for directions before you come.
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-300">
            The salon serves Hayatabad and Peshawar generally. [CONFIRM —
            nearby areas: the owner has not confirmed which nearby areas
            to list here yet.]
          </p>
        </div>
      </section>

      {/* Find us */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="lux-eyebrow-on-dark">Visit us</p>
        <h2 className="lux-h2-dark mt-2">
          Find us
        </h2>
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <div>
            <address className="text-lg leading-relaxed not-italic text-slate-200">
              {SITE.streetAddress}, {SITE.addressLocality},{" "}
              {SITE.addressRegion} {SITE.postalCode}, {SITE.country}
            </address>
            <p className="mt-4 leading-relaxed text-slate-300">
              Walk in, or call or WhatsApp to book. Hours: {SITE.hoursLong}.
              Email:{" "}
              <a href={SITE.emailHref} className="font-medium text-amber-300 underline">
                {SITE.email}
              </a>
            </p>
            <p className="mt-3 flex flex-wrap items-center gap-x-1 text-sm leading-relaxed text-slate-300">
              Follow us:{" "}
              <a href={SITE.instagram} className="font-medium text-amber-300 underline" rel="me">Instagram ({SITE.instagramFollowers})</a>
              <span aria-hidden="true"> · </span>
              <a href={SITE.facebook} className="font-medium text-amber-300 underline" rel="me">Facebook ({SITE.facebookFollowers})</a>
              <span aria-hidden="true"> · </span>
              <a href={SITE.tiktok} className="font-medium text-amber-300 underline" rel="me">TikTok ({SITE.tiktokFollowers})</a>
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a href={SITE.phoneHref} className="btn-lux">
                Call {SITE.phoneDisplay}
              </a>
              <a href={SITE.whatsappHref} className="btn-whatsapp">
                WhatsApp {SITE.whatsappDisplay}
              </a>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="lux-img-zoom rounded-2xl">
                <Photo
                  photo={photo("sansha-beauty-lounge-building-exterior-hayatabad")}
                  sizes="(max-width: 640px) 100vw, 400px"
                  className="w-full rounded-2xl object-cover"
                  caption="SanSha Beauty Lounge building exterior in Hayatabad, Peshawar."
                />
              </div>
              <div className="lux-img-zoom rounded-2xl">
                <Photo
                  photo={photo("sansha-beauty-lounge-logo-sign-hayatabad")}
                  sizes="(max-width: 640px) 100vw, 400px"
                  className="w-full rounded-2xl object-cover"
                  caption="SanSha Beauty Lounge sign on the salon building."
                />
              </div>
            </div>
          </div>
          <iframe
            title="Map — SanSha Beauty Lounge, Phase 2, Hayatabad, Peshawar"
            src="https://www.google.com/maps?q=SanSha+A+Beauty+Lounge+Hayatabad+Peshawar&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-80 w-full rounded-2xl border border-white/10"
          />
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-brand-900">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <FAQSection faqs={FAQS} dark />
        </div>
      </section>

      {/* Quick facts */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-2xl border border-accent-500/40 bg-brand-900 p-6">
          <p className="text-lg font-bold text-[#f6f1e7]">Quick facts</p>
          <ul className="mt-3 grid gap-2 leading-relaxed text-slate-300 sm:grid-cols-2">
            <li>
              <strong className="text-[#f6f1e7]">What:</strong> a beauty salon in Phase 2, Hayatabad
              — bridal and party makeup, hair, keratin, facials, waxing,
              laser and mani-pedi.
            </li>
            <li>
              <strong className="text-[#f6f1e7]">Where:</strong> Shop No. 4, Block A, Deans Hights,
              Phase 2, Hayatabad, Peshawar 25124.
            </li>
            <li>
              <strong className="text-[#f6f1e7]">Hours:</strong> Open daily 10:00 am – 7:30 pm.</li>
            <li>
              <strong className="text-[#f6f1e7]">Booking:</strong> walk in, or call 091-5839119 /
              WhatsApp 0313 9333377.
            </li>
            <li>
              <strong className="text-[#f6f1e7]">Rating:</strong> 3.9★ on Google (92 reviews).
            </li>
            <li>
              <strong className="text-[#f6f1e7]">Prices:</strong> call or WhatsApp for today&apos;s
              price — no price list on this site.
            </li>
          </ul>
        </div>
      </section>

      <JsonLd data={breadcrumbJsonLd([{ name: "Home" }])} />
      <JsonLd data={faqJsonLd(FAQS)} />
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
