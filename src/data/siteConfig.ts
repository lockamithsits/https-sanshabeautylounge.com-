/**
 * Single source of truth for every business fact on the site.
 *
 * HARD RULE: never invent a fact. Anything unknown stays a visible
 * [CONFIRM] flag here and in BUILD-BRIEF.md — never a made-up number,
 * price, rating, address or claim. When the owner supplies a fact,
 * change it here and it flows to every page, link and schema.
 *
 * Locked facts (owner-confirmed 2026-11-14): domain (apex canonical),
 * brand "SanSha Beauty Lounge", address Deans Hights, Phase 2,
 * Hayatabad, Peshawar, 25124 (owner order 2026-12-08 — the former
 * shop-number and block prefix DROPPED; the address is ONLY this string), call
 * 091-5839119, WhatsApp +92 313 9333377, CTA call + WhatsApp both.
 * Google rating 3.9★ / 92 reviews (visible text only — NO
 * aggregateRating / Review schema anywhere).
 *
 * OWNER-CONFIRMED 2026-11-14 (G1 hours, G4 email, G5 spelling —
 * all closed):
 * - Hours: Open daily 10:00 am – 7:30 pm, 7 days a week — opening CORRECTED to 10:00 am 2026-12-08 (owner's word;
 *   supersedes 11:00 am from 2026-12-07, G1).
 * - Address spelling "Deans Hights" — RESOLVED 2026-11-14 (G5 closed:
 *   owner pasted the Google listing: "Deans Hights, Phase-2 Phase 2
 *   Hayatabad, Peshawar, 25124"). NAP matches the Google profile; the
 *   listing's duplicated "Phase-2 Phase 2" is collapsed to one "Phase 2".
 *   ADDRESS CORRECTED 2026-12-08 (owner's word: "mera physical address
 *   sirf yh he hy"): the former shop-number and block prefix DROPPED
 *   everywhere — the address is ONLY "Deans Hights, Phase 2, Hayatabad, Peshawar, 25124".
 *   The doubled "Phase-2 Phase 2" in his paste is the same typo as the
 *   2026-11-14 listing; collapsed to one "Phase 2" again.
 * - Email sansha.lounge@gmail.com — RESOLVED 2026-11-14 (G4 closed).
 * - GSC + GTM: SUPPLIED 2026-11-14 (G9 filled) — GSC meta
 *   EcG3z_LiiugVp7Pq_E_8TK0lFiGBICYvk-e5kDGkXPI + file
 *   public/googleb7d79ba7b0fa42b4.html (both baked); GTM-TNQJ5FLL
 *   installed in the root layout. No GA4 ID hardcoded.
 */
export const SITE = {
  /** Display name used in the header logo and page titles. */
  name: "SanSha Beauty Lounge",
  /** Confirmed brand name (owner, 2026-11-14 — Google listing name, G5 closed). */
  fullName: "SanSha Beauty Lounge",
  tagline: "Your Beauty, Your Canvas",
  domain: "sanshabeautylounge.com",
  url: "https://sanshabeautylounge.com",
  /** Canonical host: apex. www→apex is via Cloudflare Bulk Redirects
   *  (owner-side) — never via absolute-URL rules in _redirects. */
  canonicalHost: "apex",

  // Contact — call + WhatsApp confirmed by the owner 2026-11-14.
  phoneDisplay: "091-5839119",
  phoneHref: "tel:+92915839119",
  whatsappDisplay: "0313 9333377",
  whatsappHref: "https://wa.me/923139333377",
  /** Email — confirmed by the owner 2026-11-14 (G4 closed). */
  email: "sansha.lounge@gmail.com",
  emailHref: "mailto:sansha.lounge@gmail.com",

  /** Opening hours — open daily 10:00 am – 7:30 pm, 7 days a week.
   *  Owner-confirmed 2026-12-07 (GBP hours; G1 corrected — the old
   *  24-hour claim was wrong). */
  hours: "Open daily 10:00 am – 7:30 pm",
  hoursLong: "Open daily 10:00 am – 7:30 pm, 7 days a week",
  hoursTable: [
    { day: "Monday", hours: "10:00 am – 7:30 pm" },
    { day: "Tuesday", hours: "10:00 am – 7:30 pm" },
    { day: "Wednesday", hours: "10:00 am – 7:30 pm" },
    { day: "Thursday", hours: "10:00 am – 7:30 pm" },
    { day: "Friday", hours: "10:00 am – 7:30 pm" },
    { day: "Saturday", hours: "10:00 am – 7:30 pm" },
    { day: "Sunday", hours: "10:00 am – 7:30 pm" },
  ] as const,

  /** Walk-in salon (clients come to the salon) — never claim home
   *  service, men's/barber service, or courses. */
  businessModel: "walk-in",
  streetAddress: "Deans Hights, Phase 2",
  addressLocality: "Hayatabad",
  addressRegion: "Peshawar",
  postalCode: "25124",
  addressCountry: "PK",
  city: "Peshawar",
  region: "Hayatabad",
  country: "Pakistan",
  areaServed: ["Hayatabad", "Peshawar, Pakistan"],

  /** Google rating — honest figure, visible text only. */
  ratingValue: "3.9",
  reviewCount: "92",

  /** Socials — verified 2026-11-14 (sameAs set). */
  instagram: "https://www.instagram.com/sanshaabeautylounge",
  instagramFollowers: "2.9K",
  facebook: "https://www.facebook.com/SanshaAbeautylounge",
  facebookFollowers: "3,297",
  tiktok: "https://www.tiktok.com/@sanshaabeautylounge",
  tiktokFollowers: "920",
  /** Google Maps — search link (no GBP share URL supplied yet; the
   *  profile is unclaimed — G10. Replace with the GBP share URL
   *  once the owner claims it). */
  googleMaps:
    "https://www.google.com/maps/search/SanSha+Beauty+Lounge+Hayatabad+Peshawar",

  /** Real content date — drives sitemap lastmod. */
  lastUpdated: "2026-11-18",

  /** Search-console verification (owner-supplied 2026-11-14, both ways:
   *  meta tag + public/googleb7d79ba7b0fa42b4.html). */
  gscMetaTag: "EcG3z_LiiugVp7Pq_E_8TK0lFiGBICYvk-e5kDGkXPI",
  /** GTM container — owner-supplied 2026-11-14. No GA4 ID hardcoded;
   *  GA4 config + tags are GTM-console work, NOT in code. */
  gtmId: "GTM-TNQJ5FLL",
} as const;

export type SiteConfig = typeof SITE;
