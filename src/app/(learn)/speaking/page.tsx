import Link from 'next/link';
import PracticeHeader from '../../../components/practice/PracticeHeader';
import SpeakingPractice from '../../../components/practice/SpeakingPractice';
import { speakingSentences, speakingTopic, tones } from '../../../data/practiceData';
import { publicMetadata } from '../../../lib/seo';

export const metadata = publicMetadata('/speaking');

export default function SpeakingPage() {
  return (
    <>
      <PracticeHeader
        eyebrow="Luyện nói"
        title="Nói theo câu mẫu, nhận phản hồi ngay"
        description="Nghe câu mẫu, thu giọng của bạn rồi nghe lại để luyện từng âm tiết."
        aside={<Link className="lx-button lx-button-soft" href="/listening?mode=passages">Luyện nói theo đoạn văn</Link>}
      />

      <SpeakingPractice topic={speakingTopic} sentences={speakingSentences} tones={tones} />
    </>
  );
}
