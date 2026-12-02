/**
 * Finds media dropped into src/assets automatically.
 * Missing files are fine: components simply show a placeholder instead.
 */

const videoFiles = import.meta.glob('../assets/videos/*.mp4', {
  eager: true,
  query: '?url',
  import: 'default',
});

const heroFiles = import.meta.glob('../assets/hero.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
});

/** Returns the built URL for src/assets/videos/<fileName>, or null if it isn't there yet. */
export function getVideoUrl(fileName) {
  return videoFiles[`../assets/videos/${fileName}`] ?? null;
}

/** Optional hero photo: save it as src/assets/hero.jpg (or .png / .webp). */
export function getHeroImageUrl() {
  const first = Object.values(heroFiles)[0];
  return first ?? null;
}
