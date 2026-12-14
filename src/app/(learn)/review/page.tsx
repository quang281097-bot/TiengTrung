import ReviewNotebookHub from '../../../components/practice/ReviewNotebookHub';
import { getSessionUser } from '../../../lib/auth';
import { getReviewPageData } from '../../../lib/reviewRepo';
import { publicMetadata } from '../../../lib/seo';

export const metadata = publicMetadata('/review');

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
