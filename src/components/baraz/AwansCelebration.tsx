"use client";

import { useEffect, useRef } from "react";

/**
 * Tymczasowa strona celebracji awansu do Ligi Centralnej.
 * Pełnoekranowy canvas: fajerwerki + konfetti + wielki animowany napis.
 * Po opadnięciu hype'u przywróć stronę barażową z page.baraz.tsx.bak.
 */

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  shape: "rect" | "circle";
  rot: number;
  vrot: number;
};

const COLORS = [
  "#dc2626", // czerwień klubowa
  "#ef4444",
  "#ffffff",
  "#fbbf24", // złoto
  "#facc15",
  "#1e3a5f", // navy
  "#60a5fa",
];

export default function AwansCelebration() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const c = ctx; // stabilna referencja (non-null) dla domknięć

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const confetti: Particle[] = [];
    const sparks: Particle[] = [];
    let frame = 0;
    let raf = 0;

    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const pick = <T,>(arr: T[]) => arr[(Math.random() * arr.length) | 0];

    // strumień konfetti z góry
    function spawnConfetti(n: number) {
      for (let i = 0; i < n; i++) {
        confetti.push({
          x: rand(0, w),
          y: rand(-40, -10),
          vx: rand(-1.2, 1.2),
          vy: rand(1.5, 4),
          life: 0,
          maxLife: rand(260, 520),
          color: pick(COLORS),
          size: rand(5, 11),
          shape: Math.random() > 0.4 ? "rect" : "circle",
          rot: rand(0, Math.PI * 2),
          vrot: rand(-0.2, 0.2),
        });
      }
    }

    // wybuch fajerwerku w punkcie
    function firework(x: number, y: number) {
      const count = 60 + ((Math.random() * 40) | 0);
      const base = pick(COLORS);
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + rand(-0.1, 0.1);
        const speed = rand(2, 7);
        sparks.push({
          x,
          y,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed,
          life: 0,
          maxLife: rand(50, 90),
          color: Math.random() > 0.3 ? base : pick(COLORS),
          size: rand(2, 4),
          shape: "circle",
          rot: 0,
          vrot: 0,
        });
      }
    }

    function tick() {
      frame++;
      c.clearRect(0, 0, w, h);

      // ciągłe konfetti
      if (!prefersReduced && frame % 4 === 0) spawnConfetti(6);

      // fajerwerki co jakiś czas
      if (!prefersReduced && frame % 38 === 0) {
        firework(rand(w * 0.15, w * 0.85), rand(h * 0.12, h * 0.5));
      }

      // render + update konfetti
      for (let i = confetti.length - 1; i >= 0; i--) {
        const p = confetti[i];
        p.life++;
        p.vy += 0.03; // grawitacja
        p.vx += Math.sin((p.life + p.x) * 0.02) * 0.04; // dryf
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;

        if (p.y > h + 30 || p.life > p.maxLife) {
          confetti.splice(i, 1);
          continue;
        }
        c.save();
        c.translate(p.x, p.y);
        c.rotate(p.rot);
        c.fillStyle = p.color;
        c.globalAlpha = Math.min(1, (p.maxLife - p.life) / 60);
        if (p.shape === "rect") {
          c.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        } else {
          c.beginPath();
          c.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          c.fill();
        }
        c.restore();
      }

      // render + update iskry fajerwerków
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life++;
        s.vy += 0.06;
        s.vx *= 0.985;
        s.vy *= 0.985;
        s.x += s.vx;
        s.y += s.vy;
        if (s.life > s.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        c.save();
        c.globalAlpha = Math.max(0, 1 - s.life / s.maxLife);
        c.fillStyle = s.color;
        c.shadowColor = s.color;
        c.shadowBlur = 8;
        c.beginPath();
        c.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }

      raf = requestAnimationFrame(tick);
    }

    // startowy huk fajerwerków
    if (!prefersReduced) {
      firework(w * 0.3, h * 0.3);
      firework(w * 0.7, h * 0.35);
      firework(w * 0.5, h * 0.22);
      spawnConfetti(160);
    } else {
      spawnConfetti(120);
    }

    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 h-full w-full"
    />
  );
}
