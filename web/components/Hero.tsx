"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  o: number;
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    let raf: number;

    const resize = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const particles: Particle[] = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: 1 + Math.random() * 0.5,
      o: 0.1 + Math.random() * 0.2, // Slightly more subtle
    }));

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.o})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden" style={{ background: "var(--bg)" }}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      <div className="relative z-10 layout-container">
        <div className="max-w-3xl">
          {/* Role */}
          <div
            className="hero-line"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              fontWeight: 500,
              letterSpacing: "0.12em",
              color: "var(--accent)",
              textTransform: "uppercase",
              marginBottom: 24,
            }}
          >
            // obsidian projects sync
          </div>

          {/* Headline */}
          <h1
            className="hero-line"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(44px, 8vw, 80px)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "var(--white)",
              lineHeight: 1.05,
              marginBottom: 8,
            }}
          >
            Workspace
            <br />
            System <span style={{ color: "var(--accent)" }}>Sync.</span>
          </h1>

          {/* Subtitle */}
          <p
            className="hero-line"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 16,
              color: "var(--muted)",
              maxWidth: 480,
              lineHeight: 1.6,
              marginBottom: 32,
            }}
          >
            Visualização em tempo real do ecossistema de projetos gerenciados no Obsidian. 
            Sincronização bidirecional entre documentos Markdown e interfaces modernas.
          </p>

          {/* CTA */}
          <div className="hero-line">
            <a href="#projetos" className="btn-primary">
              Acessar Projetos ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
