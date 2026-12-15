// Run with node --test scripts/passage-quiz.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const ts = require('typescript');

for (const ext of ['.ts', '.tsx']) {
  require.extensions[ext] = (mod, fileName) => {
    const { outputText } = ts.transpileModule(fs.readFileSync(fileName, 'utf8'), {
      fileName,
      compilerOptions: {
        esModuleInterop: true,
        jsx: ts.JsxEmit.ReactJSX,
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    });
    mod._compile(outputText, fileName);
  };
}
require.extensions['.css'] = mod => { mod.exports = {}; };

const PassageQuiz = require('../src/components/practice/PassageQuiz').default;
const GrammarDialogues = require('../src/components/practice/GrammarDialogues').default;

test('Complete the dialogues follows the HSK2 and HSK3 textbook pages and keeps answers private', () => {
  const pages = {
    2: [[3,5,6], [12,14,16], [21,23,25], [31,33,34], [39,41,43], [48,50,52], [58,60,61],
      [66,68,70], [75,77,79], [86,88,90], [95,97,99], [104,106,108], [114,116,118], [123,125,127], [132,134,136]],
    3: [[,5], [,,15], [,,24], [], [,42], [], [,61,,64], [,,72], [,80], [], [97,,100,102], [],
      [117,,121], [126,128,129], [,137], [,,150,151], [,158,,161], [,,169]],
  };
  let exercises = 0, gaps = 0;
  for (const level of [2, 3]) {
    for (const [i, expected] of pages[level].entries()) {
      const lesson = i + 1;
      const data = require(`../src/data/hsk${level}Lesson${lesson}Data.ts`);
      const { textSlides } = data[`HSK${level}_LESSON_${lesson}_BUNDLE`];
      for (const slide of textSlides) {
        const page = expected[slide.textNumber - 1];
        const practice = slide.grammarPoints?.[0]?.dialoguePractice;
        const id = `HSK${level} L${lesson} T${slide.textNumber}`;
        assert.equal(Boolean(practice), Boolean(page), id);
        if (!practice) continue;
        assert.equal(parseInt(practice.page, 10), page, id);
        assert.equal(practice.items.length, 3, id);
        assert.doesNotMatch(slide.grammarPoints[0].extraNoteZh || '', /完成对话|回答例/, id);
        const fields = {};
        for (const [row, { turns, accepted }] of practice.items.entries()) {
          assert.ok(turns.length >= 2 && accepted.length > 0, id);
          let count = 0;
          for (const { zh, pinyin, vi } of turns) {
            const blanks = zh.split('_').length - 1;
            assert.ok(zh && pinyin && vi, id);
            assert.equal(pinyin.split('___').length - 1, blanks, id);
            assert.equal(vi.split('___').length - 1, blanks, id);
            count += blanks;
          }
          assert.equal(count, accepted.length, id);
          accepted.forEach((list, slot) => {
            assert.ok(list.length && list.every(value => value.trim()), id);
            fields[`${row}-${slot}`] = ' ' + list[0] + '。';
          });
        }
        const render = (attempt, show = true) => renderToStaticMarkup(React.createElement(GrammarDialogues, {
          practice, attempt, showPinyin: show, showMeaning: show,
        }));
        const initial = render();
        const count = Object.keys(fields).length;
        assert.equal(initial.match(/<input/g)?.length, count, id);
        assert.equal(initial.match(/value=""/g)?.length, count, id);
        assert.match(initial, /Complete the dialogues\./, id);
        assert.doesNotMatch(initial, /data-match=|Gợi ý đáp án|Khớp mẫu/, id);
        assert.doesNotMatch(render(undefined, false), /tb-ex-py|tb-ex-vi/, id);
        const graded = render({ fields, checked: true });
        assert.match(graded, /Khớp mẫu 3\/3 hội thoại/, id);
        const missed = render({ fields: { ...fields, '0-0': '错错错' }, checked: true });
        assert.match(missed, /Khớp mẫu 2\/3 hội thoại/, id);
        assert.doesNotMatch(missed, /Gợi ý đáp án|Đáp án đúng/, id);
        exercises++;
        gaps += count;
      }
    }
  }
  assert.deepEqual([exercises, gaps], [67, 216]);
});

test('HSK1 follow-up answers and tone keys are separate from visible instructions', () => {
  const { getHsk1WorkbookFullLesson } = require('../src/data/hsk1WorkbookFullCatalog.ts');
  for (let lesson = 4; lesson <= 15; lesson++) {
    const data = require(`../src/data/hsk1Lesson${lesson}Data.ts`);
    for (const slide of data[`HSK1_L${lesson}_TEXT_SLIDES`]) {
      for (const activity of slide.activities.filter(a => a.zh.includes('根据课文内容回答问题'))) {
        assert.equal(activity.suggestedAnswers.length, 2);
        assert.doesNotMatch(activity.vi, /\?\s*\((?!\d+\))/);
        for (const answer of activity.suggestedAnswers) {
          assert.ok(answer.trim() && !activity.vi.includes(answer));
        }
      }
    }
    for (const block of getHsk1WorkbookFullLesson(lesson).classroomBlocks) {
      if (block.tableHeaders?.[1].includes('Đáp án')) assert.ok(block.answerColumn, block.id);
    }
  }
});

test('HSK1 retains textbook choices without hints or explanations', () => {
  const { HSK1_TEXTBOOK_EXTRAS } = require('../src/data/hsk1TextbookExtras');
  const { ListeningCheckWidget } = require('../src/components/practice/Hsk1TextbookInteractiveBlocks');
  let count = 0;
  for (const [lesson, { listeningChecks }] of Object.entries(HSK1_TEXTBOOK_EXTRAS)) {
    for (const check of listeningChecks ?? []) {
      const initial = renderToStaticMarkup(React.createElement(ListeningCheckWidget, {
        check, lessonNumber: Number(lesson), showPinyin: true, showMeaning: true,
      }));
      assert.doesNotMatch(initial, /Gợi ý đáp án|aria-expanded=/);
      for (const q of check.questions) {
        assert.ok(initial.includes(q.promptZh));
        assert.ok(!initial.includes(q.explanationVi));
        for (const { key } of q.options) assert.ok(initial.includes('tb-ex-opt-key">' + key + '</span>'));
        count++;
      }
    }
  }
  assert.ok(count > 0);
});

for (const level of [2, 3]) {
  test(`HSK${level} presents two A/B/C listening questions per passage and grades only on submit`, () => {
    for (let lesson = 1; lesson <= (level === 2 ? 15 : 18); lesson++) {
      const data = require(`../src/data/hsk${level}Lesson${lesson}Data.ts`);
      const bundle = data[`HSK${level}_LESSON_${lesson}_BUNDLE`];
      assert.equal(bundle.textSlides.length, 4);
      for (const { textNumber, activities, isNarrative, audioTrackLabel } of bundle.textSlides) {
        const id = `HSK${level} lesson ${lesson} passage ${textNumber}`;
        const { listening, reading, discussion } = activities;
        assert.equal(listening.length, 2, id);
        assert.ok(reading.length || discussion?.zh, id);
        const questions = [...listening, ...reading];
        for (const { prompt, pinyin, vi, options, answer } of questions) {
          assert.ok(prompt && pinyin && vi && options[answer], id);
          assert.equal(new Set(options.map(([zh]) => zh.trim())).size, options.length, id);
          assert.ok(options.every(([zh, py]) => zh.trim() && py.trim()), id);
          assert.doesNotMatch(prompt + vi, /[√×→]|Đáp án|[（(][ABC][.:\s]/i, id);
        }
        for (const q of listening) {
          assert.equal(q.options.length, 3, id);
          assert.ok(q.prompt.includes('（ ）') && q.pinyin.includes('( )') && q.vi.includes('( )'), id);
        }

        const render = (answers, showMeaning = true, showPinyin = true) => renderToStaticMarkup(
          React.createElement(PassageQuiz, {
            activities, narrative: isNarrative, audioTrackLabel, onPlay() {}, answers, showMeaning, showPinyin,
          }),
        );
        const initial = render({});
        assert.equal(initial.match(/tb-listening-q-card/g)?.length, questions.length, id);
        assert.doesNotMatch(initial, /Gợi ý đáp án|aria-expanded=/, id);
        assert.doesNotMatch(initial, /is-correct|is-wrong|Chính xác!|Chưa đúng/, id);
        const audio = initial.split('</section>')[0];
        assert.ok(audio.includes(audioTrackLabel + '.mp3'), id);
        assert.match(audio, /听两遍(课文|对话)，选择正确答案。/, id);
        assert.equal(audio.match(/tb-ex-choice-btn/g)?.length, 6, id);
        assert.equal(audio.match(/tb-ex-opt-py/g)?.length, 6, id);
        assert.equal(audio.match(/tb-ex-py/g)?.length, 2, id);
        for (const key of 'ABC') {
          assert.equal(audio.split('tb-ex-opt-key">' + key + '</span>').length, 3, id);
        }
        assert.ok(initial.includes(listening[0].vi), id);
        assert.ok(!render({}, false).includes(listening[0].vi), id);
        assert.doesNotMatch(render({}, true, false), /tb-ex-opt-py|tb-ex-py/, id);
        const selected = { 0: listening[0].answer, 1: (listening[1].answer + 1) % 3 };
        const picked = render({ listening: { selected, submitted: false } });
        assert.equal(picked.match(/aria-pressed="true"/g)?.length, 2, id);
        assert.doesNotMatch(picked, /is-correct|is-wrong|Đúng \d|Chính xác!|Chưa đúng/, id);
        const graded = render({ listening: { selected, submitted: true } });
        assert.match(graded, /Đúng 1\/2 câu/, id);
        assert.match(graded, /Chính xác!/, id);
        assert.match(graded, /Chưa đúng/, id);
        assert.match(graded, /Làm lại/, id);
        assert.doesNotMatch(graded, /Đáp án là|Gợi ý đáp án|aria-expanded=/, id);
        assert.equal(graded.match(/is-picked is-correct/g)?.length, 1, id);
        assert.equal(graded.match(/is-picked is-wrong/g)?.length, 1, id);
      }
    }
  });
}

test('HSK quizzes mark a wrong choice without revealing the key', () => {
  const QuizQuestion = require('../src/components/practice/QuizQuestion').default;
  const wrong = renderToStaticMarkup(React.createElement(QuizQuestion, {
    index: 0, question: { prompt: '我想喝（ ）。', options: ['水', '书'], answer: 0 },
    selected: 1, showCorrectAnswer: false,
  }));
  assert.match(wrong, /Chưa đúng/);
  assert.doesNotMatch(wrong, /Gợi ý đáp án|Đáp án là|is-correct/);
});

test('HSK4 grammar and picture exercises do not offer sample answers', () => {
  const { Comprehensive } = require('../src/components/practice/Hsk4Exercises');
  const Practice = require('../src/components/practice/Hsk4GrammarPractice').default;
  const { hsk4LessonNumbers } = require('../src/data/hsk4Catalog');
  for (const number of hsk4LessonNumbers) {
    const lesson = require(`../src/data/hsk4/${number}.json`);
    const markup = renderToStaticMarkup(React.createElement(Comprehensive, { lesson }));
    assert.doesNotMatch(markup, /Gợi ý đáp án|Xem câu tham khảo/);
    assert.equal(markup.match(/<textarea/g)?.length, lesson.comprehensive.pictures.length);
    for (const { grammar } of lesson.sections) {
      const retry = renderToStaticMarkup(React.createElement(Practice, {
        grammar, meaning: true, attempt: { order: [], checked: true },
      }));
      assert.match(retry, /Thứ tự chưa khớp/);
      assert.doesNotMatch(retry, /Gợi ý đáp án|Xem câu mẫu/);
    }
  }
});
