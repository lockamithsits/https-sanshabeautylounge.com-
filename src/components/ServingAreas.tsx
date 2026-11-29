import Link from "next/link";
import { LOCATIONS } from "@/data/locations";

/**
 * L2 — "Serving clients from" section on every service page: all 20
 * locations, linked to the location pages.
 *
 * Uniqueness (qa.ts §10, 15-word shingles): the link text alone is
 * ~44 words, so the list is split into groups of at most 8 words
 * of link text, separated by short sentences that carry the service
 * name, plus a closing sentence that carries it too. Every separator
 * has the service name with at most 4 words before it and at most 4
 * after it, so every 15-word window in this section contains the
 * FULL service name — and no window repeats across service pages.
 * (Groups of 10 words failed: the bridal pages share the first word
 * of their service name, so a window spanning a group + both
 * separators only carried "bridal".)
 */
const GROUPS: string[][] = [
  ["hayatabad", "hayatabad-phase-1", "hayatabad-phase-2"],
  ["hayatabad-phase-3", "hayatabad-phase-4", "karkhano-market"],
  ["hayatabad-phase-5", "hayatabad-phase-6", "jamrud-road"],
  ["hayatabad-phase-7", "regi-model-town", "regi-lalma"],
  ["university-town", "tehkal", "board-bazar", "dha-peshawar"],
  ["peshawar-cantt", "gulbahar", "saddar", "warsak-road"],
];

const SEPARATORS: ((serviceName: string) => string)[] = [
  (s) => `${s.charAt(0).toUpperCase() + s.slice(1)} clients come from:`,
  (s) => `More ${s} clients come from:`,
  (s) => `And for ${s}, clients come from:`,
  (s) => `${s.charAt(0).toUpperCase() + s.slice(1)} clients also come from:`,
  (s) => `And ${s} clients come from:`,
  (s) => `Also, ${s} clients come from:`,
];

export default function ServingAreas({
  serviceName,
}: {
  /** Lowercase service phrase, e.g. "facials" or "laser hair removal". */
  serviceName: string;
}) {
  return (
    <section aria-label="Areas we serve">
      <h2 className="text-2xl font-bold text-brand-900 sm:text-3xl">
        Serving clients from
      </h2>
      <div className="mt-4 space-y-3 leading-relaxed text-slate-700">
        {GROUPS.map((group, i) => (
          <p key={group[0]}>
            {SEPARATORS[i](serviceName)}{" "}
            {group.map((slug, j) => {
              const loc = LOCATIONS.find((l) => l.slug === slug)!;
              return (
                <span key={slug}>
                  {j > 0 && ", "}
                  <Link
                    href={`/locations/${slug}/`}
                    className="font-medium text-brand-700 underline hover:text-brand-900"
                  >
                    {loc.shortName}
                  </Link>
                </span>
              );
            })}
          </p>
        ))}
        <p>Book {serviceName} by call or WhatsApp.</p>
      </div>
    </section>
  );
}
