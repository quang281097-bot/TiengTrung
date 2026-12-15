type Five<T> = [T, T, T, T, T];

type WordBank = {
  words: Five<string>;
  rows: Five<{
    text: string;
    answer: string;
    note?: { zh: string; vi: string };
  }>;
};

type PicturePrompt = {
  // Coordinates on the printed 1240 × 1752 page. Only the picture is displayed.
  crop: [page: number, left: number, top: number, width: number, height: number];
  alt: string;
  text: string;
  // Each variant groups compatible answers. Each underscore takes one of the alternatives at that position.
  samples: string[][][];
};

export type ComprehensiveLesson = {
  startPage: number;
  banks: WordBank[];
  pictures: PicturePrompt[];
};
