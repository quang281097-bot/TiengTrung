const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (mod, filename) => mod._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
}).outputText, filename);
const city = '../src/app/game/thanh-pho-dodo/';
const { sentenceMatches } = require(city + 'wordOrder');
const { MISSIONS_50, journeyMissions, mission50Action } = require(city + 'missions50');
const { missionStep } = require(city + 'careerCalls');
const { startJourneyCity } = require(city + 'cityGame');
const { location } = require(city + 'cityLife');

const accepts = (sentence, said) => {
  const answers = sentence.split('/');
  return sentenceMatches(answers, said.split('/').map(part => answers.indexOf(part)));
};

test('Sentences that mean the same are accepted, a changed meaning is not', () => {
  assert.ok(accepts('我/想买/鸡蛋/和/青菜', '我/想买/青菜/和/鸡蛋'));
  assert.ok(accepts('您/在这里喝/还是/带走', '您/带走/还是/在这里喝'));
  assert.ok(accepts('你/星期天/能/帮我/换班吗', '星期天/你/能/帮我/换班吗'));
  assert.ok(accepts('大家/今天/辛苦了/表现/真棒', '今天/大家/辛苦了/表现/真棒'));
  assert.ok(accepts('奶奶/请/吃饭', '请/奶奶/吃饭'));
  assert.ok(accepts('请/大家/入场', '大家/请/入场'));
  assert.ok(accepts('原来/它们/是/一家人', '它们/原来/是/一家人'));
  assert.ok(sentenceMatches(['又', '香', '又', '甜'], [0, 3, 2, 1]));
  assert.ok(!sentenceMatches(['又', '香', '又', '甜'], [1, 0, 2, 3]));
  assert.ok(!accepts('先/倒咖啡/再/加牛奶', '先/加牛奶/再/倒咖啡'));
  assert.ok(!accepts('我/想买/鸡蛋/和/青菜', '鸡蛋/想买/我/和/青菜'));
  assert.ok(!accepts('我/想买/鸡蛋/和/青菜', '我/想买/和/鸡蛋/青菜'));
  assert.ok(!accepts('本周/营业额/比/上周/增长了', '上周/营业额/比/本周/增长了'));
  for (const mission of MISSIONS_50) for (const { mode, answers } of mission.steps)
    if (mode === 'arrange') assert.ok(sentenceMatches(answers, answers.map((_, i) => i)));
});

test('Mission 3 moves on after either natural order and counts a wrong one', () => {
  const step = MISSIONS_50[2].steps.findIndex(s => s.answers.includes('想买'));
  const { x, y } = location('market').point;
  const answer = input => {
    const g = startJourneyCity();
    g.dodoMissions50 = { version: 2, completed: [1, 2], active: { id: 3, step, wrong: 0, inspected: true, planned: true } };
    assert.ok(mission50Action(g, ['dodo:m50:solve:3', step, x, y, input].join(':')));
    return g.dodoMissions50.active;
  };
  assert.equal(answer('0,1,4,3,2').step, step + 1);
  assert.deepEqual([answer('4,1,2,3,0').step, answer('4,1,2,3,0').wrong], [step, 1]);
});

test('Every phone call on every day has three different choices or a positive result', () => {
  for (const path of ['cafe', 'market', 'farm', 'fashion']) {
    const g = startJourneyCity();
    g.dodoMissions50.path = path;
    for (const mission of journeyMissions(g)) mission.steps.forEach((entry, i) => {
      if (!entry.call) return;
      for (let day = 1; day <= 15; day++) {
        const step = missionStep(mission, i, day);
        if (step.mode === 'number') assert.ok(Number(step.answers[0]) > 0, mission.id + ' ' + step.line.text);
        else assert.equal(new Set(step.answers).size, 3, mission.id + ' ' + step.answers);
      }
    });
  }
});
