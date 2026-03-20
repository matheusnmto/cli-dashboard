"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/lib/parseProjects";

function SectionDivider({ number }: { number: string }) {
  return (
    <div className="flex items-center" style={{ gap: 16, margin: "80px 0 40px" }}>
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          color: "var(--accent)",
          letterSpacing: "0.15em",
        }}
      >
        {number}
      </span>
      <div className="flex-1" style={{ height: 1, background: "var(--border)" }} />
    </div>
  );
}

function ProjectItem({ project, index }: { project: Project; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  const stack = project.stack.join(" · ");

  return (
    <div className="project-item group overflow-hidden">
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          color: "var(--hint)",
          minWidth: 28,
        }}
      >
        {num}
      </span>

      <div className="flex flex-1 flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
        <span
          className="project-name"
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 18,
            fontWeight: 500,
            color: "var(--white)",
            minWidth: "160px",
          }}
        >
          {project.name}
        </span>

        <span
          className="hidden lg:inline opacity-60"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            color: "var(--accent)",
            flex: 1,
          }}
        >
          {stack}
        </span>

        {/* Progress indicator */}
        <div className="flex items-center gap-4 min-w-[140px]">
          <div className="flex-1 h-[2px] bg-white text-[10px]" style={{ background: "var(--border)" }}>
            <div 
              className="h-full bg-accent transition-all duration-1000" 
              style={{ width: `${project.progress}%`, background: "var(--accent)" }} 
            />
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--muted)" }}>
            {project.progress}%
          </span>
        </div>
      </div>

      <span className="project-arrow ml-4">↗</span>
    </div>
  );
}

export default function ProjectList({ projects }: { projects: Project[] }) {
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
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="projetos" ref={ref} className="reveal w-full overflow-hidden py-12 md:py-24">
      <div className="layout-container">
        <SectionDivider number="02" />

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
          Projetos selecionados
        </h2>

        <div>
          {projects.map((p, i) => (
            <ProjectItem key={p.name} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
