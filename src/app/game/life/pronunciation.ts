import { pinyin } from 'pinyin-pro';
import type { Phrase } from '../gameWords';

const digits = '零一二三四五六七八九';
const byDigit = (s: string) => s.replace(/\d/g, (d) => digits[Number(d)]);

// Keep Arabic numerals on price tags and in answer keys, expand them for speech.
function quantity(s: string): string {
  const n = Number(s);
  if (n < 10) return digits[n];
  if (n >= 10000) return byDigit(s);
  const unit = n >= 1000 ? 1000 : n >= 100 ? 100 : 10;
  const head = (n < 20 ? '' : digits[Math.floor(n / unit)]) +
    (unit === 1000 ? '千' : unit === 100 ? '百' : '十');
  const rest = n % unit;
  if (!rest) return head;
  const bridge = rest < unit / 10 ? '零' : '';
  return head + bridge + (rest >= 10 && rest < 20 ? '一' : '') + quantity(String(rest));
}

export function spokenText(text: string): string {
  return text.replace(/\d+(?:\.\d+)?/g, (token, index) => {
    const next = text[index + token.length];
    if (next === '路') return byDigit(token);
    if (token === '2' && /[杯份个块]/.test(next)) return '两';
    const [whole, decimal] = token.split('.');
    return quantity(whole) + (decimal ? '点' + byDigit(decimal) : '');
  });
}

export function spokenLine({ text, pinyin }: Phrase) {
  // The shared TTS phonetic substitution for 发 uses 法 (fǎ) even in 洗发水 (fà).
  // Let the voice read the whole word in context for hair vocabulary.
  return { text: spokenText(text), pinyin: /洗发水|头发/.test(text) ? undefined : pinyin };
}

// Local to the game. Changing pinyin-pro's global dictionary would also affect lessons.
const readings: Record<string, string> = {
  店长: 'diàn zhǎng',
  洗发水: 'xǐ fà shuǐ',
  重做: 'chóng zuò',
  切: 'qiē',
  倒: 'dào',
  哪儿: 'nǎr',
  点儿: 'diǎnr',
  饺子: 'jiǎo zi',
  包子: 'bāo zi',
  还书: 'huán shū',
  有空: 'yǒu kòng',
  这儿: 'zhèr',
  会儿: 'huìr',
  裙子: 'qún zi',
  琴行: 'qín háng',
  橙子: 'chéng zi',
  桃子: 'táo zi',
  椰子: 'yē zi',
  石榴: 'shí liu',
  螃蟹: 'páng xie',
  梳子: 'shū zi',
  葡萄: 'pú tao',
  菠萝: 'bō luó',
  勺子: 'sháo zi',
  谢谢: 'xiè xie',
  对不起: 'duì bu qǐ',
  一零一路: 'yī líng yī lù',
};
const specific = new RegExp(
  Object.keys(readings).map((key) => {
    if (key === '切') return '切(?=菜|西红柿|葱|丝|肉|姜|牛肉|豆腐|橙子|好|黄瓜|香肠|鸡丁|柠檬|蘑菇)';
    if (key === '倒') return '倒(?=茶|水|热水|热牛奶|牛奶|油|入|可乐|掉)';
    return key;
  }).join('|'),
  'g',
);

export function gamePinyin(text: string): string {
  const spoken = spokenText(text);
  const syllables = pinyin(spoken, { type: 'array', toneType: 'symbol' });
  // Work backwards because 儿化 can combine two characters into one syllable.
  for (const match of Array.from(spoken.matchAll(specific)).reverse()) {
    syllables.splice(match.index!, match[0].length, ...readings[match[0]].split(' '));
  }
  return syllables.join(' ').replace(/\s+([，。！？])/g, '$1');
}

export function restoreReading(phrase: Phrase) {
  if (/\d/.test(phrase.pinyin) || phrase.text.search(specific) >= 0) phrase.pinyin = gamePinyin(phrase.text);
}
