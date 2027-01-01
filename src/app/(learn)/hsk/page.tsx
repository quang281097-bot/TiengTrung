import '../../../styles/hskExam.css';
import '../../../styles/seo-hub.css';

import Link from 'next/link';
import HskExamCenter from '../../../components/practice/HskExamCenter';
import { HSK5_EXAM_SUMMARIES } from '../../../data/hsk5ExamsData';
import { ALL_PAPERS, HSK14_BY_LEVEL, HSK30_SUMMARIES, sectionNames } from '../../../data/hsk14';
import {
  breadcrumbJsonLd,
  faqJsonLd,
  publicMetadata,
  serializeJsonLd,
  SITE_NAME,
  SITE_URL,
  webAppJsonLd,
  type FaqItem,
} from '../../../lib/seo';

export const metadata = publicMetadata('/hsk');

const EXAMS = [...ALL_PAPERS, ...HSK5_EXAM_SUMMARIES];
const HSK_FAQS: FaqItem[] = [
  {
    question: 'Làm thế nào để chọn đề HSK 2.0 hoặc HSK 3.0?',
    answer: 'Chọn phiên bản rồi chọn cấp độ. Kho HSK 2.0 có 10 đề mỗi cấp từ 1 đến 4 và 35 đề cấp 5. Kho HSK 3.0 có một đề mỗi cấp từ 1 đến 4. Riêng cấp 3 và 4 có thêm bài luyện nói với audio riêng.',
  },
  {
    question: 'Điểm thi thử HSK 1–4 được tính thế nào?',
    answer: 'Mỗi phần được quy đổi về 100 điểm dựa trên tỉ lệ câu đúng. Bạn tự đối chiếu bài viết mở sau khi nộp. Phần luyện nói tách riêng. Điểm luyện tập dùng để theo dõi tiến bộ và có thể khác điểm thi chính thức.',
  },
  {
    question: 'Phòng thi thử HSK 5 trên DoDo Tiếng Trung hiện có bao nhiêu đề?',
    answer: `Hiện có trọn bộ ${HSK5_EXAM_SUMMARIES.length} đề thi thử HSK 5 miễn phí, bao gồm 12 đề chuẩn H51001–H51333, 10 đề mô phỏng M01–M10, 8 đề Tinh Giảng Tinh Luyện JJ01–JJ08 và 5 đề năm 2018. Toàn bộ đề đều có file nghe MP3 phòng thu và bảng chấm điểm tự động.`,
  },
  {
    question: 'Cấu trúc đề thi HSK 5 chuẩn gồm những phần nào và bao nhiêu điểm thì đạt?',
    answer:
      'Một đề thi HSK 5 chuẩn gồm 100 câu trong 115 phút: Phần Nghe hiểu 45 câu (30 phút · 100 điểm), Phần Đọc hiểu 45 câu (45 phút · 100 điểm) và Phần Viết 10 câu (40 phút · 100 điểm). Tổng điểm tối đa là 300 điểm, đạt từ 180 điểm trở lên.',
  },
  {
    question: 'Tôi có thể luyện riêng từng kỹ năng Nghe, Đọc hoặc Viết không?',
    answer:
      'Có. Ngoài chế độ Thi đủ đề có đồng hồ đếm ngược từng phần, bạn có thể chọn chế độ luyện riêng Nghe, Đọc hoặc Viết và bật/tắt giới hạn thời gian tùy mục tiêu ôn tập.',
  },
  {
    question: 'Làm xong đề thi có xem lại lời thoại Nghe, đáp án và tra từ mới được không?',
    answer:
      'Bạn có thể bôi đen chữ Hán để lưu từ và tra lại sau khi nộp bài. Các đề có đánh dấu ở cột Lời thoại sẽ hiển thị nội dung nghe lúc xem lại. Cả bốn đề HSK 3.0 đều có lời giải phần Đọc bằng tiếng Việt.',
  },
];

const breadcrumbs = breadcrumbJsonLd([
  { name: SITE_NAME, path: '/' },
  { name: 'Thi thử HSK 1–5 online', path: '/hsk' },
]);

const examAppSchema = webAppJsonLd({
  name: `Phòng thi thử ${EXAMS.length} đề HSK 1–5 online miễn phí — ${SITE_NAME}`,
  description:
    'Luyện thi HSK 2.0 và 3.0 theo cấp độ, làm bài từng kỹ năng, nghe MP3, chấm điểm và xem lại câu sai.',
  path: '/hsk',
});

const examListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: `Danh sách ${EXAMS.length} đề thi thử HSK 1–5 online miễn phí`,
  numberOfItems: EXAMS.length,
  itemListElement: EXAMS.map((exam, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: exam.title,
    url: `${SITE_URL}/hsk?exam=${exam.id}`,
  })),
};

const faqSchema = faqJsonLd(HSK_FAQS);

