import Link from "next/link";
import { profile } from "@/data/portfolio";
import { GithubIcon, InstagramIcon, LinkedinIcon, MailIcon } from "./icons";
import Reveal from "./Reveal";

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative scroll-mt-24 overflow-hidden px-6 py-28"
    >
      <div className="ambient-glow opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <Reveal className="scroll-in">
          <span className="mb-4 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-ink)]">
            <span className="accent-line" />
            Contact
            <span className="accent-line" />
          </span>
          <h2 className="font-serif text-4xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl">
            Let&rsquo;s build something reliable.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[var(--text-muted)]">
            Whether it&rsquo;s a distributed systems problem, a backend role, or
            just talking shop about payments and GenAI &mdash; my inbox is open.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="btn-spring inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-md)] hover:bg-[var(--accent-ink)]"
            >
              <MailIcon className="h-4 w-4" />
              Say hello
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-spring inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)]"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="btn-spring inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)]"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
            <Link
              href="/instagram"
              className="btn-spring inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)]"
            >
              <InstagramIcon className="h-4 w-4" />
              Instagram
            </Link>
          </div>
        </Reveal>

        <p className="mt-20 text-sm text-[var(--text-subtle)]">
          &copy; {year} {profile.name} &middot; Built with curiosity, Next.js
          &amp; a warm cup of chai.
        </p>
      </div>
    </footer>
  );
}
