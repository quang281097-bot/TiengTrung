'use client';

import Image from 'next/image';
import type { PaperSummary } from '../../data/hsk14';
import PracticeHeader from './PracticeHeader';

export default function HskSpeakingPaper({ summary, onExit }: { summary: PaperSummary; onExit: () => void }) {
  const { level, code } = summary;
  const third = level === 3;
  const prompts = third ? ['请介绍一下你的一位家人。', '你喜欢做什么样的工作？为什么？']
    : ['如果给你七天假，你打算怎么安排？', '刚到一个新公司工作时，为了使自己更快适应环境，你会怎么做？'];

  return <div className="hsk-wrap h14-room">
    <PracticeHeader eyebrow={`HSK 3.0 · Cấp ${level}`} title="Luyện thi Nói" titleHanzi="口语"
      description="Phát audio, nghe hướng dẫn và trả lời thành tiếng trong khoảng nghỉ. Phần luyện nói không ghi âm và không tính vào điểm bài viết." />
    <div className="hsk-topbar">
      <button className="hsk-btn hsk-btn-secondary hsk-btn-sm" onClick={onExit}>← Kho đề thi</button>
      <audio controls preload="metadata" aria-label="Audio thi nói" src={`/audio/hsk${level}/${code}-speak.mp3`} />
    </div>
    <div className="hsk-q-card">
      <h2>{third ? 'Câu 1–8 · Nghe và nhắc lại' : 'Câu 1–2 · Nghe và kể lại'}</h2>
      <p>{third ? 'Nhắc lại từng câu vừa nghe trong 10 giây.' : 'Dùng lời của bạn để kể lại từng đoạn vừa nghe trong 40 giây.'}</p>
    </div>
    <div className="hsk-q-card">
      <h2>{third ? 'Câu 9–13' : 'Câu 3'} · Nói theo tranh</h2>
      <p>{third ? 'Mỗi tranh có 15 giây trả lời.' : 'Chuẩn bị 3 phút và nói trong 2 phút.'}</p>
      <div className={third ? 'hsk-options-grid' : ''}>
        {Array.from({ length: third ? 5 : 1 }, (_, i) => <figure key={i}>
          {third && <figcaption className="hsk-q-num">{9 + i}</figcaption>}
          <Image className={third ? 'h14-illustration' : 'h14-story'} alt={'Tranh câu ' + (third ? 9 + i : 3)}
            width={third ? 295 : 1296} height={third ? 180 : 831} unoptimized
            src={`/hsk/papers/${code}/oral-${i}.webp`} />
        </figure>)}
      </div>
    </div>
    <div className="hsk-q-card">
      <h2>{third ? 'Câu 14–15' : 'Câu 4–5'} · Trả lời câu hỏi</h2>
      <p>Mỗi câu có {third ? '3 phút chuẩn bị và 1 phút 30 giây trả lời.' : '3 phút 30 giây chuẩn bị và 2 phút trả lời.'}</p>
      {prompts.map((text, i) => <p className="h14-chinese" lang="zh-CN" key={i}>{(third ? 14 : 4) + i}．{text}</p>)}
    </div>
  </div>;
}
