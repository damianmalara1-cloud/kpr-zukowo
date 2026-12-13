import Image from "next/image";
import type { Metadata } from "next";
import TopScorers from "@/components/TopScorers";
import { CLUB_NAME, LEAGUE_NAME, SEASON, ZPRP_LEAGUE, ZPRP_TEAM_ID } from "@/lib/club";
import { fetchRoster, fetchScorers, type Player } from "@/lib/zprp";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: `Drużyna | ${CLUB_NAME}`,
  description: `Kadra ${CLUB_NAME} w sezonie ${SEASON}. Bramkarze, rozgrywający, skrzydłowi i obrotowi zgłoszeni do rozgrywek ${LEAGUE_NAME}.`,
  alternates: { canonical: "https://kprzukowo.pl/druzyna" },
};

const ZPRP_TEAM_URL = `https://rozgrywki.zprp.pl/?Sezon=${ZPRP_LEAGUE.sezon}&Druzyna=${ZPRP_TEAM_ID}&Rozgrywki=${ZPRP_LEAGUE.rozgrywki}`;

/** Kolejność i nazwy grup; klucz to pozycja w brzmieniu ZPRP. */
const GROUPS: { position: string; label: string }[] = [
  { position: "Bramkarz", label: "Bramkarze" },
  { position: "Rozgrywający", label: "Rozgrywający" },
  { position: "Skrzydłowy", label: "Skrzydłowi" },
  { position: "Obrotowy", label: "Obrotowi" },
];

function PlayerCard({ player }: { player: Player }) {
  return (
    <li className="bg-white rounded-xl shadow-md flex items-center gap-4 p-4">
      <span
        className="w-12 h-12 flex-shrink-0 rounded-lg bg-navy text-white font-display text-xl flex items-center justify-center tabular-nums"
        aria-label={player.number === null ? "numer nieznany" : `numer ${player.number}`}
      >
        {player.number ?? "·"}
      </span>
      <span className="font-semibold text-navy">{player.name}</span>
    </li>
  );
}

export default async function DruzynaPage() {
  const [roster, scorers] = await Promise.all([fetchRoster(), fetchScorers()]);

  const known = new Set(GROUPS.map((g) => g.position));
  const groups = [
    ...GROUPS.map((g) => ({ label: g.label, players: roster.filter((p) => p.position === g.position) })),
    { label: "Pozostali", players: roster.filter((p) => !known.has(p.position)) },
  ].filter((g) => g.players.length > 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative text-white pt-32 pb-16 bg-navy">
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Drużyna</h1>
          <p className="text-xl text-gray-200">
            {LEAGUE_NAME}, sezon {SEASON}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <figure className="mb-12">
          <Image
            src="/images/druzyna-2026-27.jpg"
            alt={`Zdjęcie drużyny ${CLUB_NAME} w sezonie ${SEASON}`}
            width={960}
            height={640}
            sizes="(max-width: 1024px) 100vw, 960px"
            className="w-full h-auto rounded-2xl shadow-lg"
            priority
          />
          <figcaption className="text-center text-sm text-gray-500 mt-3">
            {CLUB_NAME}, sezon {SEASON}
          </figcaption>
        </figure>

        {roster.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <p className="text-gray-600 mb-4">Nie udało się teraz pobrać kadry z serwisu ZPRP. Spróbuj za chwilę.</p>
            <a
              href={ZPRP_TEAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-red hover:text-red-dark font-semibold underline"
            >
              Kadra na zprp.pl
            </a>
          </div>
        ) : (
          <>
            {groups.map((group) => (
              <section key={group.label} className="mb-10" aria-labelledby={`grupa-${group.label}`}>
                <h2 id={`grupa-${group.label}`} className="text-2xl font-bold text-navy mb-4">
                  {group.label}
                </h2>
                <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.players.map((player) => (
                    <PlayerCard key={player.name} player={player} />
                  ))}
                </ul>
              </section>
            ))}
            <p className="text-sm text-gray-500">
              Kadra i numery według zgłoszenia i protokołów meczowych w{" "}
              <a
                href={ZPRP_TEAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-red hover:text-red-dark underline"
              >
                serwisie ZPRP
              </a>
              . Numer pojawia się po pierwszym występie zawodnika w ostatnich meczach.
            </p>
          </>
        )}
      </div>

      <TopScorers scorers={scorers} limit={10} />
    </div>
  );
}
