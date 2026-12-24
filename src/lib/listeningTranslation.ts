import dialogue from '../data/boonieCubsDialogue.json';

const normalize = (sentence: string) => sentence.replace(/\s/g, '');
const translations = new Map<string, string>();
// Reuse only unambiguous lines. Do not index learner edits or private transcripts.
for (const rows of Object.values(dialogue)) {
  for (const [, , hanzi, vi] of rows) {
    const key = normalize(String(hanzi));
    const prior = translations.get(key);
    translations.set(key, prior === undefined || prior === vi ? String(vi) : '');
  }
}

export async function translateBatchZhToVi(sentences: string[]) {
  const keys = sentences.map(normalize);
  const missing = new Map<string, string>();
  keys.forEach((key, i) => {
    if (!translations.get(key)) missing.set(key, sentences[i]);
  });
  const deadline = AbortSignal.timeout(15000);
  const result = new Map<string, string>();
  for (const size of [25, 5, 1]) {
    if (!missing.size || deadline.aborted) break;
    const batch = [...missing.keys()];
    const values = await translateChunks([...missing.values()], size, deadline);
    batch.forEach((key, i) => {
      if (!values[i]) return;
      result.set(key, values[i]);
      missing.delete(key);
    });
  }
  return keys.map(key => translations.get(key) || result.get(key) || '');
}

async function translateChunks(sentences: string[], size: number, deadline: AbortSignal): Promise<string[]> {
  if (sentences.length === 0) return [];

  const chunks: string[][] = [];
  for (let i = 0; i < sentences.length; i += size) {
    chunks.push(sentences.slice(i, i + size));
  }

  const translatedChunks: string[][] = [];
  for (let i = 0; i < chunks.length; i += 4) {
    const batch = await Promise.all(chunks.slice(i, i + 4).map(async (chunk) => {
      if (deadline.aborted) return chunk.map(() => '');
      const joined = chunk.join('\n');
      try {
        const url = new URL('https://translate.googleapis.com/translate_a/single');
        url.searchParams.set('client', 'gtx');
        url.searchParams.set('sl', 'zh-CN');
        url.searchParams.set('tl', 'vi');
        url.searchParams.set('dt', 't');
        url.searchParams.set('q', joined);

        const res = await fetch(url.toString(), {
          headers: { 'User-Agent': 'Mozilla/5.0' },
          signal: AbortSignal.any([deadline, AbortSignal.timeout(5000)]),
          cache: 'no-store',
        });
        if (!res.ok) return chunk.map(() => '');
        const json = (await res.json()) as unknown[];
        const fullTranslated = Array.isArray(json?.[0])
          ? (json[0] as unknown[])
              .map((part) => (Array.isArray(part) && typeof part[0] === 'string' ? part[0] : ''))
              .join('')
          : '';
        const splitLines = fullTranslated.trim().split('\n').map((s) => s.trim());
        // A merged translation would shift all later lines onto the wrong sentence.
        if (splitLines.length !== chunk.length) return chunk.map(() => '');
        return splitLines.map(value => /\p{Script=Han}/u.test(value) ? '' : value);
      } catch {
        return chunk.map(() => '');
      }
    }));
    translatedChunks.push(...batch);
  }

  return translatedChunks.flat();
}
