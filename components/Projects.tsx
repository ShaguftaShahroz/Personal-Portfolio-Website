import { projects } from "@/data/portfolio";
import { ArrowUpRightIcon, GithubIcon } from "./icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl scroll-mt-24 px-6 py-24">
      <SectionHeading eyebrow="Projects" title="Things I've built" />

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={(i % 2) * 90} className="scroll-in">
            <article className="card-tilt group flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-7 shadow-[var(--shadow-sm)]">
              <div className="flex items-start justify-between gap-4">
                <h3 className="shimmer-hover font-serif text-2xl font-semibold text-[var(--text)]">
                  {project.name}
                </h3>
                <div className="flex items-center gap-1">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.name} on GitHub`}
                      className="btn-spring rounded-full p-2 text-[var(--text-muted)] hover:bg-[var(--bg-sunken)] hover:text-[var(--accent-ink)]"
                    >
                      <GithubIcon className="h-5 w-5" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.name} live demo`}
                      className="btn-spring rounded-full p-2 text-[var(--text-muted)] hover:bg-[var(--bg-sunken)] hover:text-[var(--accent-ink)]"
                    >
                      <ArrowUpRightIcon className="h-5 w-5" />
                    </a>
                  )}
                </div>
              </div>

              <p className="mt-2 font-medium text-[var(--text-muted)]">
                {project.blurb}
              </p>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[var(--text-muted)]">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="chip-hover rounded-full bg-[var(--bg-sunken)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
