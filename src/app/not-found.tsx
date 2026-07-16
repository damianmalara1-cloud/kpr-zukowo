import Image from "next/image";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white p-8">
      <Image
        src="/images/logo/kpr_zukowo_beztla.png"
        alt="KPR Fit Dieta Żukowo"
        width={600}
        height={600}
        sizes="(max-width: 640px) 70vw, 380px"
        className="h-auto w-full max-w-[min(70vw,380px)]"
      />
    </main>
  );
}
