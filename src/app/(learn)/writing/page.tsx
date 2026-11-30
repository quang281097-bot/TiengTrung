import WritingWorksheet from '../../../components/practice/WritingWorksheet';
import { getWritingPageData } from '../../../lib/writingRepo';

export const metadata = {
  title: 'Luyện chữ · Tạo phiếu tập viết chữ Hán A4 | DoDo.',
  description:
    'Luyện chữ Hán theo từng nét bút đỏ (Ô Mễ, Ô Điền, Ô Vuông), tự động căn khít trang in A4 hoặc tập viết trực tiếp trên màn hình.',
};

export const dynamic = 'force-dynamic';

export default async function WritingPage() {
  const data = await getWritingPageData();

  return <WritingWorksheet data={data} />;
}
