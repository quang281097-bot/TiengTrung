import { miss, reward } from '../life/learning';
import { attempt, step, type Game, type Step } from '../life/model';
import { cityArea, nearby, venues } from './districts';

const lessons = new Map<string, Step>();
export function lesson(id: string, day: number) {
  const { terms, request } = venues[id];
  const index = (day - 1) % terms.length;
  const key = 'dodo-visit-' + id + '-' + index;
  const cached = lessons.get(key);
  if (cached) return cached;
  const term = terms[index];
  const [zh, vi] = term.split('|');
  const [sentence, meaning] = request.split('|');
  const item = step(key, sentence.replace('。', zh + '。') + '|' + meaning + vi + '.',
    term, terms.filter(t => t !== term), { room: 'street', type: 'talk', xp: 20 });
  lessons.set(key, item);
  return item;
}

export function visitXp(g: Game, id: string) {
  const item = lesson(id, g.day);
  return g.today.earned[item.id + '/' + item.answer] || 0;
}

// Short interactions stay on the map. They cannot replace an active order or change the last interior.
export function answerVisit(g: Game, key: string) {
  const [, , id, x, y, answer] = key.split(':');
  if (!Object.hasOwn(venues, id) || g.report || g.bill || g.route || g.queue.length) return false;
  const p = { x: Number(x), y: Number(y) };
  if (!cityArea.onPath(p) || nearby(p) !== id || visitXp(g, id)) return false;
  const item = lesson(id, g.day);
  if (!item.choices.some(c => c.text === answer)) return false;
  g.attempt.misses = g.today.errors[item.answer] || 0;
  if (answer === item.answer) reward(g, item, answer, 0);
  else miss(g, item, answer, 0);
  g.attempt = attempt();
  return true;
}
