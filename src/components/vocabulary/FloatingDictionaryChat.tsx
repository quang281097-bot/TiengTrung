'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';

import { useChineseSpeech } from '../../lib/useChineseSpeech';
import Icon from '../ui/Icon';

type WordMeaning = {
  id: number;
  meaningVi: string;
  partOfSpeech: string | null;
};

type DictionaryWord = {
  id: number;
  hanzi: string;
  traditional: string | null;
  pinyin: string;
  hskLevel: number | null;
  meanings: WordMeaning[];
};

type DictionaryResponse = {
  words: DictionaryWord[];
  total: number;
  error?: string;
};

export default function FloatingDictionaryChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [words, setWords] = useState<DictionaryWord[]>([]);
  const [searchedQuery, setSearchedQuery] = useState('');
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const speech = useChineseSpeech();

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const term = query.trim();
    if (!term || isLoading) return;

    setIsLoading(true);
    setError('');
    setSearchedQuery(term);
    setWords([]);
    setTotal(0);

    try {
      const params = new URLSearchParams({ q: term });
      const response = await fetch(`/api/vocabulary?${params.toString()}`, { cache: 'no-store' });
      const result = (await response.json()) as DictionaryResponse;
      if (!response.ok) throw new Error(result.error ?? 'Không thể tra từ điển lúc này.');
      setWords(result.words);
      setTotal(result.total);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Không thể tra từ điển lúc này.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="lx-dictionary-chat">
      {isOpen && (
        <section className="lx-dictionary-chat-panel" aria-label="Chat tra từ điển">
          <header className="lx-dictionary-chat-header">
            <span className="lx-dictionary-chat-avatar" aria-hidden="true">
              <Icon name="book" size={18} />
            </span>
            <div>
              <h2>Tra từ nhanh</h2>
              <p>Trung – Việt · pinyin · HSK</p>
            </div>
            <button
              type="button"
              className="lx-dictionary-chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Đóng cửa sổ tra từ"
            >
              <Icon name="x" size={18} />
            </button>
          </header>

          <div className="lx-dictionary-chat-messages" aria-live="polite">
            {!searchedQuery && !isLoading && (
              <p className="lx-dictionary-chat-hint">
                Nhập chữ Hán, pinyin hoặc nghĩa tiếng Việt để tra từ.
                <span>Ví dụ: 你好, nǐ hǎo, xin chào</span>
              </p>
            )}
            {isLoading && (
              <p className="lx-dictionary-chat-status" role="status">Đang tra “{searchedQuery}”…</p>
            )}
            {error && <p className="lx-dictionary-chat-error" role="alert">{error}</p>}
            {!isLoading && !error && searchedQuery && words.length === 0 && (
              <p className="lx-dictionary-chat-status">
                Chưa tìm thấy “{searchedQuery}”. Thử chữ Hán, pinyin hoặc nghĩa khác nhé.
              </p>
            )}
            {!isLoading && words.length > 0 && (
              <>
                <p className="lx-dictionary-chat-result-label">
                  Kết quả cho “{searchedQuery}” · {total} từ
                </p>
                <ul className="lx-dictionary-chat-results">
                  {words.slice(0, 8).map((word) => (
                    <li key={word.id} className="lx-dictionary-chat-word">
                      <div className="lx-dictionary-chat-word-head">
                        <strong lang="zh-CN">{word.hanzi}</strong>
                        {word.traditional && word.traditional !== word.hanzi && (
                          <span lang="zh-CN">({word.traditional})</span>
                        )}
                        {word.hskLevel && <small>HSK {word.hskLevel}</small>}
                        <button
                          type="button"
                          className="lx-dictionary-chat-speak"
                          onClick={() =>
                            speech.activeKey === `dictionary:${word.id}`
                              ? speech.stop()
                              : speech.speak(word.hanzi, { key: `dictionary:${word.id}` })
                          }
                          disabled={!speech.supported}
                          aria-label={`Nghe phát âm ${word.hanzi}`}
                          title={`Nghe ${word.hanzi}`}
                        >
                          <Icon name={speech.activeKey === `dictionary:${word.id}` ? 'stop' : 'volume'} size={15} />
                        </button>
                      </div>
                      <p className="lx-dictionary-chat-pinyin">{word.pinyin || 'Chưa có pinyin'}</p>
                      {word.meanings.length > 0 ? (
                        <ul className="lx-dictionary-chat-meanings">
                          {word.meanings.slice(0, 3).map((meaning) => (
                            <li key={meaning.id}>
                              {meaning.partOfSpeech && <span>{meaning.partOfSpeech} · </span>}
                              {meaning.meaningVi}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="lx-dictionary-chat-no-meaning">Chưa có nghĩa tiếng Việt trong từ điển.</p>
                      )}
                    </li>
                  ))}
                </ul>
                {total > 8 && (
                  <p className="lx-dictionary-chat-status">Đang hiện 8 kết quả đầu. Hãy nhập thêm để thu hẹp tìm kiếm.</p>
                )}
              </>
            )}
          </div>

          <form className="lx-dictionary-chat-form" onSubmit={search}>
            <label className="lx-sr-only" htmlFor="lx-dictionary-chat-query">Từ cần tra</label>
            <input
              id="lx-dictionary-chat-query"
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Nhập từ muốn dịch..."
              maxLength={100}
              autoComplete="off"
            />
            <button type="submit" disabled={!query.trim() || isLoading} aria-label="Tra từ">
              <Icon name="arrow-right" size={18} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className={`lx-dictionary-chat-launcher${isOpen ? ' is-open' : ''}`}
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Đóng chat tra từ' : 'Mở chat tra từ điển'}
        title="Tra từ điển"
      >
        <Icon name={isOpen ? 'x' : 'book'} size={22} />
        {!isOpen && <span>Tra từ</span>}
      </button>
    </div>
  );
}
