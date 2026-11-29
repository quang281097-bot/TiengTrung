/**
 * Bộ xử lý ngữ âm Pinyin gốc (Native Pinyin Phonetics & SSML Builder):
 * - Chuyển đổi toán học mọi âm tiết Pinyin có dấu (zhòng, nǚ, lüè, de...) sang mã âm tiết chuẩn (zhong4, nv3, lve4, de5).
 * - Tách các từ ghép viết liền Pinyin (như gāoxìng, nǚpéngyou, duìbuqǐ) thành danh sách từng âm tiết khớp 1-1 với từng chữ Hán.
 * - Tạo tài liệu chuẩn W3C SSML <phoneme alphabet="sapi" ph="..."> cho Neural TTS mà KHÔNG cần đánh tráo hay ép bất kỳ chữ Hán đồng âm nào.
 */

const TONE_MARK_MAP: Record<string, [string, number]> = {
  ā: ['a', 1],
  á: ['a', 2],
  ǎ: ['a', 3],
  à: ['a', 4],
  ē: ['e', 1],
  é: ['e', 2],
  ě: ['e', 3],
  è: ['e', 4],
  ī: ['i', 1],
  í: ['i', 2],
  ǐ: ['i', 3],
  ì: ['i', 4],
  ō: ['o', 1],
  ó: ['o', 2],
  ǒ: ['o', 3],
  ò: ['o', 4],
  ū: ['u', 1],
  ú: ['u', 2],
  ǔ: ['u', 3],
  ù: ['u', 4],
  ǖ: ['v', 1],
  ǘ: ['v', 2],
  ǚ: ['v', 3],
  ǜ: ['v', 4],
  ü: ['v', 0],
};

