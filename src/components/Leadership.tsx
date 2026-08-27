import { Users } from "lucide-react";
import { leadership } from "@/data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Leadership() {
  return (
    <section id="leadership" className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeading
        eyebrow="Leadership & Activities"
        title="Beyond the codebase"
        lede="Clubs, competitions and communities — focused on contribution and impact."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {leadership.map((activity, index) => (
          <Reveal key={activity.organization} delay={index * 0.06}>
            <div className="h-full rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-steel/60">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="flex size-10 items-center justify-center rounded-lg bg-steel/15 text-steel">
                  <Users className="size-5" aria-hidden />
                </span>
                <p className="font-mono text-xs text-muted">{activity.period}</p>
              </div>
              <h3 className="font-display text-lg font-semibold">{activity.role}</h3>
              <p className="text-sm text-amber">{activity.organization}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{activity.contribution}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
