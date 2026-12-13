import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import HeroSlider from "@/components/HeroSlider";
import NextMatch from "@/components/NextMatch";
import LeagueTable from "@/components/LeagueTable";
import TopScorers from "@/components/TopScorers";
import Partners from "@/components/Partners";
import TeamCrest from "@/components/TeamCrest";
import news from "@/data/news.json";
import { CLUB_NAME, LEAGUE_NAME, LEAGUE_NAME_GEN, SEASON, isClub } from "@/lib/club";
import { formatLongDate } from "@/lib/format";
import { fetchClubMatches, fetchScorers, fetchTable, upcomingMatches, type ClubMatch } from "@/lib/zprp";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: `${CLUB_NAME} | Klub piłki ręcznej z Żukowa, ${LEAGUE_NAME}`,
  description: `Oficjalna strona ${CLUB_NAME}. Terminarz, wyniki i tabela ${LEAGUE_NAME_GEN} w sezonie ${SEASON}.`,
  alternates: { canonical: "https://kprzukowo.pl/" },
};

function LastResult({ match, logos }: { match: ClubMatch; logos: Record<string, string | null> }) {
  const ours = (match.isHome ? match.scoreHome : match.scoreAway) ?? 0;
  const theirs = (match.isHome ? match.scoreAway : match.scoreHome) ?? 0;
  const outcome = ours > theirs ? "Wygrana" : ours < theirs ? "Porażka" : "Remis";
  const tone = ours > theirs ? "bg-green-700" : ours < theirs ? "bg-red" : "bg-gray-500";

  return (
    <section className="pt-12 bg-white" aria-labelledby="ostatni-mecz">
      <div className="max-w-4xl mx-auto px-4">
        <a
          href={match.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-2xl bg-navy text-white p-5 sm:p-6 shadow-lg hover:shadow-xl transition-shadow"
        >
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 id="ostatni-mecz" className="text-sm uppercase tracking-widest text-white/80">
              Ostatni mecz, {formatLongDate(match.date)}
            </h2>
            <span className={`text-xs font-bold uppercase px-2.5 py-1 rounded ${tone}`}>{outcome}</span>
          </div>
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6">
            <div className="flex flex-col sm:flex-row items-center sm:justify-end gap-2 sm:gap-3 text-center sm:text-right">
              <span className="font-semibold text-sm sm:text-base order-2 sm:order-1">{match.home}</span>
              <span className="bg-white rounded-full p-1.5 order-1 sm:order-2">
                <TeamCrest name={match.home} logo={logos[match.home]} className="w-10 h-10 sm:w-12 sm:h-12" />
              </span>
            </div>
            <div className="font-display text-3xl sm:text-5xl tabular-nums whitespace-nowrap">
              {match.scoreHome}:{match.scoreAway}
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
              <span className="bg-white rounded-full p-1.5">
                <TeamCrest name={match.away} logo={logos[match.away]} className="w-10 h-10 sm:w-12 sm:h-12" />
              </span>
              <span className="font-semibold text-sm sm:text-base">{match.away}</span>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
}

function formatNewsDate(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function Home() {
  const [matches, table, scorers] = await Promise.all([fetchClubMatches(), fetchTable(), fetchScorers()]);

  const nextMatch = upcomingMatches(matches)[0] ?? null;
  const lastMatch = matches.filter((m) => m.scoreHome !== null).at(-1) ?? null;
  const standing = table.find((row) => isClub(row.name)) ?? null;
  const logos = Object.fromEntries(table.map((row) => [row.name, row.logo]));
  const latestNews = [...news.news].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <div>
      <HeroSlider standing={standing} />

      {lastMatch && <LastResult match={lastMatch} logos={logos} />}

      {nextMatch && <NextMatch match={nextMatch} logos={logos} />}

      <section className="py-16 bg-gray-50" aria-labelledby="aktualnosci">
        <div className="max-w-6xl mx-auto px-4">
          <h2 id="aktualnosci" className="text-3xl font-bold text-navy text-center mb-10">
            Aktualności
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {latestNews.map((item) => (
              <article key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
                {item.image && (
                  <div className="relative w-full aspect-[4/3]">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 384px"
                      className="object-cover object-top"
                    />
                  </div>
                )}
                <div className="p-5 flex flex-col flex-1">
                  <p className="text-sm text-gray-500 mb-2">
                    {item.category} · {formatNewsDate(item.date)}
                  </p>
                  <h3 className="text-lg font-bold text-navy mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 flex-1">{item.excerpt}</p>
                  <Link
                    href={`/aktualnosci/${item.id}`}
                    className="text-red hover:text-red-dark font-semibold transition-colors"
                  >
                    Czytaj więcej →
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/aktualnosci" className="text-navy hover:text-red font-semibold transition-colors underline">
              Wszystkie aktualności
            </Link>
          </div>
        </div>
      </section>

      <LeagueTable teams={table} />

      <TopScorers scorers={scorers} />

      <Partners />

      <section className="py-16 bg-navy text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Kibice i społeczność</h2>
          <p className="text-gray-300 mb-8">
            Dzieci, rodziny, sąsiedzi. Każdy mecz w Żukowie to spotkanie całej okolicy.
          </p>
          <Link
            href="/kibice"
            className="inline-block bg-white hover:bg-gray-100 text-navy font-semibold py-3 px-8 rounded-lg transition-colors"
          >
            Jak kibicować
          </Link>
        </div>
      </section>
    </div>
  );
}
