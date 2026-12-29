import { clamp, clock, money, pick, type Game } from './model';
import { receive } from './wallet';
import { tradeOf, professions } from '../thanh-pho-dodo/professions';

export const jobs = [
  '实习生|Thực tập sinh',
  '店员|Nhân viên',
  '咖啡师|Barista',
  '高级咖啡师|Barista cao cấp',
  '店长|Quản lý',
  '老板|Chủ quán',
];
export const wages = [1000, 1500, 2200, 3000, 4500, 0];
export const morning = 8 * 60;
export const afternoon = 13 * 60;
export const lunchTime = 11 * 60 + 30;
export const weekday = (day: number) => ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'][(day - 1) % 7];
export const weekend = (day: number) => (day - 1) % 7 >= 5;

export function workUnlocked(g: Game) {
  return !g.dodoMissions50 || (!tradeOf(g) && g.dodoMissions50.completed.includes(8));
}

export function assignShift(g: Game) {
  g.today.shift = !workUnlocked(g) || weekend(g.day) ? 0 : pick(g, 2) ? afternoon : morning;
}

export function schedule(g: Game) {
  const d = g.today;
  // An interrupted shift from an older save can still be settled, even on a new day off.
  const working = !!d.service.guests && !d.paid;
  const trade=tradeOf(g);
  const waiting = !trade && !workUnlocked(g) && !working;
  const off = !!trade || waiting || (weekend(g.day) && !working);
  const start = d.shift === afternoon ? afternoon : morning;
  const end = start + 240;
  const label = trade ? professions[trade].name+' · Giờ tự chọn'
    : waiting ? g.dodoMissions50?.path ? 'Xong NV 08 để mở ca' : 'Chọn nghề sau NV 05'
    : off ? 'Nghỉ cuối tuần' : (start === morning ? 'Ca sáng ' : 'Ca chiều ') + clock(start) + '–' + clock(end);
  const missed = !off && !working && !d.paid && g.time >= end;
  const needsLunch = !off && !working && !d.paid && start === afternoon && !d.lunch;
  const late = !off && !working && !d.paid && g.time > start && !missed;
  const guests = d.service.guests || Math.min(25, 6 + g.shifts);
  return { start, end, waiting, off, label, working, missed, needsLunch, late, guests };
}

export const atCounter = (g: Game) => g.at === 'cafe' && !g.today.paid && !!g.today.service.guests;
export const lateCost = (g: Game) => Math.min(g.xp, 150, 25 * Math.ceil(Math.max(0, g.time - schedule(g).start) / 15));

export function finishShift(g: Game) {
  const d = g.today;
  if (!atCounter(g) || d.service.completed !== d.service.guests || d.correct <= d.shiftStart) return;
  const { end } = schedule(g);
  d.paid = true;
  const served = d.service.completed,
    accurate = d.service.first;
  g.shifts++;
  g.served += served;
  g.accurate += accurate;
  const rate = accurate / served;
  const pay = wages[g.career - 1];
  if (pay) receive(g, 'Ca ' + g.shifts, pay);
  g.rep = clamp(g.rep + (rate >= 0.7 ? 6 : 2));
  g.energy = clamp(g.energy - 30);
  g.fullness = clamp(g.fullness - 40);
  g.time = Math.max(g.time, end);
  g.friends['王店长'] = (g.friends['王店长'] || 0) + 2;
  const stats = d.service;
  g.feedback =
    '辛苦了！ Lương ' +
    money(pay) +
    ' · Tip ' +
    money(stats.tips) +
    ' · ' +
    (stats.completed - stats.departed) +
    ' khách đã phục vụ · ' + stats.departed + ' bỏ đi · ' +
    stats.first +
    ' đơn đúng ngay · ' +
    stats.complaints +
    ' phàn nàn' +
    (d.lostXp ? ' · Trễ ca −' + d.lostXp + ' XP' : '');
  g.history.push('Ngày ' + g.day + ' · ' + g.feedback);
}
