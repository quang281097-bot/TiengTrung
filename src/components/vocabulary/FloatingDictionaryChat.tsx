'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';

import {
  QUICK_LOOKUP_EVENT,
  type QuickLookupDetail,
  type QuickLookupFallback,
} from '../../lib/quickLookup';
import { useChineseSpeech } from '../../lib/useChineseSpeech';
import Icon from '../ui/Icon';

import type { DictionaryWord } from '../../lib/dictionary';
import DictionaryDetails from './DictionaryDetails';

type DictionaryResponse = {
  words: DictionaryWord[];
  total: number;
  error?: string;
};

export default function FloatingDictionaryChat({ isOpen, setActive }: {
  isOpen: boolean;
  setActive: (tool: 'dictionary' | null) => void;
}) {
  const [query, setQuery] = useState('');
  const [words, setWords] = useState<DictionaryWord[]>([]);
  const [fallbackEntry, setFallbackEntry] = useState<QuickLookupFallback | null>(null);
  const [searchedQuery, setSearchedQuery] = useState('');
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectionChip, setSelectionChip] = useState<{ text: string; x: number; y: number } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const speech = useChineseSpeech();
  const currentLookup = useRef<AbortController | null>(null);

  useEffect(() => () => currentLookup.current?.abort(), []);

  const runLookup = useCallback(async (rawTerm: string, fallback?: QuickLookupFallback) => {
    const term = rawTerm.trim();
    if (!term) return;

    currentLookup.current?.abort();
    const controller = new AbortController();
    currentLookup.current = controller;
    setActive('dictionary');
    setQuery(term);
    setFallbackEntry(fallback ?? null);
    setIsLoading(true);
    setError('');
    setSearchedQuery(term);
    setWords([]);
    setTotal(0);

    try {
      const params = new URLSearchParams({ q: term });
      const response = await fetch(`/api/vocabulary?${params.toString()}`, { cache: 'no-store', signal: controller.signal });
      const result = (await response.json()) as DictionaryResponse;
      if (controller.signal.aborted) return;
      if (!response.ok) throw new Error(result.error ?? 'Không thể tra từ điển lúc này.');
      setWords(result.words);
      setTotal(result.total);
    } catch (requestError) {
      if (controller.signal.aborted) return;
      setError(requestError instanceof Error ? requestError.message : 'Không thể tra từ điển lúc này.');
    } finally {
      if (!controller.signal.aborted) setIsLoading(false);
    }
  }, [setActive]);

  useEffect(() => {
    const handleCustomLookup = (event: Event) => {
      const custom = event as CustomEvent<QuickLookupDetail>;
      if (custom.detail?.query) {
        setSelectionChip(null);
        void runLookup(custom.detail.query, custom.detail.fallback);
      }
    };

    const handleDataAttrClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const lookupEl = target?.closest?.('[data-lookup-word]') as HTMLElement | null;
      if (!lookupEl) return;
      const word = lookupEl.getAttribute('data-lookup-word')?.trim();
      if (!word) return;
      const pinyin = lookupEl.getAttribute('data-lookup-pinyin') ?? undefined;
      const meaningVi = lookupEl.getAttribute('data-lookup-meaning') ?? undefined;
      const partOfSpeech = lookupEl.getAttribute('data-lookup-pos') ?? undefined;
      setSelectionChip(null);
      void runLookup(word, { hanzi: word, pinyin, meaningVi, partOfSpeech });
    };

    const MENU_CHROME_SELECTOR =
      '.lx-topbar, .lx-sidebar, .lx-toggle-sidebar-btn, .lx-sidebar-close-btn, .lx-user-wrap, .lx-user-popover, .lx-bell-wrap, .lx-bell-popover, .lx-dictionary-chat, [role="menu"], [role="menuitem"], [aria-expanded], nav';

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest?.('[data-selection-lookup-chip="true"]')) return;
      setSelectionChip(null);
      // Khi nhấn nút mở/đóng menu hoặc điều hướng, xóa luôn vùng bôi đen cũ để không bật lại chip tra từ
      if (target?.closest?.(MENU_CHROME_SELECTOR)) {
        window.getSelection()?.removeAllRanges();
      }
    };

    const handleSelectionLookup = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target?.closest?.('[data-selection-lookup-chip="true"]') ||
        target?.closest?.(MENU_CHROME_SELECTOR)
      ) {
        setSelectionChip(null);
        return;
      }

      const sel = window.getSelection();
      const anchorEl =
        sel?.anchorNode instanceof HTMLElement
          ? sel.anchorNode
          : sel?.anchorNode?.parentElement ?? null;
      const focusEl =
        sel?.focusNode instanceof HTMLElement
          ? sel.focusNode
          : sel?.focusNode?.parentElement ?? null;
      if (
        anchorEl?.closest?.('[data-disable-floating-lookup="true"]') ||
        focusEl?.closest?.('[data-disable-floating-lookup="true"]')
      ) {
        setSelectionChip(null);
        return;
      }

      const raw = sel?.toString().trim() ?? '';
      const hanziOnly = Array.from(raw)
        .filter((ch) => /[\u3400-\u9fff\uF900-\uFAFF]/.test(ch))
        .join('');
      if (hanziOnly.length >= 1 && hanziOnly.length <= 8 && sel && sel.rangeCount > 0) {
        const rect = sel.getRangeAt(0).getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setSelectionChip({
            text: hanziOnly,
            x: Math.min(window.innerWidth - 150, Math.max(16, rect.left + rect.width / 2)),
            y: Math.max(12, rect.top - 42),
          });
          return;
        }
      }
      setSelectionChip(null);
    };

    const hideChip = () => setSelectionChip(null);
    const hideChipOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectionChip(null);
        window.getSelection()?.removeAllRanges();
      }
    };

    window.addEventListener(QUICK_LOOKUP_EVENT, handleCustomLookup);
    document.addEventListener('click', handleDataAttrClick);
    document.addEventListener('mousedown', handlePointerDown, true);
    document.addEventListener('mouseup', handleSelectionLookup);
    window.addEventListener('scroll', hideChip, true);
    window.addEventListener('resize', hideChip);
    window.addEventListener('keydown', hideChipOnEscape);
    return () => {
      window.removeEventListener(QUICK_LOOKUP_EVENT, handleCustomLookup);
      document.removeEventListener('click', handleDataAttrClick);
      document.removeEventListener('mousedown', handlePointerDown, true);
      document.removeEventListener('mouseup', handleSelectionLookup);
      window.removeEventListener('scroll', hideChip, true);
      window.removeEventListener('resize', hideChip);
      window.removeEventListener('keydown', hideChipOnEscape);
    };
  }, [runLookup]);

  useEffect(() => {
    if (isOpen && !searchedQuery) inputRef.current?.focus();
  }, [isOpen, searchedQuery]);

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const term = query.trim();
    if (!term || isLoading) return;
    await runLookup(term);
  }

  return (
    <>
      {selectionChip && (
        <button
          type="button"
          data-selection-lookup-chip="true"
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
            const text = selectionChip.text;
            setSelectionChip(null);
            window.getSelection()?.removeAllRanges();
            void runLookup(text);
          }}
          style={{
            position: 'fixed',
            left: selectionChip.x,
            top: selectionChip.y,
            transform: 'translateX(-50%)',
            zIndex: 150,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 12px',
            borderRadius: 999,
            background: '#700900',
            color: '#fffaf0',
            fontSize: 12.5,
            fontWeight: 700,
            boxShadow: '0 8px 20px rgba(0,0,0,0.22)',
            border: '1px solid #f5ce76',
            cursor: 'pointer',
          }}
        >
          <Icon name="book" size={13} />
          <span>Tra từ “{selectionChip.text}”</span>
        </button>
      )}

      <div>
        {isOpen && (
          <section className="lx-dictionary-chat-panel" aria-label="Tra từ trực tiếp">
            <header className="lx-dictionary-chat-header">
              <span className="lx-dictionary-chat-avatar" aria-hidden="true">
                <Icon name="book" size={18} />
              </span>
              <div>
                <h2>Tra từ trực tiếp</h2>
                <p>Trung – Việt · Pinyin · Phát âm · HSK</p>
              </div>
              <button
                type="button"
                className="lx-dictionary-chat-close"
                onClick={() => setActive(null)}
                aria-label="Đóng cửa sổ tra từ"
              >
                <Icon name="x" size={18} />
              </button>
            </header>

            <div className="lx-dictionary-chat-messages" aria-live="polite">
              {!searchedQuery && !isLoading && (
                <p className="lx-dictionary-chat-hint">
                  Click trực tiếp vào từ vựng, bôi đen chữ Hán bất kỳ hoặc nhập từ vào ô dưới để tra nghĩa ngay tại chỗ.
                  <span>Ví dụ: 你好, nǐ hǎo, xin chào</span>
                </p>
              )}
              {isLoading && (
                <p className="lx-dictionary-chat-status" role="status">Đang tra “{searchedQuery}”…</p>
              )}
              {error && !fallbackEntry && (
                <p className="lx-dictionary-chat-error" role="alert">{error}</p>
              )}
              {!isLoading && words.length === 0 && fallbackEntry?.meaningVi && (
                <ul className="lx-dictionary-chat-results">
                  <li className="lx-dictionary-chat-word">
                    <div className="lx-dictionary-chat-word-head">
                      <strong lang="zh-CN">{fallbackEntry.hanzi || searchedQuery}</strong>
                      {fallbackEntry.hskLevel && <small>HSK {fallbackEntry.hskLevel}</small>}
                      <button
                        type="button"
                        className="lx-dictionary-chat-speak"
                        onClick={() =>
                          speech.speak(fallbackEntry.hanzi || searchedQuery, {
                            key: `dict-fb:${searchedQuery}`,
                            pinyin: fallbackEntry.pinyin,
                          })
                        }
                        aria-label={`Nghe phát âm ${fallbackEntry.hanzi || searchedQuery}`}
                      >
                        <Icon name="volume" size={15} />
                      </button>
                    </div>
                    {fallbackEntry.pinyin && (
                      <p className="lx-dictionary-chat-pinyin">{fallbackEntry.pinyin}</p>
                    )}
                    <ul className="lx-dictionary-chat-meanings">
                      <li>
                        {fallbackEntry.partOfSpeech && <span>{fallbackEntry.partOfSpeech} · </span>}
                        {fallbackEntry.meaningVi}
                      </li>
                    </ul>
                  </li>
                </ul>
              )}
              {!isLoading && !error && searchedQuery && words.length === 0 && !fallbackEntry?.meaningVi && (
                <p className="lx-dictionary-chat-status">
                  Chưa tìm thấy “{searchedQuery}” trong kho từ điển. Thử tách từng chữ Hán hoặc nhập nghĩa khác nhé.
                </p>
              )}
              {!isLoading && words.length > 0 && (
                <>
                  <p className="lx-dictionary-chat-result-label">
                    Kết quả cho “{searchedQuery}” · {total} mục từ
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
                                : speech.speak(word.hanzi, {
                                    key: `dictionary:${word.id}`,
                                    pinyin: word.pinyin || undefined,
                                  })
                            }
                            disabled={!speech.supported}
                            aria-label={`Nghe phát âm ${word.hanzi}`}
                            title={`Nghe ${word.hanzi}`}
                          >
                            <Icon name={speech.activeKey === `dictionary:${word.id}` ? 'stop' : 'volume'} size={15} />
                          </button>
                          <Link
                            href={`/writing?chars=${encodeURIComponent(word.hanzi)}`}
                            onClick={() => setActive(null)}
                            style={{ fontSize: 11, fontWeight: 600, color: '#700900', marginLeft: 'auto' }}
                            title={`Luyện viết từ ${word.hanzi}`}
                          >
                            Luyện chữ →
                          </Link>
                        </div>
                        <p className="lx-dictionary-chat-pinyin">{word.pinyin || 'Chưa có pinyin'}</p>
                        {word.meanings.length > 0 ? (
                          <ul className="lx-dictionary-chat-meanings">
                            {word.meanings.slice(0, 4).map((meaning) => (
                              <li key={meaning.id}>
                                {meaning.partOfSpeech && <span>{meaning.partOfSpeech} · </span>}
                                {meaning.meaningVi}
                              </li>
                            ))}
                          </ul>
                        ) : !word.english && (
                          <p className="lx-dictionary-chat-no-meaning">Chưa có nghĩa tiếng Việt trong từ điển.</p>
                        )}
                        <DictionaryDetails word={word} />
                      </li>
                    ))}
                  </ul>
                  <a className="lx-dictionary-detail" href="/dictionary/credits.txt" target="_blank" rel="noreferrer">Dữ liệu mở và giấy phép</a>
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
                placeholder="Nhập chữ Hán, Pinyin hoặc tiếng Việt..."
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
          onClick={() => setActive(isOpen ? null : 'dictionary')}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Đóng tra từ trực tiếp' : 'Mở tra từ trực tiếp'}
          title="Tra từ điển trực tiếp"
        >
          <Icon name={isOpen ? 'x' : 'book'} size={22} />
        </button>
      </div>
    </>
  );
}
