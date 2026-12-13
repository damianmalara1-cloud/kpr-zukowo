import type { Metadata } from "next";
import LeagueTable from "@/components/LeagueTable";
import { CLUB_NAME, LEAGUE_NAME, SEASON, ZPRP_URL } from "@/lib/club";
import { formatDayNumber, formatMonthShort, formatYear } from "@/lib/format";
import { fetchClubMatches, fetchTable, upcomingMatches, type ClubMatch } from "@/lib/zprp";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: `Mecze | ${CLUB_NAME}`,
  description: `Terminarz i wyniki ${CLUB_NAME} w sezonie ${SEASON}. ${LEAGUE_NAME} Mężczyzn.`,
  alternates: { canonical: "https://kprzukowo.pl/mecze" },
};

function DateBox({ match, tone }: { match: ClubMatch; tone: string }) {
  return (
    <div className={`w-20 sm:w-24 flex-shrink-0 flex flex-col items-center justify-center p-3 sm:p-4 ${tone}`}>
      {match.tbc ? (
        <>
          <span className="text-sm font-bold uppercase">{formatMonthShort(match.date)}</span>
          <span className="text-xs">{formatYear(match.date)}</span>
        </>
      ) : (
        <>
          <span className="text-2xl font-bold">{formatDayNumber(match.date)}</span>
          <span className="text-sm uppercase">{formatMonthShort(match.date)}</span>
        </>
      )}
    </div>
  );
}

function Badge({ isHome }: { isHome: boolean }) {
  return (
    <span className={`text-xs px-2 py-0.5 rounded ${isHome ? "bg-navy text-white" : "bg-gray-200 text-gray-700"}`}>
      {isHome ? "DOM" : "WYJAZD"}
    </span>
  );
}

function result(match: ClubMatch): "W" | "R" | "P" | null {
  if (match.scoreHome === null || match.scoreAway === null) return null;
  const ours = match.isHome ? match.scoreHome : match.scoreAway;
  const theirs = match.isHome ? match.scoreAway : match.scoreHome;
  return ours > theirs ? "W" : ours < theirs ? "P" : "R";
}

const RESULT_STYLE = {
  W: { label: "Wygrana", className: "bg-green-700 text-white" },
  R: { label: "Remis", className: "bg-gray-500 text-white" },
  P: { label: "Porażka", className: "bg-red text-white" },
} as const;

export default async function MeczePage() {
  const [matches, table] = await Promise.all([fetchClubMatches(), fetchTable()]);
  const played = matches.filter((m) => m.scoreHome !== null).reverse();
  const upcoming = upcomingMatches(matches);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative text-white pt-32 pb-16 bg-navy">
        <div
          className="absolute inset-0 bg-cover"
          style={{ backgroundImage: "url('/images/mecze.jpg')", backgroundPosition: "left 25%" }}
        />
        <div className="absolute inset-0 bg-navy/70" />
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Mecze</h1>
          <p className="text-xl text-gray-200">
            {LEAGUE_NAME}, sezon {SEASON}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {matches.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <p className="text-gray-600 mb-4">
              Nie udało się teraz pobrać terminarza z serwisu ZPRP. Spróbuj za chwilę albo zajrzyj bezpośrednio tam.
            </p>
            <a
              href={ZPRP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-red hover:text-red-dark font-semibold underline"
            >
              Terminarz na zprp.pl
            </a>
          </div>
        ) : (
          <>
            <section className="mb-16" aria-labelledby="nadchodzace">
              <h2 id="nadchodzace" className="text-2xl font-bold text-navy mb-6">
                Nadchodzące mecze
              </h2>
              {upcoming.length === 0 ? (
                <p className="text-gray-500">Brak zaplanowanych meczów.</p>
              ) : (
                <ul className="space-y-4">
                  {upcoming.map((match) => (
                    <li key={match.id} className="bg-white rounded-xl shadow-md overflow-hidden flex items-stretch">
                      <DateBox match={match} tone={match.isHome ? "bg-navy text-white" : "bg-gray-200 text-gray-700"} />
                      <div className="flex-1 min-w-0 p-4">
                        <div className="mb-1">
                          <Badge isHome={match.isHome} />
                        </div>
                        <h3 className="font-semibold text-base sm:text-lg text-navy">
                          {match.home} <span className="text-gray-400 font-normal">vs</span> {match.away}
                        </h3>
                        <p className="text-gray-500 text-sm">
                          {match.tbc
                            ? "Termin do potwierdzenia"
                            : [match.time, match.venue].filter(Boolean).join(" • ")}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {played.length > 0 && (
              <section aria-labelledby="rozegrane">
                <h2 id="rozegrane" className="text-2xl font-bold text-navy mb-6">
                  Rozegrane mecze
                </h2>
                <ul className="space-y-4">
                  {played.map((match) => {
                    const r = result(match);
                    return (
                      <li key={match.id}>
                        <a
                          href={match.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden flex items-stretch"
                        >
                          <DateBox match={match} tone="bg-gray-100 text-gray-600" />
                          <div className="flex-1 min-w-0 p-4 flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <Badge isHome={match.isHome} />
                                {r && (
                                  <span className={`text-xs px-2 py-0.5 rounded ${RESULT_STYLE[r].className}`}>
                                    {RESULT_STYLE[r].label}
                                  </span>
                                )}
                              </div>
                              <h3 className="font-semibold text-base sm:text-lg text-gray-800">
                                {match.home} <span className="text-gray-400 font-normal">vs</span> {match.away}
                              </h3>
                              <p className="text-gray-500 text-sm">Protokół na zprp.pl</p>
                            </div>
                            <div className="text-xl sm:text-2xl font-bold text-navy whitespace-nowrap tabular-nums">
                              {match.scoreHome}:{match.scoreAway}
                            </div>
                          </div>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
          </>
        )}
      </div>

      <LeagueTable teams={table} />
    </div>
  );
}
