import WritingWorksheet from '../../../components/practice/WritingWorksheet';
import { getWritingPageData } from '../../../lib/writingRepo';
import { publicMetadata } from '../../../lib/seo';

export const metadata = publicMetadata('/writing');

export const dynamic = 'force-dynamic';

export default async function WritingPage() {
  const data = await getWritingPageData();

  return <WritingWorksheet data={data} />;
}
