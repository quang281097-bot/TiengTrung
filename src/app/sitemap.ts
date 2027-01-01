import type { MetadataRoute } from 'next';
import { courseLevels } from '../data/homeData';
import { publicPages, SITE_URL } from '../lib/seo';

const LAST_MODIFIED = new Date('2026-12-26T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const pageEntries: MetadataRoute.Sitemap = Object.entries(publicPages)
    .filter(([path]) => path !== '/lessons?level=4')
    .map(([path, config]) => ({
      // Next 14 chèn URL trực tiếp vào <loc>. Escape dấu & đúng một lần cho XML hợp lệ.
      url: new URL(path, SITE_URL).href.replace(/&/g, '&amp;'),
      lastModified: LAST_MODIFIED,
      changeFrequency: config.changeFrequency ?? 'weekly',
      priority: config.priority ?? 0.8,
    }));

  const lessonEntries: MetadataRoute.Sitemap = courseLevels
    .filter((course) => !course.locked)
    .flatMap((course) => course.lessons?.map((lesson) => lesson.href) ?? [])
    .map((path) => ({
      url: new URL(path, SITE_URL).href.replace(/&/g, '&amp;'),
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.72,
    }));

  return [...pageEntries, ...lessonEntries];
}
