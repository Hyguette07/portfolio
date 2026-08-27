import type { TimelineEntry } from "@/data/profile";
import { Reveal } from "./Reveal";

/** Vertical timeline shared by the Experience and Education sections. */
export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="relative space-y-10 border-l border-line pl-8">
      {entries.map((entry, index) => (
        <li key={`${entry.organization}-${entry.role}`} className="relative">
          <span
            className="absolute -left-[37px] top-1.5 size-4 rounded-full border-2 border-amber bg-ground"
            aria-hidden
          />
          <Reveal delay={index * 0.06}>
            <p className="font-mono text-xs uppercase tracking-widest text-steel">
              {entry.period}
            </p>
            <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight">
              {entry.role}
            </h3>
            <p className="text-amber">{entry.organization}</p>
            <p className="mt-2 max-w-2xl leading-relaxed text-muted">{entry.description}</p>
            {entry.highlights.length > 0 && (
              <ul className="mt-3 space-y-1.5">
                {entry.highlights.map((highlight) => (
                  <li key={highlight} className="flex max-w-2xl gap-2 text-sm text-muted">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-amber" aria-hidden />
                    {highlight}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
