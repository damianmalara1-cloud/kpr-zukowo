import Link from "next/link";
import type { Metadata } from "next";
import Partners from "@/components/Partners";
import { CONTACTS, EXPOSURE, PACKAGES } from "@/data/partners";
import { CLUB_NAME } from "@/lib/club";

export const metadata: Metadata = {
  title: `Współpraca | ${CLUB_NAME}`,
  description: `Oferta partnerska ${CLUB_NAME}: pakiety od Przyjaciela Klubu po Partnera Tytularnego, obszary ekspozycji i kontakt do zarządu.`,
  alternates: { canonical: "https://kprzukowo.pl/wspolpraca" },
};

const telHref = (phone: string) => `tel:+48${phone.replace(/\s/g, "")}`;

export default function WspolpracaPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="relative text-white pt-32 pb-16 bg-navy">
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Zagrajmy do jednej bramki</h1>
          <p className="text-xl text-gray-200">
            Porozmawiajmy o partnerstwie, które będzie wartościowe dla Twojej firmy i dla lokalnego sportu.
          </p>
        </div>
      </div>

      <section className="py-16" aria-labelledby="pakiety">
        <div className="max-w-6xl mx-auto px-4">
          <h2 id="pakiety" className="text-3xl font-bold text-navy text-center mb-2">
            Wybierz poziom partnerstwa
          </h2>
          <p className="text-center text-gray-500 mb-10 max-w-2xl mx-auto">
            Zakres świadczeń realizujemy zgodnie z ustaleniami i umową partnerską. Propozycję dopasujemy do celów Twojej
            firmy.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {PACKAGES.map((pack, index) => (
              <article
                key={pack.name}
                className={`rounded-xl border bg-white p-6 shadow-sm border-t-4 ${
                  index === 0 ? "border-t-red" : "border-t-navy"
                } border-gray-200`}
              >
                <h3 className="text-xl font-bold text-navy">{pack.name}</h3>
                <p className="mt-1">
                  <span className="text-2xl font-bold text-red">{pack.price}</span>{" "}
                  <span className="text-sm uppercase tracking-wide text-gray-500">{pack.period}</span>
                </p>
                <ul className="mt-4 space-y-2 text-sm text-gray-700 list-disc pl-5">
                  {pack.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50" aria-labelledby="ekspozycja">
        <div className="max-w-4xl mx-auto px-4">
          <h2 id="ekspozycja" className="text-3xl font-bold text-navy text-center mb-2">
            Twoja marka w świecie KPR Żukowo
          </h2>
          <p className="text-center text-gray-500 mb-10">
            Przykładowe obszary ekspozycji. Ostateczny zakres ustalamy w zależności od pakietu i dostępności
            powierzchni.
          </p>
          <dl className="bg-white rounded-xl shadow-sm divide-y divide-gray-200">
            {EXPOSURE.map((item) => (
              <div key={item.area} className="p-5 sm:grid sm:grid-cols-3 sm:gap-4">
                <dt className="font-semibold text-navy">{item.area}</dt>
                <dd className="mt-1 sm:mt-0 sm:col-span-2 text-gray-700">{item.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-16" aria-labelledby="kontakt-partnerski">
        <div className="max-w-5xl mx-auto px-4">
          <h2 id="kontakt-partnerski" className="text-3xl font-bold text-navy text-center mb-10">
            Porozmawiajmy
          </h2>
          <ul className="grid md:grid-cols-3 gap-6">
            {CONTACTS.map((person) => (
              <li key={person.name} className="bg-gray-50 rounded-xl p-6 border-l-4 border-red">
                <p className="font-bold text-navy uppercase tracking-wide">{person.name}</p>
                <p className="text-sm text-gray-600 mt-1 min-h-10">{person.role}</p>
                <a
                  href={telHref(person.phone)}
                  className="mt-3 inline-block text-2xl font-bold text-red hover:text-red-dark transition-colors tabular-nums"
                >
                  {person.phone}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-center mt-8 text-gray-600">
            Wolisz napisać?{" "}
            <Link href="/kontakt" className="text-red hover:text-red-dark font-semibold underline">
              Formularz kontaktowy
            </Link>
          </p>
        </div>
      </section>

      <Partners withCta={false} />

      <section className="py-12 bg-navy text-white text-center">
        <p className="font-display text-2xl md:text-3xl uppercase">Razem gramy dla Żukowa</p>
      </section>
    </div>
  );
}
