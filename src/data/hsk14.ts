import type { Hsk5SectionKey as Section } from './hsk5Types';

export type ExamMode = 'full' | Section;
export type HighlightedWordItem = {
  word: string;
  questionNumber: number | null;
  section: Section;
  createdAt: number;
};

export type SavedExamAttempt = {
  id: string;
  examId: string;
  examCode: string;
  examTitle?: string;
  mode: ExamMode;
  activeSections: Section[];
  answers: Record<number, string>;
  flagged: number[];
  highlights: HighlightedWordItem[];
  selfMarked?: number[];
  totalScore: number;
  maxScore: number;
  passed: boolean;
  submittedAt: number;
  elapsedSec: number;
};

export type PaperLevel = 1 | 2 | 3 | 4;
export type PaperQuestion = {
  number: number;
  kind: 'judge' | 'pictures' | 'choice' | 'match' | 'fill' | 'order' | 'sequence' | 'character' | 'sentence'
    | 'component' | 'cloze' | 'essay';
  prompt?: string;
  image?: string;
  offset?: number;
  options?: string[];
  answers: string[];
  transcript?: string;
  explanationVi?: string;
};
export type Paper = { code: string; questions: PaperQuestion[] };

type SectionInfo = {
  key: Section;
  count: number;
  minutes: number;
};

export const sectionNames = { listening: 'Nghe', reading: 'Đọc', writing: 'Viết' };

function sectionsFor(level: PaperLevel, listeningMinutes: number): SectionInfo[] {
  const specs: SectionInfo[] = [
    { key: 'listening', count: [20, 35, 40, 45][level - 1], minutes: listeningMinutes },
    { key: 'reading', count: [20, 25, 30, 40][level - 1], minutes: [17, 22, 30, 40][level - 1] },
  ];
  if (level === 3) specs.push({ key: 'writing', count: 10, minutes: 15 });
  if (level === 4) specs.push({ key: 'writing', count: 15, minutes: 25 });
  return specs;
}

// Allow the recording to finish at normal speed, including the last prompt.
const recordings = [
  [['10901', 15], ['10902', 15], ['11003', 15], ['11004', 15], ['11005', 16],
   ['11329', 16], ['11330', 15], ['11331', 16], ['11332', 15], ['11334', 15]],
  [['20901', 26], ['20902', 26], ['21003', 27], ['21004', 27], ['21005', 26],
   ['21329', 26], ['21330', 26], ['21331', 26], ['21332', 26], ['21334', 27]],
  [['31001', 37], ['31002', 37], ['31003', 37], ['31004', 37], ['31005', 37],
   ['31327', 36], ['31328', 36], ['31329', 37], ['31330', 36], ['31332', 37]],
  [['41001', 31], ['41002', 32], ['41003', 32], ['41004', 32], ['41005', 32],
   ['41327', 31], ['41328', 30], ['41329', 31], ['41330', 30], ['41332', 31]],
] as const;

export type PaperSummary = {
  level: PaperLevel;
  version: '2.0' | '3.0';
  code: string;
  id: string;
  index: number;
  shortTitle: string;
  title: string;
  audioUrl: string;
  hasTranscript: boolean;
  listeningMinutes: number;
  sections: SectionInfo[];
  count: number;
};

export const HSK14_SUMMARIES: PaperSummary[] = recordings.flatMap((group, i) =>
  group.map(([digits, listeningMinutes], index) => {
    const level = (i + 1) as PaperLevel;
    const code = 'H' + digits;
    const sections = sectionsFor(level, listeningMinutes);
    const number = String(index + 1).padStart(2, '0');
    return {
      level, code, version: '2.0' as const, id: code.toLowerCase(), index: index + 1,
      shortTitle: `Đề ${number} · ${code}`,
      title: `Đề thi HSK ${level} · Đề ${number} (${code})`,
      audioUrl: `/audio/hsk${level}/${code}.mp3`,
      hasTranscript: !digits.startsWith(level + '13'),
      listeningMinutes, sections,
      count: sections.reduce((n, s) => n + s.count, 0),
    };
  }),
);
// ChineseTest publishes a single 3.0 paper for each level. These are local identifiers.
export const HSK30_SUMMARIES: PaperSummary[] = ([1, 2, 3, 4] as const).map((level, i) => {
  const code = 'HSK30-' + level;
  const listeningMinutes = [14, 18, 25, 22][i];
  const sections: SectionInfo[] = [
    { key: 'listening', count: [20, 25, 30, 32][i], minutes: listeningMinutes },
    { key: 'reading', count: [20, 25, 30, 32][i], minutes: [20, 25, 30, 30][i] },
  ];
  if (level > 1) sections.push({ key: 'writing', count: level === 4 ? 6 : 10, minutes: [0, 10, 20, 25][i] });
  return {
    level, code, version: '3.0', id: code.toLowerCase(), index: 1,
    shortTitle: `HSK ${level} · Phiên bản 3.0`,
    title: `Đề thi HSK ${level} · Phiên bản 3.0`,
    audioUrl: `/audio/hsk${level}/${code}.mp3`, hasTranscript: false,
    listeningMinutes, sections, count: sections.reduce((n, s) => n + s.count, 0),
  };
});

export const ALL_PAPERS = [...HSK14_SUMMARIES, ...HSK30_SUMMARIES];
export const HSK30_BY_LEVEL = HSK30_SUMMARIES.map(item => [item]);

export const HSK14_BY_LEVEL = ([1, 2, 3, 4] as const).map(level =>
  HSK14_SUMMARIES.filter(paper => paper.level === level));

export function paperSections(summary: PaperSummary, paper: Paper, mode: ExamMode) {
  let start = 0;
  return summary.sections.map(section => {
    const questions = paper.questions.slice(start, start + section.count);
    start += section.count;
    return { ...section, questions };
  }).filter(section => mode === 'full' || section.key === mode);
}

export function normalizeWriting(text: string) {
  return text.normalize('NFKC').replace(/[\s，。！？、；：,.?!:;]/g, '');
}

export function hanziLength(answer: string) {
  return answer.match(/[\u3400-\u9fff]/g)?.length ?? 0;
}

export function isPaperAnswerCorrect(q: PaperQuestion, answer: string, selfMarked: number[] = []) {
  if (!answer?.trim()) return false;
  if (q.kind === 'essay') return selfMarked.includes(q.number) && hanziLength(answer) >= 80;
  if (q.kind === 'order' || q.kind === 'character' || q.kind === 'sentence') {
    const normalized = normalizeWriting(answer);
    if (q.kind === 'sentence' && selfMarked.includes(q.number) && normalized.includes(q.prompt!)) return true;
    return q.answers.some(expected => normalizeWriting(expected) === normalized);
  }
  return q.answers.includes(answer);
}

export function gradePaper(
  sections: ReturnType<typeof paperSections>,
  answers: Record<number, string>,
  selfMarked: number[] = [],
) {
  const scores = sections.map(({ key, questions }) => {
    const correct = questions.filter(q => isPaperAnswerCorrect(q, answers[q.number], selfMarked)).length;
    return { key, correct, count: questions.length, score: Math.round(100 * correct / questions.length) };
  });
  const totalScore = scores.reduce((n, s) => n + s.score, 0);
  const maxScore = scores.length * 100;
  return { scores, totalScore, maxScore, passed: totalScore >= 0.6 * maxScore };
}
