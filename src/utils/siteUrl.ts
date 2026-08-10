/**
 * Canonical origin for the site. Used by metadataBase, robots.txt and sitemap.xml
 * so canonical tags and sitemap entries always agree on one hostname.
 *
 * VERCEL_URL is only a fallback for preview deployments — it resolves to the
 * per-deployment hostname, never the production domain.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_ENV === 'production'
    ? 'https://www.newyorksash-adirondacks.com'
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'http://localhost:3000');
