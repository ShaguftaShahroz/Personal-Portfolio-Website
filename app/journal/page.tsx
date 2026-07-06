import type { Metadata } from "next";
import { getPublishedPosts } from "@/lib/queries";
import ArticleCard from "@/components/ArticleCard";
import CategoryBrowse from "@/components/CategoryBrowse";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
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
      <main className="mx-auto min-h-screen max-w-5xl px-6 pb-16 pt-32">
        <Reveal className="scroll-in mb-12 max-w-2xl">
          <SectionLabel>Journal</SectionLabel>
          <h1 className="mt-3 font-serif text-5xl font-semibold tracking-tight text-[var(--text)] sm:text-6xl">
            <StaggerText text="Thoughts, in long form." />
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--text-muted)]">
            Essays and notes on engineering, travel, and whatever else is on my
            mind.
          </p>
        </Reveal>

        <div className="journal-layout">
          <div>
            {posts.length > 0 ? (
              <div>
                <SectionLabel className="mb-6 block">Articles &amp; essays</SectionLabel>
                {posts.map((post, i) => (
                  <Reveal key={post.id} delay={i * 50} className="scroll-in">
                    <ArticleCard post={post} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <Reveal className="scroll-in flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--bg-sunken)] px-6 py-24 text-center">
                <span className="room-icon inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-ink)]">
                  <PenIcon className="h-7 w-7" />
                </span>
                <h2 className="mt-6 font-serif text-2xl font-semibold text-[var(--text)]">
                  The first post is on its way.
                </h2>
                <p className="mt-2 max-w-sm text-[var(--text-muted)]">
                  I&rsquo;m still setting up this corner. Check back soon.
                </p>
              </Reveal>
            )}
          </div>

          <aside className="journal-sidebar">
            <Reveal delay={80} className="scroll-in">
              <CategoryBrowse title="Browse by topic" />
            </Reveal>
          </aside>
        </div>
      </main>
    </>
  );
}
