import type { Hsk1VocabEntry } from '../../data/hsk1Lesson1Data';
import type { Hsk2Turn } from '../../data/hsk2Types';
import type { ChineseSpeech } from '../../lib/useChineseSpeech';
import { PassageParagraph, PassageText } from './LessonPassage';
import SpeakButton from './SpeakButton';

export default function LessonNarrative({
  level, number, turns, words, speech, speechRate, slideKey, activeTurnIndex,
  showPinyin, showMeaning, stopOfficialAudio, voiceFor,
}: {
  level: 2 | 3;
  number: number;
  turns: Hsk2Turn[];
  words: Hsk1VocabEntry[];
  speech: ChineseSpeech;
  speechRate: number;
  slideKey: string;
  activeTurnIndex: number;
  showPinyin: boolean;
  showMeaning: boolean;
  stopOfficialAudio: () => void;
  voiceFor: (speakerId: string) => number;
}) {
  return <div className="tb-prose-content">
    <section aria-label={`Nội dung Bài khóa ${number}`}>
      {turns.map((turn, index) => (
        <PassageParagraph
          key={turn.id}
          hanzi={<PassageText text={turn.hanzi} words={words} level={level}
            markers={turn.highlightChar ? [turn.highlightChar] : undefined} />}
          pinyin={showPinyin ? turn.pinyin : undefined}
          meaning={showMeaning ? turn.meaningVi : undefined}
          playing={activeTurnIndex === index}
          listen={<span onClickCapture={stopOfficialAudio}>
            <SpeakButton speech={speech} text={turn.hanzi} pinyin={turn.pinyin} rate={speechRate}
              voice={voiceFor(turn.speakerId)} speakKey={`${slideKey}:${index}`} label={`Nghe đoạn ${index + 1}`} small />
          </span>}
          note={turn.highlightChar && <p className="tb-prose-note">
            {turn.highlightNoteVi ?? `Điểm ngữ pháp trọng tâm · ${turn.highlightChar}`}
          </p>}
        />
      ))}
    </section>
    {showMeaning && turns.some(turn => turn.meaningEn) && <details className="tb-prose-english">
      <summary>Bản dịch tiếng Anh</summary>
      {turns.map(turn => <p lang="en" key={turn.id}>{turn.meaningEn}</p>)}
    </details>}
  </div>;
}
