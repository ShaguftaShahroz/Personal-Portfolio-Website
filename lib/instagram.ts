import { profile } from "@/data/portfolio";

export function instagramProfileUrl(): string {
  return profile.socials.instagram;
}

export function instagramHandle(): string {
  return profile.socials.instagramHandle;
}

export function instagramProfileEmbedUrl(): string {
  const handle = instagramHandle().replace(/^@/, "");
  return `https://www.instagram.com/${handle}/embed`;
}
