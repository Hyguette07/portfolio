import { experience } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";
import { Timeline } from "./Timeline";

export function Experience() {
  return (
    <section id="experience" className="border-y border-line bg-surface/40">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've built and led"
          lede="Hands-on experience through shipped systems, technical work and leadership."
        />
        <Timeline entries={experience} />
      </div>
    </section>
  );
}
