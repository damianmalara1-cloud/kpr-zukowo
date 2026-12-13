import Image from "next/image";
import Link from "next/link";
import { CLUB_NAME, LEAGUE_NAME, SEASON } from "@/lib/club";
import type { TableRow } from "@/lib/zprp";

interface HeroSliderProps {
  /** wiersz naszego zespołu w tabeli; bez niego pasek liczb się nie pokazuje */
  standing?: TableRow | null;
}

export default function HeroSlider({ standing }: HeroSliderProps) {
  return (
    <section className="relative min-h-[60vh] sm:min-h-[70vh] md:min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/Grupa-7.jpg"
          alt="Drużyna KPR Żukowo świętuje awans do Ligi Centralnej, czerwiec 2026"
          fill
          sizes="100vw"
          className="object-cover object-top"
          priority
          quality={85}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/70 to-navy/85"></div>

      <div className="relative z-10 text-center text-white px-4 pb-20 max-w-4xl mx-auto">
        <p className="text-sm md:text-base font-bold uppercase tracking-[0.3em] text-white mb-4">
          {LEAGUE_NAME} {SEASON}
        </p>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in drop-shadow-lg">
          Tu zaczyna się <span className="text-red">historia</span>
        </h1>
        <p className="text-xl md:text-2xl text-white mb-8">{CLUB_NAME}. Piłka ręczna z Kaszub.</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
          <Link
            href="/mecze"
            className="bg-red hover:bg-red-dark text-white font-semibold py-4 px-10 rounded-lg text-lg hover:scale-[1.02] shadow-lg transition-[background-color,transform]"
          >
            Terminarz i wyniki
          </Link>
          <Link
            href="/o-klubie"
            className="text-white/90 hover:text-white font-medium transition-colors text-lg inline-flex items-center gap-2 group"
          >
            Poznaj klub
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        {standing && (
          <dl className="inline-flex flex-wrap justify-center gap-x-6 gap-y-2 md:gap-x-10 rounded-xl bg-navy-dark/70 px-6 py-3 text-sm md:text-base text-white/90">
            <div className="flex items-center gap-2">
              <dd className="text-2xl font-bold text-white">{standing.position}.</dd>
              <dt>miejsce w tabeli</dt>
            </div>
            <div className="hidden sm:block w-px h-8 bg-white/30"></div>
            <div className="flex items-center gap-2">
              <dd className="text-2xl font-bold text-white">{standing.points}</dd>
              <dt>punktów</dt>
            </div>
            <div className="hidden sm:block w-px h-8 bg-white/30"></div>
            <div className="flex items-center gap-2">
              <dd className="text-2xl font-bold text-white">
                {standing.wins}/{standing.played}
              </dd>
              <dt>wygranych meczów</dt>
            </div>
          </dl>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
