import heroBackgroundUrl from "../assets/bg.png?url";

export { heroBackgroundUrl };

const imageGlob = import.meta.glob<string>("../assets/*.jpeg", {
  eager: true,
  query: "?url",
  import: "default",
});

const audioGlob = import.meta.glob<string>("../assets/*.mp4", {
  eager: true,
  query: "?url",
  import: "default",
});

const sortedPaths = Object.keys(imageGlob).sort((a, b) => a.localeCompare(b));

export const galleryImages: { src: string; id: string }[] = sortedPaths.map(
  (path, i) => ({
    src: imageGlob[path],
    id: `m-${i}`,
  })
);

/** First matching mp4 in assets, or empty if none (site still runs). */
export const songUrl = Object.values(audioGlob)[0] ?? "";

export function getTimelineImages(count: number) {
  const n = galleryImages.length;
  if (n === 0) return [];
  if (n <= count) return galleryImages;
  const picks: typeof galleryImages = [];
  const denom = Math.max(count - 1, 1);
  for (let i = 0; i < count; i++) {
    const idx = Math.round((i / denom) * (n - 1));
    picks.push(galleryImages[idx]);
  }
  return picks;
}

export function getFinaleImageSrc() {
  if (galleryImages.length === 0) return "";
  return galleryImages[galleryImages.length - 1].src;
}
