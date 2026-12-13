import Link from "next/link";
import { CLUB_SHORT, LEAGUE_NAME, SEASON, ZPRP_URL, isClub } from "@/lib/club";
import type { Scorer } from "@/lib/zprp";

interface TopScorersProps {
  scorers: Scorer[];
  /** ilu zawodników pokazać */
  limit?: number;
}

/** Najlepsi strzelcy naszego zespołu, z miejscem w klasyfikacji całej ligi. */
export default function TopScorers({ scorers, limit = 5 }: TopScorersProps) {
  const ours = scorers.filter((s) => isClub(s.club)).slice(0, limit);
  if (ours.length === 0) return null;

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-navy text-center mb-2">Strzelcy {CLUB_SHORT}</h2>
        <p className="text-center text-gray-500 text-sm mb-8">
          {LEAGUE_NAME} Mężczyzn, sezon {SEASON}
        </p>

        <div className="overflow-hidden rounded-2xl shadow-lg">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="bg-navy text-white text-left">
                <th className="py-2.5 px-2 sm:px-4">Zawodnik</th>
                <th className="py-2.5 px-1.5 sm:px-4 text-center">Mecze</th>
                <th className="py-2.5 px-1.5 sm:px-4 text-center">Miejsce w lidze</th>
                <th className="py-2.5 px-2 sm:px-4 text-center font-bold">Bramki</th>
              </tr>
            </thead>
            <tbody>
              {ours.map((scorer) => (
                <tr key={`${scorer.position}-${scorer.name}`} className="border-b last:border-b-0 bg-white">
                  <td className="py-2.5 px-2 sm:px-4 font-semibold text-navy">{scorer.name}</td>
                  <td className="py-2.5 px-1.5 sm:px-4 text-center text-gray-600">{scorer.matches}</td>
                  <td className="py-2.5 px-1.5 sm:px-4 text-center text-gray-600">{scorer.position}.</td>
                  <td className="py-2.5 px-2 sm:px-4 text-center">
                    <span className="inline-block min-w-[2rem] py-0.5 rounded font-bold bg-navy text-white">
                      {scorer.goals}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 text-center">
          <Link
            href={`${ZPRP_URL}&Tabela3=1`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-red hover:text-red-dark font-semibold transition-colors inline-flex items-center gap-2 group text-sm"
          >
            Klasyfikacja strzelców na zprp.pl
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
