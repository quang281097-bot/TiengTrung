import { importTimedText, validateTranscript } from './listeningLibrary';
import { buildSubtitleLinesFromRaw, extractYoutubeVideoId, type YoutubeListeningLesson } from './youtubeListening';

// Support <id>.srt, title [<id>].zh.vtt and title-<id>.zh-vi.srt.
// Bare filenames with eleven characters and a digit are also commonly video IDs.
export function localSubtitleVideoId(filename: string, input: string) {
  const stem = filename.replace(/\.(?:srt|vtt)$/i, '').replace(/(?:\.[a-z]{2,3}(?:-[a-z]{2,4})?)+$/i, '');
  const tagged = stem.match(/\[([\w-]{11})\]$/)?.[1] ?? stem.match(/-([\w-]{11})$/)?.[1]
    ?? (/^[\w-]{11}$/.test(stem) && /\d/.test(stem) ? stem : undefined);
  const requested = extractYoutubeVideoId(input);
  if (input.trim() && !requested) throw new Error('Kiểm tra lại liên kết YouTube trước khi mở tệp.');
  if (requested && tagged && tagged !== requested) {
    throw new Error('Mã video trong tên tệp khác với liên kết. Hãy chọn đúng tệp hoặc xóa liên kết để mở video theo tên tệp.');
  }
  const videoId = requested || tagged || (/^[\w-]{11}$/.test(stem) ? stem : null);
  if (!videoId) throw new Error('Dán liên kết YouTube rồi chọn lại tệp SRT hoặc VTT cho video đó.');
  return videoId;
}

// Keep timed files on this device, including any Vietnamese translation.
export function localSubtitleLesson(
  videoId: string, text: string, current?: YoutubeListeningLesson | null, playerDuration = 0,
): YoutubeListeningLesson {
  const sameVideo = current?.videoId === videoId ? current : null;
  const { cues } = validateTranscript({ title: videoId, cues: importTimedText(text) }, false);
  const duration = playerDuration || (sameVideo?.personalEdit ? 0 : sameVideo?.durationSeconds || 0);
  if (duration && cues.at(-1)!.end > duration + 2) {
    throw new Error('Phụ đề dài hơn video. Hãy chọn tệp đúng với phiên bản đang phát.');
  }
  return {
    videoId, title: sameVideo?.title || 'YouTube (' + videoId + ')',
    channelTitle: sameVideo?.channelTitle || 'YouTube',
    thumbnailUrl: 'https://i.ytimg.com/vi/' + videoId + '/hqdefault.jpg',
    durationSeconds: duration,
    captionSource: 'custom', personalEdit: true, lines: buildSubtitleLinesFromRaw(cues),
  };
}
