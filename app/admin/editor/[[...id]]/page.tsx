import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Post } from "@/lib/supabase/types";
import PostEditor from "@/components/admin/PostEditor";
import { ArrowLeftIcon } from "@/components/icons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Editor",
  robots: { index: false, follow: false },
};

type Params = { params: Promise<{ id?: string[] }> };

export default async function EditorPage({ params }: Params) {
  if (!isSupabaseConfigured) redirect("/admin");

  const user = await getAdminUser();
  if (!user) redirect("/admin/login");

  const { id } = await params;
  const postId = id?.[0];

  let post: Post | null = null;
  if (postId) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("posts")
      .select("*")
      .eq("id", postId)
      .maybeSingle();
    post = (data as Post) ?? null;
    if (!post) redirect("/admin");
  }

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 pb-24 pt-16">
      <Link
        href="/admin"
        className="link-underline inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-muted)] hover:text-[var(--text)]"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Back to the studio
      </Link>

      <h1 className="mb-8 mt-6 font-serif text-4xl font-semibold text-[var(--text)]">
        {post ? "Edit post" : "New post"}
      </h1>

      <PostEditor initialPost={post} />
    </main>
  );
}
