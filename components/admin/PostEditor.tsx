"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { slugify } from "@/lib/utils";
import type { Post } from "@/lib/supabase/types";
import Markdown from "@/components/Markdown";

type Props = { initialPost: Post | null };

export default function PostEditor({ initialPost }: Props) {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [title, setTitle] = useState(initialPost?.title ?? "");
  const [slug, setSlug] = useState(initialPost?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initialPost));
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt ?? "");
  const [coverUrl, setCoverUrl] = useState(initialPost?.cover_url ?? "");
  const [content, setContent] = useState(initialPost?.content ?? "");
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const effectiveSlug = slugTouched ? slug : slugify(title);

  function onTitleChange(value: string) {
    setTitle(value);
    if (!slugTouched) setSlug(slugify(value));
  }

  async function save(publish: boolean | null) {
    setError("");
    if (!title.trim()) {
      setError("A title is required.");
      return;
    }
    const finalSlug = slugify(effectiveSlug || title);
    if (!finalSlug) {
      setError("Could not derive a valid slug. Add one manually.");
      return;
    }
    setBusy(true);

    // publish === true -> publish, false -> unpublish, null -> keep status
    const status =
      publish === true
        ? "published"
        : publish === false
          ? "draft"
          : (initialPost?.status ?? "draft");

    const payload: Record<string, unknown> = {
      title: title.trim(),
      slug: finalSlug,
      excerpt: excerpt.trim() || null,
      cover_url: coverUrl.trim() || null,
      content,
      status,
    };

    if (status === "published" && !initialPost?.published_at) {
      payload.published_at = new Date().toISOString();
    }

    let result;
    if (initialPost) {
      result = await supabase.from("posts").update(payload).eq("id", initialPost.id);
    } else {
      result = await supabase.from("posts").insert(payload);
    }

    setBusy(false);
    if (result.error) {
      setError(result.error.message);
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  async function remove() {
    if (!initialPost) return;
    if (!confirm("Delete this post permanently?")) return;
    setBusy(true);
    const { error } = await supabase
      .from("posts")
      .delete()
      .eq("id", initialPost.id);
    setBusy(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  async function uploadCover(file: File) {
    setError("");
    setBusy(true);
    const path = `${Date.now()}-${slugify(file.name) || "cover"}`;
    const { error: upErr } = await supabase.storage
      .from("covers")
      .upload(path, file, { upsert: true });
    if (upErr) {
      setBusy(false);
      setError(`Cover upload failed: ${upErr.message}`);
      return;
    }
    const { data } = supabase.storage.from("covers").getPublicUrl(path);
    setCoverUrl(data.publicUrl);
    setBusy(false);
  }

  const inputClass =
    "w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-[var(--text)] outline-none transition-colors focus:border-[var(--accent)]";

  return (
    <div className="space-y-5">
      {error && (
        <p className="rounded-xl border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--accent-ink)]">
          {error}
        </p>
      )}

      <label className="block text-sm font-medium text-[var(--text-muted)]">
        Title
        <input
          className={`mt-1.5 ${inputClass}`}
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="A title worth clicking"
        />
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-[var(--text-muted)]">
          Slug
          <input
            className={`mt-1.5 ${inputClass}`}
            value={effectiveSlug}
            onChange={(e) => {
              setSlugTouched(true);
              setSlug(e.target.value);
            }}
            placeholder="url-friendly-slug"
          />
        </label>
        <label className="block text-sm font-medium text-[var(--text-muted)]">
          Cover image URL
          <input
            className={`mt-1.5 ${inputClass}`}
            value={coverUrl}
            onChange={(e) => setCoverUrl(e.target.value)}
            placeholder="https://\u2026 or upload below"
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) uploadCover(f);
            }}
            className="mt-2 text-xs text-[var(--text-subtle)] file:mr-3 file:rounded-full file:border-0 file:bg-[var(--bg-sunken)] file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-[var(--text)]"
          />
        </label>
      </div>

      <label className="block text-sm font-medium text-[var(--text-muted)]">
        Excerpt
        <textarea
          className={`mt-1.5 ${inputClass} resize-y`}
          rows={2}
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          placeholder="A one or two line teaser shown on cards."
        />
      </label>

      <div>
        <div className="mb-2 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab("write")}
            className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
              tab === "write"
                ? "bg-[var(--accent)] text-white"
                : "text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            Write
          </button>
          <button
            type="button"
            onClick={() => setTab("preview")}
            className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
              tab === "preview"
                ? "bg-[var(--accent)] text-white"
                : "text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            Preview
          </button>
          <span className="ml-auto text-xs text-[var(--text-subtle)]">
            Markdown supported
          </span>
        </div>

        {tab === "write" ? (
          <textarea
            className={`${inputClass} min-h-[420px] resize-y font-mono text-sm leading-relaxed`}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={"# Start writing\n\nYour story goes here\u2026"}
          />
        ) : (
          <div className="min-h-[420px] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
            {content.trim() ? (
              <Markdown content={content} />
            ) : (
              <p className="text-[var(--text-subtle)]">Nothing to preview yet.</p>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
        <button
          type="button"
          disabled={busy}
          onClick={() => save(null)}
          className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition-all hover:border-[var(--accent)] disabled:opacity-60"
        >
          Save
        </button>

        {initialPost?.status === "published" ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => save(false)}
            className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text-muted)] transition-all hover:border-[var(--accent)] disabled:opacity-60"
          >
            Unpublish
          </button>
        ) : (
          <button
            type="button"
            disabled={busy}
            onClick={() => save(true)}
            className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[var(--accent-ink)] disabled:opacity-60"
          >
            Publish
          </button>
        )}

        {initialPost && (
          <button
            type="button"
            disabled={busy}
            onClick={remove}
            className="ml-auto rounded-full px-4 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-soft)] disabled:opacity-60"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
