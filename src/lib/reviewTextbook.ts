import { loadHsk4Lesson, hsk4LessonNumbers } from '../data/hsk4Catalog';
import type { Hsk1VocabEntry } from '../data/hsk1Lesson1Data';
import { loadHsk2Lesson } from '../data/hsk2Catalog';
import { SUPPORTED_HSK2_LESSONS } from '../data/hsk2Types';
import { loadHsk3Lesson } from '../data/hsk3Catalog';
import { SUPPORTED_HSK3_LESSONS } from '../data/hsk3Types';

function lesson(
  level: 1 | 2 | 3 | 4,
  meta: { lessonNumber: number; titleVi: string },
  vocabulary: Pick<Hsk1VocabEntry, 'id' | 'hanzi' | 'pinyin' | 'meaningVi' | 'partOfSpeechVi' |
    'exampleHanzi' | 'examplePinyin' | 'exampleMeaningVi'>[],
) {
  const number = meta.lessonNumber;
  return {
    level,
    number,
    title: meta.titleVi,
    words: vocabulary.map((entry) => ({
      id: `hsk-${level}:${number}:${entry.id}`,
      lessonNumber: number,
      hskLevel: level,
      hanzi: entry.hanzi.trim(),
      pinyin: entry.pinyin.trim(),
      meaningVi: entry.meaningVi,
      partOfSpeech: entry.partOfSpeechVi,
      example: {
        hanzi: entry.exampleHanzi,
        pinyin: entry.examplePinyin,
        meaningVi: entry.exampleMeaningVi,
      },
    })),
  };
}

async function loadReviewLessons() {
  return Promise.all([
    import('../data/hsk1Lesson1Data').then((m) => lesson(1, m.HSK1_L1_META, m.HSK1_L1_VOCABULARY)),
    import('../data/hsk1Lesson2Data').then((m) => lesson(1, m.HSK1_L2_META, m.HSK1_L2_VOCABULARY)),
    import('../data/hsk1Lesson3Data').then((m) => lesson(1, m.HSK1_L3_META, m.HSK1_L3_VOCABULARY)),
    import('../data/hsk1Lesson4Data').then((m) => lesson(1, m.HSK1_L4_META, m.HSK1_L4_VOCABULARY)),
    import('../data/hsk1Lesson5Data').then((m) => lesson(1, m.HSK1_L5_META, m.HSK1_L5_VOCABULARY)),
    import('../data/hsk1Lesson6Data').then((m) => lesson(1, m.HSK1_L6_META, m.HSK1_L6_VOCABULARY)),
    import('../data/hsk1Lesson7Data').then((m) => lesson(1, m.HSK1_L7_META, m.HSK1_L7_VOCABULARY)),
    import('../data/hsk1Lesson8Data').then((m) => lesson(1, m.HSK1_L8_META, m.HSK1_L8_VOCABULARY)),
    import('../data/hsk1Lesson9Data').then((m) => lesson(1, m.HSK1_L9_META, m.HSK1_L9_VOCABULARY)),
    import('../data/hsk1Lesson10Data').then((m) => lesson(1, m.HSK1_L10_META, m.HSK1_L10_VOCABULARY)),
    import('../data/hsk1Lesson11Data').then((m) => lesson(1, m.HSK1_L11_META, m.HSK1_L11_VOCABULARY)),
    import('../data/hsk1Lesson12Data').then((m) => lesson(1, m.HSK1_L12_META, m.HSK1_L12_VOCABULARY)),
    import('../data/hsk1Lesson13Data').then((m) => lesson(1, m.HSK1_L13_META, m.HSK1_L13_VOCABULARY)),
    import('../data/hsk1Lesson14Data').then((m) => lesson(1, m.HSK1_L14_META, m.HSK1_L14_VOCABULARY)),
    import('../data/hsk1Lesson15Data').then((m) => lesson(1, m.HSK1_L15_META, m.HSK1_L15_VOCABULARY)),
    ...SUPPORTED_HSK2_LESSONS.map(async (number) => {
      const { meta, vocabulary } = await loadHsk2Lesson(number);
      return lesson(2, meta, vocabulary);
    }),
    ...SUPPORTED_HSK3_LESSONS.map(async (number) => {
      const { meta, vocabulary } = await loadHsk3Lesson(number);
      return lesson(3, meta, vocabulary);
    }),
    ...hsk4LessonNumbers.map(async (number) => {
      const book = await loadHsk4Lesson(number);
      const vocabulary = book.sections.flatMap((section, index) =>
        section.words.map((word, position) => {
          const line = section.lines.find((line) => line.hanzi.includes(word.hanzi));
          return {
            ...word,
            id: `${index + 1}-${position + 1}`,
            partOfSpeechVi: word.proper ? 'Danh từ riêng' : '',
            exampleHanzi: line?.hanzi ?? '',
            examplePinyin: line?.pinyin ?? '',
            exampleMeaningVi: '',
          };
        }),
      );
      return lesson(4, book, vocabulary);
    }),
  ]);
}

let lessons: ReturnType<typeof loadReviewLessons> | undefined;

export function getReviewLessons() {
  return (lessons ??= loadReviewLessons());
}
