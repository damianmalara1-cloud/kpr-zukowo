export default function GodnosciowyBanner() {
  return (
    <section className="relative bg-navy text-white py-16 md:py-24 overflow-hidden">
      {/* Subtle red accent */}
      <div
        className="absolute -left-20 top-1/2 -translate-y-1/2 w-[20rem] h-[20rem] bg-red/15 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <p className="text-xs md:text-sm font-bold uppercase tracking-[0.4em] text-red/80 mb-6 scroll-fade-up">
          Po Kielcach
        </p>
        <h2 className="font-display text-4xl md:text-6xl leading-tight scroll-3d-up">
          Po finale na karne.<br />
          <span className="text-red">Walka trwa.</span>
        </h2>
        <p className="text-base md:text-xl text-white/75 mt-6 max-w-2xl mx-auto scroll-fade-up">
          Turniej Mistrzów rozstrzygnął się serią rzutów karnych. Awans bezpośredni nie poszedł
          — ale baraż jest. <span className="text-white font-semibold">Dwumecz o Ligę Centralną. Pierwsza odsłona u nas, w Żukowie. Rewanż w Łodzi.</span>
        </p>
      </div>
    </section>
  );
}
