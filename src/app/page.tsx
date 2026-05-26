import Link from "next/link";
import type { Metadata } from "next";
import VotingModal from "@/components/VotingModal";
import BarazHero from "@/components/baraz/BarazHero";
import GodnosciowyBanner from "@/components/baraz/GodnosciowyBanner";
import BarazMatchCard from "@/components/baraz/BarazMatchCard";
import BannerStripe from "@/components/turniej/BannerStripe";
import BigCountdownBanner from "@/components/turniej/BigCountdownBanner";
import PixelSeparator from "@/components/turniej/PixelSeparator";
import ManifestoBlock from "@/components/turniej/ManifestoBlock";
import SignatureMarquee from "@/components/turniej/SignatureMarquee";
import MegaShareGrid from "@/components/turniej/MegaShareGrid";
import baraz from "@/data/baraz.json";

const PAGE_URL = baraz.share.url;
const SHARE_TITLE = baraz.share.title;
const SHARE_TEXT = baraz.share.text;

export const metadata: Metadata = {
  title: "Pierwszy mecz dwumeczu o Ligę Centralną · 31.05.2026 · KPR Fit Dieta Żukowo",
  description:
    "KPR Fit Dieta Żukowo zagra u siebie z UKS Anilana Łódź pierwszy mecz dwumeczu o awans do Ligi Centralnej. Niedziela 31 maja 2026, godz. 17:00, ul. Armii Krajowej 2e w Żukowie. Wstęp wolny.",
  alternates: { canonical: "https://kprzukowo.pl/" },
  openGraph: {
    title: SHARE_TITLE,
    description: SHARE_TEXT,
    url: PAGE_URL,
    type: "website",
    locale: "pl_PL",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Baraż o Ligę Centralną — pierwszy mecz dwumeczu KPR Fit Dieta Żukowo vs UKS Anilana Łódź, 31.05.2026",
      },
    ],
  },
};

