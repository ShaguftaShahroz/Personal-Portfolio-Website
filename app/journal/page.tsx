import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPosts } from "@/lib/queries";
import AnimatedMesh from "@/components/AnimatedMesh";
import PostCard from "@/components/PostCard";
import Reveal from "@/components/Reveal";
import SiteNav from "@/components/SiteNav";
import StaggerText from "@/components/StaggerText";
import { PenIcon } from "@/components/icons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Essays and notes by Shagufta Shahroz on code, curiosity, travel, and everything between.",
};

export default async function JournalPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <SiteNav />
      <main className="relative mx-auto min-h-screen max-w-5xl px-6 pb-24 pt-32">
        <AnimatedMesh />
        <Reveal className="scroll-in relative z-10 mb-14 max-w-2xl">
          <span className="mb-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-ink)]">
            <span className="accent-line" />
            Journal
          </span>
          <h1 className="font-serif text-5xl font-semibold tracking-tight text-[var(--text)] sm:text-6xl">
            <StaggerText text="Thoughts, in long form." />
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--text-muted)]">
            My little corner of the internet &mdash; essays and notes on
            engineering, the places I travel, and whatever else is on my mind.
          </p>
        </Reveal>

        {posts.length > 0 ? (
          <div className="relative z-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.id} delay={(i % 3) * 80} className="scroll-in">
                <PostCard post={post} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="scroll-in relative z-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--bg-sunken)] px-6 py-24 text-center">
            <span className="room-icon inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-ink)]">
              <PenIcon className="h-7 w-7" />
            </span>
            <h2 className="mt-6 font-serif text-2xl font-semibold text-[var(--text)]">
              The first post is on its way.
            </h2>
            <p className="mt-2 max-w-sm text-[var(--text-muted)]">
              I&rsquo;m still setting up this corner. Check back soon &mdash;
              words are coming.
            </p>
          </Reveal>
        )}
      </main>
    </>
  );
}
