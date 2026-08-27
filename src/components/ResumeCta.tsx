import { Eye, FileDown } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";

export function ResumeCta() {
  return (
    <section id="resume" className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-line bg-surface px-8 py-14 text-center sm:px-14">
          <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Want to know more about my experience?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-muted">
              My full resume covers projects, education and skills in one page.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-amber px-6 py-3 font-medium text-ground transition-colors hover:bg-amber-strong"
              >
                <Eye className="size-4" aria-hidden />
                View resume
              </a>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-ground px-6 py-3 font-medium text-ink transition-colors hover:border-steel"
              >
                <FileDown className="size-4" aria-hidden />
                Download resume
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
