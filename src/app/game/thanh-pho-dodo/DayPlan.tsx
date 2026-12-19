import { afternoon, lunchTime, schedule, weekday } from '../life/career';
import { clock, level, type Game } from '../life/model';
import { walkingMinutes } from '../life/travel';
import { foodLeft, hasCat } from './petCare';
import { quest } from './quests';
import s from './DayPlan.module.css';

export function shortShift(g: Game) {
  const shift = schedule(g);
  return shift.off ? 'Cuối tuần' : g.today.paid ? 'Tan ca' : shift.missed ? 'Hết ca'
    : (shift.late ? 'Trễ · ' : '') + (shift.start === afternoon ? '13–17h' : '8–12h');
}

export function houseReminder(g: Game) {
  const d = g.today;
  const shift = schedule(g);
  if (hasCat(g) && (!d.catFed || !d.litterClean)) {
    if (!d.catFed && !foodLeft(g)) return 'Mướp hết thức ăn · Đi mua';
    return [!d.catFed && 'Cho Mướp ăn', !d.litterClean && 'Thay cát'].filter(Boolean).join(' · ');
  }
  if (g.time < 660 && !d.breakfast && !d.meal) return 'Chọn bữa sáng';
  if (g.time >= 1200) return 'Đến giờ nghỉ ngơi';
  if (shift.off) return 'Nghỉ cuối tuần · Tự do khám phá';
  if (!d.lunch && g.time >= lunchTime) return 'Đi chợ và nấu bữa trưa';
  if (shift.needsLunch && !shift.missed) return 'Sáng tự do · Ăn trưa trước ca';
  if (d.paid || shift.missed) return 'Tự do khám phá';
  return 'Đến quầy cà phê lúc ' + clock(shift.start);
}

export function DayPlan({ g }: { g: Game }) {
  const d = g.today;
  const shift = schedule(g);
  const pm = shift.start === afternoon;
  const work = <li data-done={d.paid}>
    <b>{clock(shift.start)}</b>
    {d.paid ? 'Đã tan ca' : shift.missed ? 'Đã lỡ ca' : shift.working ? 'Đang làm' :
      level(g) < 2 ? 'Mở quán cà phê ở cấp 2' : 'Nhận ca tại quầy cà phê'}
  </li>;
  const morning = ['items', 'neighbors'] as const;
  return <section className={s.plan} aria-label="Lịch hôm nay">
    <div><b>{weekday(g.day)} · Ngày {g.day}</b><strong>{shift.label}</strong></div>
    <ul>
      <li data-done={!!d.breakfast}><b>06:30</b>Thức dậy và ăn sáng</li>
      {hasCat(g) && <li data-done={d.catFed && d.litterClean}><b>Mướp</b>
        {d.catFed ? 'Đã ăn' : 'Cho ăn'} · {d.litterClean ? 'Cát sạch' : 'Thay cát'} · {foodLeft(g)} phần
      </li>}
      {!shift.off && <li data-done={morning.every(id => quest(g, id).status === 'claimed')}>
        <b>Dodo</b>{morning.map(id => {
          const q = quest(g, id);
          return (id === 'items' ? 'Tìm đồ' : 'Chào hàng xóm') + ' ' + q.found + '/' + q.targets.length;
        }).join(' · ')}
      </li>}
      {shift.off ? <li><b>Tự do</b>Chọn hoạt động yêu thích cả ngày</li>
        : pm ? <li><b>Sáng</b>Tự do làm nhiệm vụ</li> : work}
      <li data-done={d.lunch}><b>{!shift.off && !pm ? '12:00' : '11:30'}</b>
        {d.lunch ? 'Đã ăn trưa' : level(g) >= 3 ? 'Lập danh sách, đi chợ và nấu ăn' : 'Ăn trưa ở nhà'}
      </li>
      {!shift.off && (pm ? work : <li><b>Chiều</b>Tự do làm nhiệm vụ</li>)}
      <li><b>20:00</b>Về nhà nghỉ ngơi</li>
    </ul>
    {shift.needsLunch && !shift.missed && <p>Ăn trưa từ 11:30 trước khi nhận ca chiều.</p>}
    {!shift.off && !d.paid && !shift.missed && !shift.working &&
      <p>{g.at !== 'cafe' && 'Đi bộ đến quán mất ' + walkingMinutes(g.at, 'cafe') + ' phút. '}
        Đến sớm có thể chờ tại quầy. Trễ mỗi 15 phút mất 25 XP, tối đa 150 XP.</p>}
    {hasCat(g) && !foodLeft(g) && <p>Hết thức ăn cho Mướp. Ghé siêu thị hoặc tiệm thú cưng nhé!</p>}
  </section>;
}
