"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, FileDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { profile, projects, skillGroups, stats } from "@/data/profile";

const socialLinks = [
  { href: profile.github, label: "GitHub", icon: GithubIcon },
  { href: profile.linkedin, label: "LinkedIn", icon: LinkedinIcon },
  { href: `mailto:${profile.email}`, label: "Email", icon: Mail },
];

/** Real, derived numbers for the status panel — nothing invented. */
const systems = [
  { label: "public repositories", value: stats[0].value },
  { label: "featured projects", value: String(projects.length) },
  {
    label: "technologies",
    value: String(skillGroups.reduce((total, group) => total + group.skills.length, 0)),
  },
  { label: "status", value: "open to opportunities" },
];

export function Hero() {
  const reduceMotion = useReducedMotion();
  const enter = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.21, 0.65, 0.36, 1] as const },
        };

  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] size-[480px] rounded-full bg-steel/15 blur-[140px]"
        aria-hidden
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-14 px-5 pb-20 pt-20 sm:px-8 sm:pt-28 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:pb-28">
        <div>
          <motion.p
            {...enter(0)}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 font-mono text-xs text-muted"
          >
            <span className="size-1.5 rounded-full bg-good" aria-hidden />
            Building systems that run the real world
          </motion.p>

          <motion.h1
            {...enter(0.08)}
            className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-6xl"
          >
            {profile.name}
            <span className="mt-3 block text-xl font-medium text-muted sm:text-2xl">
              {profile.title}
            </span>
          </motion.h1>

          <motion.p {...enter(0.16)} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {profile.tagline}
          </motion.p>

          <motion.div {...enter(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-amber px-5 py-3 font-medium text-ground transition-colors hover:bg-amber-strong"
            >
              View my projects
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 font-medium text-ink transition-colors hover:border-steel"
            >
              <FileDown className="size-4" aria-hidden />
              Download CV
            </a>
          </motion.div>

          <motion.div {...enter(0.32)} className="mt-9 flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="rounded-lg border border-line bg-surface p-2.5 text-muted transition-colors hover:border-amber/60 hover:text-amber"
              >
                <social.icon className="size-5" aria-hidden />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Developer-themed status panel — every number is real. */}
        <motion.div {...enter(0.2)} aria-hidden className="hidden lg:block">
          <div className="rounded-2xl border border-line bg-surface/80 shadow-xl shadow-black/30 backdrop-blur">
            <div className="flex items-center gap-1.5 border-b border-line px-5 py-3.5">
              <span className="size-2.5 rounded-full bg-line" />
              <span className="size-2.5 rounded-full bg-line" />
              <span className="size-2.5 rounded-full bg-line" />
              <span className="ml-3 font-mono text-xs text-muted">system-status</span>
            </div>
            <div className="space-y-4 px-5 py-6 font-mono text-sm">
              <p className="text-muted">
                <span className="text-steel">$</span> whoami
              </p>
              <p className="pl-4 text-ink">
                {profile.githubHandle} <span className="text-muted">· full-stack developer</span>
              </p>
              <p className="text-muted">
                <span className="text-steel">$</span> systems --summary
              </p>
              <ul className="space-y-2 pl-4">
                {systems.map((entry) => (
                  <li key={entry.label} className="flex items-baseline justify-between gap-6">
                    <span className="text-muted">{entry.label}</span>
                    <span className="text-amber">{entry.value}</span>
                  </li>
                ))}
              </ul>
              <p className="text-muted">
                <span className="text-steel">$</span> stack --primary
              </p>
              <p className="pl-4 leading-relaxed text-ink">
                java · spring-boot · react
                <br />
                next.js · node · postgresql
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
