import { Award } from "lucide-react";
import { achievements } from "@/data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Achievements() {
  return (
    <section id="achievements" className="border-y border-line bg-surface/40">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow="Achievements"
          title="Awards, competitions & certifications"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement, index) => (
            <Reveal key={achievement.title} delay={index * 0.06}>
              <div className="h-full rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-amber/50">
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-amber/10 text-amber">
                    <Award className="size-5" aria-hidden />
                  </span>
                  <p className="font-mono text-xs text-muted">{achievement.year}</p>
                </div>
                <h3 className="font-display text-lg font-semibold text-balance">
                  {achievement.title}
                </h3>
                <p className="mt-1 text-sm text-steel">{achievement.issuer}</p>
                {achievement.detail && (
                  <p className="mt-2 text-sm leading-relaxed text-muted">{achievement.detail}</p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
