import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/data/portfolio";
import { getTravelEntries } from "@/lib/queries";
import {
  instagramHandle,
  instagramProfileEmbedUrl,
  instagramProfileUrl,
} from "@/lib/instagram";
import AnimatedMesh from "@/components/AnimatedMesh";
import Reveal from "@/components/Reveal";
import SiteNav from "@/components/SiteNav";
import TravelCard from "@/components/TravelCard";
import { ArrowUpRightIcon, InstagramIcon } from "@/components/icons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Instagram",
  description: `Follow @${instagramHandle()} on Instagram — travel reels, moments, and life beyond the keyboard.`,
};

export default async function InstagramPage() {
  const entries = await getTravelEntries();
  const handle = instagramHandle();

  return (
    <>
      <SiteNav />
      <main className="mx-auto min-h-screen max-w-5xl px-6 pb-24 pt-32">
        <Reveal className="relative mb-14 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-8 shadow-[var(--shadow-md)] sm:p-12">
          <AnimatedMesh />
          <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_320px] lg:items-center">
            <div>
              <span className="mb-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-ink)]">
                <span className="h-px w-8 bg-[var(--accent)]" />
                Instagram
              </span>
              <h1 className="font-serif text-5xl font-semibold tracking-tight text-[var(--text)] sm:text-6xl">
                @{handle}
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-[var(--text-muted)]">
                The visual side of my world &mdash; travel reels, quiet moments,
                and the occasional glimpse of life outside Goldman Sachs and
                Spring Boot.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={instagramProfileUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-spring inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-md)] hover:bg-[var(--accent-ink)]"
                >
                  <InstagramIcon className="h-4 w-4" />
                  Follow on Instagram
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
                <Link
                  href="/travel"
                  className="btn-spring inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-6 py-3 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)]"
                >
                  Travel gallery
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)] shadow-[var(--shadow-sm)]">
              <iframe
                src={instagramProfileEmbedUrl()}
                title={`@${handle} on Instagram`}
                loading="lazy"
                scrolling="no"
                className="h-[420px] w-full border-0"
              />
            </div>
          </div>
        </Reveal>

        {entries.length > 0 ? (
          <section>
            <Reveal className="mb-8">
              <h2 className="font-serif text-3xl font-semibold text-[var(--text)]">
                Featured reels &amp; clips
              </h2>
              <p className="mt-2 text-[var(--text-muted)]">
                Pulled from my travel collection &mdash; also on{" "}
                <a
                  href={profile.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline font-medium text-[var(--accent-ink)]"
                >
                  @{handle}
                </a>
                .
              </p>
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {entries.map((entry, i) => (
                <Reveal key={entry.id} delay={(i % 3) * 80}>
                  <TravelCard entry={entry} />
                </Reveal>
              ))}
            </div>
          </section>
        ) : (
          <Reveal className="scroll-in rounded-2xl border border-dashed border-[var(--border)] bg-[var(--bg-sunken)] px-6 py-16 text-center">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-ink)]">
              <InstagramIcon className="h-7 w-7" />
            </span>
            <h2 className="mt-6 font-serif text-2xl font-semibold text-[var(--text)]">
              More coming soon.
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-[var(--text-muted)]">
              Follow{" "}
              <a
                href={instagramProfileUrl()}
                target="_blank"
                rel="noreferrer"
                className="link-underline font-medium text-[var(--accent-ink)]"
              >
                @{handle}
              </a>{" "}
              for the latest reels and travel moments.
            </p>
          </Reveal>
        )}
      </main>
    </>
  );
}
