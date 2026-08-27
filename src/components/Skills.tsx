import { Database, LayoutTemplate, Server, Wrench } from "lucide-react";
import { skillGroups } from "@/data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const groupIcons = [LayoutTemplate, Server, Database, Wrench];

export function Skills() {
  return (
    <section id="skills" className="border-y border-line bg-surface/40">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="The stack I work with"
          lede="From Spring Boot services and REST APIs to React and Next.js frontends, backed by relational and document databases."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = groupIcons[index % groupIcons.length];
            return (
              <Reveal key={group.title} delay={index * 0.06}>
                <div className="h-full rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-steel/60">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-amber/10 text-amber">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="font-display text-lg font-semibold">{group.title}</h3>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-line bg-ground px-3 py-1.5 font-mono text-xs text-ink"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
