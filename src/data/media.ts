const BASE = (import.meta.env.VITE_ASSET_BASE_URL as string | undefined) || '';

/**
 * Resolves an AuraX relative asset path (e.g. "assets/img/logo-light.png")
 * to a root-relative "/assets/..." URL served from public/assets/ first
 * (falling back to the Vite dev proxy for unreplaced reference assets).
 */
export function assetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  if (!BASE) {
    return `/${clean}`;
  }
  return `${BASE.replace(/\/+$/, '')}/${clean}`;
}
