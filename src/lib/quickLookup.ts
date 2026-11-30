export type QuickLookupFallback = {
  hanzi?: string;
  pinyin?: string;
  meaningVi?: string;
  partOfSpeech?: string;
  hskLevel?: number | null;
};

export type QuickLookupDetail = {
  query: string;
  fallback?: QuickLookupFallback;
};

export const QUICK_LOOKUP_EVENT = 'dodo:lookup-word';

/**
 * Mở cửa sổ tra từ trực tiếp ngay trên trang hiện tại (không chuyển trang).
 */
export function openQuickDictionaryLookup(query: string, fallback?: QuickLookupFallback) {
  if (typeof window === 'undefined') return;
  const cleaned = query.trim();
  if (!cleaned) return;
  window.dispatchEvent(
    new CustomEvent<QuickLookupDetail>(QUICK_LOOKUP_EVENT, {
      detail: { query: cleaned, fallback },
    }),
  );
}
