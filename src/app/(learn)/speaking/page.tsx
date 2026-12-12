import PracticeHeader from '../../../components/practice/PracticeHeader';
import SpeakingPractice from '../../../components/practice/SpeakingPractice';
import { speakingSentences, speakingTopic, tones } from '../../../data/practiceData';

export const metadata = { title: 'Luyện nói' };

export default function SpeakingPage() {
  return (
    <>
      <PracticeHeader
        eyebrow="Luyện nói"
        title="Nói theo câu mẫu, nhận phản hồi ngay"
        description="Nghe câu mẫu, thu giọng của bạn rồi nghe lại để luyện từng âm tiết."
        aside={<span className="lx-date">{speakingSentences.length} câu · HSK 2</span>}
      />

      <SpeakingPractice topic={speakingTopic} sentences={speakingSentences} tones={tones} />
    </>
  );
}
