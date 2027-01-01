// node --test scripts/hsk14.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const ts = require('typescript');

require.extensions['.ts'] = (mod, fileName) => {
  const result = ts.transpileModule(fs.readFileSync(fileName, 'utf8'), {
    fileName, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  mod._compile(result.outputText, fileName);
};
const {
  ALL_PAPERS, HSK14_SUMMARIES, HSK30_SUMMARIES, gradePaper, isPaperAnswerCorrect,
  normalizeWriting, paperSections,
} = require('../src/data/hsk14');

function readPaper(code) {
  return JSON.parse(fs.readFileSync('public/hsk/papers/' + code + '.json', 'utf8'));
}

test('Distinct catalogs, counts and section layouts', () => {
  assert.equal(new Set(ALL_PAPERS.map(p => p.id)).size, 44);
  assert.equal(HSK14_SUMMARIES.filter(p => p.hasTranscript).length, 20);
  assert.equal(HSK14_SUMMARIES.reduce((n,p) => n + p.count, 0), 2800);
  assert.deepEqual(HSK30_SUMMARIES.map(p => p.sections.map(s => s.count)),
    [[20,20], [25,25,10], [30,30,10], [32,32,6]]);
  for (const level of [1,2,3,4]) {
    const set = HSK14_SUMMARIES.filter(p => p.level === level);
    assert.equal(set.length, 10);
    for (const p of set) assert.deepEqual(p.sections.map(s => s.count),
      [[20,20], [35,25], [40,30,10], [45,40,15]][level-1]);
  }
});

for (const summary of ALL_PAPERS) {
  test(summary.code + ' has valid assets, prompts, answers, full and individual scores', () => {
    const paper = readPaper(summary.code);
    const sections = paperSections(summary, paper, 'full');
    const answers = {};
    const manual = [];
    assert.equal(paper.code, summary.code);
    assert.equal(paper.questions.length, summary.count);
    assert.ok(fs.statSync('public' + summary.audioUrl).size > 1000000);
    const image = name => {
      const target = 'public/hsk/papers/' + summary.code + '/' + name + '.webp';
      assert.ok(fs.statSync(target).size > 200, target);
    };
    if (summary.version === '3.0' && summary.level >= 3) {
      assert.ok(fs.statSync('public' + summary.audioUrl.replace('.mp3','-speak.mp3')).size > 1000000);
      for (let i = 0; i < (summary.level === 3 ? 5 : 1); i++) image('oral-' + i);
    }
    for (const [i,q] of paper.questions.entries()) {
      const {number:n, options, kind, prompt, transcript} = q;
      const note = summary.code + ' #' + n;
      assert.equal(n, i + 1);
      assert.equal(!!transcript, summary.hasTranscript && i < sections[0].count, note);
      if (summary.version === '3.0' && i >= sections[0].count && i < sections[0].count + sections[1].count) {
        assert.ok(q.explanationVi?.length > 20, note);
      }
      assert.doesNotMatch(JSON.stringify(q), /https?:|digmandarin|\ufffd|H\d{5}|例如：|卷答案|样卷|HSK（/i, note);
      if (kind === 'essay') {
        answers[n] = '我'.repeat(80);
        manual.push(n);
        continue;
      }
      const key = q.answers[0];
      assert.ok(key, note);
      if (kind === 'judge') assert.match(key, /^[√×]$/, note);
      else if (kind === 'order') {
        for (const a of q.answers) assert.deepEqual([...normalizeWriting(a)].sort(), [...options.join('')].sort(), note);
      } else if (kind === 'sequence') assert.equal([...key].sort().join(''), 'ABC', note);
      else if (kind === 'character') {
        assert.equal(key.length, 1);
        assert.match(prompt, /（.+）/, note);
      } else if (kind === 'sentence') assert.ok(key.includes(prompt), note);
      else {
        assert.ok(options?.length >= 3 && options.length <= 6 && options.every(Boolean), note);
        assert.ok(key.length === 1 && 'ABCDEF'.slice(0, options.length).includes(key), note);
      }
      if (kind === 'cloze' || kind === 'fill') assert.match(prompt, /（）/, note);
      if (kind === 'match') assert.ok(prompt && !/[A-F]/.test(prompt), note);
      if (kind === 'choice' && i >= sections[0].count) assert.match(prompt, /.+★.+/, note);
      if (kind === 'pictures') options.forEach((_, j) => image(q.image + (j + (q.offset ?? 0))));
      else if (q.image) image(q.image);
      answers[n] = key;
    }
    for (const mode of ['full', ...sections.map(s => s.key)]) {
      const active = paperSections(summary, paper, mode);
      const perfect = gradePaper(active, answers, manual);
      assert.equal(perfect.totalScore, mode === 'full' ? sections.length * 100 : 100);
      assert.equal(perfect.passed, true);
      assert.equal(gradePaper(active, {}).totalScore, 0);
      assert.equal(gradePaper(active, {}).passed, false);
    }
  });
}

test('Open writing and printed errata', () => {
  const get = (code, n) => readPaper(code).questions[n - 1];
  assert.match(get('H10902', 29).prompt, /天气/);
  const writing = readPaper('HSK30-2').questions.slice(50);
  assert.equal(writing.map(q => q.answers[0]).join(''), 'BDCAF的可好学洗');
  const sentence = get('H41001', 96);
  assert.equal(isPaperAnswerCorrect(sentence, '我写日记。'), false);
  assert.equal(isPaperAnswerCorrect(sentence, '我写日记。', [96]), true);
  assert.equal(isPaperAnswerCorrect(sentence, '我看书。', [96]), false);
  const essay = get('HSK30-4', 70);
  assert.equal(isPaperAnswerCorrect(essay, '我'.repeat(79) + '。', [70]), false);
  assert.equal(isPaperAnswerCorrect(essay, '我'.repeat(80)), false);
  assert.equal(isPaperAnswerCorrect(get('H41001', 86), '会弹钢琴的人 很 羡慕 她'), true);
});