/** Toàn bộ ~415 âm tiết gốc hợp lệ trong tiếng Trung Phổ thông (dùng v cho ü sau n, l). */
const VALID_BASE_SYLLABLES = new Set([
  'a', 'ai', 'an', 'ang', 'ao',
  'ba', 'bai', 'ban', 'bang', 'bao', 'bei', 'ben', 'beng', 'bi', 'bian', 'biao', 'bie', 'bin', 'bing', 'bo', 'bu',
  'ca', 'cai', 'can', 'cang', 'cao', 'ce', 'cei', 'cen', 'ceng', 'cha', 'chai', 'chan', 'chang', 'chao', 'che', 'chen', 'cheng', 'chi', 'chong', 'chou', 'chu', 'chua', 'chuai', 'chuan', 'chuang', 'chui', 'chun', 'chuo', 'ci', 'cong', 'cou', 'cu', 'cuan', 'cui', 'cun', 'cuo',
  'da', 'dai', 'dan', 'dang', 'dao', 'de', 'dei', 'den', 'deng', 'di', 'dia', 'dian', 'diao', 'die', 'ding', 'diu', 'dong', 'dou', 'du', 'duan', 'dui', 'dun', 'duo',
  'e', 'ei', 'en', 'eng', 'er',
  'fa', 'fan', 'fang', 'fei', 'fen', 'feng', 'fo', 'fou', 'fu',
  'ga', 'gai', 'gan', 'gang', 'gao', 'ge', 'gei', 'gen', 'geng', 'gong', 'gou', 'gu', 'gua', 'guai', 'guan', 'guang', 'gui', 'gun', 'guo',
  'ha', 'hai', 'han', 'hang', 'hao', 'he', 'hei', 'hen', 'heng', 'hong', 'hou', 'hu', 'hua', 'huai', 'huan', 'huang', 'hui', 'hun', 'huo',
  'ji', 'jia', 'jian', 'jiang', 'jiao', 'jie', 'jin', 'jing', 'jiong', 'jiu', 'ju', 'juan', 'jue', 'jun',
  'ka', 'kai', 'kan', 'kang', 'kao', 'ke', 'kei', 'ken', 'keng', 'kong', 'kou', 'ku', 'kua', 'kuai', 'kuan', 'kuang', 'kui', 'kun', 'kuo',
  'la', 'lai', 'lan', 'lang', 'lao', 'le', 'lei', 'leng', 'li', 'lia', 'lian', 'liang', 'liao', 'lie', 'lin', 'ling', 'liu', 'lo', 'long', 'lou', 'lu', 'luan', 'lun', 'luo', 'lv', 'lve',
  'm', 'ma', 'mai', 'man', 'mang', 'mao', 'me', 'mei', 'men', 'meng', 'mi', 'mian', 'miao', 'mie', 'min', 'ming', 'miu', 'mo', 'mou', 'mu',
  'n', 'na', 'nai', 'nan', 'nang', 'nao', 'ne', 'nei', 'nen', 'neng', 'ng', 'ni', 'nian', 'niang', 'niao', 'nie', 'nin', 'ning', 'niu', 'nong', 'nou', 'nu', 'nuan', 'nuo', 'nv', 'nve',
  'o', 'ou',
  'pa', 'pai', 'pan', 'pang', 'pao', 'pei', 'pen', 'peng', 'pi', 'pian', 'piao', 'pie', 'pin', 'ping', 'po', 'pou', 'pu',
  'qi', 'qia', 'qian', 'qiang', 'qiao', 'qie', 'qin', 'qing', 'qiong', 'qiu', 'qu', 'quan', 'que', 'qun',
  'ran', 'rang', 'rao', 're', 'ren', 'reng', 'ri', 'rong', 'rou', 'ru', 'rua', 'ruan', 'rui', 'run', 'ruo',
  'sa', 'sai', 'san', 'sang', 'sao', 'se', 'sen', 'seng', 'sha', 'shai', 'shan', 'shang', 'shao', 'she', 'shei', 'shen', 'sheng', 'shi', 'shou', 'shu', 'shua', 'shuai', 'shuan', 'shuang', 'shui', 'shun', 'shuo', 'si', 'song', 'sou', 'su', 'suan', 'sui', 'sun', 'suo',
  'ta', 'tai', 'tan', 'tang', 'tao', 'te', 'tei', 'teng', 'ti', 'tian', 'tiao', 'tie', 'ting', 'tong', 'tou', 'tu', 'tuan', 'tui', 'tun', 'tuo',
  'wa', 'wai', 'wan', 'wang', 'wei', 'wen', 'weng', 'wo', 'wu',
  'xi', 'xia', 'xian', 'xiang', 'xiao', 'xie', 'xin', 'xing', 'xiong', 'xiu', 'xu', 'xuan', 'xue', 'xun',
  'ya', 'yan', 'yang', 'yao', 'ye', 'yi', 'yin', 'ying', 'yo', 'yong', 'you', 'yu', 'yuan', 'yue', 'yun',
  'za', 'zai', 'zan', 'zang', 'zao', 'ze', 'zei', 'zen', 'zeng', 'zha', 'zhai', 'zhan', 'zhang', 'zhao', 'zhe', 'zhei', 'zhen', 'zheng', 'zhi', 'zhong', 'zhou', 'zhu', 'zhua', 'zhuai', 'zhuan', 'zhuang', 'zhui', 'zhun', 'zhuo', 'zi', 'zong', 'zou', 'zu', 'zuan', 'zui', 'zun', 'zuo',
]);

/**
 * Chuẩn hoá 1 âm tiết Pinyin đơn lẻ (ví dụ: "zhòng", "nǚ", "lüè", "de", "shéi/shuí")
 * thành mã âm tiết chuẩn dùng trong kho MP3 Pinyin (ví dụ: "zhong4", "nv3", "lve4", "de5", "shei2").
 */
