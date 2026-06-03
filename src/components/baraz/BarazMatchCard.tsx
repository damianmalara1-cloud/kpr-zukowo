interface BarazMatchCardProps {
  date: string;
  time: string;
  weekday: string;
  legLabel: string;
  firstLegResult: string;
  homeName: string;
  homeLogo: string;
  awayName: string;
  awayLogo: string;
  awayCity: string;
  venueCity: string;
  broadcastChannel: string;
  broadcastPlatform: string;
  broadcastUrl: string;
}

export default function BarazMatchCard({
  date,
  time,
  weekday,
  legLabel,
  firstLegResult,
  homeName,
  homeLogo,
  awayName,
  awayLogo,
  awayCity,
  venueCity,
  broadcastChannel,
  broadcastPlatform,
  broadcastUrl,
}: BarazMatchCardProps) {
  const day = new Date(date).toLocaleDateString("pl-PL", { day: "2-digit" });
  const month = new Date(date).toLocaleDateString("pl-PL", { month: "long" });

  return (
    <section className="relative bg-white py-24 md:py-32 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.4em] text-red mb-4 scroll-fade-up">
            {legLabel}
          </p>
          <h2 className="font-display text-huge text-navy scroll-3d-up">
            Wszystko gra się dziś.
          </h2>
          <p className="text-sm md:text-base text-gray-500 mt-4 scroll-fade-up max-w-xl mx-auto">
            Pierwszy mecz {firstLegResult}. Rewanż w Łodzi rozstrzygnie awans do Ligi Centralnej.
          </p>
        </div>

        {/* Match card — VS layout */}
        <div className="bg-gradient-to-br from-gray-50 via-white to-gray-50 border-2 border-gray-200 shadow-2xl overflow-hidden scroll-3d-up">
          {/* Top: data | godzina */}
          <div className="bg-navy text-white py-6 md:py-8 px-6 grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-xs md:text-sm font-bold uppercase tracking-[0.3em] text-white/60 mb-2">
                {weekday}
              </div>
              <div className="font-display text-4xl md:text-6xl leading-none">
                {day} <span className="text-red">{month}</span>
              </div>
            </div>
            <div className="border-l border-white/20">
              <div className="text-xs md:text-sm font-bold uppercase tracking-[0.3em] text-white/60 mb-2">
                Pierwszy gwizdek
              </div>
              <div className="font-display text-4xl md:text-6xl leading-none">
                {time}
              </div>
            </div>
          </div>

          {/* Pierwszy mecz — wynik */}
          <div className="bg-red text-white py-4 px-6 text-center">
            <span className="text-xs md:text-sm font-bold uppercase tracking-[0.3em] text-white/80">
              Pierwszy mecz w Żukowie
            </span>
            <span className="font-display text-2xl md:text-3xl ml-3 align-middle">
              {firstLegResult}
            </span>
          </div>

          {/* Middle: drużyny */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center py-10 md:py-14 px-4 md:px-10 gap-4 md:gap-10">
            {/* Home — KPR */}
            <div className="text-center">
              <div className="relative w-20 h-20 md:w-28 md:h-28 mx-auto mb-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={homeLogo}
                  alt={homeName}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="font-display text-base md:text-2xl text-navy leading-tight">
                {homeName}
              </div>
            </div>

            {/* VS */}
            <div className="text-center">
              <div className="font-display text-3xl md:text-5xl text-red">VS</div>
            </div>

            {/* Away — Anilana (gospodarz rewanżu) */}
            <div className="text-center">
              <div className="relative w-20 h-20 md:w-28 md:h-28 mx-auto mb-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={awayLogo}
                  alt={awayName}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="font-display text-base md:text-2xl text-navy leading-tight">
                {awayName}
              </div>
              <div className="text-xs md:text-sm text-gray-500 uppercase tracking-wider mt-1">
                Gospodarz · {awayCity}
              </div>
            </div>
          </div>

          {/* Bottom: transmisja */}
          <div className="bg-gray-50 border-t-2 border-gray-200 py-6 md:py-8 px-6 md:px-10">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-center">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.3em] text-red mb-2">
                  Transmisja na żywo
                </div>
                <div className="font-display text-lg md:text-2xl text-navy leading-tight">
                  {broadcastChannel}
                </div>
                <div className="text-sm md:text-base text-gray-600 mt-1">
                  {broadcastPlatform} · mecz w {venueCity}
                </div>
              </div>
              <a
                href={broadcastUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-red hover:bg-red/90 text-white font-bold py-3 px-6 uppercase tracking-wider text-sm md:text-base transition-[transform,background-color] hover:scale-105 self-start md:self-center"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                Oglądaj na YouTube
              </a>
            </div>
          </div>
        </div>

        {/* CTA — oglądaj na żywo */}
        <div className="text-center mt-12 scroll-fade-up">
          <div className="inline-flex items-center gap-3 bg-navy text-white font-display text-2xl md:text-3xl py-4 px-10 uppercase tracking-wider">
            <span className="text-red">★</span>
            Oglądaj na żywo
            <span className="text-red">★</span>
          </div>
          <p className="text-base md:text-lg text-gray-600 mt-6 max-w-xl mx-auto">
            Nie możesz być w Łodzi? Włącz transmisję, ściągnij ekipę i krzyczcie razem z nami. Trybuny są wszędzie tam, gdzie my.
          </p>
        </div>
      </div>
    </section>
  );
}
