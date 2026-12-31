import { catCommands } from './petCare';
import { gate, invest, launchStep, nextProject, sale } from '../life/business';
import { afternoon, assignShift, atCounter, jobs, lateCost, lunchTime, morning, schedule, wages } from '../life/career';
import { menu as cafeMenu } from '../life/counter';
import { changeCart, cost, dishes, firstMeal, missing, plan, recipe, storageCommands } from '../life/kitchen';
import { addTime, attempt, clamp, clock, daily, elapsedTime, level, money, pick, profile, skill, teaTables, wakeTime, word,
  type Command, type Game, type Mode } from '../life/model';
import { spending, ticketBudget } from '../life/payment';
import { consumed, meals, teas } from '../life/social';
import { entranceAt } from './districts';
import { recordCrossing } from './crossings';
import { enterOnFoot, lineFor, locations } from '../life/travel';
import { debit, total } from '../life/wallet';
import { observeField } from './missionField';
import { endFarmDay, farmCare, missingStock } from './farm';
import { restoreWorld, waterAfterRain, worldAction } from './openCity';
import { markTarget, questAction, restoreQuests } from './quests';
import { answerVisit, visitXp } from './visits';
import { lifeAction, restoreLife } from './cityLife';
import { mission50Action, restoreMissions50, syncGrocerySteps } from './missions50';
import { tradeOf } from './professions';
import { restoreSeasons, seasonAction, seasons } from './seasons';
import { chooseAvatar, type Avatar } from './avatar';
import { restoreBoutique, sku } from './boutique';
import { waiting } from './letters';
import { restoreStory, storyAction, storyFind, storyView, updateStory } from './windowStory';
import { fruitCount, fruitTask } from './fruitOrder';
import { observeMistake, restoreStudy, studyAction } from './cityStudy';
import { breakfast, currentInteraction, interact, kitchen, market, menuLesson, openShift, purchase, review, reviewList } from './interactions';
import { lessonSize, menuReady, reviewingMenu } from './cafeLesson';

export { cafeMenu };

export function startCity(seed = 21) {
  const g = profile(seed);
  assignShift(g);
  return g;
}

// New players follow the journey. Existing standalone city saves keep their
// activity unlocks until they start a journey mission.
export function startJourneyCity(seed = 21): Game {
  const g: Game = { ...profile(seed), dodoMissions50: { version: 2, completed: [] },
    dodoLife: { runs: {}, points: {}, chats: {}, owned: ['cat'], worn: ['cat'] }, catFood: 3 };
  assignShift(g);
  return g;
}

// Start on the home street with only the clothes visible in the mirror.
export function startAvatarTrial(source: Game, avatar: Avatar): Game {
  const game = startJourneyCity();
  const outfit = source.dodoSeasons?.boutique?.wearing;
  if (outfit && avatar.style !== 'pixel') {
    const boutique = restoreBoutique(undefined, game.day);
    boutique.wearing = [...outfit];
    boutique.owned = [...new Set([...boutique.owned, ...outfit.map((id, i) => sku(i, id))])];
    game.dodoSeasons = { ...seasons(game), boutique };
  }
  return chooseAvatar(game, avatar);
}

export function restartCity(previous: Game, seed = 21): Game {
  // Invalidate any pending input from the previous run, even on its first day.
  return { ...startJourneyCity(seed), rev: previous.rev + 1,
    ...(previous.dodoAvatar !== undefined ? { dodoAvatar: previous.dodoAvatar } : {}) };
}

export function resumeCity(saved: Game): Game {
  let g = restoreSeasons(restoreWorld(restoreMissions50(restoreLife(restoreStudy(restoreStory(restoreQuests(saved)))))));
  if (schedule(g).waiting && g.today.shift) g = { ...g, today: { ...g.today, shift: 0 } };
  if (g.today.shift !== morning && g.today.shift !== afternoon && !(schedule(g).off && g.today.shift === 0)) {
    g = { ...g, today: { ...g.today } };
    if (g.today.service.guests) g.today.shift = g.time >= afternoon ? afternoon : morning;
    else assignShift(g);
  }
  const live = !g.route && !g.report && currentInteraction(g);
  const stale = !!(g.route || ((g.queue.length || g.bill) && !live));
  if (!stale && !g.unlocked.length) return g;
  const clean = { ...g, unlocked: [] };
  if (!stale) return clean;
  // Money and groceries are committed only on settlement. An unfinished cash
  // tray can be dismissed safely. Keep the basket, earned wages and actual stock.
  return {
    ...clean, report: g.report || (g.at === 'home' && g.queue[0]?.effect === 'sleep'),
    route: null, bill: null, queue: [], attempt: attempt(), feedback: '', prepared: [],
    today: { ...g.today, till: {} },
  };
}

