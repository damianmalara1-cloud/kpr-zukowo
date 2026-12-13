import Link from "next/link";
import MatchCountdown from "@/components/MatchCountdown";
import TeamCrest from "@/components/TeamCrest";
import { CalendarIcon, ClockIcon, LocationIcon } from "@/components/Icons";
import { formatLongDate } from "@/lib/format";
import type { ClubMatch } from "@/lib/zprp";

const HALL_MAP_URL = "https://maps.app.goo.gl/XM1XMa5zmbcCc6tq5";

interface NextMatchProps {
  match: ClubMatch;
  logos: Record<string, string | null>;
}

export default function NextMatch({ match, logos }: NextMatchProps) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-navy text-center mb-8">Najbliższy mecz</h2>
        <div className="bg-gray-50 rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-navy text-white p-4 text-center">
            <span className="text-sm uppercase tracking-wide">
              {match.isHome ? "Mecz domowy" : "Mecz wyjazdowy"}
            </span>
          </div>
          <div className="p-6 sm:p-8">
            {!match.tbc && match.time && (
              <div className="mb-8">
                <p className="text-center text-gray-600 mb-4 text-sm uppercase tracking-wider font-medium">
                  Do meczu pozostało
                </p>
                <MatchCountdown matchDate={match.date} matchTime={match.time} />
              </div>
            )}

            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
              <div className="text-center md:w-56">
                <TeamCrest name={match.home} logo={logos[match.home]} className="w-24 h-24 md:w-28 md:h-28 mx-auto mb-3" />
                <p className="font-semibold text-navy">{match.home}</p>
              </div>
              <div className="text-4xl md:text-5xl font-bold text-red">vs</div>
              <div className="text-center md:w-56">
                <TeamCrest name={match.away} logo={logos[match.away]} className="w-24 h-24 md:w-28 md:h-28 mx-auto mb-3" />
                <p className="font-semibold text-navy">{match.away}</p>
              </div>
            </div>

            <div className="mt-8 text-center space-y-3 text-gray-600">
              <p className="flex items-center justify-center gap-3">
                <CalendarIcon className="w-5 h-5 text-navy" />
                <span>
                  {match.tbc ? `Kolejka od ${formatLongDate(match.date)}, termin do potwierdzenia` : formatLongDate(match.date)}
                </span>
              </p>
              {match.time && (
                <p className="flex items-center justify-center gap-3">
                  <ClockIcon className="w-5 h-5 text-navy" />
                  <span>{match.time}</span>
                </p>
              )}
              {match.venue && (
                <p className="flex items-center justify-center gap-3">
                  <LocationIcon className="w-5 h-5 text-navy" />
                  {match.isHome ? (
                    <a
                      href={HALL_MAP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red hover:text-red-dark transition-colors underline"
                    >
                      {match.venue}
                    </a>
                  ) : (
                    <span>{match.venue}</span>
                  )}
                </p>
              )}
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/mecze"
                className="inline-block bg-red hover:bg-red-dark text-white font-semibold py-3 px-8 rounded-lg transition-[background-color,transform,box-shadow] hover:scale-105 hover:shadow-lg"
              >
                Cały terminarz
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
