import type { Hsk3Picture } from './hsk3Art';

type Five<T> = [T, T, T, T, T];

type WordBank = {
  words: Five<string>;
  rows: Five<{
    text: string;
    answer: string;
    note?: { zh: string; vi: string };
  }>;
};

type Hsk2Picture = {
  // Coordinates on the printed 1240 × 1752 page. Only the picture is displayed.
  crop: [page: number, left: number, top: number, width: number, height: number];
  alt: string;
};

type PicturePrompt<Level extends 2 | 3> = (Level extends 3 ? Hsk3Picture : Hsk2Picture) & {
  text: string;
  // Each variant groups compatible answers. Each underscore takes one of the alternatives at that position.
  samples: string[][][];
};

export type ComprehensiveLesson<Level extends 2 | 3 = 2 | 3> = {
  startPage: number;
  banks: WordBank[];
  pictures: PicturePrompt<Level>[];
};
