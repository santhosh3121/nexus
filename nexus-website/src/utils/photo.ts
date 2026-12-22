/**
 * Converts a data-pic identifier (e.g. "20 MM VSI", "M-Sand", "Survey")
 * into its optional real-photo path matching the original loader:
 * photos/<slug>.jpg
 */
export function getPhotoOverridePath(dataPic: string): string {
  const slug = dataPic.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return `/photos/${slug}.jpg`;
}
