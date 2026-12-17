import Link from 'next/link';
import { hsk4LessonNumbers, loadHsk4Lesson } from '../../data/hsk4Catalog';
import Hsk4Scene from './Hsk4Scene';
import Hsk4Progress from './Hsk4Progress';
import styles from './Hsk4Lesson.module.css';

export default async function Hsk4Course() {
  const lessons = await Promise.all(hsk4LessonNumbers.map(loadHsk4Lesson));
  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div>
          <span className={styles.kicker}>Khóa học · Trung cấp</span>
          <h1>Giáo trình HSK 4 <span lang="zh-CN">新HSK教程</span></h1>
          <p>2 tập · 20 bài học · 160 bản nghe</p>
          <Hsk4Progress />
        </div>
        <Link className="lx-button lx-button-ghost" href="/review?deck=hsk-4">Ôn từ vựng HSK 4</Link>
      </header>
      {['4A', '4B'].map((volume) => (
        <section key={volume}>
          <h2>Tập {volume}</h2>
          <div className={styles.groups}>
            {lessons.filter((item) => item.volume === volume).map((item) => (
              <Link key={item.lessonNumber} className={styles.lessonLink} prefetch={false}
                href={`/learn?level=4&lesson=${item.lessonNumber}`}>
                <Hsk4Scene lesson={item.lessonNumber} section={0} title="" className={styles.thumbnail} />
                <div>
                  <span className={styles.kicker}>Bài {String(item.lessonNumber).padStart(2, '0')} · Trang {item.pageRange}</span>
                  <strong lang="zh-CN">{item.titleZh}</strong>
                  <span>{item.titleVi}</span>
                  <Hsk4Progress lessonNumber={item.lessonNumber} />
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

