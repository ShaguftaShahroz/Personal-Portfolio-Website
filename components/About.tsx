import { about, education, profile } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl scroll-mt-24 px-6 py-24">
      <SectionHeading eyebrow="About" title="A little about me" />

      <div className="grid gap-12 md:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          {about.paragraphs.map((paragraph, i) => (
            <Reveal
              as="p"
              key={i}
              delay={i * 80}
              className="text-lg leading-relaxed text-[var(--text-muted)]"
            >
              {paragraph}
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="space-y-6">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-sm)]">
            <h3 className="mb-4 font-serif text-xl font-semibold text-[var(--text)]">
              At a glance
            </h3>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-[var(--text-subtle)]">Currently</dt>
                <dd className="mt-0.5 font-medium text-[var(--text)]">
                  {profile.role}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-subtle)]">Based in</dt>
                <dd className="mt-0.5 font-medium text-[var(--text)]">
                  {profile.location}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-subtle)]">Focus</dt>
                <dd className="mt-0.5 font-medium text-[var(--text)]">
                  Distributed systems, payments, GenAI
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-sunken)] p-6">
            <h3 className="mb-2 font-serif text-xl font-semibold text-[var(--text)]">
              Education
            </h3>
            <p className="font-medium text-[var(--text)]">{education.degree}</p>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {education.school}
            </p>
            <p className="mt-1 text-sm text-[var(--text-subtle)]">
              {education.detail} &middot; {education.dates}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
