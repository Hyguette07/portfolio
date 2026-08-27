import { profile, stats } from "@/data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeading eyebrow="About" title="Software that solves operational problems" />

      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {profile.about.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-line bg-surface p-5 transition-colors hover:border-steel/60"
              >
                <dd className="font-display text-3xl font-semibold text-amber">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-3 font-mono text-xs text-muted">
            Repository counts come straight from github.com/{profile.githubHandle}.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
