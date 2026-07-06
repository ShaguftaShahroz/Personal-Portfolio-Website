import Link from "next/link";
import { profile } from "@/data/portfolio";
import { getPublishedPosts } from "@/lib/queries";
import ArticleCard from "@/components/ArticleCard";
import CategoryBrowse from "@/components/CategoryBrowse";
import HeroVisual from "@/components/HeroVisual";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import SiteNav from "@/components/SiteNav";
import StaggerText from "@/components/StaggerText";
import WaveDivider from "@/components/WaveDivider";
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

  return (
    <>
      <SiteNav />

      <main>
        {/* Hero — two columns like Comeau, warm palette */}
        <section className="relative overflow-hidden px-6 pb-8 pt-24">
          <div className="ambient-glow" aria-hidden="true" />
          <div className="relative z-10 mx-auto grid max-w-5xl hero-grid">
            <div className="hero-copy">
              <SectionLabel>The personal corner of</SectionLabel>
              <h1 className="mt-4 font-serif text-5xl font-semibold leading-[1.02] tracking-tight text-[var(--text)] sm:text-6xl lg:text-7xl">
                <StaggerText text="Shagufta" />
                <br />
                <StaggerText text="Shahroz" className="text-[var(--text-muted)]" />
              </h1>
              <p className="reveal is-visible mt-6 max-w-lg text-lg leading-relaxed text-[var(--text-muted)]">
                {profile.personalTagline}
              </p>
              <div className="reveal is-visible hero-socials mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/work"
                  className="btn-spring rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-md)] hover:bg-[var(--accent-ink)]"
                >
                  See my work
                </Link>
                <Link
                  href="/journal"
                  className="btn-spring rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)]"
                >
                  Read the journal
                </Link>
              </div>
              <div className="reveal is-visible hero-socials mt-6 flex items-center gap-1">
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

            <Reveal delay={120} className="relative flex justify-center lg:justify-end">
              <HeroVisual />
            </Reveal>
          </div>
          <WaveDivider className="relative z-10 mt-4" />
        </section>

        {/* Rooms */}
        <section className="mx-auto max-w-5xl px-6 py-16">
          <Reveal className="scroll-in mb-10">
            <SectionLabel>Explore</SectionLabel>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-[var(--text)]">
              Pick a room
            </h2>
          </Reveal>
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
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[var(--text)]">
                    {room.label}
                  </h3>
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

        {/* Journal preview — Comeau article list style */}
        <section className="mx-auto max-w-5xl px-6 py-8">
          <div className="journal-layout">
            <div>
              <Reveal className="scroll-in mb-8 flex items-end justify-between gap-4">
                <div>
                  <SectionLabel>From the journal</SectionLabel>
                  <h2 className="mt-2 font-serif text-4xl font-semibold text-[var(--text)]">
                    Latest writing
                  </h2>
                </div>
                <Link
                  href="/journal"
                  className="link-underline shrink-0 text-sm font-semibold text-[var(--text-muted)] hover:text-[var(--text)]"
                >
                  All posts &rarr;
                </Link>
              </Reveal>

              {latestPosts.length > 0 ? (
                <div>
                  {latestPosts.map((post, i) => (
                    <Reveal key={post.id} delay={i * 60} className="scroll-in">
                      <ArticleCard post={post} />
                    </Reveal>
                  ))}
                </div>
              ) : (
                <Reveal className="scroll-in rounded-2xl border border-dashed border-[var(--border)] bg-[var(--bg-sunken)] px-6 py-16 text-center">
                  <p className="font-serif text-xl text-[var(--text)]">
                    Words are on their way.
                  </p>
                  <p className="mt-2 text-[var(--text-muted)]">
                    The journal is warming up — check back soon.
                  </p>
                  <Link
                    href="/admin/login"
                    className="btn-spring mt-6 inline-block text-sm font-semibold text-[var(--accent-ink)]"
                  >
                    Write the first post &rarr;
                  </Link>
                </Reveal>
              )}
            </div>

            <aside className="journal-sidebar">
              <Reveal delay={100} className="scroll-in">
                <CategoryBrowse />
              </Reveal>
            </aside>
          </div>
        </section>
      </main>
    </>
  );
}
