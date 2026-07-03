"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { TravelEntry } from "@/lib/supabase/types";

export default function TravelManager({
  entries,
}: {
  entries: TravelEntry[];
}) {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [embedUrl, setEmbedUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function add(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!title.trim() || !embedUrl.trim()) {
      setError("Title and embed URL are required.");
      return;
    }
    setBusy(true);
    const { error } = await supabase.from("travel_entries").insert({
      title: title.trim(),
      location: location.trim() || null,
      embed_url: embedUrl.trim(),
      caption: caption.trim() || null,
      sort_order: entries.length,
    });
    setBusy(false);
    if (error) {
      setError(error.message);
      return;
    }
    setTitle("");
    setLocation("");
    setEmbedUrl("");
    setCaption("");
    router.refresh();
  }

  async function remove(id: string) {
    if (!confirm("Remove this travel entry?")) return;
    const { error } = await supabase
      .from("travel_entries")
      .delete()
      .eq("id", id);
    if (error) {
      setError(error.message);
      return;
    }
    router.refresh();
  }

  const inputClass =
    "w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text)] outline-none transition-colors focus:border-[var(--accent)]";

  return (
    <div className="space-y-5">
      {error && (
        <p className="rounded-xl border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--accent-ink)]">
          {error}
        </p>
      )}

      <form
        onSubmit={add}
        className="grid gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:grid-cols-2"
      >
        <input
          className={inputClass}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title (e.g. Sunrise in Ladakh)"
        />
        <input
          className={inputClass}
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location (e.g. Ladakh, India)"
        />
        <input
          className={`${inputClass} sm:col-span-2`}
          value={embedUrl}
          onChange={(e) => setEmbedUrl(e.target.value)}
          placeholder="Instagram reel / YouTube URL"
        />
        <input
          className={`${inputClass} sm:col-span-2`}
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Short caption (optional)"
        />
        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={busy}
            className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[var(--accent-ink)] disabled:opacity-60"
          >
            {busy ? "Adding\u2026" : "Add travel entry"}
          </button>
        </div>
      </form>

      {entries.length > 0 && (
        <ul className="divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className="flex items-center justify-between gap-4 px-5 py-3"
            >
              <div className="min-w-0">
                <p className="truncate font-medium text-[var(--text)]">
                  {entry.title}
                </p>
                <p className="truncate text-xs text-[var(--text-subtle)]">
                  {entry.location ? `${entry.location} \u00b7 ` : ""}
                  {entry.embed_url}
                </p>
              </div>
              <button
                type="button"
                onClick={() => remove(entry.id)}
                className="shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-soft)]"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
