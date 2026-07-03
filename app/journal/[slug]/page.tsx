import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, incrementView } from "@/lib/queries";
import Markdown from "@/components/Markdown";
import SiteNav from "@/components/SiteNav";
import { ArrowLeftIcon, EyeIcon } from "@/components/icons";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

function formatDate(value: string | null): string {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.excerpt ?? undefined,
    openGraph: {
      title: post.title,
      description: post.excerpt ?? undefined,
      images: post.cover_url ? [post.cover_url] : undefined,
    },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;

  // Count the visit, then read the (updated) post.
  await incrementView(slug);
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return (
    <>
      <SiteNav />
      <main className="mx-auto min-h-screen max-w-2xl px-6 pb-28 pt-32">
        <Link
          href="/journal"
          className="link-underline inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-muted)] hover:text-[var(--text)]"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Back to the journal
        </Link>

        <article className="mt-8">
          <div className="flex items-center gap-3 text-sm font-medium text-[var(--text-subtle)]">
            <time>{formatDate(post.published_at)}</time>
            <span className="inline-flex items-center gap-1.5">
              <EyeIcon className="h-4 w-4" />
              {post.view_count} {post.view_count === 1 ? "view" : "views"}
            </span>
          </div>

          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-[var(--text)] sm:text-5xl">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="mt-4 text-xl leading-relaxed text-[var(--text-muted)]">
              {post.excerpt}
            </p>
          )}

          {post.cover_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.cover_url}
              alt=""
              className="mt-8 w-full rounded-2xl border border-[var(--border)] object-cover"
            />
          )}

          <div className="mt-10">
            <Markdown content={post.content} />
          </div>
        </article>
      </main>
    </>
  );
}
