import type { Metadata } from "next";
import { getPublishedPosts } from "@/lib/queries";
import PostCard from "@/components/PostCard";
import Reveal from "@/components/Reveal";
import SiteNav from "@/components/SiteNav";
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
      <main className="mx-auto min-h-screen max-w-5xl px-6 pb-24 pt-32">
        <Reveal className="mb-14 max-w-2xl">
          <span className="mb-3 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-ink)]">
            <span className="h-px w-8 bg-[var(--accent)]" />
            Journal
          </span>
          <h1 className="font-serif text-5xl font-semibold tracking-tight text-[var(--text)] sm:text-6xl">
            Thoughts, in long form.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--text-muted)]">
            My little corner of the internet &mdash; essays and notes on
            engineering, the places I travel, and whatever else is on my mind.
          </p>
        </Reveal>

        {posts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.id} delay={(i % 3) * 80}>
                <PostCard post={post} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--bg-sunken)] px-6 py-24 text-center">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-ink)]">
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
