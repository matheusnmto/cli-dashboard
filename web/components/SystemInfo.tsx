"use client";

import { useEffect, useRef } from "react";

export default function SystemInfo() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("visible");
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="sistema" ref={ref} className="reveal w-full overflow-hidden" style={{ paddingBottom: 120 }}>
      <div className="layout-container">
        {/* Divider */}
        <div className="flex items-center" style={{ gap: 16, margin: "80px 0 40px" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--accent)", letterSpacing: "0.15em" }}>
            03
          </span>
          <div className="flex-1" style={{ height: 1, background: "var(--border)" }} />
        </div>

        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(36px, 4vw, 48px)",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "var(--white)",
            marginBottom: 48,
          }}
        >
          System Status
        </h2>

        <div className="flex flex-col md:flex-row gap-12 md:gap-20">
          {/* Left — Data Source */}
          <div className="flex-1">
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 24,
                fontWeight: 600,
                color: "var(--white)",
                marginBottom: 16,
              }}
            >
              Data Integration
            </h3>

            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: 16,
                color: "var(--muted)",
                lineHeight: 1.7,
                maxWidth: 440,
              }}
            >
              Este painel é alimentado em tempo real por um arquivo Markdown sincronizado com o Obsidian. 
              Todas as alterações feitas no cofre (`docs/projetos.md`) são refletidas automaticamente 
              na interface CLI e Web.
            </p>
          </div>

          {/* Right — Technical Specs */}
          <div className="flex-1">
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: "0.12em",
                color: "var(--hint)",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Technical Stack
            </p>

            <div className="flex flex-wrap" style={{ gap: 8 }}>
              <span className="badge">Next.js 15</span>
              <span className="badge">Tailwind v4</span>
              <span className="badge">Markdown Parser</span>
              <span className="badge">Python CLI</span>
              <span className="badge">Obsidian Sync</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
