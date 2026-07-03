import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Post, TravelEntry } from "@/lib/supabase/types";
import SignOutButton from "@/components/admin/SignOutButton";
import TravelManager from "@/components/admin/TravelManager";
import { EyeIcon, PlusIcon } from "@/components/icons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Studio",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (!isSupabaseConfigured) {
    return (
      <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6">
        <h1 className="font-serif text-3xl font-semibold text-[var(--text)]">
          Studio isn&rsquo;t connected yet.
        </h1>
        <p className="mt-3 text-[var(--text-muted)]">
          Add your Supabase environment variables (see{" "}
          <code>.env.local.example</code>) and run the schema in{" "}
          <code>supabase/schema.sql</code> to unlock writing and publishing.
        </p>
        <Link
          href="/"
          className="link-underline mt-6 text-sm font-semibold text-[var(--accent-ink)]"
        >
          Back home
        </Link>
      </main>
    );
  }

  const user = await getAdminUser();
  if (!user) redirect("/admin/login");

  const supabase = await createClient();
  const [{ data: postsData }, { data: travelData }] = await Promise.all([
    supabase.from("posts").select("*").order("updated_at", { ascending: false }),
    supabase
      .from("travel_entries")
      .select("*")
      .order("sort_order", { ascending: true }),
  ]);

  const posts = (postsData as Post[]) ?? [];
  const travel = (travelData as TravelEntry[]) ?? [];

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 pb-24 pt-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent-ink)]">
            The Studio
          </p>
          <h1 className="mt-1 font-serif text-4xl font-semibold text-[var(--text)]">
            Welcome, Shagufta.
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            View site
          </Link>
          <SignOutButton />
        </div>
      </div>

      {/* Posts */}
      <section className="mt-12">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-serif text-2xl font-semibold text-[var(--text)]">
            Journal posts
          </h2>
          <Link
            href="/admin/editor"
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-[var(--accent-ink)]"
          >
            <PlusIcon className="h-4 w-4" />
            New post
          </Link>
        </div>

        {posts.length > 0 ? (
          <ul className="divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]">
            {posts.map((post) => (
              <li key={post.id}>
                <Link
                  href={`/admin/editor/${post.id}`}
                  className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[var(--bg-sunken)]"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-[var(--text)]">
                      {post.title}
                    </p>
                    <p className="mt-0.5 flex items-center gap-2 text-xs text-[var(--text-subtle)]">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold ${
                          post.status === "published"
                            ? "bg-[var(--accent-soft)] text-[var(--accent-ink)]"
                            : "bg-[var(--bg-sunken)] text-[var(--text-muted)]"
                        }`}
                      >
                        {post.status}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <EyeIcon className="h-3.5 w-3.5" />
                        {post.view_count}
                      </span>
                      <span>/{post.slug}</span>
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-[var(--accent-ink)]">
                    Edit &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--bg-sunken)] px-5 py-10 text-center text-[var(--text-muted)]">
            No posts yet. Hit &ldquo;New post&rdquo; to write your first.
          </p>
        )}
      </section>

      {/* Travel */}
      <section className="mt-14">
        <h2 className="mb-4 font-serif text-2xl font-semibold text-[var(--text)]">
          Travel entries
        </h2>
        <TravelManager entries={travel} />
      </section>
    </main>
  );
}
