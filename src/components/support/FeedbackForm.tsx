'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type FormEvent } from 'react';

import { feedbackCategories, supportMessageLimit } from '../../data/support';
import Icon from '../ui/Icon';
import styles from './Support.module.css';
import { useSupportSubmit } from './useSupportSubmit';
import { prepareScreenshot } from './screenshot';

export default function FeedbackForm({ page, guest, compact }: { page: string | null; guest: boolean; compact?: boolean }) {
  const { send, pending, error } = useSupportSubmit('/api/support/feedback', 'Chưa gửi được góp ý. Vui lòng thử lại.');
  const [sent, setSent] = useState(false);
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [preparing, setPreparing] = useState(false);
  const [imageError, setImageError] = useState('');
  const result = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (sent || error) result.current?.scrollIntoView({ block: 'nearest' });
  }, [sent, error]);

  async function attach(file: File) {
    setPreparing(true);
    setImageError('');
    try {
      setScreenshot(await prepareScreenshot(file));
    } catch (failure) {
      setImageError(failure instanceof DOMException ? 'Không đọc được ảnh. Hãy chọn ảnh khác.' : (failure as Error).message);
    } finally {
      setPreparing(false);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const message = String(data.get('message') ?? '').trim();
    if (!message) {
      const field = form.elements.namedItem('message') as HTMLTextAreaElement;
      field.setCustomValidity('Vui lòng nhập nội dung góp ý.');
      field.reportValidity();
      return;
    }
    setSent(false);
    const rating = data.get('rating');
    const saved = await send({ message, category: data.get('category'), rating: rating ? Number(rating) : null, page, guest, screenshot });
    if (saved) {
      form.reset();
      setScreenshot(null);
      setImageError('');
      setSent(true);
    }
  }

  return (
    <section className={`lx-card ${styles.panel}`} aria-labelledby="gop-y">
      <header className={compact ? 'lx-sr-only' : styles.panelHeader}>
        <span className={styles.panelIcon}><Icon name="pen" size={20} /></span>
        <div>
          <h2 id="gop-y">Gửi góp ý</h2>
          <p>Báo lỗi, góp ý bài học hoặc đề xuất tính năng cho DoDo.</p>
        </div>
      </header>
      <form onSubmit={submit} onChange={() => setSent(false)}>
        <fieldset className={styles.fields} disabled={pending || preparing}>
          <div className={styles.fieldRow}>
            <label>
              Nhóm góp ý
              <select name="category" required defaultValue="">
                <option value="" disabled>Chọn nhóm</option>
                {Object.entries(feedbackCategories).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </label>
            <label>
              {compact ? 'Đánh giá' : 'Đánh giá trải nghiệm'}
              <select name="rating" defaultValue="">
                <option value="">{compact ? 'Bỏ qua' : 'Có thể bỏ qua'}</option>
                {['Rất hài lòng', 'Hài lòng', 'Bình thường', 'Chưa hài lòng', 'Rất không hài lòng'].map((label, index) => (
                  <option key={label} value={5 - index}>{compact ? `${5 - index} sao` : `${5 - index}/5 · ${label}`}</option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Nội dung góp ý
            <textarea
              name="message" rows={compact ? 3 : 5} required maxLength={supportMessageLimit}
              placeholder="Bạn muốn DoDo cải thiện điều gì?"
              onChange={(event) => event.currentTarget.setCustomValidity('')}
            />
          </label>
          {screenshot ? (
            <div className={styles.actions}>
              <Image unoptimized src={screenshot} alt="Ảnh đính kèm" width={72} height={54} />
              <button type="button" className={styles.backLink} onClick={() => setScreenshot(null)}>Bỏ ảnh</button>
            </div>
          ) : (
            <label className={styles.attach}>
              <Icon name="external" size={15} /> {preparing ? 'Đang xử lý…' : 'Đính kèm ảnh màn hình'}
              <input type="file" accept="image/png,image/jpeg,image/webp" className="lx-sr-only"
                onChange={event => {
                  const file = event.currentTarget.files?.[0];
                  event.currentTarget.value = '';
                  if (file) void attach(file);
                }} />
            </label>
          )}
          {imageError && <p className={styles.error} role="alert">{imageError}</p>}
          {guest && <p className={styles.context}>Bạn đang góp ý ẩn danh. Hãy đăng nhập để chat và nhận trả lời.</p>}
          {page && <p className={styles.context}>Trang liên quan <code>{page}</code></p>}
          <button type="submit" className="lx-button">
            {pending ? 'Đang gửi…' : 'Gửi góp ý'} <Icon name="arrow-right" size={16} />
          </button>
        </fieldset>
        {error && <p ref={result} className={styles.error} role="alert">{error}</p>}
        {sent && <p ref={result} className={styles.success} role="status"><Icon name="check" size={17} /> Cảm ơn bạn đã góp ý cho DoDo!</p>}
      </form>
    </section>
  );
}
