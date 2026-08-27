import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <Reveal className="mb-10 sm:mb-12">
      <p className="mb-2 font-mono text-xs uppercase tracking-[0.22em] text-amber">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {lede && <p className="mt-3 max-w-xl text-muted">{lede}</p>}
    </Reveal>
  );
}
