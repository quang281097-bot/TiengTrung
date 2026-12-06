import type { SupportedHsk2LessonNumber } from './hsk2Types';

export type Hsk2OfficialAudioTrackMeta = {
  /** Mã mục audio trong giáo trình 《新HSK教程 2》, ví dụ: "1-1" .. "15-8" */
  trackId: string;
  lessonNumber: SupportedHsk2LessonNumber;
  fileName: string;
  /** Đường dẫn file MP3 tĩnh trong public/audio/hsk2/ */
  localSrc: string;
  /** Link CDN dự phòng chính thức từ baulchino.com */
  cdnSrc: string;
  category: 'text' | 'newwords';
  textNumber: 1 | 2 | 3 | 4;
  titleZh: string;
  titleVi: string;
};

const HSK2_LESSON_AUDIO_TITLES: Record<SupportedHsk2LessonNumber, { titleZh: string; titleVi: string }> = {
  1: { titleZh: '她请我们吃了北京烤鸭', titleVi: 'Chị ấy đã mời chúng tôi ăn vịt quay Bắc Kinh' },
  2: { titleZh: '还是打车去北大吧', titleVi: 'Hay là bắt taxi đến Đại học Bắc Kinh đi' },
  3: { titleZh: '我想去西安旅游', titleVi: 'Tôi muốn đi Tây An du lịch' },
  4: { titleZh: '你穿红色的很好看', titleVi: 'Bạn mặc màu đỏ rất đẹp' },
  5: { titleZh: '第一次去中国朋友家', titleVi: 'Lần đầu đến nhà bạn Trung Quốc' },
  6: { titleZh: '小雪，生日快乐！', titleVi: 'Tiểu Tuyết, chúc mừng sinh nhật!' },
  7: { titleZh: '他篮球打得很好', titleVi: 'Anh ấy chơi bóng rổ rất giỏi' },
  8: { titleZh: '虽然你忘了，但是我记得', titleVi: 'Tuy bạn quên rồi, nhưng tôi vẫn nhớ' },
  9: { titleZh: '我去买杯奶茶', titleVi: 'Tôi đi mua một ly trà sữa' },
  10: { titleZh: '就要考试了', titleVi: 'Sắp thi rồi' },
  11: { titleZh: '我最喜欢吃中国菜', titleVi: 'Tôi thích ăn món Trung Quốc nhất' },
  12: { titleZh: '这里比北京冷多了', titleVi: 'Ở đây lạnh hơn Bắc Kinh nhiều' },
  13: { titleZh: '我们爱上中文课', titleVi: 'Chúng tôi thích học giờ tiếng Trung' },
  14: { titleZh: '一个人过年多没意思啊', titleVi: 'Đón Tết một mình thật buồn chán' },
  15: { titleZh: '我想再去一次中国', titleVi: 'Tôi muốn đi Trung Quốc thêm một lần nữa' },
};

function buildAllHsk2AudioTracks(): Record<string, Hsk2OfficialAudioTrackMeta> {
  const map: Record<string, Hsk2OfficialAudioTrackMeta> = {};
  const lessonNums: SupportedHsk2LessonNumber[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

  for (const lesson of lessonNums) {
    const lessonPad = String(lesson).padStart(2, '0');
    const info = HSK2_LESSON_AUDIO_TITLES[lesson];
    for (let t = 1; t <= 8; t++) {
      const trackId = `${lesson}-${t}`;
      const isText = t % 2 === 1;
      const textNumber = Math.ceil(t / 2) as 1 | 2 | 3 | 4;
      const textKindVi = textNumber === 4 ? 'Bài khóa 4 (Tự sự)' : `Bài khóa ${textNumber}`;
      map[trackId] = {
        trackId,
        lessonNumber: lesson,
        fileName: `${trackId}.mp3`,
        localSrc: `/audio/hsk2/${trackId}.mp3`,
        cdnSrc: `https://cdn.baulchino.com/new-hsk-books-audios/hsk-2-textbook/lesson-${lessonPad}/${trackId}.mp3`,
        category: isText ? 'text' : 'newwords',
        textNumber,
        titleZh: `第${lesson}课 · ${isText ? `课文 ${textNumber}` : `生词 ${textNumber}`}`,
        titleVi: isText
          ? `Bài ${lessonPad} · ${textKindVi} (${info.titleZh})`
          : `Bài ${lessonPad} · Từ mới ${textKindVi}`,
      };
    }
  }
  return map;
}

/** Toàn bộ 120 file audio phòng thu gốc của 《新HSK教程 2》 (Bài 1–15, mỗi bài 8 track). */
export const HSK2_OFFICIAL_AUDIO_TRACKS: Record<string, Hsk2OfficialAudioTrackMeta> = buildAllHsk2AudioTracks();

export function getOfficialHsk2LessonTracks(lessonNumber: number): Hsk2OfficialAudioTrackMeta[] {
  return Object.values(HSK2_OFFICIAL_AUDIO_TRACKS).filter((t) => t.lessonNumber === lessonNumber);
}
