"use client";

import { useMemo, useState } from "react";
import { certifications, skillGroups } from "@/data/portfolio";
import { ArrowUpRightIcon } from "./icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const categories = ["All", ...skillGroups.map((g) => g.label)];

export default function Skills() {
  const [active, setActive] = useState("All");

  const visibleGroups = useMemo(
    () =>
      active === "All"
        ? skillGroups
        : skillGroups.filter((g) => g.label === active),
    [active]
  );

  return (
    <section
      id="skills"
      className="scroll-mt-24 bg-[var(--bg-sunken)] px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Skills" title="My toolkit" />

        <Reveal className="mb-10 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
                  isActive
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white shadow-[var(--shadow-sm)]"
                    : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </Reveal>

        <div className="space-y-8">
          {visibleGroups.map((group) => (
            <div key={group.label}>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text-subtle)]">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="card-hover rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2 text-sm font-medium text-[var(--text)] shadow-[var(--shadow-sm)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Reveal className="mt-16">
          <h3 className="mb-4 font-serif text-2xl font-semibold text-[var(--text)]">
            Certifications
          </h3>
          <div className="flex flex-wrap gap-3">
            {certifications.map((cert) => (
              <a
                key={`${cert.issuer}-${cert.name}`}
                href={cert.url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm shadow-[var(--shadow-sm)] transition-all hover:border-[var(--accent)]"
              >
                <span className="font-semibold text-[var(--text)]">
                  {cert.name}
                </span>
                <span className="text-[var(--text-subtle)]">
                  &middot; {cert.issuer}
                </span>
                <ArrowUpRightIcon className="h-4 w-4 text-[var(--text-subtle)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-ink)]" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
