import Link from "next/link";
import type { Metadata } from "next";
import HeroSlider from "@/components/HeroSlider";
import NextMatch from "@/components/NextMatch";
import LeagueTable from "@/components/LeagueTable";
import TopScorers from "@/components/TopScorers";
import { CLUB_NAME, LEAGUE_NAME, LEAGUE_NAME_GEN, SEASON, isClub } from "@/lib/club";
import { fetchClubMatches, fetchScorers, fetchTable, upcomingMatches } from "@/lib/zprp";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: `${CLUB_NAME} | Klub piłki ręcznej z Żukowa, ${LEAGUE_NAME}`,
  description: `Oficjalna strona ${CLUB_NAME}. Terminarz, wyniki i tabela ${LEAGUE_NAME_GEN} w sezonie ${SEASON}.`,
  alternates: { canonical: "https://kprzukowo.pl/" },
};

export default async function Home() {
  const [matches, table, scorers] = await Promise.all([fetchClubMatches(), fetchTable(), fetchScorers()]);

  const nextMatch = upcomingMatches(matches)[0] ?? null;
  const standing = table.find((row) => isClub(row.name)) ?? null;
  const logos = Object.fromEntries(table.map((row) => [row.name, row.logo]));

  return (
    <div>
      <HeroSlider standing={standing} />

      {nextMatch && <NextMatch match={nextMatch} logos={logos} />}

      <LeagueTable teams={table} />

      <TopScorers scorers={scorers} />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-navy mb-6">Nasza filozofia</h2>
          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Budujemy klub, który łączy sportową rywalizację z lokalną społecznością.
            <br />
            <span className="font-semibold text-navy">Pełna hala i prawdziwe emocje.</span>
          </p>
          <Link
            href="/o-klubie"
            className="text-red hover:text-red-dark font-semibold transition-colors inline-flex items-center gap-2 group"
          >
            Historia klubu
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </section>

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
