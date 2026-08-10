import type { MetadataRoute } from 'next';
import { siteUrl } from '@/utils/siteUrl';

type Route = {
  path: string;
  lastModified: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
};

// `/adk` is intentionally absent — it redirects to `/`.
const routes: Route[] = [
  { path: '/', lastModified: '2026-03-31', changeFrequency: 'weekly', priority: 1 },
  { path: '/adk/boonville', lastModified: '2026-03-30', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/adk/old-forge', lastModified: '2026-03-30', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/adk/inlet', lastModified: '2026-03-30', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/adk/eagle-bay', lastModified: '2026-03-30', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/adk/piseco', lastModified: '2026-04-09', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/adk/hinckley', lastModified: '2026-04-09', changeFrequency: 'monthly', priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, ...rest }) => ({
    url: `${siteUrl}${path}`,
    ...rest,
  }));
}
