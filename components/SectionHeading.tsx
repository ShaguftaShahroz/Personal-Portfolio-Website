import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
};

export default function SectionHeading({ eyebrow, title }: Props) {
  return (
    <Reveal className="mb-12">
      <span className="mb-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-ink)]">
        <span className="h-px w-8 bg-[var(--accent)]" />
        {eyebrow}
      </span>
      <h2 className="font-serif text-4xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl">
        {title}
      </h2>
    </Reveal>
  );
}
