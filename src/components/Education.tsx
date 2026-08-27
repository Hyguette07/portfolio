import { education } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";
import { Timeline } from "./Timeline";

export function Education() {
  return (
    <section id="education" className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeading eyebrow="Education" title="Academic background" />
      <Timeline entries={education} />
    </section>
  );
}
