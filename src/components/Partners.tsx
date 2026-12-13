import Link from "next/link";
import { PARTNERS, TITLE_PARTNER } from "@/data/partners";

interface PartnersProps {
  /** odnośnik do oferty partnerskiej pod listą */
  withCta?: boolean;
}

/** Lista partnerów klubu. Same nazwy, bo nie mamy aktualnych logotypów wszystkich firm. */
export default function Partners({ withCta = true }: PartnersProps) {
  const others = PARTNERS.filter((name) => name !== TITLE_PARTNER);

  return (
    <section className="py-16 bg-white border-t border-gray-100" aria-labelledby="partnerzy">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 id="partnerzy" className="text-3xl font-bold text-navy mb-2">
          Partnerzy klubu
        </h2>
        <p className="text-gray-500 text-sm mb-8">Dzięki nim gramy w Lidze Centralnej</p>

        <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">Partner tytularny</p>
        <p className="font-display text-3xl md:text-4xl uppercase text-navy mb-10">{TITLE_PARTNER}</p>

        <ul className="flex flex-wrap justify-center gap-3">
          {others.map((name) => (
            <li
              key={name}
              className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wide text-navy"
            >
              {name}
            </li>
          ))}
        </ul>

        {withCta && (
          <div className="mt-10">
            <Link
              href="/wspolpraca"
              className="text-red hover:text-red-dark font-semibold transition-colors inline-flex items-center gap-2 group"
            >
              Zostań partnerem klubu
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