export function pinyinSyllableToCode(rawSyllable: string): string | null {
  if (!rawSyllable) return null;

  // Nếu có nhiều phương án đọc phân tách bởi "/" (ví dụ "shéi/shuí" hoặc "ér / -r"), lấy phương án đầu tiên
  const firstVariant = rawSyllable.split('/')[0]?.trim() ?? '';
  if (!firstVariant) return null;

  const cleaned = firstVariant
    .toLowerCase()
    .replace(/u:/g, 'ü')
    .replace(/[^a-z0-5āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/g, '');

  if (!cleaned) return null;
  if (cleaned === 'r') return 'er5';

  let tone = 0;
  let base = '';

  for (const ch of cleaned) {
    if (ch >= '1' && ch <= '5') {
      tone = Number(ch);
    } else if (TONE_MARK_MAP[ch]) {
      const [plainVowel, detectedTone] = TONE_MARK_MAP[ch];
      base += plainVowel;
      if (detectedTone > 0) tone = detectedTone;
    } else {
      base += ch;
    }
  }

  // Sau j, q, x, y thì ü được viết chuẩn là u trong kho MP3 Pinyin (ju, qu, xu, yu, yue...)
  if (/^[jqxy]v/.test(base)) {
    base = base[0] + 'u' + base.slice(2);
  }

  // Hỗ trợ âm cuốn lưỡi (儿化音) như "tiáor" -> tách gốc "tiáo" ("tiao2")
  if (!VALID_BASE_SYLLABLES.has(base) && base.endsWith('r') && base.length > 2) {
    const withoutR = base.slice(0, -1);
    if (VALID_BASE_SYLLABLES.has(withoutR)) {
      base = withoutR;
    }
  }

  if (!VALID_BASE_SYLLABLES.has(base)) {
    return null;
  }

  const finalTone = tone >= 1 && tone <= 5 ? tone : 5;
  return `${base}${finalTone}`;
}

/**
 * Tách một từ ghép viết liền bằng Pinyin (ví dụ "nǚpéngyou", "gāoxìng", "duìbuqǐ")
 * thành mảng các mã âm tiết chuẩn (["nv3", "peng2", "you5"]).
 */
function splitJoinedPinyinWord(word: string): string[] {
  const single = pinyinSyllableToCode(word);
  if (single) return [single];

  const normalized = word
    .toLowerCase()
    .replace(/u:/g, 'ü')
    .replace(/[^a-z1-5āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/g, '');

  if (!normalized) return [];

  const memo = new Map<number, string[] | null>();

  function dfs(index: number): string[] | null {
    if (index === normalized.length) return [];
    if (memo.has(index)) return memo.get(index)!;

    // Ưu tiên khớp âm tiết dài nhất trước (maximal munch, tối đa 7 ký tự)
    const maxLen = Math.min(7, normalized.length - index);
    for (let len = maxLen; len >= 1; len--) {
      const candidate = normalized.slice(index, index + len);
      // Bỏ qua nếu tách đôi hai nguyên âm mang dấu thanh riêng biệt vào cùng 1 âm tiết
      let toneMarksCount = 0;
      for (const ch of candidate) {
        if (TONE_MARK_MAP[ch] && TONE_MARK_MAP[ch][1] > 0) toneMarksCount++;
      }
      if (toneMarksCount > 1) continue;

      const code = pinyinSyllableToCode(candidate);
      if (code) {
        const rest = dfs(index + len);
        if (rest !== null) {
          const result = [code, ...rest];
          memo.set(index, result);
          return result;
        }
      }
    }

    memo.set(index, null);
    return null;
  }

  return dfs(0) ?? [];
}

/**
 * Chuyển đổi toàn bộ một từ hoặc cả câu Pinyin (ví dụ: "Mā zhòng má, wǒ fàng mǎ." hoặc "Wǒ de Zhōngwén lǎoshī")
 * sang mảng các mã âm tiết chuẩn (["ma1", "zhong4", "ma2", "wo3", "fang4", "ma3"]).
 */
export function tokenizePinyinToCodes(pinyinText?: string): string[] {
  if (!pinyinText) return [];
  const primary = pinyinText.includes('/') && !pinyinText.includes(' ')
    ? pinyinText.split('/')[0]
    : pinyinText;

  const roughTokens = primary
    .replace(/[’'’-]/g, ' ')
    .replace(/[^a-zA-Z0-5āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙǕǗǙǛÜ\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const codes: string[] = [];
  for (const token of roughTokens) {
    // Xử lý hậu tố cuốn lưỡi như "miàntiáor" -> ["mian4", "tiao2", "er5"] nếu chữ Hán có 3 chữ "面条儿"
    const subCodes = splitJoinedPinyinWord(token);
    codes.push(...subCodes);
  }
  return codes;
}

/**
 * Áp dụng quy tắc biến điệu hai thanh 3 liên tiếp (三声变调: 3 + 3 -> 2 + 3)
 * khi phát âm chuỗi âm tiết Pinyin (ví dụ: ["ni3", "hao3"] -> ["ni2", "hao3"]).
 */
export function applyMandarinToneSandhi(codes: string[]): string[] {
  const result = [...codes];
  for (let i = 0; i < result.length - 1; i++) {
    if (result[i].endsWith('3') && result[i + 1].endsWith('3')) {
      result[i] = result[i].slice(0, -1) + '2';
    }
  }
  return result;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Tạo tài liệu chuẩn W3C SSML <phoneme alphabet="sapi" ph="..."> gắn trực tiếp Pinyin lên từng chữ Hán gốc
 * cho các dịch vụ Neural TTS hỗ trợ SSML (như Azure Cognitive Services Speech).
 * Giữ nguyên 100% chữ Hán gốc (không ép/đánh tráo chữ đồng âm).
 */
export function buildChineseSsmlWithPhonemes(
  hanziText: string,
  pinyinText?: string,
  voiceName = 'zh-CN-XiaoxiaoNeural',
  ratePercent = 0,
): string {
  const codes = tokenizePinyinToCodes(pinyinText);
  const hanziChars = Array.from(hanziText).filter((ch) => /\p{Script=Han}/u.test(ch));

  let bodyXml = '';
  if (codes.length > 0 && codes.length === hanziChars.length) {
    let idx = 0;
    for (const ch of Array.from(hanziText)) {
      if (/\p{Script=Han}/u.test(ch)) {
        const code = codes[idx++];
        const base = code.slice(0, -1);
        const tone = code.slice(-1);
        const sapiPh = `${base} ${tone}`;
        bodyXml += `<phoneme alphabet="sapi" ph="${escapeXml(sapiPh)}">${escapeXml(ch)}</phoneme>`;
      } else {
        bodyXml += escapeXml(ch);
      }
    }
  } else {
    bodyXml = escapeXml(hanziText);
  }

  const rateStr = ratePercent >= 0 ? `+${ratePercent}%` : `${ratePercent}%`;
  return (
    `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="zh-CN">` +
    `<voice name="${escapeXml(voiceName)}">` +
    `<prosody rate="${rateStr}">${bodyXml}</prosody>` +
    `</voice>` +
    `</speak>`
  );
}

/**
 * Dành cho các bộ tổng hợp câu dài (Sentence TTS) không hỗ trợ thẻ SSML <phoneme>:
 * Tự động đối chiếu mã âm tiết Pinyin đã phân tích (ví dụ "zhong4", "hai2", "le4") với từng chữ Hán trong câu
 * để đảm bảo các chữ đa âm (多音字) trong câu luôn được bộ đọc phát âm đúng thanh điệu của Pinyin bài học.
 */
const PHONETIC_CARRIER_BY_CODE: Record<string, Record<string, string>> = {
  种: { zhong4: '众', zhong3: '肿', chong2: '虫' },
  还: { hai2: '孩', huan2: '环' },
  乐: { le4: '勒', yue4: '月' },
  好: { hao3: '好', hao4: '号' },
  少: { shao3: '少', shao5: '少', shao4: '绍' },
  长: { chang2: '常', zhang3: '掌' },
  行: { xing2: '形', hang2: '航' },
  教: { jiao1: '交', jiao4: '叫' },
  觉: { jue2: '决', jiao4: '叫' },
  只: { zhi3: '纸', zhi1: '汁' },
  发: { fa1: '伐', fa4: '法' },
  为: { wei4: '胃', wei2: '围' },
  重: { zhong4: '众', chong2: '虫' },
  都: { dou1: '兜', du1: '督' },
  看: { kan4: '看', kan1: '刊' },
  分: { fen1: '芬', fen4: '奋' },
  作: { zuo4: '做', zuo1: '桌' },
  喂: { wei4: '胃', wei2: '围' },
  号: { hao4: '浩', hao2: '毫' },
};

export function compilePlainTtsTextFromPinyin(hanziText: string, pinyinText?: string): string {
  const codes = tokenizePinyinToCodes(pinyinText);
  const hanziChars = Array.from(hanziText).filter((ch) => /\p{Script=Han}/u.test(ch));

  if (codes.length > 0 && codes.length === hanziChars.length) {
    let idx = 0;
    return Array.from(hanziText)
      .map((ch) => {
        if (!/\p{Script=Han}/u.test(ch)) return ch;
        const code = codes[idx++];
        const carrier = PHONETIC_CARRIER_BY_CODE[ch]?.[code];
        return carrier ?? ch;
      })
      .join('');
  }

  return hanziText;
}
