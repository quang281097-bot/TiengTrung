import { playActivity, rollDay } from '../life/engine';
import { vocabularyQuiz } from '../life/learning';
import { attempt, daily, pick, step, type Game } from '../life/model';

// DoDo saves from before the split may still contain a bedtime question or the
// scripted wake-up sequence. Keep unfinished vocabulary reviews and all other jobs.
const routine = new Set([
  'wake', 'alarm', 'stretch', 'fold', 'slippers', 'curtains', 'find', 'find-paste',
  'brush', 'wash', 'find-bath', 'hands', 'comb', 'change', 'breakfast', 'chore',
  'event', 'living-object', 'leave', 'lock', 'legacy-bath',
]);

export function resumeCity(g: Game): Game {
  if (g.at !== 'home' || g.route || !g.queue.length) return g;
  if (g.queue[0].effect === 'sleep') {
    return { ...g, report: true, queue: [], feedback: '', attempt: attempt() };
  }
  const queue = g.queue.filter(s => !routine.has(s.id) && !s.id.startsWith('review-'));
  if (queue.length === g.queue.length) return g;
  return { ...g, queue, ...(queue[0] !== g.queue[0] && { attempt: attempt(), feedback: '' }) };
}

export function playCity(g: Game, rev: number, key: string, elapsed = 0, timed = true): Game {
  if (g.rev !== rev) return g;
  if (g.report || key === 'sleep' || key === 'tomorrow' || key === 'city-breakfast') {
    if (g.at !== 'home' || g.route || g.queue.length) return g;
    if (g.report ? key !== 'tomorrow' : key === 'tomorrow') return g;
    const next = structuredClone(g);
    next.rev++;
    next.feedback = '';
    next.attempt = attempt();
    if (key === 'sleep') {
      next.time = Math.max(1320, g.time);
      next.report = true;
    } else if (key === 'tomorrow') {
      rollDay(next);
      next.report = false;
      next.time = 390;
      next.weather = pick(next, 6);
      next.today = daily();
      next.today.priceRound = next.day - 1;
      next.queue = vocabularyQuiz(next, false);
    } else {
      if (!canHaveBreakfast(g)) return g;
      next.queue = [step('dodo-breakfast', '早饭吃什么？|Ăn gì buổi sáng nhỉ?', '煎鸡蛋|Trứng ốp la',
        ['鸡蛋面|Mì trứng', '饺子|Sủi cảo', '蛋炒饭|Cơm rang trứng'],
        { room: 'kitchen', art: 'breakfast', type: 'order', free: true, effect: 'breakfast' })];
    }
    return next;
  }
  return playActivity(g, rev, key, elapsed, timed);
}

export const canHaveBreakfast = (g: Game) =>
  g.at === 'home' && g.time < 660 && !g.today.breakfast && !g.today.meal && !g.report && !g.queue.length;
