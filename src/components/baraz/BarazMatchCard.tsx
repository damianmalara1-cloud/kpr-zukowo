interface BarazMatchCardProps {
  date: string;
  time: string;
  weekday: string;
  legLabel: string;
  returnLeg: string;
  homeName: string;
  homeLogo: string;
  awayName: string;
  awayLogo: string;
  awayCity: string;
  venueName: string;
  venueStreet: string;
  venuePostal: string;
  venueCity: string;
  mapsQuery: string;
}

export default function BarazMatchCard({
  date,
  time,
  weekday,
  legLabel,
  returnLeg,
  homeName,
  homeLogo,
  awayName,
  awayLogo,
  awayCity,
  venueName,
  venueStreet,
  venuePostal,
  venueCity,
  mapsQuery,
}: BarazMatchCardProps) {
  const day = new Date(date).toLocaleDateString("pl-PL", { day: "2-digit" });
  const month = new Date(date).toLocaleDateString("pl-PL", { month: "long" });
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;

  return (
    <section className="relative bg-white py-24 md:py-32 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.4em] text-red mb-4 scroll-fade-up">
            {legLabel}
          </p>
          <h2 className="font-display text-huge text-navy scroll-3d-up">
            Zaliczka zaczyna się tu.
          </h2>
          <p className="text-sm md:text-base text-gray-500 mt-4 scroll-fade-up max-w-xl mx-auto">
            Rewanż: {returnLeg}. Wynik dwumeczu rozstrzygnie awans.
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

          {/* Middle: drużyny */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center py-10 md:py-14 px-4 md:px-10 gap-4 md:gap-10">
            {/* Home */}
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
              <div className="text-xs md:text-sm text-gray-500 uppercase tracking-wider mt-1">
                Gospodarz
              </div>
            </div>

            {/* VS */}
            <div className="text-center">
              <div className="font-display text-3xl md:text-5xl text-red">VS</div>
            </div>

            {/* Away */}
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
                {awayCity}
              </div>
            </div>
          </div>

          {/* Bottom: venue */}
          <div className="bg-gray-50 border-t-2 border-gray-200 py-6 md:py-8 px-6 md:px-10">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-center">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.3em] text-red mb-2">
                  Hala
                </div>
                <div className="font-display text-lg md:text-2xl text-navy leading-tight">
                  {venueName}
                </div>
                <div className="text-sm md:text-base text-gray-600 mt-1">
                  {venueStreet} · {venuePostal} {venueCity}
                </div>
              </div>
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-navy hover:bg-navy-dark text-white font-bold py-3 px-6 uppercase tracking-wider text-sm md:text-base transition-[transform,background-color] hover:scale-105 self-start md:self-center"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Pokaż na mapie
              </a>
            </div>
          </div>
        </div>

        {/* CTA — wstęp wolny */}
        <div className="text-center mt-12 scroll-fade-up">
          <div className="inline-flex items-center gap-3 bg-red text-white font-display text-2xl md:text-3xl py-4 px-10 uppercase tracking-wider">
            <span className="text-white/70">★</span>
            Wstęp wolny
            <span className="text-white/70">★</span>
          </div>
          <p className="text-base md:text-lg text-gray-600 mt-6 max-w-xl mx-auto">
            Trybuny są ósmym zawodnikiem. Przyjdź. Krzycz. Zostań do końca.
          </p>
        </div>
      </div>
    </section>
  );
}
