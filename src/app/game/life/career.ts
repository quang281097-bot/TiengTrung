import { addTime, clamp, money, type Game } from './model';
import { receive } from './wallet';

export const jobs = [
  '实习生|Thực tập sinh',
  '店员|Nhân viên',
  '咖啡师|Barista',
  '高级咖啡师|Barista cao cấp',
  '店长|Quản lý',
  '老板|Chủ quán',
];
export const wages = [1000, 1500, 2200, 3000, 4500, 0];
export const shiftTime = 570;

export function finishShift(g: Game) {
  const d = g.today;
  if (d.paid || g.career >= 6 || g.at !== 'cafe' || d.correct <= d.shiftStart) return;
  d.paid = true;
  const served = d.correct - d.shiftStart,
    accurate = d.first - d.shiftFirst;
  g.shifts++;
  g.served += served;
  g.accurate += accurate;
  const rate = accurate / served;
  const pay = wages[g.career - 1];
  receive(g, 'Ca ' + g.shifts, pay);
  g.rep = clamp(g.rep + (rate >= 0.7 ? 6 : 2));
  g.energy = clamp(g.energy - 30);
  g.fullness = clamp(g.fullness - 40);
  addTime(g, 420);
  g.friends['王店长'] = (g.friends['王店长'] || 0) + 2;
  const stats = d.service;
  g.feedback =
    '辛苦了！ Lương ' +
    money(pay) +
    ' · Tip ' +
    money(stats.tips) +
    ' · ' +
    stats.completed +
    ' khách · ' +
    stats.first +
    ' đơn đúng ngay · ' +
    stats.complaints +
    ' phàn nàn' +
    (d.lostXp ? ' · Trễ ca −' + d.lostXp + ' XP' : '');
  g.history.push('Ngày ' + g.day + ' · ' + g.feedback);
}
