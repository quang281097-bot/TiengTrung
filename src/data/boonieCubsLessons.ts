import { boonieCubsEpisodes } from './boonieCubs';
import dialogue from './boonieCubsDialogue.json';
import { BOONIE_CUBS_EP1 } from './boonieCubsEp1';
import { BOONIE_CUBS_EP2 } from './boonieCubsEp2';

// Keep the full transcripts on the server. Only the selected episode needs tokenization.
const transcripts: Record<string, (number | string)[][]> = dialogue;

export function getBoonieCubsLesson(videoId: string) {
  if (videoId === BOONIE_CUBS_EP1.videoId) return BOONIE_CUBS_EP1;
  if (videoId === BOONIE_CUBS_EP2.videoId) return BOONIE_CUBS_EP2;

  const episode = boonieCubsEpisodes.find(item => item.videoId === videoId);
  const rows = transcripts[videoId];
  if (!episode || !rows?.length) return null;

  return {
    ...episode,
    channelTitle: BOONIE_CUBS_EP1.channelTitle,
    durationSeconds: BOONIE_CUBS_EP1.durationSeconds,
    hskBadge: BOONIE_CUBS_EP1.hskBadge,
    cues: rows.map(([start, end, hanzi, meaningVi], index) => {
      if (typeof start !== 'number' || typeof end !== 'number' || end <= start ||
          typeof hanzi !== 'string' || !hanzi || typeof meaningVi !== 'string' || !meaningVi) {
        throw new Error(`Invalid subtitle in ${videoId} at row ${index + 1}`);
      }
      return { start, end, hanzi, meaningVi };
    }),
  };
}
