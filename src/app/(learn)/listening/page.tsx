import PracticeHeader from '../../../components/practice/PracticeHeader';
import YoutubeListeningStudio from '../../../components/practice/YoutubeListeningStudio';
import { listeningTips, listeningTracks } from '../../../data/practiceData';
import { publicMetadata } from '../../../lib/seo';
import { getSessionUser } from '../../../lib/auth';
import { publishedVideos } from '../../../lib/listeningLibraryDb';
import '../../../styles/listening.css';

export const metadata = publicMetadata('/listening');

export default async function ListeningPage({
  searchParams,
}: {
  searchParams?: { v?: string; url?: string; mode?: string };
}) {
  const initialVideo = searchParams?.v || searchParams?.url || undefined;
  const [user, library] = await Promise.all([getSessionUser(), publishedVideos().catch(() => [])]);
  const cacheScope = user?.id ?? 'guest';
  const canRecognize = process.env.NODE_ENV === 'development'
    || Boolean(user && process.env.LISTENING_WORKER_URL && process.env.LISTENING_WORKER_TOKEN);

  return (
    <>
      <PracticeHeader
        eyebrow="Luyện nghe tương tác"
        title="Nghe tiếng Trung và luyện nói theo mẫu"
        description="Dán liên kết YouTube để luyện nghe với phụ đề, làm trắc nghiệm HSK hoặc chọn đoạn văn ngắn để nghe và thu âm giọng đọc."
      />

      <YoutubeListeningStudio
        key={cacheScope}
        library={library}
        canRecognize={canRecognize}
        cacheScope={cacheScope}
        initialVideoParam={initialVideo}
        openPassages={!initialVideo && searchParams?.mode === 'passages'}
        classicTracks={listeningTracks}
        classicTips={listeningTips}
      />
    </>
  );
}
