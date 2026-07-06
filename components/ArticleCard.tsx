import Link from "next/link";
import type { Post } from "@/lib/supabase/types";
import { EyeIcon } from "./icons";

type Props = {
  post: Post;
  /** horizontal = Comeau blog-list style; compact = smaller grid card */
  variant?: "horizontal" | "compact";
};

function formatDate(value: string | null): string {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function ArticleCard({ post, variant = "horizontal" }: Props) {
  if (variant === "compact") {
    return (
      <Link href={`/journal/${post.slug}`} className="article-card article-card--compact group">
        <h3 className="article-card-title">{post.title}</h3>
        {post.excerpt && (
          <p className="article-card-subtitle">{post.excerpt}</p>
        )}
        <span className="article-card-more">Read more &rarr;</span>
      </Link>
    );
  }

  return (
    <article className="article-card group scroll-in">
      <Link href={`/journal/${post.slug}`} className="block">
        <h3 className="article-card-title">{post.title}</h3>
        {post.excerpt && (
          <p className="article-card-subtitle">{post.excerpt}</p>
        )}
        {post.content && (
          <p className="article-card-blurb">
            {post.content.replace(/[#*_`>\[\]]/g, "").slice(0, 180)}
            {post.content.length > 180 ? "\u2026" : ""}
          </p>
        )}
        <div className="mt-4 flex items-center gap-4">
          <span className="article-card-more">Read more &rarr;</span>
          <span className="inline-flex items-center gap-1 text-xs text-[var(--text-subtle)]">
            <EyeIcon className="h-3.5 w-3.5" />
            {post.view_count} &middot; {formatDate(post.published_at)}
          </span>
        </div>
      </Link>
    </article>
  );
}
