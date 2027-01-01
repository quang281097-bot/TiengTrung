import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const counts = { sections: 0, words: 0, names: 0, audio: 0 };
const validText = (value, field) => assert.ok(typeof value === 'string' && value.trim(), field);
const writing = 'public/lessons/hsk4-writing';
const shapes = JSON.parse(readFileSync(join(writing, 'components.json'), 'utf8'));
const covered = new Set();
const extra = { lines: 0, prompts: 0, photos: 0, blanks: 0, writing: 0, grammarExercises: 0 };
const questions = new Set();
const supplements = { tips: 0, dialogues: 0, blanks: 0 };
const dialoguePrompts = new Set();

function checkDialogues({ page, items, editorNote }, lastGrammarPage, nextPage, label) {
  const pages = page.split('–').map(Number);
  assert.ok(pages.length === 1 || pages.length === 2, label);
  assert.ok(pages.every((p, i) => Number.isInteger(p) && p >= lastGrammarPage
    && p === pages[0] + i && p <= nextPage), label);
  if (editorNote !== undefined) validText(editorNote, label);
  assert.equal(items.length, 3, label);
  for (const { turns, accepted } of items) {
    assert.equal(turns.length, 2, label);
    const prompt = turns.map(turn => turn.zh).join('');
    for (const { zh, pinyin, vi } of turns) {
      assert.match(zh, /[。？！]$/, label);
      assert.doesNotMatch(zh, /[~＿]/, label);
      for (const text of [pinyin, vi]) {
        validText(text, label);
        assert.equal(text.split('___').length, zh.split('_').length, label);
      }
    }
    assert.ok(!dialoguePrompts.has(prompt), label);
    dialoguePrompts.add(prompt);
    assert.equal(accepted.length, prompt.split('_').length - 1, label);
    assert.ok(accepted.length > 0, label);
    for (const choices of accepted) {
      assert.ok(choices.length > 0, label);
      for (const choice of choices) assert.match(choice, /\p{Script=Han}/u, label);
    }
    supplements.blanks += accepted.length;
    supplements.dialogues++;
  }
}

function checkGrammar(practice, label) {
  const { prompt, choices, answer, parts, meaningVi } = practice;
  assert.equal(prompt.split('＿＿').length, 2, label);
  assert.equal(choices.length, 3, label);
  assert.equal(new Set(choices).size, choices.length, label);
  choices.forEach(choice => validText(choice, label));
  assert.ok(Number.isInteger(answer) && choices[answer], label);
  assert.ok(parts.length >= 3 && parts.length <= 7, label);
  parts.forEach(piece => validText(piece, label));
  validText(meaningVi, label);
  for (const sentence of [prompt.replace('＿＿', choices[answer]), parts.join('')]) {
    assert.match(sentence, /[。？！]$/, label);
    assert.ok(!questions.has(sentence), label);
    questions.add(sentence);
    extra.grammarExercises++;
  }
}

function checkOptions({ choices, answers }, length) {
  assert.equal(choices.length, length);
  assert.equal(new Set(choices).size, length);
  choices.forEach(value => validText(value, 'Lựa chọn'));
  assert.deepEqual([...answers].sort(), choices.map((_, i) => i));
}

