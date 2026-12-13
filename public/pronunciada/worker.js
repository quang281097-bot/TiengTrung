let scorerPromise;

const TONE_VOWELS = {
  ā: ['a', 1], á: ['a', 2], ǎ: ['a', 3], à: ['a', 4],
  ē: ['e', 1], é: ['e', 2], ě: ['e', 3], è: ['e', 4],
  ī: ['i', 1], í: ['i', 2], ǐ: ['i', 3], ì: ['i', 4],
  ō: ['o', 1], ó: ['o', 2], ǒ: ['o', 3], ò: ['o', 4],
  ū: ['u', 1], ú: ['u', 2], ǔ: ['u', 3], ù: ['u', 4],
  ǖ: ['ü', 1], ǘ: ['ü', 2], ǚ: ['ü', 3], ǜ: ['ü', 4],
};

const INITIAL_MAP = [
  ['zh', 'ʈʂ', []],
  ['ch', 'ʈʂʰ', []],
  ['sh', 'ʂ', []],
  ['b', 'p', []],
  ['p', 'pʰ', []],
  ['m', 'm', []],
  ['f', 'f', []],
  ['d', 't', []],
  ['t', 'tʰ', []],
  ['n', 'n', []],
  ['l', 'l', []],
  ['g', 'k', []],
  ['k', 'kʰ', []],
  ['h', 'x', [['h', -1.0]]],
  ['j', 'tɕ', []],
  ['q', 'tɕʰ', []],
  ['x', 'ɕ', []],
  ['r', 'ʐ', [['ɻ', -0.7]]],
  ['z', 'ts', []],
  ['c', 'tsʰ', []],
  ['s', 's', []],
];

const RETROFLEX_OR_SIBILANT = new Set(['zh', 'ch', 'sh', 'r', 'z', 'c', 's']);
const PALATAL_INITIALS = new Set(['j', 'q', 'x']);
const LABIAL_INITIALS = new Set(['b', 'p', 'm', 'f']);

function phone(ipa, nucleus, alts = []) {
  return { ipa, nucleus: Boolean(nucleus), alts, tense: null, length: null };
}

function parsePinyinSyllable(raw) {
  let tone = 5;
  let plain = '';
  for (const ch of raw.toLowerCase()) {
    if (TONE_VOWELS[ch]) {
      plain += TONE_VOWELS[ch][0];
      tone = TONE_VOWELS[ch][1];
    } else if (ch >= '1' && ch <= '5') {
      tone = Number(ch);
    } else if ((ch >= 'a' && ch <= 'z') || ch === 'ü') {
      plain += ch === 'v' ? 'ü' : ch;
    }
  }
  return { plain, tone };
}

function syllableToPhones(plain) {
  if (!plain) return [phone('ə', true)];

  // Handle zero-initial y- and w- spellings
  if (plain === 'er' || plain === 'r') return [phone('ɑ', true), phone('ɻ', false)];
  if (plain === 'yi') return [phone('i', true)];
  if (plain === 'yin') return [phone('i', true), phone('n', false, [['', -2.0]])];
  if (plain === 'ying') return [phone('i', true), phone('ŋ', false, [['', -2.0]])];
  if (plain === 'yu') return [phone('y', true)];
  if (plain === 'yue') return [phone('ɥ', false), phone('œ', true)];
  if (plain === 'yuan') return [phone('ɥ', false), phone('ɛ', true), phone('n', false, [['', -2.0]])];
  if (plain === 'yun') return [phone('y', true), phone('n', false, [['', -2.0]])];
  if (plain === 'wu') return [phone('u', true)];
  if (plain.startsWith('y')) {
    return finalToPhones('i' + plain.slice(1), '');
  }
  if (plain.startsWith('w')) {
    return finalToPhones('u' + plain.slice(1), '');
  }

  let initial = '';
  const phones = [];
  for (const [prefix, ipa, alts] of INITIAL_MAP) {
    if (plain.startsWith(prefix)) {
      initial = prefix;
      phones.push(phone(ipa, false, alts));
      break;
    }
  }
  const finalPart = plain.slice(initial.length);
  return phones.concat(finalToPhones(finalPart, initial));
}

