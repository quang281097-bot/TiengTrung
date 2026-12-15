import PracticeHeader from '../../../components/practice/PracticeHeader';
import YoutubeListeningStudio from '../../../components/practice/YoutubeListeningStudio';
import { listeningTips, listeningTracks } from '../../../data/practiceData';
import { publicMetadata } from '../../../lib/seo';
import '../../../styles/listening.css';

export const metadata = publicMetadata('/listening');

export default function ListeningPage({
  searchParams,
}: {
  searchParams?: { v?: string; url?: string; mode?: string };
}) {
  const initialVideo = searchParams?.v || searchParams?.url || undefined;

  return (
    <>
      <PracticeHeader
        eyebrow="Luyện nghe tương tác"
        title="Nghe tiếng Trung và luyện nói theo mẫu"
        description="Dán liên kết YouTube để luyện nghe với phụ đề, làm trắc nghiệm HSK hoặc chọn đoạn văn ngắn để nghe và thu âm giọng đọc."
      />

      <YoutubeListeningStudio
        initialVideoParam={initialVideo}
        openPassages={!initialVideo && searchParams?.mode === 'passages'}
        classicTracks={listeningTracks}
        classicTips={listeningTips}
      />
    </>
  );
}
