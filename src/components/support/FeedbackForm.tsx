'use client';

import { useState, type FormEvent } from 'react';

import { feedbackCategories, supportMessageLimit } from '../../data/support';
import Icon from '../ui/Icon';
import styles from './Support.module.css';
import { useSupportSubmit } from './useSupportSubmit';

export default function FeedbackForm({ page }: { page: string | null }) {
  const { send, pending, error } = useSupportSubmit('/api/support/feedback', 'Chưa gửi được góp ý. Vui lòng thử lại.');
  const [sent, setSent] = useState(false);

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
    const saved = await send({ message, category: data.get('category'), rating: rating ? Number(rating) : null, page });
    if (saved) {
      form.reset();
      setSent(true);
    }
  }

  return (
    <section className={`lx-card ${styles.panel}`} aria-labelledby="gop-y">
      <header className={styles.panelHeader}>
        <span className={styles.panelIcon}><Icon name="pen" size={20} /></span>
        <div>
          <h2 id="gop-y">Gửi góp ý</h2>
          <p>Báo lỗi, góp ý bài học hoặc đề xuất tính năng cho DoDo.</p>
        </div>
      </header>
      <form onSubmit={submit} onChange={() => setSent(false)}>
        <fieldset className={styles.fields} disabled={pending}>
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
              Đánh giá trải nghiệm
              <select name="rating" defaultValue="">
                <option value="">Có thể bỏ qua</option>
                <option value="5">5/5 · Rất hài lòng</option>
                <option value="4">4/5 · Hài lòng</option>
                <option value="3">3/5 · Bình thường</option>
                <option value="2">2/5 · Chưa hài lòng</option>
                <option value="1">1/5 · Rất không hài lòng</option>
              </select>
            </label>
          </div>
          <label>
            Nội dung góp ý
            <textarea
              name="message" rows={5} required maxLength={supportMessageLimit}
              placeholder="Bạn muốn DoDo cải thiện điều gì?"
              onChange={(event) => event.currentTarget.setCustomValidity('')}
            />
          </label>
          {page && <p className={styles.context}>Trang liên quan <code>{page}</code></p>}
          <button type="submit" className="lx-button">
            {pending ? 'Đang gửi…' : 'Gửi góp ý'} <Icon name="arrow-right" size={16} />
          </button>
        </fieldset>
        {error && <p className={styles.error} role="alert">{error}</p>}
        {sent && <p className={styles.success} role="status"><Icon name="check" size={17} /> Cảm ơn bạn đã góp ý cho DoDo!</p>}
      </form>
    </section>
  );
}
