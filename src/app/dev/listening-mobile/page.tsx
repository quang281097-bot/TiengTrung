import { notFound } from 'next/navigation';
import styles from './preview.module.css';

export const metadata = { title: 'Xem thử luyện nghe trên điện thoại' };

export default function ListeningPreview() {
  if (process.env.NODE_ENV !== 'development') notFound();

  // Keep the native display DPR. Chrome 159 Device Mode mispaints cross-site
  // frames at a different emulated DPR (Chromium issue 590532657).
  return (
    <main className={styles.preview}>
      <header>
        <strong>Luyện nghe</strong>
        <span className={styles.portrait}>412 × 924</span>
        <span className={styles.landscape}>924 × 412</span>
        <label>
          <input type="checkbox" /> Xoay ngang
        </label>
      </header>
      <div className={styles.viewport}>
        <iframe
          title="Luyện nghe trên màn hình điện thoại"
          src="/listening?v=qrfaldToEag"
          allow="autoplay; fullscreen; picture-in-picture"
        />
      </div>
    </main>
  );
}
