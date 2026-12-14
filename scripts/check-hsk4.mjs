import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const counts = { sections: 0, words: 0, names: 0, audio: 0 };
const validText = (value, field) => assert.ok(typeof value === 'string' && value.trim(), field);

for (let lesson = 1; lesson <= 20; lesson++) {
  const book = JSON.parse(readFileSync(join('src/data/hsk4', lesson + '.json'), 'utf8'));
  assert.equal(book.lessonNumber, lesson);
  assert.equal(book.volume, lesson <= 10 ? '4A' : '4B');
  const [start, end] = book.pageRange.split('–').map(Number);
  assert.ok(start > 0 && start < end);
  assert.equal(book.sections.length, 4);
  for (const key of ['titleZh', 'titleVi', 'titlePinyin']) validText(book[key], key);
  for (const [i, part] of book.sections.entries()) {
    const label = `Bài ${lesson}, bài khóa ${i + 1}`;
    counts.sections++;
    assert.ok(part.page >= start && part.page <= end, label);
    for (const value of [part.title, part.summaryVi, part.grammar.form, part.grammar.explanation]) {
      validText(value, label);
    }
    assert.ok(part.lines.length && part.words.length >= 5, label);
    if (i < 2) assert.ok(part.lines.some((line) => line.speaker), label);
    for (const item of [...part.lines, ...part.words]) {
      assert.match(item.hanzi, /\p{Script=Han}/u, label);
      validText(item.pinyin, label);
      assert.doesNotMatch(item.pinyin, /\p{Script=Han}|undefined/u, label);
    }
    assert.equal(new Set(part.words.map((word) => word.hanzi)).size, part.words.length, label);
    for (const word of part.words) {
      validText(word.meaningVi, label);
      if (word.proper) counts.names++;
      else counts.words++;
    }
    const { prompt, options, answer } = part.comprehension;
    validText(prompt, label);
    assert.equal(options.length, 4, label);
    assert.equal(new Set(options).size, 4, label);
    assert.ok(Number.isInteger(answer) && options[answer], label);
    for (const track of [i * 2 + 1, i * 2 + 2]) {
      const file = join('public/audio/hsk4', `${lesson}-${track}.mp3`);
      assert.ok(statSync(file).size > 1024, file);
      counts.audio++;
    }
  }
}
assert.deepEqual(counts, { sections: 80, words: 796, names: 26, audio: 160 });
console.log('HSK 4', counts);

