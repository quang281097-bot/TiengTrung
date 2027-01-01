'use client';

import { useEffect, useRef, useState } from 'react';

import type { DictionaryWord } from '../../lib/dictionary';
import DictionaryDetails from './DictionaryDetails';

export default function DictionaryBrowser({
  initialQuery = '',
  initialLevel = '',
  initialWords = [],
  initialTotal = 0,
}: {
  initialQuery?: string;
  initialLevel?: string;
  initialWords?: DictionaryWord[];
  initialTotal?: number;
} = {}) {
  const [query, setQuery] = useState(() => {
    if (initialQuery) return initialQuery;
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('q') ?? '';
  });
  const [level, setLevel] = useState(initialLevel);
  const [words, setWords] = useState<DictionaryWord[]>(initialWords);
  const [total, setTotal] = useState(initialTotal);
  const [isLoading, setIsLoading] = useState(initialWords.length === 0);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const hadInitialWordsRef = useRef(initialWords.length > 0);

  const handleLoadMore = async () => {
    if (isLoadingMore || words.length >= total) return;
    setIsLoadingMore(true);
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (level) params.set('level', level);
    params.set('offset', String(words.length));
    params.set('limit', '100');
    try {
      const response = await fetch(`/api/vocabulary?${params}`, { cache: 'no-store' });
      const result = await response.json();
      if (response.ok && Array.isArray(result.words)) {
        setWords((prev) => {
          const seen = new Set(prev.map((w) => w.id));
          const next = result.words.filter((w: DictionaryWord) => !seen.has(w.id));
          return [...prev, ...next];
        });
      }
    } finally {
      setIsLoadingMore(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      if (hadInitialWordsRef.current) {
        hadInitialWordsRef.current = false;
      } else {
        setIsLoading(true);
      }
      setError('');
      const params = new URLSearchParams();
      if (query.trim()) params.set('q', query.trim());
      if (level) params.set('level', level);

      try {
        const response = await fetch(`/api/vocabulary?${params}`, {
          signal: controller.signal,
          cache: 'no-store',
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error ?? 'Không thể tra từ điển.');
        setWords(result.words);
        setTotal(result.total);
      } catch (requestError) {
        if (requestError instanceof Error && requestError.name === 'AbortError') return;
        setError(requestError instanceof Error ? requestError.message : 'Không thể tra từ điển.');
        setWords([]);
        setTotal(0);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }, 220);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query, level]);

  return (
    <div className="lx-dictionary">
      <header className="lx-dictionary-hero">
        <p className="lx-dictionary-eyebrow">Tra cứu tiếng Trung</p>
        <h1>Từ điển Trung – Việt</h1>
        <p>Tìm theo chữ Hán, pinyin hoặc nghĩa tiếng Việt. Khi nhập từ, bộ lọc HSK tìm cả trong bài học và đề thi.</p>
      </header>

      <section className="lx-dictionary-tools" aria-label="Tìm kiếm từ điển">
        <label className="lx-dictionary-search">
          <span>Từ cần tra</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ví dụ: 朋友, peng you, bạn bè, trí tuệ nhân tạo..."
            maxLength={100}
          />
        </label>
        <label className="lx-dictionary-level">
          <span>Cấp độ</span>
          <select value={level} onChange={(event) => setLevel(event.target.value)}>
            <option value="">Tất cả HSK</option>
            {Array.from({ length: 9 }, (_, index) => (
              <option key={index + 1} value={index + 1}>HSK {index + 1}</option>
            ))}
          </select>
        </label>
      </section>

      <div className="lx-dictionary-result-count" aria-live="polite">
        {isLoading ? 'Đang tìm từ...' : query.trim() ? `${total} kết quả` : `${total} từ trong danh sách học`}
        {!query.trim() && !isLoading && ' · Nhập từ để tra thêm trong hơn 100.000 mục từ mở'}
        {total > words.length && ` · đang hiển thị ${words.length} từ, hãy nhập thêm từ khóa để thu hẹp`}
      </div>

      {error ? (
        <p className="lx-dictionary-message is-error" role="alert">{error}</p>
      ) : !isLoading && words.length === 0 ? (
        <p className="lx-dictionary-message">{level ? (
            <>Chưa tìm thấy trong HSK {level}.{' '}
              <button type="button" className="lx-button lx-button-ghost" onClick={() => setLevel('')}>Tra tất cả HSK</button>
            </>
          ) : 'Không tìm thấy từ phù hợp. Hãy thử từ khóa khác.'}</p>
      ) : (
        <ul className="lx-dictionary-list">
          {words.map((word) => (
            <li className="lx-dictionary-card" key={word.id}>
              <div className="lx-dictionary-word">
                <h2 lang="zh">{word.hanzi}</h2>
                {word.traditional && word.traditional !== word.hanzi && (
                  <span className="lx-dictionary-traditional" lang="zh">({word.traditional})</span>
                )}
                {word.hskLevel && <span className="lx-dictionary-badge">HSK {word.hskLevel}</span>}
              </div>
              <p className="lx-dictionary-pinyin">{word.pinyin || 'Chưa có pinyin'}</p>
              {word.meanings.length > 0 && <ol className="lx-dictionary-meanings">
                {word.meanings.map((meaning) => (
                  <li key={meaning.id}>
                    {meaning.partOfSpeech && <span>{meaning.partOfSpeech} · </span>}
                    {meaning.meaningVi}
                  </li>
                ))}
              </ol>}
              {!word.meanings.length && !word.english && <p className="lx-dictionary-detail">Chưa có nghĩa tiếng Việt.</p>}
              <DictionaryDetails word={word} />
            </li>
          ))}
        </ul>
      )}

      <small className="lx-dictionary-detail">
        <a href="/dictionary/credits.txt" target="_blank" rel="noreferrer">Dữ liệu mở và giấy phép · CC-CEDICT & Wiktionary</a>
      </small>

      {!isLoading && !error && words.length > 0 && words.length < total && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 20 }}>
          <button
            type="button"
            className="lx-button lx-button-ghost"
            onClick={handleLoadMore}
            disabled={isLoadingMore}
          >
            {isLoadingMore ? 'Đang tải thêm...' : `Xem thêm kết quả (${words.length}/${total})`}
          </button>
        </div>
      )}
    </div>
  );
}