export const canHaveBreakfast = (g: Game) =>
  g.at === 'home' && g.time < 660 && !g.today.breakfast && !g.today.meal && !g.report && !g.queue.length;

function wake(g: Game) {
  endFarmDay(g);
  g.day++;
  if(g.dodoSeasons)g.dodoSeasons=restoreSeasons(g).dodoSeasons;
  g.time = wakeTime;
  g.energy = 100;
  g.fullness = clamp(g.fullness - 20);
  g.mood = clamp(g.mood + 5);
  g.report = false;
  g.weather = pick(g, 6);
  waterAfterRain(g);
  g.today = daily();
  const mail=g.dodoSeasons?.mail;
  if(mail && waiting(mail,g.day).length){
    g.feedback='Có thư từ người quen. Mở Hôm nay → Hộp thư để đọc.';
    g.today.incidents.push(g.feedback);
  }
  const theft = g.dodoWorld?.farm?.theft;
  if (theft?.day === g.day) {
    g.feedback = 'Nông trại có trộm! Mất '+missingStock(theft)+'. Về trại xem dấu chân ở quầy giống.';
    g.today.incidents.push(g.feedback);
  }
  assignShift(g);
  g.today.priceRound = g.day - 1;
  const costs = g.transactions.filter(t => t.day >= g.day - 3 && ['购物', '车票'].includes(t.label));
  g.reserve = level(g) >= 7 ? Math.max(1000, costs.reduce((sum, t) => sum - t.sum, 0)) : 1000;
}

// The city map is authoritative. Transport changes location directly and never
// creates a list of street questions, directions, alarms or lock prompts.
function ride(g: Game, dest: string, mode: Mode) {
  const [x, y] = locations[g.at];
  const [tx, ty] = locations[dest];
  const blocks = Math.abs(x - tx) / 36 + Math.abs(y - ty) / 32;
  if (mode === 'bus') debit(g, '车票', 20);
  addTime(g, blocks * (mode === 'bus' ? 2 : 3));
  if (mode === 'bike') g.energy = clamp(g.energy - blocks * 2);
  delete g.teaTable;
  g.at = dest;
}

export function promotion(g: Game) {
  if (g.dodoMissions50?.version === 2 && !g.dodoMissions50.floor && g.career < 5)
    return 'Hoàn thành nhiệm vụ ' + [15, 20, 25, 29][g.career - 1] + ' để thăng chức';
  const i = g.career - 1;
  const count = Object.values(g.words).filter(e => e.term.vi && e.term.text.length < 25).length;
  const shifts = [2, 4, 7, 10][i], xp = [750, 2200, 5500, 9000][i];
  return g.today.exam ? 'Đã thi hôm nay' : g.shifts < shifts ? 'Đã làm ' + g.shifts + '/' + shifts + ' ca'
    : g.work < xp ? 'Cần thêm ' + (xp - g.work) + ' XP nghề' : g.rep < shifts * 4 ? 'Cần thêm ' + (shifts * 4 - g.rep) + ' uy tín'
    : count < 2 * g.career ? 'Cần học thêm từ' : !g.served || g.accurate / g.served < .65 ? 'Cần đúng ngay 65%' : '';
}

