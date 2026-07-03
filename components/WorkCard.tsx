"use client";

import { useState } from "react";
import type { Experience } from "@/data/portfolio";
import { PlusIcon } from "./icons";

export default function WorkCard({ experience }: { experience: Experience }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="card-hover rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-sm)] sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-serif text-2xl font-semibold text-[var(--text)]">
              {experience.company}
            </h3>
            {experience.current && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-ink)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                Current
              </span>
            )}
          </div>
          <p className="mt-1 text-base font-medium text-[var(--text-muted)]">
            {experience.role}
          </p>
        </div>
        <span className="whitespace-nowrap pt-1 text-sm font-medium text-[var(--text-subtle)]">
          {experience.dates}
        </span>
      </div>

      <p className="mt-4 leading-relaxed text-[var(--text-muted)]">
        {experience.teaser}
      </p>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:text-[var(--accent)]"
      >
        <PlusIcon
          className={`h-4 w-4 transition-transform duration-300 ${
            open ? "rotate-45" : ""
          }`}
        />
        {open ? "Show less" : "What I did"}
      </button>

      <div
        className="grid transition-all duration-500 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <ul className="mt-4 space-y-2.5 border-t border-[var(--border)] pt-4">
            {experience.highlights.map((point, i) => (
              <li
                key={i}
                className="flex gap-3 text-[15px] leading-relaxed text-[var(--text-muted)]"
              >
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent)]" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {experience.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-[var(--bg-sunken)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]"
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}
