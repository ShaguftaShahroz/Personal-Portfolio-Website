import type { TravelEntry } from "@/lib/supabase/types";
import { toEmbedSrc, isVertical } from "@/lib/embeds";

export default function TravelCard({ entry }: { entry: TravelEntry }) {
  const src = toEmbedSrc(entry.embed_url);
  const vertical = isVertical(entry.embed_url);

  return (
    <article className="card-hover flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[var(--shadow-sm)]">
      <div
        className="relative w-full overflow-hidden bg-[var(--bg-sunken)]"
        style={{ aspectRatio: vertical ? "9 / 16" : "16 / 9" }}
      >
        {src ? (
          <iframe
            src={src}
            title={entry.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            scrolling="no"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <a
            href={entry.embed_url}
            target="_blank"
            rel="noreferrer"
            className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm font-medium text-[var(--accent-ink)] underline"
          >
            View on the original site &rarr;
          </a>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-serif text-xl font-semibold text-[var(--text)]">
            {entry.title}
          </h3>
          {entry.location && (
            <span className="whitespace-nowrap text-xs font-medium text-[var(--text-subtle)]">
              {entry.location}
            </span>
          )}
        </div>
        {entry.caption && (
          <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-muted)]">
            {entry.caption}
          </p>
        )}
      </div>
    </article>
  );
}
