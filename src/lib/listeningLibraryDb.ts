import { getPool } from './db';
import type { Transcript, LibraryEntry } from './listeningLibrary';
import { buildSubtitleLinesFromRaw, type YoutubeListeningLesson } from './youtubeListening';

export async function publishedVideos(): Promise<LibraryEntry[]> {
  const result = await getPool()?.query<LibraryEntry>(
    `SELECT video_id AS "videoId", published->>'title' AS title, jsonb_array_length(published->'cues') AS count
     FROM phu_de_luyen_nghe WHERE published IS NOT NULL ORDER BY published_at DESC`);
  return result?.rows ?? [];
}

export async function publishedLesson(videoId: string): Promise<YoutubeListeningLesson | null> {
  const result = await getPool()?.query<{ published: Transcript }>(
    'SELECT published FROM phu_de_luyen_nghe WHERE video_id=$1 AND published IS NOT NULL', [videoId]);
  const transcript = result?.rows[0]?.published;
  if (!transcript) return null;
  return {
    videoId, title: transcript.title, channelTitle: 'DoDo Tiếng Trung', captionSource: 'library',
    thumbnailUrl: 'https://i.ytimg.com/vi/' + videoId + '/hqdefault.jpg',
    durationSeconds: Math.ceil(transcript.cues[transcript.cues.length - 1].end),
    lines: buildSubtitleLinesFromRaw(transcript.cues),
  };
}
