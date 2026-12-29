import { afternoon, lunchTime, schedule, weekday, weekend } from '../life/career';
import { clock, level, type Game } from '../life/model';
import { walkingMinutes } from '../life/travel';
import { foodLeft, hasCat, missingCat } from './petCare';
import { farmCare, missingStock } from './farm';
import { farmQuestIds, quest } from './quests';
import { menuReady, reviewingMenu } from './cafeLesson';
import s from './DayPlan.module.css';
import { professions, tradeOf, tradeRank } from './professions';

export function shortShift(g: Game) {
  const trade=tradeOf(g);
  if (trade) return professions[trade].name;
  const shift = schedule(g);
  return shift.waiting ? 'Chưa nhận việc' : shift.off ? 'Cuối tuần' : g.today.paid ? 'Tan ca' : shift.missed ? 'Hết ca'
    : (shift.late ? 'Trễ · ' : '') + (shift.start === afternoon ? '13–17h' : '8–12h');
}

export function houseReminder(g: Game) {
  const { urgent } = farmCare(g);
  if (urgent) return 'Về trại trước khi ngủ · Còn '+urgent+' nơi cần cứu!';
  const d = g.today;
  const shift = schedule(g);
  if (hasCat(g) && (!d.catFed || !d.litterClean)) {
    if (!d.catFed && !foodLeft(g)) return 'Mướp hết thức ăn · Đi mua';
    return [!d.catFed && 'Cho Mướp ăn', !d.litterClean && 'Thay cát'].filter(Boolean).join(' · ');
  }
  if (g.time < 660 && !d.breakfast && !d.meal) return 'Chọn bữa sáng';
  if (g.time >= 1200) return 'Đến giờ nghỉ ngơi';
  if (tradeOf(g)) return 'Hành trình · '+tradeRank(g);
  if (shift.waiting) return 'Hành trình · '+shift.label;
  if (shift.off) return 'Nghỉ cuối tuần · Tự do khám phá';
  if (!d.paid && !shift.missed && !shift.working && !menuReady(g)) return 'Học 5 món trước ca · ' + d.service.learned + '/5';
  if (!d.lunch && g.time >= lunchTime) return 'Đi chợ và nấu bữa trưa';
  if (shift.needsLunch && !shift.missed) return 'Sáng tự do · Ăn trưa trước ca';
  if (d.paid || shift.missed) return 'Tự do khám phá';
  return 'Đến quầy cà phê lúc ' + clock(shift.start);
}

export function DayPlan({ g }: { g: Game }) {
  const trade=tradeOf(g);
  const d = g.today;
  const shift = schedule(g);
  const pm = shift.start === afternoon;
  const work = <li data-done={d.paid}>
    <b>{clock(shift.start)}</b>
    {d.paid ? 'Đã tan ca' : shift.missed ? 'Đã lỡ ca' : shift.working ? 'Đang làm' :
      level(g) < 2 ? 'Mở quán cà phê ở cấp 2' : 'Nhận ca tại quầy cà phê'}
  </li>;
  const care = farmCare(g);
  const theft = g.dodoWorld?.farm?.theft;
  const farmTasks = farmQuestIds.map(id => quest(g,id));
  const morning = ['items', 'neighbors'] as const;
  return <section className={s.plan} aria-label="Lịch hôm nay">
    <div><b>{weekday(g.day)} · Ngày {g.day}</b><strong>{shift.label}</strong></div>
    <ul>
      <li data-done={!!d.breakfast}><b>06:30</b>Thức dậy và ăn sáng</li>
      {theft && <li role="status"><b>Có trộm!</b> Mất {missingStock(theft)}. Về nông trại → Tìm trộm · {theft.step}/2 manh mối.</li>}
      {!shift.off && !shift.missed && <li data-done={menuReady(g) || shift.working || d.paid}>
        <b>Trước ca</b>{reviewingMenu(g) && !d.paid ? 'Ôn món' : 'Học món'} · {shift.working || d.paid ? 5 : d.service.learned}/5
      </li>}
      {missingCat(g) && <li><b>Mướp</b>Mất tích · Mở điện thoại → Chuyện phố</li>}
      {hasCat(g) && <li data-done={d.catFed && d.litterClean}><b>Mướp</b>
        {d.catFed ? 'Đã ăn' : 'Cho ăn'} · {d.litterClean ? 'Cát sạch' : 'Thay cát'} · {foodLeft(g)} phần
      </li>}
      {!weekend(g.day) && <li data-done={morning.every(id => quest(g, id).status === 'claimed')}>
        <b>Dodo</b>{morning.map(id => {
          const q = quest(g, id);
          return (id === 'items' ? 'Tìm đồ' : 'Chào hàng xóm') + ' ' + q.found + '/' + q.targets.length;
        }).join(' · ')}
      </li>}
      <li data-done={farmTasks.every(q => q.status === 'claimed')}>
        <b>Nông trại</b>{farmTasks.map(q => q.name + ' ' + (q.status === 'ready' ? '· Gặp Dodo' :
          q.status === 'claimed' ? '✓' : q.found + '/' + q.targets.length)).join(' · ')}
      </li>
      {!!(care.dry || care.hungry || care.lost) && <li>
        <b>{care.urgent ? 'Khẩn cấp' : 'Chăm trại'}</b>
        {[care.dry && care.dry+' ô thiếu nước', care.hungry && care.hungry+' khu chưa cho ăn', care.lost && care.lost+' nơi cần dọn',
          care.urgent && 'Cứu trước khi ngủ!'].filter(Boolean).join(' · ')}
      </li>}
      {trade ? <li><b>{tradeRank(g)}</b>{trade==='farm' ? 'Xuống cầu thang giữa công viên và tiệm hoa · Bán tại quầy hoặc siêu thị'
        : !g.dodoMissions50?.completed.includes(8) ? 'Xong NV 08 để mở ca bán hàng'
        : g.dodoMissions50.workDay===g.day ? 'Đã nhận lương hôm nay' : 'Nhận ca 1 giờ tại cửa tiệm, muộn nhất lúc 19:00'}</li>
        : shift.waiting ? <li><b>Hành trình</b>{shift.label}</li>
        : shift.off ? <li><b>Tự do</b>Chọn hoạt động yêu thích cả ngày</li>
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
        Sai hai lần với cùng một khách, khách sẽ bỏ đi và bạn mất tối đa 25 XP. Trễ mỗi 15 phút mất 25 XP, tối đa 150 XP.</p>}
    {hasCat(g) && !foodLeft(g) && <p>Hết thức ăn cho Mướp. Ghé siêu thị hoặc tiệm thú cưng nhé!</p>}
  </section>;
}
