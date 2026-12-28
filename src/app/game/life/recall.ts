import type { Phrase } from '../gameWords';
import { pick, word, type Game, type Step } from './model';

// A recall submission can only reopen the question. It is never an answer.
export const recallText = (line: Phrase) => line.text.replace(/[^\p{Script=Han}a-zA-Z0-9]/gu, '');
export const recallKey = (line: Phrase) => '@recall=' + recallText(line);

// Shuffle a copy without advancing the city's inventory or customer RNG.
export function shuffled<T>(values: T[], seed: number) {
  const random = { seed: Math.imul(seed, 2654435761) };
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = pick(random, i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Keep the number of taps manageable even for longer street conversations.
export function recallTiles(line: Phrase, seed: number) {
  const text = recallText(line);
  const size = Math.max(1, Math.ceil(text.length / 6));
  const parts = [];
  for (let i = 0; i < text.length; i += size) parts.push(text.slice(i, i + size));
  const spare = shuffled([...'我你他她有不去来好要给小大上下'].filter(c => !text.includes(c)), seed);
  const tiles = shuffled([...parts, ...spare.slice(0, Math.max(0, 5 - parts.length))], seed + 1);
  if (tiles.slice(0, parts.length).join('') === text) tiles.push(tiles.shift()!);
  return { tiles, count: parts.length };
}

// Store door and timed question locks for the day, even if the player leaves.
export function needsRecall(g: Game, s: Step) {
  return g.today.recalls?.includes(s.id) ?? false;
}

export function requireRecall(g: Game, s: Step) {
  (g.today.recalls ??= []).push(s.id);
}

export function recallLine(s: Step) {
  const answer = s.choices.find(c => c.text === s.answer);
  if (s.type === 'hunt' && answer) return word('请买' + answer.text + '。|Hãy mua ' + answer.vi.toLowerCase() + '.');
  if (answer && (s.id === 'dodo-apology' || s.id === 'dodo-situation' || s.id === 'dodo-review' || recallText(s.prompt).length < 2)) return answer;
  return s.prompt;
}

export function finishRecall(g: Game, s: Step, input: string) {
  if (!needsRecall(g, s) || input !== recallKey(recallLine(s))) return false;
  g.today.recalls = g.today.recalls!.filter(id => id !== s.id);
  if (s === g.queue[0]) {
    g.attempt.misses = Math.max(1, g.attempt.misses);
    if (s.type !== 'hunt') s.choices = shuffled(s.choices, g.rev);
    g.feedback = 'Đã ghép đúng. Hãy trả lời lại nhé!';
  }
  return true;
}
