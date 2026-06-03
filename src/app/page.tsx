import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import AwansCelebration from "@/components/baraz/AwansCelebration";

export const metadata: Metadata = {
  title: "AWANS! Liga Centralna — wracamy! · KPR Fit Dieta Żukowo",
  description:
    "Awans jest nasz. KPR Fit Dieta Żukowo wraca do Ligi Centralnej! Dziękujemy każdemu, kto był z nami przez cały sezon. Tu zaczyna się historia.",
  alternates: { canonical: "https://kprzukowo.pl/" },
  openGraph: {
    title: "AWANS! Liga Centralna — wracamy!",
    description:
      "KPR Fit Dieta Żukowo awansuje do Ligi Centralnej. Dziękujemy całej gminie! #TuZaczynaSięHistoria",
    url: "https://kprzukowo.pl/",
    type: "website",
    locale: "pl_PL",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Awans KPR Fit Dieta Żukowo do Ligi Centralnej",
      },
    ],
  },
};

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden px-4 py-16 text-center text-white md:py-20">
      {/* === TŁO: zdjęcie świętującej drużyny === */}
      <Image
        src="/images/Grupa-7.jpg"
        alt="Drużyna KPR Fit Dieta Żukowo świętuje awans do Ligi Centralnej"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_28%]"
      />
      {/* Ciemny overlay dla czytelności napisów (góra + dół mocniej, środek lżej) */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/90 via-navy/35 to-black/90" />
      <div className="absolute inset-0 bg-black/25" />

      {/* Konfetti + fajerwerki (canvas) */}
      <AwansCelebration />

      {/* === GÓRA: AWANS === */}
      <div className="relative z-30 mx-auto flex max-w-5xl flex-col items-center">
        <p className="animate-awans-pop text-sm font-bold uppercase tracking-[0.5em] text-amber-300 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] md:text-lg">
          03 · 06 · 2026 · awans
        </p>

        <h1
          className="animate-awans-pop mt-4 font-display text-huge leading-[0.82]"
          style={{ animationDelay: "0.1s" }}
        >
          <span className="block awans-gold drop-shadow-[0_4px_30px_rgba(0,0,0,0.7)]">
            AWANS
          </span>
          <span className="mt-1 block text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
            JEST NASZ!
          </span>
        </h1>
      </div>

      {/* === DÓŁ: Liga Centralna + CTA === */}
      <div className="relative z-30 mx-auto flex max-w-4xl flex-col items-center">
        <div
          className="animate-awans-pop animate-awans-bob"
          style={{ animationDelay: "0.35s" }}
        >
          <p className="font-display text-big text-red-light drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
            Liga Centralna
          </p>
          <p className="mt-1 font-display text-big text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
            WRACAMY! 🔥
          </p>
        </div>

        <p
          className="animate-awans-pop mt-6 max-w-2xl text-sm text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] md:text-lg"
          style={{ animationDelay: "0.6s" }}
        >
          Cały sezon walki, jeden cel. Dziękujemy każdemu, kto był z nami —
          na hali, przed ekranem, w sercu. To wasza energia nas tu doniosła.
        </p>

        <p
          className="animate-awans-pop mt-4 text-xs font-bold uppercase tracking-[0.3em] text-amber-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] md:text-sm"
          style={{ animationDelay: "0.7s" }}
        >
          #TuZaczynaSięHistoria · #GramyDlaŻukowa
        </p>

        <div
          className="animate-awans-pop mt-8 flex flex-col gap-4 sm:flex-row"
          style={{ animationDelay: "0.85s" }}
        >
          <Link
            href="/sezon-zasadniczy"
            className="group inline-flex items-center justify-center gap-3 bg-white px-9 py-4 text-base font-bold uppercase tracking-wider text-navy transition-transform hover:scale-105"
          >
            Sezon i tabela
            <span className="text-2xl transition-transform group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </Link>
          <a
            href="https://www.facebook.com/kprzukowo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 border-2 border-white/80 px-9 py-4 text-base font-bold uppercase tracking-wider text-white transition-colors hover:bg-white/10"
          >
            Świętuj z nami
          </a>
        </div>
      </div>
    </main>
  );
}
