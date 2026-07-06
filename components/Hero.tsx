import Link from "next/link";
import { profile } from "@/data/portfolio";
import AnimatedMesh from "@/components/AnimatedMesh";
import StaggerText from "@/components/StaggerText";
import {
  ArrowDownIcon,
  DownloadIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from "./icons";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center overflow-hidden px-6 pt-24"
    >
      <AnimatedMesh />
      <div className="ambient-glow" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <p className="reveal is-visible mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-1.5 text-sm font-medium text-[var(--text-muted)] shadow-[var(--shadow-sm)]">
          <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-[var(--accent)]" />
          Currently at Goldman Sachs
        </p>

        <h1 className="font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-[var(--text)] sm:text-6xl md:text-7xl">
          <StaggerText text={`Hi, I'm ${profile.firstName}.`} />
          <span className="mt-2 block text-[var(--text-muted)]">
            <StaggerText text="I build backend systems" />
            <br className="hidden sm:block" />
            <StaggerText text="that don't break." />
          </span>
        </h1>

        <p className="reveal is-visible mt-8 max-w-2xl text-lg leading-relaxed text-[var(--text-muted)] sm:text-xl">
          {profile.valueProp} Backend engineer with 3+ years across fintech and
          payments &mdash; from database migrations to passwordless auth at the
          scale of millions.
        </p>

        <div className="reveal is-visible mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="btn-spring group inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-md)] hover:bg-[var(--accent-ink)]"
          >
            View my work
            <ArrowDownIcon className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>

          <a
            href={profile.resumeUrl}
            className="btn-spring inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)]"
          >
            <DownloadIcon className="h-4 w-4" />
            Resume
          </a>

          <div className="ml-1 flex items-center gap-1">
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="btn-spring rounded-full p-3 text-[var(--text-muted)] hover:bg-[var(--bg-sunken)] hover:text-[var(--accent-ink)]"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="btn-spring rounded-full p-3 text-[var(--text-muted)] hover:bg-[var(--bg-sunken)] hover:text-[var(--accent-ink)]"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <Link
              href="/instagram"
              aria-label="Instagram"
              className="btn-spring rounded-full p-3 text-[var(--text-muted)] hover:bg-[var(--bg-sunken)] hover:text-[var(--accent-ink)]"
            >
              <InstagramIcon className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
