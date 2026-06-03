import Link from "next/link";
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
    <main className="awans-bg relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-24 text-center text-white">
      {/* Konfetti + fajerwerki (canvas) */}
      <AwansCelebration />

      {/* Treść nad canvasem */}
      <div className="relative z-30 mx-auto flex max-w-5xl flex-col items-center">
        <p className="animate-awans-pop text-sm font-bold uppercase tracking-[0.5em] text-amber-300 md:text-lg">
          03 · 06 · 2026 · awans
        </p>

        <h1
          className="animate-awans-pop mt-6 font-display text-mega leading-[0.8]"
          style={{ animationDelay: "0.1s" }}
        >
          <span className="block awans-gold drop-shadow-[0_4px_30px_rgba(251,191,36,0.45)]">
            AWANS
          </span>
          <span className="mt-2 block text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
            JEST NASZ!
          </span>
        </h1>

        <div
          className="animate-awans-pop animate-awans-bob mt-10"
          style={{ animationDelay: "0.35s" }}
        >
          <p className="font-display text-huge text-red-light drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
            Liga Centralna
          </p>
          <p className="mt-2 font-display text-big text-white">
            WRACAMY! 🔥
          </p>
        </div>

        <p
          className="animate-awans-pop mt-12 max-w-2xl text-base text-white/85 md:text-xl"
          style={{ animationDelay: "0.6s" }}
        >
          Cały sezon walki, jeden cel. Dziękujemy każdemu, kto był z nami —
          na hali, przed ekranem, w sercu. To wasza energia nas tu doniosła.
        </p>

        <p
          className="animate-awans-pop mt-6 text-sm font-bold uppercase tracking-[0.35em] text-amber-200 md:text-base"
          style={{ animationDelay: "0.7s" }}
        >
          #TuZaczynaSięHistoria · #GramyDlaŻukowa
        </p>

        <div
          className="animate-awans-pop mt-12 flex flex-col gap-4 sm:flex-row"
          style={{ animationDelay: "0.85s" }}
        >
          <Link
            href="/sezon-zasadniczy"
            className="group inline-flex items-center justify-center gap-3 bg-white px-10 py-5 text-base font-bold uppercase tracking-wider text-navy transition-transform hover:scale-105"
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
            className="inline-flex items-center justify-center gap-3 border-2 border-white/70 px-10 py-5 text-base font-bold uppercase tracking-wider text-white transition-colors hover:bg-white/10"
          >
            Świętuj z nami
          </a>
        </div>
      </div>
    </main>
  );
}
