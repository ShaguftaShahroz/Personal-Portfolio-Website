import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/data/portfolio";
import { getTravelEntries } from "@/lib/queries";
import AnimatedMesh from "@/components/AnimatedMesh";
import Reveal from "@/components/Reveal";
import SiteNav from "@/components/SiteNav";
import StaggerText from "@/components/StaggerText";
import TravelCard from "@/components/TravelCard";
import { CompassIcon, InstagramIcon } from "@/components/icons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Travel",
  description:
    "Places Shagufta Shahroz has wandered \u2014 travel reels, videos, and photographs.",
};

export default async function TravelPage() {
  const entries = await getTravelEntries();

  return (
    <>
      <SiteNav />
      <main className="relative mx-auto min-h-screen max-w-5xl px-6 pb-24 pt-32">
        <AnimatedMesh />
        <Reveal className="scroll-in relative z-10 mb-14 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="mb-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-ink)]">
              <span className="accent-line" />
              Travel
            </span>
            <h1 className="font-serif text-5xl font-semibold tracking-tight text-[var(--text)] sm:text-6xl">
              <StaggerText text="Where I've wandered." />
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[var(--text-muted)]">
              A collection of the places that have pulled me in &mdash; captured
              in reels, videos, and the occasional still frame.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/instagram"
              className="btn-spring inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-sm)] transition-all hover:bg-[var(--accent-ink)]"
            >
              <InstagramIcon className="h-4 w-4" />
              @{profile.socials.instagramHandle}
            </Link>
            <a
              href={profile.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="btn-spring inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] shadow-[var(--shadow-sm)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent-ink)]"
            >
              Open in Instagram app
            </a>
          </div>
        </Reveal>

        {entries.length > 0 ? (
          <div className="relative z-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {entries.map((entry, i) => (
              <Reveal key={entry.id} delay={(i % 3) * 80} className="scroll-in">
                <TravelCard entry={entry} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="scroll-in relative z-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--bg-sunken)] px-6 py-24 text-center">
            <span className="room-icon inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-ink)]">
              <CompassIcon className="h-7 w-7" />
            </span>
            <h2 className="mt-6 font-serif text-2xl font-semibold text-[var(--text)]">
              The map is still filling in.
            </h2>
            <p className="mt-2 max-w-sm text-[var(--text-muted)]">
              Travel reels and photo stories are on their way. In the meantime,
              find me on{" "}
              <Link
                href="/instagram"
                className="link-underline font-medium text-[var(--accent-ink)]"
              >
                Instagram
              </Link>
              .
            </p>
          </Reveal>
        )}
      </main>
    </>
  );
}