export function cityCommands(g: Game): Command[] {
  if (g.queue.length || g.route || g.bill) return [];
  if (g.report) return g.at === 'home' ? [{ key: 'tomorrow', label: 'Thức dậy', run: wake }] : [];
  const result: Command[] = [];
  function add(key: string, label: string, run: Command['run'], note = '', disabled = '') {
    result.push({ key, label, run, note, disabled });
  }
  const d = g.today;
  const lv = level(g);
  function shoppingChallenges(home:boolean) {
    add(home?'plan:-1':'hunt:fruit',fruitTask,p=>plan(p,-1,fruitCount), '水果');
    for (const n of [4,6,8] as const) {
      const key = home ? 'plan:'+(-n/2) : n===4 ? 'hunt:mixed' : 'hunt:mixed'+n;
      add(key,'Mua '+n+' món ở '+n+' quầy',p=>plan(p,-2,fruitCount,n),'购物');
    }
  }
  const shift = schedule(g);
  if ((g.at === 'home' || g.at === 'cafe') && !d.paid && !shift.off && !shift.missed && !shift.working && !menuReady(g)) {
    add('menu-lesson', reviewingMenu(g) ? 'Ôn 5 món trước ca' : 'Học 5 món mới', menuLesson,
      d.service.learned + '/' + lessonSize + ' món · ' + shift.guests + ' khách hôm nay');
  }
  if (g.at === 'cafe' && !d.paid && !shift.off) {
    const label = shift.working ? d.service.completed === d.service.guests ? 'Mở két thu ngân' : 'Phục vụ khách tiếp'
      : g.time < shift.start ? 'Chờ đến ' + clock(shift.start) + ' và vào ca' : 'Vào ca';
    add('shift', label, openShift,
      word(jobs[g.career - 1]).vi + ' · ' + money(wages[g.career - 1]) + ' · ' + d.service.completed + '/' + shift.guests + ' khách' +
        (shift.late ? ' · Trễ ca −' + lateCost(g) + ' XP' : ''),
      shift.working ? '' : shift.missed ? 'Đã hết ca hôm nay' : shift.needsLunch ? 'Ăn trưa trước khi vào ca chiều'
        : !menuReady(g) ? 'Học đủ 5 món trước ca' : g.energy < 25 ? 'Nghỉ ngơi trước ca' : '');
    if (shift.working) return result;
  }
  if (g.energy < 35) add('rest', 'Nghỉ ngơi', p => {
    addTime(p, 30);
    p.energy = clamp(p.energy + 40);
  }, '休息 · 30 phút');
  if (g.at === 'home') {
    if (g.dodoMissions50?.completed.includes(25) && g.career < 6 && g.time < morning &&
        !shift.off && !shift.working && !d.paid) {
      const next = shift.start === morning ? afternoon : morning;
      add('change-shift', 'Đổi sang ca ' + (next === morning ? 'sáng' : 'chiều'), p => {
        p.today.shift = next;
        p.feedback = 'Đã đổi ca · ' + schedule(p).label;
      }, 'Điều phối ca · ' + clock(next));
    }
    result.push(...storageCommands(g));
    if (canHaveBreakfast(g)) add('city-breakfast', 'Ăn sáng', breakfast, '吃早饭');
    result.push(...catCommands(g));
    const batch = reviewList(g);
    if (batch.length) add('review', 'Ôn ' + batch.length + ' từ', p => review(p, false, [], batch), '复习 · Ưu tiên từ đến hạn');
    if (!d.lunch && g.time < lunchTime && (shift.start === afternoon || shift.off || d.paid)) {
      add('wait-lunch', 'Chờ đến bữa trưa', p => { p.time = lunchTime; }, '午饭 · ' + clock(lunchTime));
    }
    if (!d.shopping && lv >= 3) {
      shoppingChallenges(true);
      dishes.forEach(([k, name, needs], i) => add('plan:' + i, word(name).vi, p => plan(p, i),
        word(name).text + ' · ' + money(cost(missing(g, needs), g)), skill(g.cooking) < k ? 'Cần bếp K' + k : ''));
    }
    const dish = recipe(g);
    const waitToCook = shift.needsLunch && g.time < lunchTime;
    if (dish && !d.cooking) add('cook', (waitToCook ? 'Chờ đến 11:30 và nấu ' : 'Nấu ') + word(dish[1]).vi, p => {
      if (waitToCook) p.time = lunchTime;
      kitchen(p);
    }, '做饭',
      g.dodoMissions50?.active?.id === 3 && g.dodoMissions50.active.paid && !g.dodoMissions50.active.stored
        ? 'Cất nguyên liệu vào tủ lạnh trước' : Object.keys(missing(g, dish[2])).length ? 'Cần mua nguyên liệu' : '');
    if (!d.lunch && g.time >= lunchTime) add('simple', 'Ăn trưa tại nhà', p => {
      p.today.meal = '家常饭';
      p.today.lunch = true;
      p.fullness = 100;
      p.energy = clamp(p.energy + 20);
      addTime(p, 15);
      p.feedback = '吃完了！ Đã ăn trưa.';
    }, '家常饭 · 15 phút');
    const urgent = farmCare(g).urgent;
    add('sleep', urgent ? 'Đi ngủ · Sẽ mất cây hoặc vật nuôi!' : 'Đi ngủ', p => {
      p.time = Math.max(1320, p.time);
      p.report = true;
    }, urgent ? '睡觉 · Còn '+urgent+' nơi cần cứu trong trại' : '睡觉 · Tổng kết ngày');
  }
  if (g.at === 'market') result.push(...catCommands(g));
  if (g.at === 'market' && !d.shopping && lv >= 3) {
    if (!g.recipe && !Object.keys(g.list).length) {
      shoppingChallenges(false);
    }
    if (Object.keys(g.list).length) add('shop', 'Đi mua sắm', market, '', total(g.wallet) < cost(g.list, g) ? 'Không đủ tiền' : '');
  }
  if (!tradeOf(g) && g.at === 'cafe' && !shift.waiting && g.career < 6) {
    if (g.career < 5) add('exam', 'Thi thăng chức', p => {
      p.today.exam = true;
      p.today.startErrors = p.today.wrong;
      review(p, true);
    }, 'C' + (g.career + 1) + ' · ' + 2 * g.career + ' từ đã học', promotion(g));
  }
  if (g.at === 'tea') {
    for (const table of teaTables) add('sit:' + table, 'Bàn ' + table, p => { p.teaTable = table; });
    if (g.teaTable) add('stand', 'Đứng dậy', p => { delete p.teaTable; }, '离座');
  }
  if (g.at === 'cafe') {
    for (const table of teaTables) add('sit:' + table, 'Bàn ' + table, p => { p.cafeTable = table; });
    if (g.cafeTable) add('stand', 'Đứng dậy', p => { delete p.cafeTable; }, '离座');
  }
  if ((g.at === 'tea' && g.teaTable) || (g.at === 'cafe' && g.cafeTable) || g.at === 'restaurant') {
    const budget = spending(g);
    (g.at === 'tea' ? teas : g.at === 'cafe' ? cafeMenu : meals).forEach(([name, price], i) => {
      const [text, vi] = name.split('|');
      add('order:' + i, vi, p => purchase(p, price, text), text + ' · ' + money(price),
        consumed(g, text) ? 'Đã dùng hôm nay' : budget < price ? 'Vượt ngân sách' : '');
    });
  }
  if (!d.invited && !d.tea && lv >= 5 && g.at !== 'market') add('invite', 'Hẹn Tiểu Mỹ', p => {
    p.today.meeting = p.today.invited = true;
    p.feedback = '饮品店见！ Hẹn gặp ở quán nước!';
  }, '一起喝茶');
  if (g.at === 'store' && !tradeOf(g)) {
    const project = nextProject(g);
    if (project) {
      const [label, price, , primary, others] = project;
      const options = [1, 4, 5].includes(g.business.stage) ? [primary, ...others] : [primary];
      options.forEach((option, i) => add('build:' + i, options.length === 1 ? label : word(option).vi,
        p => launchStep(p, word(option).text),
        label + ' · ' + money(price), gate(g) || (g.fund < price ? 'Quỹ chưa đủ' : '')));
    } else if (!g.business.stock) add('restock', 'Nhập 10 phần', p => {
      p.fund -= 1000;
      p.business.costs += 1000;
      p.business.stock = 10;
    }, '进货 · ¥100', g.fund < 1000 ? 'Quỹ chưa đủ' : '');
    else add('operate', 'Mở bán', sale, '营业', lv < 10 ? 'Cần cấp 10' : d.sale ? 'Hôm nay đã bán' : '');
  }
  for (const [key, location] of Object.entries(locations)) {
    if (key === g.at || lv < location[3]) continue;
    if (lv >= 4) add(key + ':bike', 'Xe đạp', p => ride(p, key, 'bike'), '骑自行车 · Miễn phí');
    const line = lineFor(g.at, key);
    if (lv >= 5) add(key + ':bus', 'Xe buýt', p => ride(p, key, 'bus'), (line + 101) + '路 · ¥2',
      line < 0 ? 'Không có tuyến thẳng' : ticketBudget(g, key) < 20 ? 'Giữ dự phòng' : '');
  }
  const mission = g.dodoMissions50;
  // Reserve the ingredients between the shopping trip and the first cooking lesson.
  if (mission && firstMeal(g)) {
    return result.filter(c => {
      if (c.key === 'shop') return mission.active?.id === 3 && !!mission.active.planned;
      if (c.key === 'cook') return mission.active?.id === 4 && g.recipe === '鸡蛋面';
      if (c.key.startsWith('plan:') || c.key.startsWith('hunt:')) return c.key === 'plan:1' && !!mission.active;
      return true;
    });
  }
  return result;
}

