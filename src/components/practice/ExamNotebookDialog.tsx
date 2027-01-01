'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';

type Deck = { id: string; title: string };
type Entry = {
  id: number | string;
  hanzi: string;
  traditional?: string;
  automatic?: boolean;
  pinyin: string;
  meanings: { meaningVi: string }[];
};

export default function ExamNotebookDialog({ word, session, onClose, level = 5 }: {
  word: string; session?: string; onClose: () => void; level?: number;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [decks, setDecks] = useState<Deck[]>();
  const [deckId, setDeckId] = useState('');
  const [title, setTitle] = useState(`Từ thi HSK ${level}`);
  const [wordId, setWordId] = useState<number>();
  const [reading, setReading] = useState('');
  const [meaning, setMeaning] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState<Deck>();
  const [error, setError] = useState('');

  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);

  useEffect(() => {
    if (!session) return;
    const controller = new AbortController();
    const { signal } = controller;
    async function load(sessionId: string) {
      const res = await fetch('/api/review/progress', {
        headers: { 'X-Session-Id': sessionId }, cache: 'no-store', signal,
      });
      const data: { decks: Deck[]; error?: string } = await res.json();
      if (!res.ok) throw new Error(data.error);
      const lookup = await fetch('/api/vocabulary?q=' + encodeURIComponent(word), { signal });
      if (!lookup.ok) throw new Error('Chưa tra được từ. Vui lòng thử lại.');
      const { words }: { words: Entry[] } = await lookup.json();
      // A substring match would save a different word from the one selected.
      const entry = words.find(item => item.hanzi === word || item.traditional === word);
      const pinyin = entry?.pinyin || (await import('pinyin-pro')).pinyin(word);
      if (signal.aborted) return;
      if (entry && Number(entry.id) > 0 && !entry.automatic && entry.meanings.length) setWordId(Number(entry.id));
      setReading(pinyin);
      setMeaning(entry?.meanings[0]?.meaningVi ?? '');
      setDecks(data.decks);
      setDeckId(data.decks[0]?.id ?? '');
    }
    load(session).catch(err => {
      if (!signal.aborted) setError(err.message || 'Không thể tải sổ tay. Vui lòng thử lại.');
    });
    return () => controller.abort();
  }, [session, word]);

  async function save(event: FormEvent) {
    event.preventDefault();
    if (!session || !decks || saving) return;
    const headers = { 'Content-Type': 'application/json', 'X-Session-Id': session };
    async function post(body: object) {
      const res = await fetch('/api/review/progress', { method: 'POST', headers, body: JSON.stringify(body) });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Không thể lưu từ.');
      return data;
    }
    setSaving(true);
    setError('');
    try {
      let deck = decks.find(d => d.id === deckId);
      if (!deck) {
        const { deck: created } = await post({ action: 'create_deck', title: title.trim() });
        deck = { id: 'custom-' + created.id, title: created.title };
        // Reuse the created notebook if adding the word needs a retry.
        setDecks([deck, ...decks]);
        setDeckId(deck.id);
      }
      await post(wordId
        ? { action: 'add_dictionary_word', deckId: deck.id, wordId }
        : { action: 'add_word', deckId: deck.id, hanzi: word, pinyin: reading, meaningVi: meaning });
      setSaved(deck);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể lưu từ. Vui lòng thử lại.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <dialog ref={dialog} className="hsk-notebook" aria-labelledby="hsk-notebook-title"
      onCancel={event => { event.preventDefault(); if (!saving) onClose(); }}>
      <form onSubmit={save}>
        <h3 id="hsk-notebook-title">Thêm vào sổ tay</h3>
        <strong lang="zh-CN">{word}</strong>
        {saved ? <p role="status">Đã lưu vào <a href={'/review?deck=' + saved.id} target="_blank" rel="noopener noreferrer">{saved.title}</a>.</p>
          : !session ? <p>Hãy đăng nhập để lưu từ vào sổ tay cá nhân.</p>
          : !decks ? !error && <p role="status">Đang tải sổ tay…</p>
          : <>
            {wordId ? <p>{reading} · {meaning}</p> : <>
              <label>Pinyin<input required value={reading} onChange={e => setReading(e.target.value)} /></label>
              <label>Nghĩa tiếng Việt<input required value={meaning} onChange={e => setMeaning(e.target.value)} /></label>
              <small>Từ mới và nghĩa bạn xác nhận sẽ được thêm vào từ điển chung.</small>
            </>}
            <label>Sổ tay cá nhân
              <select value={deckId} disabled={saving} onChange={e => setDeckId(e.target.value)}>
                {decks.map(deck => <option key={deck.id} value={deck.id}>{deck.title}</option>)}
                <option value="">+ Tạo sổ tay mới</option>
              </select>
            </label>
            {!deckId && <label>Tên sổ tay mới
              <input required maxLength={60} value={title} onChange={e => setTitle(e.target.value)} />
            </label>}
          </>}
        {error && <p role="alert">{error}</p>}
        <div>
          <button type="button" onClick={onClose} disabled={saving}>{saved ? 'Quay lại bài thi' : 'Đóng'}</button>
          {!saved && session && decks && <button type="submit" className="lx-button"
            disabled={saving || (!deckId && !title.trim()) || (!wordId && (!meaning.trim() || !reading.trim()))}>
            {saving ? 'Đang lưu…' : 'Lưu từ'}
          </button>}
        </div>
      </form>
    </dialog>
  );
}
