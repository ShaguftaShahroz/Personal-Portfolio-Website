import Link from "next/link";
import { profile } from "@/data/portfolio";
import { getPublishedPosts } from "@/lib/queries";
import AnimatedMesh from "@/components/AnimatedMesh";
import PostCard from "@/components/PostCard";
import Reveal from "@/components/Reveal";
import SiteNav from "@/components/SiteNav";
import StaggerText from "@/components/StaggerText";
import {
  CodeIcon,
  CompassIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  PenIcon,
} from "@/components/icons";

const rooms = [
  {
    href: "/work",
    label: "Work",
    Icon: CodeIcon,
    blurb: "Backend systems, distributed systems, and payments engineering.",
  },
  {
    href: "/travel",
    label: "Travel",
    Icon: CompassIcon,
    blurb: "Places I've wandered, in reels and photographs.",
  },
  {
    href: "/journal",
    label: "Journal",
    Icon: PenIcon,
    blurb: "Essays and notes on code, curiosity, and everything between.",
  },
  {
    href: "/instagram",
    label: "Instagram",
    Icon: InstagramIcon,
    blurb: "Reels, quiet moments, and the visual side of my world.",
  },
];

export default async function Home() {
  const latestPosts = await getPublishedPosts(3);
  const year = new Date().getFullYear();

  return (
    <>
      <SiteNav />

      <main>
        {/* Masthead */}
        <section className="relative flex min-h-[88vh] items-center overflow-hidden px-6 pt-24">
          <AnimatedMesh />
          <div className="ambient-glow" aria-hidden="true" />
          <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
            <p className="reveal is-visible mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-ink)]">
              <span className="accent-line mr-3 align-middle" />
              The personal corner of
            </p>
            <h1 className="font-serif text-6xl font-semibold leading-[1.02] tracking-tight text-[var(--text)] sm:text-7xl md:text-8xl">
              <StaggerText text="Shagufta" />
              <br />
              <StaggerText text="Shahroz" className="text-[var(--text-muted)]" />
            </h1>
            <p className="reveal is-visible mx-auto mt-8 max-w-xl text-lg leading-relaxed text-[var(--text-muted)] sm:text-xl">
              {profile.personalTagline}
            </p>

            <div className="reveal is-visible mt-9 flex items-center justify-center gap-1">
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
        </section>

        {/* Rooms */}
        <section className="mx-auto max-w-5xl px-6 py-16">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {rooms.map((room, i) => (
              <Reveal key={room.href} delay={i * 70} className="scroll-in">
                <Link
                  href={room.href}
                  className="card-tilt group flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-7 shadow-[var(--shadow-sm)]"
                >
                  <span className="room-icon inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-ink)]">
                    <room.Icon className="h-6 w-6" />
                  </span>
                  <h2 className="mt-5 font-serif text-2xl font-semibold text-[var(--text)]">
                    {room.label}
                  </h2>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[var(--text-muted)]">
                    {room.blurb}
                  </p>
                  <span className="mt-5 text-sm font-semibold text-[var(--accent-ink)] transition-transform group-hover:translate-x-1">
                    Step inside &rarr;
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Latest from the journal */}
        {latestPosts.length > 0 && (
          <section className="mx-auto max-w-5xl px-6 py-16">
            <Reveal className="scroll-in mb-10 flex items-end justify-between">
              <div>
                <span className="mb-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                  <span className="accent-line" />
                  Latest writing
                </span>
                <h2 className="font-serif text-4xl font-semibold tracking-tight text-[var(--text)]">
                  From the journal
                </h2>
              </div>
              <Link
                href="/journal"
                className="link-underline hidden text-sm font-semibold text-[var(--text-muted)] hover:text-[var(--text)] sm:inline"
              >
                All posts &rarr;
              </Link>
            </Reveal>
            <div className="grid gap-5 md:grid-cols-3">
              {latestPosts.map((post, i) => (
                <Reveal key={post.id} delay={i * 80} className="scroll-in">
                  <PostCard post={post} />
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="mx-auto max-w-5xl px-6 py-16 text-center">
          <p className="text-sm text-[var(--text-subtle)]">
            &copy; {year} {profile.name} &middot; Built with curiosity, Next.js
            &amp; a warm cup of chai.
          </p>
        </footer>
      </main>
    </>
  );
}
