import { unlink } from 'node:fs/promises';
import path from 'node:path';

// Fetch only the current illustration, not every base64 image in the reading list.
export const readingImageUrlSql = `CASE WHEN r.image_url LIKE 'data:image/%'
  THEN '/api/readings/' || r.id || '/image?v=' || extract(epoch FROM r.updated_at)
  ELSE r.image_url END`;

export function getStoredReadingImagePath(imageUrl: string | null | undefined): string | null {
  if (!imageUrl?.startsWith('/uploads/readings/')) return null;
  const fileName = path.basename(imageUrl);
  if (!/^[a-f0-9-]+\.(?:jpg|png|webp)$/.test(fileName)) return null;
  return path.join(process.cwd(), 'public', 'uploads', 'readings', fileName);
}

export async function removeStoredReadingImage(imageUrl: string | null | undefined) {
  const filePath = getStoredReadingImagePath(imageUrl);
  if (!filePath) return;
  try {
    await unlink(filePath);
  } catch {
    return;
  }
}
