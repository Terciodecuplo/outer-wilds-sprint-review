/**
 * Resolves a root-relative public asset path against Vite's configured
 * `base`, so media/image paths still work when the app is served from a
 * subpath (e.g. GitHub Pages project sites).
 */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}
