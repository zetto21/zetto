export const playlistUrl = "https://open.spotify.com/playlist/2RnW0Nteb1L9agfGp2G7Eb";

const fallback = {
  title: "개그콘서트 - 아는 노래 (시즌 1·2·3)",
  cover: "/images/aneun-norae-spotify.webp",
};

const coverHosts = new Set([
  "image-cdn-ak.spotifycdn.com",
  "image-cdn-fa.spotifycdn.com",
  "i.scdn.co",
  "mosaic.scdn.co",
]);

export async function getPlaylistCard() {
  const endpoint = new URL("/oembed", playlistUrl);
  endpoint.searchParams.set("url", playlistUrl);

  try {
    const response = await fetch(endpoint, {
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) return fallback;

    const metadata: { title?: unknown; thumbnail_url?: unknown } = await response.json();
    const title = typeof metadata.title === "string" ? metadata.title.trim() : "";
    const cover = typeof metadata.thumbnail_url === "string"
      ? URL.parse(metadata.thumbnail_url)
      : null;

    return {
      title: title || fallback.title,
      cover: cover?.protocol === "https:" && coverHosts.has(cover.host)
        ? cover.href
        : fallback.cover,
    };
  } catch {
    return fallback;
  }
}