export function playCity(g: Game, rev: number, key: string, elapsed = 0): Game {
  if (g.rev !== rev || !Number.isFinite(elapsed) || elapsed < 0 || g.route) return g;
  // During a shift only the counter, its special orders and the active question are playable.
  if (atCounter(g) && !g.queue.length && key !== 'shift' &&
      !key.startsWith('dodo:life:') && !key.startsWith('dodo:story:answer:6:')) return g;
  const next = structuredClone(g);
  next.rev++;
  if (key.startsWith('dodo:season:')) return seasonAction(next,key) ? next : g;
  if (key.startsWith('dodo:world:')) return worldAction(next, key) ? next : g;
  if (key.startsWith('dodo:cross:')) return recordCrossing(next, key) ? next : g;
  if (key.startsWith('dodo:m50:')) return mission50Action(next, key) ? next : g;
  if (key.startsWith('dodo:life:')) return lifeAction(next, key) ? next : g;
  if (key.startsWith('dodo:study:')) return studyAction(next, key) ? next : g;
  if (g.queue.length) {
    if (g.report || !interact(next, key, Math.max(elapsed, elapsedTime(g)))) return g;
  } else {
    next.feedback = '';
    next.attempt = attempt();
    if (key.startsWith('dodo:visit:')) {
      const venue = key.split(':')[2];
      const view = storyView(next);
      if (!answerVisit(next, key, view.venue === venue ? view.lessonAt : undefined)) return g;
      markTarget(next, 'places', venue);
      if (visitXp(next, venue)) markTarget(next, 'shops', venue);
    } else if (key.startsWith('dodo:story:')) {
      if (!storyAction(next, key)) return g;
    } else if (key.startsWith('dodo:')) {
      const found = key.startsWith('dodo:find:') && storyFind(next, key);
      if (!questAction(next, key) && !found) return g;
      if (key.startsWith('dodo:find:')) addTime(next, 3);
    } else if (key.startsWith('cart:')) {
      if (!changeCart(next, key.slice(5), price => purchase(next, price, '购物'))) return g;
    } else if (key.startsWith('enter:')) {
      const [, dest, x, y] = key.split(':');
      if (!Object.hasOwn(locations, dest) || entranceAt({ x: Number(x), y: Number(y) }) !== dest ||
          !enterOnFoot(next, dest)) return g;
    } else if (!g.report && /^save:[1-9]\d*$/.test(key)) {
      const amount = Number(key.slice(5));
      if (tradeOf(g) || level(g) < 7 || !Number.isSafeInteger(amount) || amount > spending(g)) return g;
      invest(next, amount);
    } else {
      const cmd = cityCommands(g).find(c => c.key === key);
      if (!cmd || cmd.disabled) return g;
      cmd.run(next);
    }
  }
  if (next.at !== 'cafe' || key === 'shift' || key === 'exam' || key === 'menu-lesson') delete next.cafeTable;
  if (next.at !== g.at) markTarget(next, 'places', next.at);
  observeField(g, next, key);
  syncGrocerySteps(next.dodoMissions50);
  updateStory(g, next, key);
  observeMistake(g, next, key);
  return next;
}
