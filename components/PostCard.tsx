import Link from "next/link";
import type { Post } from "@/lib/supabase/types";
import { EyeIcon } from "./icons";

function formatDate(value: string | null): string {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/journal/${post.slug}`}
      className="card-hover group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[var(--shadow-sm)]"
    >
      {post.cover_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.cover_url}
          alt=""
          className="h-44 w-full object-cover"
          loading="lazy"
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs font-medium text-[var(--text-subtle)]">
          <span>{formatDate(post.published_at)}</span>
          <span className="inline-flex items-center gap-1">
            <EyeIcon className="h-3.5 w-3.5" />
            {post.view_count}
          </span>
        </div>
        <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[var(--text)] transition-colors group-hover:text-[var(--accent-ink)]">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[var(--text-muted)]">
            {post.excerpt}
          </p>
        )}
        <span className="mt-4 text-sm font-semibold text-[var(--accent-ink)]">
          Read &rarr;
        </span>
      </div>
    </Link>
  );
}