function finalToPhones(fin, initial) {
  const nCoda = phone('n', false, [['', -2.0]]);
  const ngCoda = phone('ŋ', false, [['', -2.0]]);

  // j, q, x + u* represents ü*
  if (PALATAL_INITIALS.has(initial) && fin.startsWith('u')) {
    fin = 'ü' + fin.slice(1);
  }

  switch (fin) {
    case 'a': return [phone('a', true)];
    case 'o': return LABIAL_INITIALS.has(initial) ? [phone('w', false), phone('ɔ', true)] : [phone('ɔ', true)];
    case 'e': return [phone('ɤ', true)];
    case 'er': return [phone('ɑ', true), phone('ɻ', false)];
    case 'i':
      if (RETROFLEX_OR_SIBILANT.has(initial)) {
        return [phone('ɨ', true, [['', -1.5], ['ɯ', -0.5]])];
      }
      return [phone('i', true)];
    case 'u': return [phone('u', true)];
    case 'ü': return [phone('y', true)];
    case 'ai': return [phone('aɪ', true)];
    case 'ei': return [phone('eɪ', true)];
    case 'ao': return [phone('ɑʊ', true)];
    case 'ou': return [phone('oʊ', true)];
    case 'an': return [phone('a', true), nCoda];
    case 'en': return [phone('ə', true), nCoda];
    case 'ang': return [phone('ɑ', true), ngCoda];
    case 'eng': return [phone('ə', true), ngCoda];
    case 'ong': return [phone('u', true), ngCoda];
    case 'ia': return [phone('j', false), phone('a', true)];
    case 'ie': return [phone('j', false), phone('ɛ', true)];
    case 'iao': return [phone('j', false, [['', -1.0]]), phone('ɑʊ', true)];
    case 'iu':
    case 'iou': return [phone('j', false), phone('oʊ', true)];
    case 'ian': return [phone('j', false), phone('ɛ', true), nCoda];
    case 'in': return [phone('i', true), nCoda];
    case 'iang': return [phone('j', false), phone('ɑ', true), ngCoda];
    case 'ing': return [phone('i', true), ngCoda];
    case 'iong': return [phone('j', false), phone('u', true), ngCoda];
    case 'ua': return [phone('w', false), phone('a', true)];
    case 'uo': return [phone('w', false), phone('ɔ', true)];
    case 'uai': return [phone('w', false), phone('aɪ', true)];
    case 'ui':
    case 'uei': return [phone('w', false), phone('eɪ', true)];
    case 'uan': return [phone('w', false), phone('a', true), nCoda];
    case 'un':
    case 'uen': return [phone('w', false), phone('ə', true), nCoda];
    case 'uang': return [phone('w', false), phone('ɑ', true), ngCoda];
    case 'ueng': return [phone('w', false), phone('ə', true), ngCoda];
    case 'üe': return [phone('ɥ', false), phone('œ', true)];
    case 'üan': return [phone('ɥ', false), phone('ɛ', true), nCoda];
    case 'ün': return [phone('y', true), nCoda];
    default: return [phone('ə', true)];
  }
}