for (let lesson = 1; lesson <= 20; lesson++) {
  const book = JSON.parse(readFileSync(join('src/data/hsk4', lesson + '.json'), 'utf8'));
  assert.equal(book.lessonNumber, lesson);
  assert.equal(book.volume, lesson <= 10 ? '4A' : '4B');
  const [start, end] = book.pageRange.split('–').map(Number);
  assert.ok(start > 0 && start < end);
  assert.equal(book.sections.length, 4);
  const ink = JSON.parse(readFileSync(join(writing, lesson + '.json'), 'utf8'));
  const { goals, warmup, comprehensive: task } = book;
  assert.equal(goals.length, 3);
  goals.forEach(value => validText(value, 'Mục tiêu'));
  checkOptions(warmup, lesson === 5 ? 4 : 6);
  if (lesson === 5) checkOptions(warmup.flavors, 4);
  assert.equal(warmup.prompts.length, 2);
  for (const question of warmup.prompts) {
    validText(question.hanzi, 'Câu hỏi khởi động');
    validText(question.meaningVi, 'Bản dịch câu hỏi');
    extra.prompts++;
  }
  assert.ok(task.pages[0] >= start && task.pages[1] <= end && task.pages[1] > task.pages[0]);
  assert.equal(task.banks.length, 2);
  for (const bank of task.banks) {
    checkOptions(bank, lesson <= 10 ? 5 : 6);
    assert.equal(bank.questions.length, bank.choices.length);
    for (const sentence of bank.questions) {
      assert.equal(sentence.split('~').length, 2, sentence);
      extra.blanks++;
    }
  }
  checkOptions(task.paragraph, 4);
  assert.equal(task.paragraph.text.split('~').length, 5);
  extra.blanks += 4;
  assert.equal(task.pictures.length, 3);
  assert.equal(task.examples.length, 3);
  for (const [i, word] of task.pictures.entries()) {
    validText(word, 'Từ gợi ý');
    assert.ok(task.examples[i].includes(word), task.examples[i]);
    extra.writing++;
  }
  for (const [kind, list] of [['warm', warmup.answers], ['sentence', task.pictures]]) {
    for (const i of list.keys()) {
      const version = kind === 'sentence' ? '-v2' : '';
      const asset = join('public/lessons/hsk4-practice', `${lesson}-${kind}-${i+1}${version}.webp`);
      assert.ok(statSync(asset).size > 500, asset);
      extra.photos++;
    }
  }
  for (const key of ['titleZh', 'titleVi', 'titlePinyin']) validText(book[key], key);
  for (const [i, part] of book.sections.entries()) {
    const label = `Bài ${lesson}, bài khóa ${i + 1}`;
    counts.sections++;
    assert.ok(part.page >= start && part.page <= end, label);
    const { lineIndex, markers, form, category, sourcePages, explanation } = part.grammar;
    for (const value of [part.title, part.summaryVi, form, category]) {
      validText(value, label);
    }
    assert.ok(part.lines.length && part.words.length >= 5, label);
    assert.ok(Array.isArray(explanation) && explanation.length > 0, label);
    explanation.forEach(point => validText(point, label));
    assert.ok(sourcePages.length === 1 || sourcePages.length === 2, label);
    assert.ok(sourcePages.every((page, offset) => Number.isInteger(page)
      && page >= part.page && page <= end && page === sourcePages[0] + offset), label);
    const nextPart = book.sections[i + 1];
    if (nextPart) assert.ok(sourcePages.at(-1) <= nextPart.page, label);
    if (i < 2) checkDialogues(part.grammar.dialoguePractice, sourcePages.at(-1), nextPart.page, label);
    else assert.equal(part.grammar.dialoguePractice, undefined, label);
    assert.match(part.grammar.drill.prompt, /＿＿/, label);
    validText(part.grammar.drill.answer, label);
    validText(part.grammar.drill.meaningVi, label);
    checkGrammar(part.grammar.practice, label);
    assert.ok(markers.length && markers.every(m => m && part.lines[lineIndex]?.hanzi.includes(m)), label);
    for (const line of part.lines) {
      validText(line.meaningVi, label);
      if (line.xiaoyuTip) {
        const { page, hanzi, pinyin, meaningVi, editorNote } = line.xiaoyuTip;
        assert.ok(Number.isInteger(page) && page >= start && page <= end, label);
        assert.match(hanzi, /\p{Script=Han}/u, label);
        validText(pinyin, label);
        validText(meaningVi, label);
        if (editorNote !== undefined) validText(editorNote, label);
        supplements.tips++;
      }
      extra.lines++;
    }
    if (i < 2) assert.ok(part.lines.some((line) => line.speaker), label);
    for (const item of [...part.lines, ...part.words]) {
      assert.match(item.hanzi, /\p{Script=Han}/u, label);
      validText(item.pinyin, label);
      assert.doesNotMatch(item.pinyin, /\p{Script=Han}|undefined/u, label);
    }
    assert.equal(new Set(part.words.map((word) => word.hanzi)).size, part.words.length, label);
    for (const word of part.words) {
      validText(word.meaningVi, label);
      for (const ch of word.hanzi.match(/\p{Script=Han}/gu)) {
        covered.add(ch);
        const data = ink[ch];
        assert.ok(data?.strokes.length && shapes[ch]?.radical && shapes[ch]?.layout, ch);
        assert.equal(data.strokes.length, data.medians.length, ch);
        assert.equal(data.strokes.length, data.types.length, ch);
        assert.ok(data.medians.every(path => path.length >= 2 && path.every(pair => pair.length === 2 && pair.every(Number.isFinite))), ch);
        assert.ok(shapes[ch].parts.every(p => p.steps.length && p.steps.every(step => data.strokes[step-1])), ch);
      }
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
assert.deepEqual(supplements, { tips: 18, dialogues: 120, blanks: 138 });
console.log('HSK 4', counts, extra, supplements, { characters: covered.size });