export default function HskPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(examAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(examListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />

      <HskExamCenter />

      <section className="seo-section" aria-labelledby="hsk-structure">
        <div className="seo-card">
          <div className="seo-card-head"><h2 id="hsk-structure">Cấu trúc đề thi HSK 1–4</h2></div>
          <p className="seo-card-lead">Chọn đúng phiên bản trước khi luyện. Đồng hồ phần Nghe bắt đầu khi phát audio và được làm tròn lên theo độ dài bản thu.</p>
          <div className="seo-table-wrap">
            <table className="seo-table">
              <thead><tr><th>Cấp độ</th><th>HSK 2.0 · 10 đề mỗi cấp</th><th>HSK 3.0 · 1 đề mỗi cấp</th><th>Luyện nói 3.0</th></tr></thead>
              <tbody>{HSK30_SUMMARIES.map((paper, i) => (
                <tr key={paper.id}>
                  <th scope="row">HSK {paper.level}</th>
                  {[HSK14_BY_LEVEL[i][0], paper].map(p => (
                    <td key={p.id}>{p.sections.map(s => sectionNames[s.key] + ' ' + s.count + ' câu').join(' · ')}</td>
                  ))}
                  <td>{['—', '—', '15 câu', '5 câu'][i]}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </div>
        <div className="seo-card">
          <div className="seo-card-head">
            <h2 id="hsk5-structure-title">Cấu trúc đề thi HSK 5 chuẩn &amp; Cách tính điểm</h2>
          </div>
          <p className="seo-card-lead">
            Mỗi đề thi thử HSK 5 trên {SITE_NAME} mô phỏng sát kỳ thi thật với 100 câu hỏi trong 115 phút, thang điểm
            tối đa 300 điểm (mốc đạt từ 180/300 điểm) và hỗ trợ theo dõi lịch sử điểm cao nhất cho từng mã đề.
          </p>
          <div className="seo-table-wrap">
            <table className="seo-table">
              <thead>
                <tr>
                  <th>Kỹ năng</th>
                  <th>Số câu hỏi</th>
                  <th>Thời gian</th>
                  <th>Thang điểm</th>
                  <th>Nội dung chính</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Phần 1 · Nghe hiểu (听力)</strong></td>
                  <td>45 câu (Câu 1–45)</td>
                  <td>~30 phút</td>
                  <td>100 điểm</td>
                  <td>Hội thoại ngắn 2 lượt, hội thoại dài và đoạn văn nghe hiểu có audio MP3 phòng thu.</td>
                </tr>
                <tr>
                  <td><strong>Phần 2 · Đọc hiểu (阅读)</strong></td>
                  <td>45 câu (Câu 46–90)</td>
                  <td>45 phút</td>
                  <td>100 điểm</td>
                  <td>Điền từ vào đoạn văn (15 câu), chọn câu đồng nghĩa (10 câu) và đọc hiểu đoạn dài (20 câu).</td>
                </tr>
                <tr>
                  <td><strong>Phần 3 · Viết (书写)</strong></td>
                  <td>10 câu (Câu 91–100)</td>
                  <td>40 phút</td>
                  <td>100 điểm</td>
                  <td>Sắp xếp từ thành câu hoàn chỉnh (8 câu), viết đoạn 80 chữ theo 5 từ khóa và theo tranh.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="seo-card">
          <div className="seo-card-head">
            <h2>Danh mục đầy đủ {HSK5_EXAM_SUMMARIES.length} đề thi thử HSK 5 online miễn phí</h2>
          </div>
          <p className="seo-card-lead">
            Chọn bất kỳ đề nào ở giao diện phòng thi phía trên để bắt đầu làm bài ngay trên máy tính hoặc điện thoại:
          </p>
          <ul className="seo-exam-index">
            {HSK5_EXAM_SUMMARIES.map((exam) => (
              <li key={exam.id}>
                <strong>{exam.shortTitle} · {exam.code}</strong>
                <span>{exam.title}</span>
                {exam.q99TopicHintVi && <span>{exam.q99TopicHintVi}</span>}
              </li>
            ))}
          </ul>
        </div>

        <div className="seo-card">
          <h2>Câu hỏi thường gặp khi luyện thi thử HSK</h2>
          <div className="seo-faq-list">
            {HSK_FAQS.map((faq) => (
              <details key={faq.question} className="seo-faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>

          <nav className="seo-link-pills" aria-label="Tài nguyên ôn thi HSK liên quan">
            <Link href="/review?deck=hsk-5" className="seo-link-pill">Flashcard từ vựng HSK 5</Link>
            <Link href="/giao-trinh-hsk-4" className="seo-link-pill">Ôn nền tảng Giáo trình HSK 4</Link>
            <Link href="/vocabulary" className="seo-link-pill">Từ điển Trung – Việt 100.000+ từ</Link>
            <Link href="/practice" className="seo-link-pill">Luyện đọc hiểu HSK</Link>
            <Link href="/listening" className="seo-link-pill">Luyện nghe qua video</Link>
          </nav>
        </div>
      </section>
    </>
  );
}
