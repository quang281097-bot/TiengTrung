import type { Hsk5ExamSummary } from './hsk5Types';

const pdfDriveUrl = 'https://drive.google.com/file/d/1ERyU5sRRkk4Uw2ZrQe2Tyqs7AQk1PoMT/view';

// The recordings last 30:15–30:44. Allow the final prompt to finish at normal speed.
const listeningMinutes = 31;

export const HANBAN_2018_SUMMARIES = [
  ['1o8TOOWZWFfnBGwKS9BEAeRj_J_VhgFcF', '毕业、面对、目标、稳定、适合'],
  ['1MV1svK3kjbECxkRgzwrM8ymFH9gOT4Vu', '风俗、比如、表示、特色、至今'],
  ['1a0sUCFOuCvvznp_TbfwkG4mN8nL76Xxo', '围绕、辩论、过程、精彩、双方'],
  ['1dsSXZatpeEx98xiI1bxN51IbCpOEcC1x', '熬夜、引起、严重、爱护、合理'],
  ['1rUwhshl9aIVRfFB4hUekSFmGzb4IeSMI', '热爱、养成、平时、投入、逐渐'],
].map(([audioId, keywords], i): Hsk5ExamSummary => {
  const code = `HSK5-2018-0${i + 1}`;
  return {
    id: code.toLowerCase(),
    index: 31 + i,
    code,
    shortTitle: `Đề ${31 + i} · ${code}`,
    title: `Đề thi HSK 5 Hanban 2018 · Đề ${i + 1} (${code})`,
    hasTranscript: true,
    listeningMinutes,
    audioUrl: `/audio/hsk5/${code}.mp3`,
    pdfDriveUrl,
    mp3DriveUrl: `https://drive.google.com/file/d/${audioId}/view`,
    q99TopicHintVi: `Viết 5 từ: ${keywords}`,
  };
});

export function hanban2018Metadata(paper: 1 | 2 | 3 | 4 | 5) {
  const { id, code, title, audioUrl, mp3DriveUrl } = HANBAN_2018_SUMMARIES[paper - 1];
  return {
    id, code, title, audioUrl, pdfDriveUrl, mp3DriveUrl,
    subtitle: `HSK 5 · Hanban 2018 · Đề ${paper}`,
    sourceLabel: 'HSK真题集（五级）2018 · 国家汉办',
    sourceUrl: pdfDriveUrl,
    sectionDurationsSec: { listening: listeningMinutes * 60, reading: 2700, writing: 2400 },
  };
}
