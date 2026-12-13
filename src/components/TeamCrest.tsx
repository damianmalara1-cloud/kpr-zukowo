import Image from "next/image";
import { isClub } from "@/lib/club";

interface TeamCrestProps {
  name: string;
  logo?: string | null;
  /** klasy rozmiaru, np. "w-24 h-24" */
  className?: string;
}

/** Herb drużyny: nasz z plików strony, rywala z bazy ZPRP, a gdy go brak, inicjały. */
export default function TeamCrest({ name, logo, className = "w-24 h-24" }: TeamCrestProps) {
  const src = isClub(name) ? "/images/logo/kpr_zukowo_beztla.png" : logo;

  if (!src) {
    const initials = name
      .split(/\s+/)
      .filter((w) => /^\p{Lu}/u.test(w))
      .slice(-2)
      .map((w) => w[0])
      .join("");
    return (
      <div
        className={`${className} rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold text-xl`}
        aria-hidden="true"
      >
        {initials}
      </div>
    );
  }

  return (
    <div className={`${className} relative`}>
      <Image src={src} alt={`Herb: ${name}`} fill sizes="112px" className="object-contain" />
    </div>
  );
}
