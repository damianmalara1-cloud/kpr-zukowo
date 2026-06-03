"use client";

import { useEffect, useRef, useState } from "react";
import ShareButtons from "@/components/turniej/ShareButtons";

interface BarazHeroProps {
  videoSrc: string;
  videoPoster: string;
  shareUrl: string;
  shareTitle: string;
  shareText: string;
  homeTeam: string;
  awayTeam: string;
  matchDate: string;
  matchTime: string;
  weekday: string;
  legLabel: string;
}

export default function BarazHero({
  videoSrc,
  videoPoster,
  shareUrl,
  shareTitle,
  shareText,
  homeTeam,
  awayTeam,
  matchDate,
  matchTime,
  weekday,
  legLabel,
}: BarazHeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const unmutedRef = useRef(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => undefined);

    // Auto-unmute on first user gesture (browser autoplay policy workaround).
    const tryUnmute = () => {
      if (unmutedRef.current) return;
      const node = videoRef.current;
      if (!node) return;
      node.muted = false;
      node.volume = 1;
      node.play()
        .then(() => {
          unmutedRef.current = true;
          setMuted(false);
        })
        .catch(() => {
          // Browser nadal blokuje — zostaw muted, user kliknie button manualnie.
          node.muted = true;
        });
    };

    const events: (keyof WindowEventMap)[] = [
      "click",
      "touchstart",
      "scroll",
      "keydown",
      "pointerdown",
    ];
    events.forEach((ev) =>
      window.addEventListener(ev, tryUnmute, { once: false, passive: true })
    );
    return () => {
      events.forEach((ev) => window.removeEventListener(ev, tryUnmute));
    };
  }, []);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted) {
      v.volume = 1;
      unmutedRef.current = true;
    }
    setMuted(v.muted);
  };

  const formattedDate = new Date(matchDate).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
  });

  return (
    <section className="relative w-full h-[100svh] min-h-[640px] flex items-end md:items-center bg-black text-white overflow-hidden">
      {/* Video full-bleed — zoom-in scale gwarantuje brak letterbox */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover scale-[1.02]"
        src={videoSrc}
        poster={videoPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      {/* Gradient overlay — czytelność tekstu */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/15 to-black/90 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30 pointer-events-none hidden md:block"
        aria-hidden="true"
      />

      {/* Sound toggle — top right (poniżej navbara) */}
      <button
        type="button"
        onClick={toggleSound}
        className="absolute top-24 md:top-32 right-4 md:right-8 z-30 bg-white/15 hover:bg-white/30 backdrop-blur-md border border-white/40 text-white rounded-full px-4 py-3 md:px-5 md:py-3 transition-colors flex items-center gap-2 shadow-lg"
        aria-label={muted ? "Włącz dźwięk" : "Wycisz"}
      >
        {muted ? (
          <>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
            </svg>
            <span className="text-xs md:text-sm font-bold uppercase tracking-wider">Dźwięk</span>
          </>
        ) : (
          <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072M17.95 6.05a8 8 0 010 11.9M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full z-10">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-6 animate-fade-in-up">
          <span className="h-px w-12 md:w-20 bg-red" aria-hidden="true" />
          <span className="text-xs md:text-sm font-bold uppercase tracking-[0.4em] text-red">
            {legLabel} · {weekday} {formattedDate} · {matchTime}
          </span>
        </div>

        {/* H1 */}
        <h1 className="font-display leading-[0.85] mb-8 animate-fade-in-up animate-delay-100">
          <span className="block text-huge text-white">Tu zaczyna się</span>
          <span className="block text-huge text-red">historia.</span>
        </h1>

        {/* Subline — rywal */}
        <p className="text-xl md:text-3xl text-white/90 mb-2 max-w-3xl font-light leading-snug animate-fade-in-up animate-delay-200">
          <span className="font-display text-white">{homeTeam}</span>
          <span className="text-red mx-3">vs</span>
          <span className="font-display text-white">{awayTeam}</span>
        </p>
        <p className="text-base md:text-xl text-white/65 max-w-2xl mb-12 animate-fade-in-up animate-delay-200">
          Pierwszy mecz 35:35. Dziś rewanż w Łodzi rozstrzyga awans do Ligi Centralnej.
          Transmisja na żywo na YouTube — kanał Handball Polska. Bądźcie z nami przed ekranami.
        </p>

        {/* Share */}
        <div className="animate-fade-in-up animate-delay-400">
          <ShareButtons url={shareUrl} title={shareTitle} text={shareText} variant="hero" />
        </div>
      </div>
    </section>
  );
}
