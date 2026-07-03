// Turn a shared Instagram / YouTube URL into an embeddable iframe src.
// Returns null if the URL is not recognized.
export function toEmbedSrc(url: string): string | null {
  try {
    const u = new URL(url.trim());
    const host = u.hostname.replace(/^www\./, "");

    // YouTube
    if (host === "youtu.be") {
      const id = u.pathname.slice(1);
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (host === "youtube.com" || host === "m.youtube.com") {
      if (u.pathname.startsWith("/embed/")) return url;
      if (u.pathname.startsWith("/shorts/")) {
        const id = u.pathname.split("/")[2];
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }
      const id = u.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }

    // Instagram (reels + posts) support an /embed suffix that renders in an iframe.
    if (host === "instagram.com") {
      const match = u.pathname.match(/\/(reel|reels|p|tv)\/([^/]+)/);
      if (match) {
        const kind = match[1] === "reels" ? "reel" : match[1];
        return `https://www.instagram.com/${kind}/${match[2]}/embed`;
      }
      return null;
    }

    return null;
  } catch {
    return null;
  }
}

export function isVertical(url: string): boolean {
  return /instagram\.com\/(reel|reels)\//.test(url) || /\/shorts\//.test(url);
}
