import ReviewNotebookHub from '../../../components/practice/ReviewNotebookHub';
import { getSessionUser } from '../../../lib/auth';
import { getReviewPageData } from '../../../lib/reviewRepo';

export const metadata = {
  title: 'Sổ tay & Ôn tập từ vựng HSK 1 - HSK 7-9 | DoDo.',
  description:
    'Sổ tay từ vựng với 4 chế độ: Ôn tập trắc nghiệm, Luyện phát âm, Luyện viết chữ Hán theo nét và Flashcard.',
};

export const dynamic = 'force-dynamic';

export default async function ReviewPage({
  searchParams,
}: {
  searchParams?: { deck?: string; mode?: string };
}) {
  const user = await getSessionUser();
  const data = await getReviewPageData(user?.id);
  const validModes = new Set(['list', 'quiz', 'pronunciation', 'writing', 'flashcard']);
  const initialMode = validModes.has(searchParams?.mode ?? '')
    ? (searchParams!.mode as 'list' | 'quiz' | 'pronunciation' | 'writing' | 'flashcard')
    : undefined;

  return (
    <ReviewNotebookHub
      initialData={data}
      initialDeckSlug={searchParams?.deck}
      initialMode={initialMode}
    />
  );
}