export default function Home() {
  const { match, video, share, format } = baraz;

  return (
    <div className="overflow-x-hidden bg-white">
      <VotingModal />

      {/* === HERO: wideo cinematic + tytuł "Tu zaczyna się historia" === */}
      <BarazHero
        videoSrc={video.src}
        videoPoster={video.poster}
        shareUrl={share.url}
        shareTitle={share.title}
        shareText={share.text}
        homeTeam={match.home.shortName}
        awayTeam={match.away.shortName}
        matchDate={match.date}
        matchTime={match.time}
        weekday={match.weekday}
        legLabel={format.legLabel}
      />

      {/* === GODNOŚCIOWE PRZEJŚCIE: turniej za nami === */}
      <GodnosciowyBanner />

      {/* === PIXEL SEPARATOR red === */}
      <PixelSeparator color="#dc2626" rows={3} />

      {/* === STAWKA — solid red banner === */}
      <BannerStripe variant="red" size="xl">
        <div className="text-center scroll-fade-up">
          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.4em] mb-8 text-white/80">
            Stawka dwumeczu
          </p>
          <h2 className="font-display text-huge mb-8">
            Awans do <br />
            Ligi Centralnej
          </h2>
          <p className="text-base md:text-xl max-w-2xl mx-auto text-white/90">
            Drugi najwyższy poziom rozgrywek piłki ręcznej w Polsce. Dwa mecze, jeden awans.
            Pierwsza odsłona u nas — im większa zaliczka po Żukowie, tym lżej w rewanżu w Łodzi.
          </p>
        </div>
      </BannerStripe>

      {/* === MANIFESTO === */}
      <ManifestoBlock
        eyebrow={`${format.legLabel} · Hala SP 2 Żukowo · niedziela 31.05.2026 · 17:00`}
        headline="Dwumecz o awans zaczyna się tu."
        body="Po trzech dniach walki w Kielcach wracamy na własną halę. Tu graliśmy cały sezon, tu wygrywaliśmy 1. ligę, tu wracaliśmy po każdym ciosie. Pierwszy mecz baraża o Ligę Centralną rozegramy w Żukowie — każdy bramka u siebie to przewaga, którą zabierzemy do Łodzi."
      />

      {/* === PIXEL SEPARATOR navy === */}
      <PixelSeparator color="#1e3a5f" rows={3} />

      {/* === BIG COUNTDOWN === */}
      <BigCountdownBanner
        targetDate={match.date}
        targetTime={match.time}
        label="Do pierwszego gwizdka"
      />

      {/* === MATCH CARD === */}
      <BarazMatchCard
        date={match.date}
        time={match.time}
        weekday={match.weekday}
        legLabel={format.legLabel}
        returnLeg={format.returnLeg}
        homeName={match.home.name}
        homeLogo={match.home.logo}
        awayName={match.away.name}
        awayLogo={match.away.logo}
        awayCity={match.away.city}
        venueName={match.venue.name}
        venueStreet={match.venue.street}
        venuePostal={match.venue.postalCode}
        venueCity={match.venue.city}
        mapsQuery={match.venue.mapsQuery}
      />

      {/* === PIXEL SEPARATOR red === */}
      <PixelSeparator color="#dc2626" rows={3} />

      {/* === MEGA SHARE === */}
      <BannerStripe variant="navy" size="xl">
        <div className="text-center mb-12 scroll-fade-up">
          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.4em] text-red mb-4">
            Twój ruch
          </p>
          <h2 className="font-display text-huge mb-6">
            Niech cała gmina <br />
            <span className="text-red">przyjdzie na halę.</span>
          </h2>
          <p className="text-base md:text-xl text-white/85 max-w-3xl mx-auto leading-relaxed">
            Wstęp wolny, pierwsza odsłona dwumeczu u siebie, każda bramka u nas to mniej do
            odrabiania w Łodzi. Każdy udostępniony post i każdy oznaczony znajomy to dodatkowy
            głos na trybunach 31 maja. Wrzuć w Stories, dorzuć w grupowych czatach, daj znać
            sąsiadom — niech Anilana wjedzie do hali, w której pełne trybuny dudnią od pierwszej
            minuty.
          </p>
        </div>

        <div className="scroll-3d-up">
          <MegaShareGrid
            url={PAGE_URL}
            shareText={SHARE_TEXT}
            facebookProfile="https://www.facebook.com/kprzukowo"
            instagramProfile="https://www.instagram.com/kpr_zukowo/"
          />
        </div>

        <p className="text-center text-white/55 text-sm md:text-base mt-10 scroll-fade-up">
          Oznacz nas: <span className="text-white font-bold">@kprzukowo</span> na Facebooku ·{" "}
          <span className="text-white font-bold">@kpr_zukowo</span> na Instagramie ·{" "}
          <span className="text-white font-bold">#TuZaczynaSięHistoria</span>
        </p>
      </BannerStripe>

      {/* === CTA do SEZONU ZASADNICZEGO === */}
      <section className="bg-white py-24 md:py-32 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.4em] text-gray-500 mb-4 scroll-fade-up">
            Sezon 2025/26 · 1. Liga
          </p>
          <h2 className="font-display text-huge text-navy mb-6 scroll-3d-up">
            Tabela ligi i terminarz
          </h2>
          <p className="text-base md:text-lg text-gray-600 mb-10 max-w-2xl mx-auto scroll-fade-up">
            Cała statystyka sezonu zasadniczego i normalne życie KPR Fit Dieta Żukowo — tu.
          </p>

          <div className="scroll-zoom-in inline-block">
            <Link
              href="/sezon-zasadniczy"
              className="group inline-flex items-center gap-3 bg-navy hover:bg-navy-dark text-white font-bold text-base md:text-lg py-5 px-10 md:px-14 uppercase tracking-wider transition-[transform,background-color] hover:scale-105 animate-glow-pulse"
            >
              Przejdź do sezonu zasadniczego
              <span
                className="text-2xl group-hover:translate-x-2 transition-transform"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* === SIGNATURE MARQUEE === */}
      <SignatureMarquee text="Tu zaczyna się historia" variant="outline" bgClass="bg-black" />
    </div>
  );
}
