"use client";

import { useState } from "react";
import { ExternalLink, Wrench } from "lucide-react";
import { GithubIcon } from "./icons";
import { projects, type Project, type ProjectCategory } from "@/data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const FILTERS = ["All", "Full-Stack", "Backend", "Frontend", "Mobile"] as const;
type Filter = (typeof FILTERS)[number];

const LANGUAGE_TINTS: Record<string, string> = {
  Java: "#e8a33d",
  TypeScript: "#5b7bb0",
  JavaScript: "#59c389",
  CSS: "#c4788a",
};

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === (filter as ProjectCategory));

  return (
    <section id="projects" className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeading
        eyebrow="Projects"
        title="Ten systems, straight from GitHub"
        lede="The first ten repositories on my GitHub, in the order they were built — payroll engines, parking platforms, safety management and more. Descriptions come from each project's README."
      />

      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {FILTERS.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setFilter(option)}
            aria-pressed={filter === option}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              filter === option
                ? "border-amber bg-amber text-ground"
                : "border-line bg-surface text-muted hover:border-steel hover:text-ink"
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((project, index) => (
          <Reveal key={project.name} delay={(index % 2) * 0.07}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const tint = LANGUAGE_TINTS[project.language] ?? "#5b7bb0";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-steel/70 hover:shadow-xl hover:shadow-black/30">
      <Thumbnail name={project.displayName} tint={tint} language={project.language} />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold tracking-tight">
            {project.displayName}
          </h3>
          {project.inProgress && (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
              <Wrench className="size-3" aria-hidden /> in progress
            </span>
          )}
        </div>

        <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>

        {project.problem !== "—" && (
          <p className="mt-3 text-sm">
            <span className="font-mono text-xs uppercase tracking-wider text-steel">
              Problem ·{" "}
            </span>
            <span className="text-muted">{project.problem}</span>
          </p>
        )}

        <ul className="mt-4 space-y-1.5">
          {project.features.slice(0, 3).map((feature) => (
            <li key={feature} className="flex gap-2 text-sm text-muted">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-amber" aria-hidden />
              {feature}
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded border border-line bg-ground px-2 py-1 font-mono text-[11px] text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center gap-4 pt-5">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-amber"
          >
            <GithubIcon className="size-4" aria-hidden />
            Source code
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-amber"
            >
              <ExternalLink className="size-4" aria-hidden />
              Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

/** Generated blueprint-style thumbnail — no fake screenshots. */
function Thumbnail({
  name,
  tint,
  language,
}: {
  name: string;
  tint: string;
  language: string;
}) {
  return (
    <div
      className="relative h-36 overflow-hidden border-b border-line"
      style={{ background: `linear-gradient(135deg, ${tint}14, transparent 60%)` }}
      aria-hidden
    >
      <svg className="absolute inset-0 size-full" role="presentation">
        <defs>
          <pattern id={`grid-${name}`} width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M22 0H0V22" fill="none" stroke={tint} strokeOpacity="0.16" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${name})`} />
        <circle cx="86%" cy="30%" r="34" fill="none" stroke={tint} strokeOpacity="0.35" />
        <circle cx="86%" cy="30%" r="4" fill={tint} fillOpacity="0.8" />
        <path
          d="M0 110 H70 L92 88 H180"
          fill="none"
          stroke={tint}
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
      </svg>
      <span
        className="absolute bottom-4 left-6 font-display text-3xl font-bold tracking-tight"
        style={{ color: tint }}
      >
        {name.charAt(0)}
        <span className="text-ink/80">{name.split(" ")[0].slice(1, 3).toLowerCase()}</span>
      </span>
      <span className="absolute right-4 top-3 font-mono text-[10px] uppercase tracking-widest text-muted">
        {language}
      </span>
    </div>
  );
}
