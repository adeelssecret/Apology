/**
 * Resolves public/ asset paths cleanly for both local dev and subpath hosts
 * like GitHub Pages (`https://user.github.io/repo-name/`).
 */
export function assetUrl(path: string): string {
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  const clean = path.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  return base.endsWith('/') ? `${base}${clean}` : `${base}/${clean}`;
}
