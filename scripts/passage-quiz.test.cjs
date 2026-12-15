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

for (const level of [2, 3]) {
  test(`HSK${level} passage questions keep hints closed before and after grading`, () => {
    for (let lesson = 1; lesson <= (level === 2 ? 15 : 18); lesson++) {
      const data = require(`../src/data/hsk${level}Lesson${lesson}Data.ts`);
      const bundle = data[`HSK${level}_LESSON_${lesson}_BUNDLE`];
      assert.equal(bundle.textSlides.length, 4);
      for (const { textNumber, activities, isNarrative } of bundle.textSlides) {
        const id = `HSK${level} lesson ${lesson} passage ${textNumber}`;
        const { listening, reading, discussion } = activities;
        assert.equal(listening.length, 2, id);
        assert.ok(reading.length || discussion?.zh, id);
        const questions = [...listening, ...reading];
        for (const { prompt, vi, options, answer } of questions) {
          assert.ok(prompt && vi && options[answer]?.trim(), id);
          assert.equal(new Set(options.map(s => s.trim())).size, options.length, id);
          assert.doesNotMatch(prompt + vi, /[√×→]|Đáp án|[（(][ABC][.:\s]/i, id);
        }
        const render = (answers, showMeaning = true) => renderToStaticMarkup(
          React.createElement(PassageQuiz, { activities, narrative: isNarrative, answers, showMeaning }),
        );
        const initial = render({});
        assert.equal(initial.match(/<fieldset/g)?.length, questions.length, id);
        assert.equal(initial.match(/Gợi ý đáp án/g)?.length, questions.length, id);
        assert.equal(initial.match(/aria-expanded="false"/g)?.length, questions.length, id);
        assert.doesNotMatch(initial, /is-correct|is-wrong|Chính xác!|Chưa đúng/, id);
        assert.ok(initial.includes(listening[0].vi), id);
        assert.ok(!render({}, false).includes(listening[0].vi), id);

        const wrong = (listening[1].answer + 1) % listening[1].options.length;
        const graded = render({ listening: { 0: listening[0].answer, 1: wrong } });
        assert.match(graded, /Đúng 1\/2 câu/, id);
        assert.match(graded, /Chính xác!/, id);
        assert.match(graded, /Chưa đúng/, id);
        assert.doesNotMatch(graded, /Đáp án là|aria-expanded="true"/, id);
        assert.equal(graded.match(/lx-option is-correct/g)?.length, 1, id);
        assert.equal(graded.match(/lx-option is-wrong/g)?.length, 1, id);
      }
    }
  });
}
