import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';

import type { ReviewNotebookDeck } from '../../lib/reviewRepo';
import Icon from '../ui/Icon';

type DeckPickerProps = {
  notebooks: ReviewNotebookDeck[];
  currentDeck: ReviewNotebookDeck;
  groupCount: number;
  onSelect: (id: string) => void;
};

export default function ReviewDeckPicker({
  notebooks,
  currentDeck,
  groupCount,
  onSelect,
}: DeckPickerProps) {
  const [open, setOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus();

    function handleOutside(event: PointerEvent | FocusEvent) {
      if (!pickerRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('focusin', handleOutside);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('focusin', handleOutside);
    };
  }, [open]);

  function closePicker() {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  }

  function navigateOptions(event: KeyboardEvent<HTMLDivElement>) {
    const options = event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="option"]');
    const index = Array.from(options).indexOf(document.activeElement as HTMLButtonElement);
    let nextIndex: number;
    switch (event.key) {
      case 'Tab':
        closePicker();
        return;
      case 'ArrowDown':
        nextIndex = Math.min(index + 1, options.length - 1);
        break;
      case 'ArrowUp':
        nextIndex = Math.max(0, index - 1);
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = options.length - 1;
        break;
      case 'Escape':
        closePicker();
        return;
      default:
        return;
    }
    event.preventDefault();
    options[nextIndex]?.focus();
  }

  return (
    <div ref={pickerRef} className="rv-deck-picker">
      <button
        ref={triggerRef}
        type="button"
        className="rv-deck-trigger"
        aria-label={`Chọn sổ tay, đang ôn ${currentDeck.title}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        <span className="rv-book-cover" aria-hidden="true">
          <Icon name="book" size={23} />
        </span>
        <span className="rv-deck-info">
          <span className="rv-deck-title">
            <strong title={currentDeck.title}>{currentDeck.title}</strong>
            <Icon name="chevron-down" size={18} />
          </span>
          <span className="rv-deck-meta">
            {currentDeck.words.length.toLocaleString('vi-VN')} từ
            {currentDeck.words.length > 0 && ` · ${groupCount} ${currentDeck.lessons ? 'bài' : 'chặng'}`}
          </span>
        </span>
      </button>

      {open && (
        <div
          ref={listRef}
          id={listId}
          className="rv-deck-menu"
          role="listbox"
          aria-label="Chọn sổ tay"
          onKeyDown={navigateOptions}
        >
          {notebooks.map((deck) => {
            const selected = currentDeck.id === deck.id;
            return (
              <button
                key={deck.id}
                type="button"
                role="option"
                aria-selected={selected}
                tabIndex={-1}
                className={`rv-deck-option is-${deck.kind}`}
                onClick={() => {
                  if (!selected) onSelect(deck.id);
                  closePicker();
                }}
              >
                <span>{deck.kind === 'hsk' ? deck.badge : deck.title}</span>
                <small>{deck.words.length.toLocaleString('vi-VN')} từ</small>
                {selected && <Icon name="check" size={16} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
