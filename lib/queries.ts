import { createClient } from "./supabase/server";
import { isSupabaseConfigured } from "./supabase/config";
import type { Post, TravelEntry } from "./supabase/types";

export async function getPublishedPosts(limit?: number): Promise<Post[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  let query = supabase
    .from("posts")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false });
  if (limit) query = query.limit(limit);
  const { data, error } = await query;
  if (error) return [];
  return (data as Post[]) ?? [];
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error) return null;
  return (data as Post) ?? null;
}

export async function getPublishedSlugs(): Promise<string[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("slug")
    .eq("status", "published");
  if (error || !data) return [];
  return data.map((row: { slug: string }) => row.slug);
}

export async function incrementView(slug: string): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await createClient();
  await supabase.rpc("increment_view", { post_slug: slug });
}

export async function getTravelEntries(): Promise<TravelEntry[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("travel_entries")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("taken_at", { ascending: false });
  if (error) return [];
  return (data as TravelEntry[]) ?? [];
}
