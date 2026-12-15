'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  autoSyllables, MAX_PASSAGE, parsePassage, passageError, splitPassage,
  type ListeningPassage, type PassageLine,
} from '../../lib/listeningPassages';
import Icon from '../ui/Icon';
import SpeakingPractice from './SpeakingPractice';
import styles from './ListeningPassages.module.css';

const endpoint = '/api/listening/passages';

async function request<T>(options: RequestInit = {}): Promise<T> {
  const response = await fetch(endpoint, { cache: 'no-store', ...options });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Không thực hiện được yêu cầu.');
  return result;
}

function message(error: unknown) {
  return error instanceof Error && !(error instanceof TypeError || error instanceof SyntaxError)
    ? error.message : 'Không kết nối được với kho đoạn văn. Vui lòng thử lại.';
}

function PassageEditor({ onSaved, onCancel }: {
  onSaved: (passage: ListeningPassage) => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState('');
  const [hskLevel, setLevel] = useState(1);
  const [text, setText] = useState('');
  const [edits, setEdits] = useState<Record<string, PassageLine>>({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const preview = useMemo(() => {
    const lines = splitPassage(text);
    const issue = passageError(lines);
    return { issue, lines: issue ? [] : lines.map(hanzi => ({ hanzi, syllables: autoSyllables(hanzi), meaning: '' })) };
  }, [text]);
  const sentences = preview.lines.map((line, i) => edits[i + ':' + line.hanzi] ?? line);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    const published = (event.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'publish';
    const parsed = parsePassage({ title, hskLevel, published, sentences });
    if (!parsed.data) return setError(parsed.error);
    setSaving(true);
    setError('');
    try {
      const result = await request<{ passage: ListeningPassage }>({
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(parsed.data),
      });
      onSaved(result.passage);
    } catch (err) {
      setError(message(err));
      setSaving(false);
    }
  }

  return (
    <form className={`lx-card ${styles.editor}`} onSubmit={save} aria-label="Thêm đoạn văn luyện nói">
      <h2 className="lx-card-title">Thêm đoạn văn luyện nói</h2>
      <div className={styles.meta}>
        <label>Tiêu đề
          <input required maxLength={100} value={title} placeholder="Ví dụ: Buổi sáng của tôi"
            onChange={e => setTitle(e.target.value)} disabled={saving} />
        </label>
        <label>Cấp độ
          <select value={hskLevel} onChange={e => setLevel(Number(e.target.value))} disabled={saving}>
            {[1, 2, 3, 4, 5, 6].map(level => <option value={level} key={level}>HSK {level}</option>)}
          </select>
        </label>
      </div>
      <label>Đoạn văn tiếng Trung
        <textarea rows={4} required lang="zh-CN" placeholder="我每天早上七点起床。吃完早饭，我去上学。"
          value={text} onChange={e => { setText(e.target.value); setError(''); }} disabled={saving} />
      </label>
      <div className={styles.help}>
        <span>Hệ thống tách câu theo dấu chấm, dấu hỏi, dấu chấm than hoặc xuống dòng.</span>
        <span>{text.length}/{MAX_PASSAGE} ký tự</span>
      </div>
      {text && preview.issue && <p className="lx-error-text" role="alert">{preview.issue}</p>}
      {sentences.length > 0 && <>
        <h3 className="lx-card-title">Xem trước · {sentences.length} câu</h3>
        <p className="lx-card-meta">Kiểm tra Pinyin tự động và bổ sung nghĩa tiếng Việt nếu cần.
          {/[\d０-９]/.test(text) && ' Các chữ số đã được chuyển thành chữ Hán. Hãy kiểm tra cách đọc trước khi đăng.'}
        </p>
        <ol className={styles.lines}>
          {sentences.map((line, i) => {
            const key = i + ':' + line.hanzi;
            function update(next: Partial<PassageLine>) {
              setEdits(prev => ({ ...prev, [key]: { ...line, ...next } }));
              setError('');
            }
            return (
              <li key={key}>
                <strong lang="zh-CN">{i + 1}. {line.hanzi}</strong>
                <div className={styles.fields}>
                  <label>Pinyin câu {i + 1}
                    <input value={line.syllables} disabled={saving} onChange={e => update({ syllables: e.target.value })} />
                  </label>
                  <label>Nghĩa câu {i + 1} (không bắt buộc)
                    <input value={line.meaning} maxLength={300} disabled={saving} onChange={e => update({ meaning: e.target.value })} />
                  </label>
                </div>
              </li>
            );
          })}
        </ol>
      </>}
      {error && <p className="lx-error-text" role="alert">{error}</p>}
      <div className={styles.actions}>
        <button className="lx-button lx-button-ghost" type="button" disabled={saving} onClick={onCancel}>Hủy</button>
        <button className="lx-button lx-button-soft" type="submit" value="draft" disabled={saving || !!preview.issue}>Lưu nháp</button>
        <button className="lx-button" type="submit" value="publish" disabled={saving || !!preview.issue}>
          {saving ? 'Đang lưu…' : 'Đăng cho học viên'}
        </button>
      </div>
    </form>
  );
}

export default function ListeningPassages() {
  const [passages, setPassages] = useState<ListeningPassage[]>([]);
  const [selected, setSelected] = useState<number>();
  const [admin, setAdmin] = useState(false);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [retry, setRetry] = useState(0);
  const [updating, setUpdating] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const passage = passages.find(item => item.id === selected) ?? passages[0];

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    request<{ passages: ListeningPassage[]; admin: boolean }>({ signal: controller.signal })
      .then(result => {
        if (controller.signal.aborted) return;
        setPassages(result.passages);
        setAdmin(result.admin);
      })
      .catch(err => { if (!controller.signal.aborted) setError(message(err)); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [retry]);

  async function togglePublished() {
    setUpdating(true);
    setError('');
    setNotice('');
    try {
      const saved = await request<{ id: number; published: boolean }>({
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: passage.id, published: !passage.published }),
      });
      setPassages(prev => prev.map(item => item.id === saved.id ? { ...item, published: saved.published } : item));
      setNotice(saved.published ? 'Đã đăng đoạn văn cho học viên.' : 'Đã chuyển đoạn văn về bản nháp.');
    } catch (err) {
      setError(message(err));
    } finally {
      setUpdating(false);
    }
  }

  if (loading) return <p className="lx-notice" role="status">Đang tải đoạn văn…</p>;
  if (admin && editing) {
    return <PassageEditor onCancel={() => setEditing(false)} onSaved={saved => {
      setPassages(prev => [saved, ...prev]);
      setSelected(saved.id);
      setEditing(false);
      setNotice(saved.published ? 'Đã đăng đoạn văn cho học viên.' : 'Đã lưu bản nháp. Chỉ quản trị viên xem được đoạn này.');
    }} />;
  }

  return (
    <div className={styles.library}>
      <section className={`lx-card ${styles.toolbar}`}>
        {passage ? (
          <label>Chọn đoạn văn
            <select value={passage.id} disabled={updating}
              onChange={e => { setSelected(Number(e.target.value)); setNotice(''); setError(''); }}>
              {passages.map(p => <option key={p.id} value={p.id}>
                {!p.published ? '[Nháp] ' : ''}{p.hskLevel ? 'HSK ' + p.hskLevel + ' · ' : ''}{p.title} ({p.sentences.length} câu)
              </option>)}
            </select>
          </label>
        ) : !error && <p>Chưa có đoạn văn luyện nói.</p>}
        {admin && <div className={styles.actions}>
          {passage && <button type="button" className="lx-button lx-button-ghost" onClick={togglePublished} disabled={updating}>
            {passage.published ? 'Ẩn với học viên' : 'Đăng cho học viên'}
          </button>}
          <button type="button" className="lx-button" disabled={updating}
            onClick={() => { setError(''); setNotice(''); setEditing(true); }}>
            <Icon name="pen" size={16} /> Thêm đoạn văn
          </button>
        </div>}
        {notice && <p role="status" className={styles.status}>{notice}</p>}
        {error && <p role="alert" className="lx-error-text">{error}{' '}
          {!passage && <button type="button" className="lx-button lx-button-soft" onClick={() => setRetry(n => n + 1)}>Thử lại</button>}
        </p>}
      </section>
      {passage && <SpeakingPractice key={passage.id} topic={passage.title} sentences={passage.sentences} tones={[]} passageMode />}
    </div>
  );
}
