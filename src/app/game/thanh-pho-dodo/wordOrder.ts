// Chinese keeps the meaning when the two sides of these words trade places,
// and when a time word, 请 or 原来 stands before or after the person.
const joins = ['和', '还是', '又'];
const pairs = [['我', '现在'], ['你', '星期天'], ['大家', '今天'], ['营业额', '本周'],
  ['请', '大家'], ['请', '奶奶'], ['请', '林奶奶'], ['原来', '你'], ['原来', '它们']];

export function sentenceMatches(answers: readonly string[], picks: readonly number[]) {
  const said = picks.map(n => answers[n]);
  const same = (line: readonly string[]) => line.length === said.length && line.every((part, i) => part === said[i]);
  if (same(answers)) return true;
  for (let i = 0; i < answers.length - 1; i++) {
    const [a, b, c] = answers.slice(i, i + 3);
    const swapped = [...answers];
    if (joins.includes(b) && c) [swapped[i], swapped[i + 2]] = [c, a];
    else if (pairs.some(pair => pair.includes(a) && pair.includes(b))) [swapped[i], swapped[i + 1]] = [b, a];
    else continue;
    if (same(swapped)) return true;
  }
  return false;
}
