"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Reveal from "@/components/Reveal";
import { projects, type Project } from "@/lib/data";

const filters = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

function ProjectCard({ project }: { project: Project }) {
  const href = project.slug ? `/portfolio/${project.slug}` : null;

  return (
    <article className="card-surface group overflow-hidden rounded-2xl transition-all duration-200">
      <div className={`relative h-44 bg-gradient-to-br ${project.accent} p-3`}>
        <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#F7F4EC]">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              unoptimized
              className="object-contain"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 bg-grid opacity-30" />
          )}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent" />
        <div className="relative flex h-full flex-col justify-between p-3">
          <span className="w-fit rounded-full bg-black/40 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
            {project.category}
          </span>
          <span className="text-4xl font-black text-white/25 transition-transform duration-300 group-hover:translate-x-1">
            CROWN & GROVE
          </span>
        </div>
      </div>
      <div className="p-6">
        <p className="text-xs font-medium text-slate-500">{project.client}</p>
        <h3 className="mt-2 text-lg font-bold leading-snug text-white">
          {href ? (
            <Link href={href} className="transition-colors hover:text-accent-400">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.summary}</p>
        <div className="mt-5 flex items-start gap-2 border-t border-white/10 pt-4">
          <span className="mt-0.5 text-accent-400">↗</span>
          <p className="text-xs leading-relaxed text-slate-300">{project.result}</p>
        </div>
        {(href || project.demo) && (
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            {href && (
              <Link
                href={href}
                className="inline-flex text-xs font-semibold text-accent-400 transition-colors hover:text-white"
              >
                View case study <span aria-hidden>→</span>
              </Link>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.demoLabel ?? "Open demo"} for ${project.title} (opens in a new tab)`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-accent-400 transition-colors hover:text-white"
              >
                {project.demoLabel ?? "Open demo"} <span aria-hidden>↗</span>
              </a>
            )}
          </div>
        )}
        {project.demo && project.demoNote && (
          <p className="mt-2 text-[11px] leading-relaxed text-slate-500">{project.demoNote}</p>
        )}
      </div>
    </article>
  );
}

export default function PortfolioGrid({ limit }: { limit?: number }) {
  const [active, setActive] = useState("All");
  const shown = (active === "All" ? projects : projects.filter((p) => p.category === active)).slice(0, limit);

  return (
    <div>
      {!limit && (
        <div className="mb-9 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                active === filter
                  ? "border-accent-500 bg-accent-500/15 text-accent-400"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((project, i) => (
          <Reveal key={project.title} delay={(i % 6) * 70}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