function splitPinyinTokens(pinyinStr) {
  if (!pinyinStr || typeof pinyinStr !== 'string') return [];
  const rough = pinyinStr
    .replace(/[，。！？、；：""''（）()[\].,!?;:\-/]+/g, ' ')
    .trim()
    .split(/[\s']+/)
    .filter(Boolean);

  // Normalize tone marks to plain letters so the greedy syllable matcher works on any tone placement
  const plainSyllableRe =
    /(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(?:iang|uang|iong|ueng|ang|eng|ing|ong|iao|uai|ian|uan|üan|ai|ei|ao|ou|an|en|in|un|ün|ia|ie|iu|ua|uo|ui|üe|er|[aeiouü])[1-5]?/gy;

  const out = [];
  for (const part of rough) {
    const chars = Array.from(part);
    const plain = chars
      .map((ch) => {
        const lower = ch.toLowerCase();
        if (TONE_VOWELS[lower]) return TONE_VOWELS[lower][0];
        return lower === 'v' ? 'ü' : lower;
      })
      .join('');

    plainSyllableRe.lastIndex = 0;
    let matchedAny = false;
    let m;
    while ((m = plainSyllableRe.exec(plain)) !== null) {
      if (!m[0]) break;
      matchedAny = true;
      out.push(chars.slice(m.index, m.index + m[0].length).join(''));
    }
    if (!matchedAny) out.push(part);
  }
  return out;
}

function buildDynamicTarget(text, pinyinStr) {
  const hanChars = Array.from(text || '').filter((ch) => /[\u3400-\u9fff\uF900-\uFAFF]/.test(ch));
  const rawSyllables = splitPinyinTokens(pinyinStr);
  if (!hanChars.length || !rawSyllables.length) return null;

  const count = Math.min(hanChars.length, rawSyllables.length);
  const parsed = [];
  for (let i = 0; i < count; i++) {
    const { plain, tone } = parsePinyinSyllable(rawSyllables[i]);
    parsed.push({ char: hanChars[i], plain, tone });
  }

  // Apply 3rd-tone sandhi (3 + 3 -> 2 + 3)
  const syllables = parsed.map((item, idx) => {
    const next = parsed[idx + 1];
    const isThirdSandhi = item.tone === 3 && next && next.tone === 3;
    const surfaceTone = isThirdSandhi ? 2 : item.tone;
    const toneAlts = isThirdSandhi ? [3] : [];
    return {
      text: item.char,
      stress: null,
      tone: surfaceTone,
      tone_lexical: item.tone,
      tone_alts: toneAlts,
      phones: syllableToPhones(item.plain),
    };
  });

  return {
    format: 'pronunciada-target',
    version: 1,
    lang: 'zh',
    text,
    warnings: [],
    words: [
      {
        text: hanChars.slice(0, count).join(''),
        char_span: [0, count],
        syllables,
        alternatives: [],
      },
    ],
  };
}

function initialize() {
  if (!scorerPromise) {
    scorerPromise = new Promise((resolve, reject) => {
      self.Module = {
        locateFile: (name) => `/pronunciada/${name}`,
        onAbort: reject,
        onRuntimeInitialized: async () => {
          try {
            const files = await Promise.all([
              fetch('/pronunciada/models/model.onnx'),
              fetch('/pronunciada/models/pronunciada-zh.bin'),
              fetch('/pronunciada/targets.json'),
            ]);
            if (files.some((response) => !response.ok)) throw new Error('Không tải được mô hình.');
            const [model, language, targets] = await Promise.all([
              files[0].arrayBuffer(), files[1].arrayBuffer(), files[2].json(),
            ]);
            resolve({ scorer: createPronunciationScorer(Module, new Uint8Array(model), new Uint8Array(language)), targets });
          } catch (error) { reject(error); }
        },
      };
      try {
        importScripts('/pronunciada/pronunciada.js', '/pronunciada/pronunciada-wasm-main.js');
      } catch (error) { reject(error); }
    });
  }
  return scorerPromise;
}

self.onmessage = async ({ data }) => {
  try {
    const { scorer, targets } = await initialize();
    const target = targets[data.text] || buildDynamicTarget(data.text, data.pinyin);
    if (!target) throw new Error('Chưa có dữ liệu chấm cho nội dung này.');
    const result = scorer.score(data.samples, 16000, target, 0.5);
    if (result.error) throw new Error(result.error);
    self.postMessage({ result });
  } catch (error) {
    self.postMessage({ error: String(error) });
  }
};
