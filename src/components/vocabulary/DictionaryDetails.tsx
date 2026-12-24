import type { DictionaryWord } from '../../lib/dictionary';

export default function DictionaryDetails({ word }: { word: DictionaryWord }) {
  return (
    <>
      {word.automatic && <small className="lx-dictionary-detail">Bản dịch tự động</small>}
      {word.english && (
        <p className="lx-dictionary-detail">
          <a href="/dictionary/credits.txt" target="_blank" rel="noreferrer">CC-CEDICT</a>
          {' · Tiếng Anh · '}<span lang="en">{word.english}</span>
        </p>
      )}
      {word.wiki && (
        <small className="lx-dictionary-detail">
          <a href={'https://vi.wiktionary.org/wiki/' + encodeURIComponent(word.wiki)} target="_blank" rel="noreferrer">
            Wiktionary · {word.wiki}
          </a>
        </small>
      )}
      {word.context && <small className="lx-dictionary-detail">Gặp trong {word.context}</small>}
    </>
  );
}
