import type { MetadataRoute } from 'next';
import { courseLevels } from '../data/homeData';
import { publicPages, SITE_URL } from '../lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lessons = courseLevels
    .filter((course) => !course.locked)
    .flatMap((course) => course.lessons?.map((lesson) => lesson.href) ?? []);

  return [...Object.keys(publicPages), ...lessons].map((path) => ({
    // Next 14 inserts URLs verbatim into <loc>. Escape query separators exactly once.
    url: new URL(path, SITE_URL).href.replace(/&/g, '&amp;'),
  }));
}
