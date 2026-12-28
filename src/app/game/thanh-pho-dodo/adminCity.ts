import { journeyLevels, type Game } from '../life/model';
import { itinerary } from './adventures';
import { startJourneyCity } from './cityGame';
import { catalog } from './cityLife';
import { MISSIONS_50 } from './missions50';
import { quest, questIds } from './quests';
import { pages } from './storyPages';

// Only the server page supplies the authenticated role. This is a separate
// character for checking the city, never a transformation of a player's save.
export function adminCityFor(role?: string): Game | undefined {
  if (role !== 'admin') return;
  const g = startJourneyCity();
  g.xp = journeyLevels[journeyLevels.length - 1];
  g.career = 6;
  g.managed = true;
  g.rep = 100;
  g.business = { stage: 7, design: '暖色', menu: '拿铁', staff: '小李', stock: 10, costs: 71000, revenue: 0 };
  g.dodoMissions50 = { version: 2, completed: MISSIONS_50.map(m => m.id), branch: { stock: 10, revenue: 0, costs: 1000, day: 0 } };
  g.dodoStory = { claimed: pages.length, active: false, marks: [], mistakes: 0, openingDay: g.day };
  g.dodoQuests = {};
  for (const id of questIds) {
    const found = quest(g,id).targets.map(t => t.key);
    g.dodoQuests[id] = { day: g.day, claimed: g.day, found, expanded: true,
      ...(id === 'neighbors' ? { residents: found } : {}) };
  }
  g.dodoLife = { runs: {}, points: {}, chats: {}, owned: ['cat'], worn: ['cat'] };
  for (const job of catalog.values()) {
    const branch = job.scenes.some(scene => scene.paths) ? 0 : undefined;
    g.dodoLife.runs[job.id] = {
      day: g.day, claimed: g.day, wrong: 0, step: itinerary(job, branch).length,
      ...(branch !== undefined ? { branch } : {}),
    };
  }
  return g;
}
