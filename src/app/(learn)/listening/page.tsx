import PracticeHeader from '../../../components/practice/PracticeHeader';
import YoutubeListeningStudio from '../../../components/practice/YoutubeListeningStudio';
import { listeningTips, listeningTracks } from '../../../data/practiceData';
import { publicMetadata } from '../../../lib/seo';
import '../../../styles/listening.css';

export const metadata = publicMetadata('/listening');

export default function ListeningPage({
  searchParams,
}: {
  searchParams?: { v?: string; url?: string };
}) {
  const initialVideo = searchParams?.v || searchParams?.url || undefined;

  return (
    <>
      <PracticeHeader
        eyebrow="Luyện nghe tương tác · YouTube & HSK"
        title="Dán link YouTube, luyện nghe từng câu"
        description="Tự động tách phụ đề Chữ Hán, Pinyin và nghĩa tiếng Việt bên dưới video. Click trực tiếp vào từ vựng bất kỳ để tra nghĩa, nghe từng câu và tùy chỉnh tốc độ chậm – vừa – nhanh."
        aside={<span className="lx-date">0.5x – 1.5x · Tra từ trực tiếp</span>}
      />

      <YoutubeListeningStudio
        initialVideoParam={initialVideo}
        classicTracks={listeningTracks}
        classicTips={listeningTips}
      />
    </>
  );
}
