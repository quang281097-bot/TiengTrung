import type { SupportedHsk3LessonNumber } from './hsk3Types';

export type Hsk3OfficialAudioTrackMeta = {
  trackId: string;
  lessonNumber: SupportedHsk3LessonNumber;
  fileName: string;
  localSrc: string;
  cdnSrc: string;
  category: 'text' | 'newwords';
  textNumber: 1 | 2 | 3 | 4;
  titleZh: string;
  titleVi: string;
};

const HSK3_LESSON_AUDIO_TITLES: Record<SupportedHsk3LessonNumber, { titleZh: string; titleVi: string }> = {
  1: { titleZh: '我们去机场接你们', titleVi: 'Chúng tôi ra sân bay đón các bạn' },
  2: { titleZh: '你们想吃什么就点什么', titleVi: 'Các bạn muốn ăn gì thì cứ gọi món đó' },
  3: { titleZh: '这个小区挺好的', titleVi: 'Khu dân cư này khá tốt' },
  4: { titleZh: '这家宾馆跟别的都不一样', titleVi: 'Khách sạn này khác hẳn những khách sạn khác' },
  5: { titleZh: '这样的照片才好看', titleVi: 'Ảnh như thế này mới đẹp' },
  6: { titleZh: '高铁上还可以点外卖', titleVi: 'Trên tàu cao tốc cũng có thể đặt đồ ăn giao tận nơi' },
  7: { titleZh: '那条裙子比短裤更好看', titleVi: 'Chiếc váy kia đẹp hơn quần soóc' },
  8: { titleZh: '今天我出院了', titleVi: 'Hôm nay tôi xuất viện rồi' },
  9: { titleZh: '打不好没关系', titleVi: 'Chơi chưa giỏi cũng không sao' },
  10: { titleZh: '你明天再把书还给我', titleVi: 'Ngày mai bạn trả sách cho tôi cũng được' },
  11: { titleZh: '看来我没办法解决这个问题', titleVi: 'Xem ra tôi không có cách giải quyết vấn đề này' },
  12: { titleZh: '这个季节天气变化很快', titleVi: 'Mùa này thời tiết thay đổi rất nhanh' },
  13: { titleZh: '我的新邻居来自英国', titleVi: 'Hàng xóm mới của tôi đến từ nước Anh' },
  14: { titleZh: '这本书被别人借走了', titleVi: 'Cuốn sách này đã bị người khác mượn mất rồi' },
  15: { titleZh: '我是半个南京人', titleVi: 'Tôi cũng được xem là nửa người Nam Kinh' },
  16: { titleZh: '我听说有的熊猫出国了', titleVi: 'Tôi nghe nói có mấy con gấu trúc đã ra nước ngoài' },
  17: { titleZh: '我要多向认真的人学习', titleVi: 'Tôi phải học hỏi nhiều hơn từ những người làm việc nghiêm túc' },
  18: { titleZh: '我学会了包饺子', titleVi: 'Tôi đã học được cách gói sủi cảo' },
};

function buildAllHsk3AudioTracks(): Record<string, Hsk3OfficialAudioTrackMeta> {
  const map: Record<string, Hsk3OfficialAudioTrackMeta> = {};
  const lessonNums: SupportedHsk3LessonNumber[] = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
  ];

  for (const lesson of lessonNums) {
    const lessonPad = String(lesson).padStart(2, '0');
    const info = HSK3_LESSON_AUDIO_TITLES[lesson];
    for (let t = 1; t <= 8; t++) {
      const trackId = `${lesson}-${t}`;
      const isText = t % 2 === 1;
      const textNumber = Math.ceil(t / 2) as 1 | 2 | 3 | 4;
      const textKindVi = textNumber === 4 ? 'Bài khóa 4 (Tự sự)' : `Bài khóa ${textNumber}`;
      map[trackId] = {
        trackId,
        lessonNumber: lesson,
        fileName: `${trackId}.mp3`,
        localSrc: `/audio/hsk3/${trackId}.mp3`,
        cdnSrc: `https://cdn.baulchino.com/new-hsk-books-audios/hsk-3-textbook/lesson-${lessonPad}/${trackId}.mp3`,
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

/** Toàn bộ 144 file audio phòng thu gốc của 《新HSK教程 3》 (Bài 1–18, mỗi bài 8 track). */
export const HSK3_OFFICIAL_AUDIO_TRACKS: Record<string, Hsk3OfficialAudioTrackMeta> =
  buildAllHsk3AudioTracks();

export function getOfficialHsk3LessonTracks(lessonNumber: number): Hsk3OfficialAudioTrackMeta[] {
  return Object.values(HSK3_OFFICIAL_AUDIO_TRACKS).filter((t) => t.lessonNumber === lessonNumber);
}
