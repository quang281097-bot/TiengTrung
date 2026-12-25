'use client';

import { useEffect, useState } from 'react';
import { extractYoutubeVideoId, tokenizeChineseSentence } from '../../lib/youtubeListening';
import { importTimedText, validateTranscript, type Cue, type DraftSummary } from '../../lib/listeningLibrary';
import styles from './SubtitleManager.module.css';

const endpoint = '/api/admin/listening';
const pageSize = 12;

async function api(body?: object, id?: string) {
  const response = await fetch(endpoint + (id ? '?videoId=' + id : ''), body ? {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  } : { cache: 'no-store' });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Không kết nối được. Thử lại sau.');
  return data;
}

export default function SubtitleManager() {
  const [items, setItems] = useState<DraftSummary[]>([]);
  const [videoId, setId] = useState('');
  const [revision, setRevision] = useState(0);
  const [published, setPublished] = useState(false);
  const [title, setTitle] = useState('');
  const [cues, setCues] = useState<Cue[]>([]);
  const [url, setUrl] = useState('');
  const [page, setPage] = useState(0);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const missing = cues.filter(row => !row.meaningVi.trim()).length;
  const from = page * pageSize;

  async function reload() {
    try { setItems((await api()).items); }
    catch { setError('Không tải được danh sách. Hãy kiểm tra kết nối và quyền quản trị.'); }
  }
  useEffect(() => { void reload(); }, []);
  useEffect(() => {
    if (!dirty) return;
    const guard = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ''; };
    window.addEventListener('beforeunload', guard);
    return () => window.removeEventListener('beforeunload', guard);
  }, [dirty]);

  async function run(label: string, task: () => Promise<void>) {
    setError('');
    setMessage('');
    setBusy(label);
    try { await task(); }
    catch (e) { setError(e instanceof Error ? e.message : 'Thao tác không thành công.'); }
    finally { setBusy(''); }
  }

  function open(value: string) {
    const id = extractYoutubeVideoId(value);
    if (!id) return setError('Hãy dán liên kết YouTube hoặc mã video 11 ký tự.');
    if (dirty && !window.confirm('Bỏ các thay đổi chưa lưu để mở bài?')) return;
    void run('Đang mở bài…', async () => {
      const { item } = await api(undefined, id);
      setId(id);
      setUrl('https://youtu.be/' + id);
      setRevision(item?.revision ?? 0);
      setPublished(Boolean(item?.published));
      setTitle(item?.draft.title ?? '');
      setCues(item?.draft.cues ?? []);
      setPage(0);
      setDirty(false);
    });
  }

  function change(rows: Cue[]) {
    setCues(rows);
    setDirty(true);
    setMessage('');
    setError('');
  }

  function update(index: number, patch: Partial<Cue>) {
    change(cues.map((row, i) => i === index ? { ...row, ...patch } : row));
  }

  function importFile(file: File) {
    if (cues.length && !window.confirm('Thay các câu đang sửa bằng nội dung tệp? Bản đã đăng vẫn được giữ nguyên.')) return;
    void run('Đang đọc tệp…', async () => {
      if (file.size > 1500000) throw new Error('Chọn tệp SRT hoặc VTT tối đa 1,5 MB.');
      const rows = importTimedText(await file.text());
      change(rows);
      if (!title) setTitle(file.name.replace(/\.(vtt|srt)$/i, '').slice(0, 160));
      setPage(0);
    });
  }

  function translate() {
    if (!window.confirm('Gửi các câu chữ Hán còn thiếu nghĩa đến Google Dịch nếu chưa có bản dịch trong kho DoDo?')) return;
    void run('Đang dịch…', async () => {
      const rows = cues.slice();
      const indices = rows.flatMap((row, i) => row.meaningVi.trim() ? [] : [i]);
      for (let i = 0; i < indices.length; i += 50) {
        setBusy('Đang dịch ' + Math.min(indices.length, i + 50) + '/' + indices.length + ' câu…');
        const batch = indices.slice(i, i + 50);
        const { meanings } = await api({ action: 'translate', lines: batch.map(j => rows[j].hanzi) });
        batch.forEach((j, k) => { if (meanings[k]) rows[j] = { ...rows[j], meaningVi: meanings[k] }; });
        change(rows.slice());
      }
      setMessage('Đã dịch ' + (indices.length - rows.filter(row => !row.meaningVi.trim()).length)
        + '/' + indices.length + ' câu. Kiểm tra nghĩa trước khi đăng.');
    });
  }

  function save(action: 'save' | 'publish' | 'hide') {
    void run('Đang lưu…', async () => {
      const draft = action === 'hide' ? undefined : validateTranscript({ title, cues }, action === 'publish');
      if (action === 'publish' && !window.confirm('Bạn đã kiểm tra nội dung và có quyền chia sẻ phụ đề này với mọi học viên?')) return;
      if (action === 'hide' && !window.confirm('Ẩn bài khỏi kho của học viên và giữ bản nháp?')) return;
      const result = await api({ action, videoId, draft, revision });
      setRevision(result.revision);
      if (action !== 'hide') setDirty(false);
      if (action !== 'save') setPublished(action === 'publish');
      setMessage(action === 'hide' ? 'Đã ẩn bài.' : action === 'publish' ? 'Đã đăng bài cho học viên.' : 'Đã lưu bản nháp.');
      await reload();
    });
  }

  return <section className={styles.shell}>
    <header><h1>Phụ đề luyện nghe</h1>
      <p>Nhập phụ đề, kiểm tra từng câu rồi đăng cho học viên.</p>
    </header>
    <fieldset disabled={!!busy} className={styles.panel}>
      <form className={styles.row} onSubmit={e => { e.preventDefault(); open(url); }}>
        <input className={styles.flex} aria-label="Liên kết YouTube" value={url} onChange={e => setUrl(e.target.value)}
          placeholder="Dán liên kết YouTube hoặc mã video" required />
        <button className={styles.primary}>Mở hoặc tạo bài</button>
      </form>
      <details><summary>Tạo SRT từ tệp âm thanh hoặc video bằng Whisper</summary>
        <p>Trên máy đã cài DoDo, mở <code>scripts/Tao-phu-de.cmd</code> rồi chọn MP3, MP4, M4A hoặc WAV khớp với video.
        Whisper nhận diện tiếng Trung trên máy. Chọn tệp SRT trong thư mục vừa mở để nhập vào bài.</p>
      </details>
      {items.length > 0 && <select aria-label="Bài đã lưu" value="" onChange={e => open(e.target.value)}>
        <option value="" disabled>Mở bài đã lưu ({items.length})</option>
        {items.map(item => <option key={item.videoId} value={item.videoId}>
          {item.published ? item.changed ? 'Đã đăng · có sửa đổi' : 'Đã đăng' : 'Nháp'} · {item.title} · {item.count} câu
        </option>)}
      </select>}
    </fieldset>

    {videoId && <fieldset disabled={!!busy} className={styles.panel}>
      <div className={styles.row}>
        <a target="_blank" rel="noreferrer" href={'https://youtu.be/' + videoId}>YouTube · {videoId} ↗</a>
        {published && <a target="_blank" rel="noreferrer" href={'/listening?v=' + videoId}>Mở bài đã đăng ↗</a>}
        <span>{dirty ? 'Chưa lưu thay đổi' : revision ? 'Bản ' + revision : 'Bài mới'}</span>
      </div>
      <label>Tiêu đề
        <input value={title} maxLength={160} onChange={e => { setTitle(e.target.value); setDirty(true); setMessage(''); }} />
      </label>
      <label>Nhập phụ đề SRT hoặc VTT · UTF-8
        <input type="file" accept=".srt,.vtt" onChange={e => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file) importFile(file);
        }} />
      </label>
      {cues.length > 0 && <>
        <div className={styles.row}>
          <strong>{cues.length} câu · {missing} thiếu nghĩa</strong>
          {!!missing && <><button type="button" onClick={translate}>Dịch câu còn thiếu</button>
            <button type="button" onClick={() => setPage(Math.floor(cues.findIndex(row => !row.meaningVi.trim()) / pageSize))}>Tìm câu thiếu</button></>}
        </div>
        <div className={styles.row}>
          <button type="button" onClick={() => save('save')}>Lưu nháp</button>
          <button type="button" className={styles.primary} onClick={() => save('publish')}>Duyệt và đăng</button>
          {published && <button type="button" onClick={() => save('hide')}>Ẩn bài</button>}
        </div>
      </>}
    </fieldset>}
    {(busy || message || error) && <p role={error ? 'alert' : 'status'} className={error ? styles.error : styles.notice}>{busy || error || message}</p>}
    {cues.length > 0 && <fieldset className={styles.panel} disabled={!!busy}>
      <div className={styles.row}>
        <button type="button" disabled={!page} onClick={() => setPage(page - 1)}>← Trước</button>
        <span>Trang {page + 1} / {Math.ceil(cues.length / pageSize)}</span>
        <button type="button" disabled={from + pageSize >= cues.length} onClick={() => setPage(page + 1)}>Tiếp →</button>
      </div>
      {cues.slice(from, from + pageSize).map((cue, offset) => {
        const i = from + offset;
        return <div key={i} className={styles.cue}>
          <a href={'https://youtu.be/' + videoId + '?t=' + Math.floor(cue.start)} target="_blank" rel="noreferrer">▶ {i + 1}</a>
          {(['start', 'end'] as const).map(key => <label key={key}>{key === 'start' ? 'Từ (giây)' : 'Đến (giây)'}
            <input type="number" step=".01" min="0" max="7200" value={Number.isFinite(cue[key]) ? cue[key] : ''}
              onChange={e => update(i, { [key]: e.target.valueAsNumber })} />
          </label>)}
          <label>Chữ Hán<input lang="zh-CN" value={cue.hanzi} maxLength={200}
            onChange={e => update(i, { hanzi: e.target.value })} />
            <small>{tokenizeChineseSentence(cue.hanzi).sentencePinyin}</small>
          </label>
          <label>Nghĩa tiếng Việt<input value={cue.meaningVi} maxLength={400}
            onChange={e => update(i, { meaningVi: e.target.value })} /></label>
          <button type="button" aria-label={'Xóa câu ' + (i + 1)} onClick={() => {
            if (!window.confirm('Xóa câu ' + (i + 1) + ' khỏi bản đang sửa?')) return;
            change(cues.filter((_, j) => j !== i));
            if (from === cues.length - 1 && page) setPage(page - 1);
          }}>×</button>
        </div>;
      })}
    </fieldset>}
  </section>;
}
