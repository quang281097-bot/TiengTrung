import '../../../styles/hskExam.css';

import HskExamCenter from '../../../components/practice/HskExamCenter';
import PracticeHeader from '../../../components/practice/PracticeHeader';
import { publicMetadata } from '../../../lib/seo';

export const metadata = publicMetadata('/hsk');

export default function HskPage() {
  return (
    <div className="lx-stack">
      <PracticeHeader
        eyebrow="PHÒNG THI HSK 5 CHUẨN HANBAN"
        title="Thi thử & Luyện từng phần HSK 5"
        titleHanzi="新汉语水平考试"
        description="Bộ đề chuẩn Hanban kèm audio gốc, đếm ngược từng phần tự động chuyển khi hết giờ, đánh dấu câu lưu ý, highlight từ để tra lại sau khi nộp bài và chấm điểm chi tiết."
      />
      <HskExamCenter />
    </div>
  );
}
