const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const ts = require('typescript');

require.extensions['.ts'] = (mod, fileName) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(fileName, 'utf8'), {
    fileName, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  mod._compile(outputText, fileName);
};

const {
  HSK5_EXAM_SUMMARIES, HSK5_SECTION_ORDER, gradeHsk5Attempt, loadHsk5ExamById,
  normalizeChineseSentence, isWritingOrderCorrect,
} = require('../src/data/hsk5ExamsData');

const range = (start, end) => Array.from({ length: end - start + 1 }, (_, i) => start + i);
const chars = (s) => [...normalizeChineseSentence(s)].sort();
const flatten = (groups) => groups.flatMap((group) => group.questions);

for (const paper of range(1, 5)) {
  const id = 'hsk5-2018-0' + paper;
  test(id + ' loads the full paper, recording, transcript and grading data', async () => {
    const summary = HSK5_EXAM_SUMMARIES.find((entry) => entry.id === id);
    assert.equal(summary.index, 30 + paper);
    const exam = await loadHsk5ExamById(id);
    assert.equal(exam.id, id);
    assert.equal(exam.audioUrl, summary.audioUrl);
    assert.equal(exam.sectionDurationsSec.listening, summary.listeningMinutes * 60);
    assert.ok(fs.statSync('public' + exam.audioUrl).size > 1000000);
    assert.ok(summary.hasTranscript);
    for (const group of exam.listening.groups) {
      for (const q of group.questions) {
        assert.ok(q.questionPrompt && (q.transcript || group.sharedTranscript)?.length, q.number);
        assert.equal(q.part, q.number <= 20 ? 1 : 2);
      }
    }

    const { part1Cloze, part2Single, part3Passages } = exam.reading;
    const { part1Order, part2Keyword, part2Picture } = exam.writing;
    for (const group of part1Cloze) {
      assert.deepEqual(group.paragraphs.join('').match(/__\d+__/g),
        group.questions.map((q) => '__' + q.number + '__'));
    }
    const choices = [
      ...flatten(exam.listening.groups), ...flatten(part1Cloze), ...part2Single, ...flatten(part3Passages),
    ];
    const questions = [...choices, ...part1Order, part2Keyword, part2Picture];
    assert.deepEqual(questions.map((q) => q.number), range(1, 100));
    const answers = {};
    for (const q of choices) {
      assert.deepEqual(Object.keys(q.options), ['A', 'B', 'C', 'D']);
      assert.ok(Object.values(q.options).every((s) => s.trim().length));
      assert.match(q.answer, /^[ABCD]$/);
      answers[q.number] = q.answer;
    }
    for (const q of part1Order) {
      for (const answer of q.acceptedAnswers) {
        assert.deepEqual(chars(answer), chars(q.words.join('')));
        assert.ok(isWritingOrderCorrect(answer, q.acceptedAnswers));
      }
      answers[q.number] = q.acceptedAnswers[0];
    }
    assert.equal(part2Keyword.keywords.length, 5);
    assert.ok(fs.statSync('public' + part2Picture.imageUrl).size > 1000);
    answers[99] = part2Keyword.sampleEssay;
    answers[100] = part2Picture.sampleEssay;
    const result = gradeHsk5Attempt(exam, HSK5_SECTION_ORDER, answers);
    assert.deepEqual(result.q99MissingKeywords, []);
    assert.equal(result.totalScore, 300);
    assert.equal(result.answeredCount, 100);
  });
}
