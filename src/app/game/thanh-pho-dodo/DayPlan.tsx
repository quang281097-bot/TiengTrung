import { useReading } from './Reading';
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
  const {meaning,short}=useReading();
  const trade=tradeOf(g);
  const d = g.today;
  const shift = schedule(g);
  const pm = shift.start === afternoon;
  const work = <li data-done={d.paid}>
    <b>{clock(shift.start)}</b>
    {!meaning ? d.paid?'已下班':shift.missed?'错过上班时间':shift.working?'工作中':level(g)<2?'二级解锁咖啡店':'去咖啡店上班' : d.paid ? 'Đã tan ca' : shift.missed ? 'Đã lỡ ca' : shift.working ? 'Đang làm' :
      level(g) < 2 ? 'Mở quán cà phê ở cấp 2' : 'Nhận ca tại quầy cà phê'}
  </li>;
  const care = farmCare(g);
  const theft = g.dodoWorld?.farm?.theft;
  const farmTasks = farmQuestIds.map(id => quest(g,id));
  const morning = ['items', 'neighbors'] as const;
  return <section className={s.plan} aria-label="Lịch hôm nay">
    <div><b>{short('星期'+'一二三四五六日'[(g.day-1)%7]+' · 第'+g.day+'天',weekday(g.day)+' · Ngày '+g.day)}</b><strong>{short(shift.waiting?'未入职':shift.off?'休息日':clock(shift.start)+' 上班',shift.label)}</strong></div>
    <ul>
      <li data-done={!!d.breakfast}><b>06:30</b>{short('起床，吃早饭','Thức dậy và ăn sáng')}</li>
      {theft && <li role="status"><b>{short('有小偷！','Có trộm!')}</b> {short('回农场找小偷 · 线索','Mất '+missingStock(theft)+'. Về nông trại → Tìm trộm')} · {theft.step}/2</li>}
      {!shift.off && !shift.missed && <li data-done={menuReady(g) || shift.working || d.paid}>
        <b>{short("上班前","Trước ca")}</b>{reviewingMenu(g) && !d.paid ? short('复习菜单','Ôn món') : short('学习菜单','Học món')} · {shift.working || d.paid ? 5 : d.service.learned}/5
      </li>}
      {missingCat(g) && <li><b>{short('小猫','Mướp')}</b>{short('小猫不见了！打开手机查看消息','Mất tích · Mở điện thoại → Chuyện phố')}</li>}
      {hasCat(g) && <li data-done={d.catFed && d.litterClean}><b>{short('小猫','Mướp')}</b>
        {d.catFed ? short('已喂食','Đã ăn') : short('喂猫','Cho ăn')} · {d.litterClean ? short('已清理','Cát sạch') : short('换猫砂','Thay cát')} · {foodLeft(g)} {short('份','phần')}
      </li>}
      {!weekend(g.day) && <li data-done={morning.every(id => quest(g, id).status === 'claimed')}>
        <b>Dodo</b>{morning.map(id => {
          const q = quest(g, id);
          return (id === 'items' ? short('找东西','Tìm đồ') : short('跟邻居打招呼','Chào hàng xóm')) + ' ' + q.found + '/' + q.targets.length;
        }).join(' · ')}
      </li>}
      <li data-done={farmTasks.every(q => q.status === 'claimed')}>
        <b>{short("农场","Nông trại")}</b>{farmTasks.map(q => short(({crops:'种植',animals:'养殖',harvest:'订单'} as Record<string,string>)[q.id],q.name) + ' ' + (q.status === 'ready' ? short('· 找多多','· Gặp Dodo') :
          q.status === 'claimed' ? '✓' : q.found + '/' + q.targets.length)).join(' · ')}
      </li>
      {!!(care.dry || care.hungry || care.lost) && <li>
        <b>{care.urgent ? short('紧急','Khẩn cấp') : short('照料农场','Chăm trại')}</b>
        {!meaning ? [care.dry && care.dry+'格缺水',care.hungry && care.hungry+'处需喂食',care.lost && care.lost+'处需清理',care.urgent && '睡前处理！'].filter(Boolean).join(' · ') : [care.dry && care.dry+' ô thiếu nước', care.hungry && care.hungry+' khu chưa cho ăn', care.lost && care.lost+' nơi cần dọn',
          care.urgent && 'Cứu trước khi ngủ!'].filter(Boolean).join(' · ')}
      </li>}
      {trade ? <li><b>{short(professions[trade].zh,tradeRank(g))}</b>{!meaning ? trade==='farm'?'从公园和花店之间的楼梯去农场。':!g.dodoMissions50?.completed.includes(8)?'完成任务八后解锁工作':g.dodoMissions50.workDay===g.day?'已领工资':'19:00前到店里工作一小时' : trade==='farm' ? 'Xuống cầu thang giữa công viên và tiệm hoa · Bán tại quầy hoặc siêu thị'
        : !g.dodoMissions50?.completed.includes(8) ? 'Xong NV 08 để mở ca bán hàng'
        : g.dodoMissions50.workDay===g.day ? 'Đã nhận lương hôm nay' : 'Nhận ca 1 giờ tại cửa tiệm, muộn nhất lúc 19:00'}</li>
        : shift.waiting ? <li><b>{short("旅程","Hành trình")}</b>{short('完成任务，选择职业',shift.label)}</li>
        : shift.off ? <li><b>{short("自由","Tự do")}</b>{short('自由活动','Chọn hoạt động yêu thích cả ngày')}</li>
        : pm ? <li><b>{short("上午","Sáng")}</b>{short('自由做任务','Tự do làm nhiệm vụ')}</li> : work}
      <li data-done={d.lunch}><b>{!shift.off && !pm ? '12:00' : '11:30'}</b>
        {!meaning ? d.lunch?'已吃午饭':level(g)>=3?'列清单，买菜，做饭':'在家吃午饭' : d.lunch ? 'Đã ăn trưa' : level(g) >= 3 ? 'Lập danh sách, đi chợ và nấu ăn' : 'Ăn trưa ở nhà'}
      </li>
      {!shift.off && (pm ? work : <li><b>{short("下午","Chiều")}</b>{short('自由做任务','Tự do làm nhiệm vụ')}</li>)}
      <li><b>20:00</b>{short('回家休息','Về nhà nghỉ ngơi')}</li>
    </ul>
    {shift.needsLunch && !shift.missed && <p>{short("下午上班前，十一点半开始吃午饭。","Ăn trưa từ 11:30 trước khi nhận ca chiều.")}</p>}
    {!shift.off && !d.paid && !shift.missed && !shift.working &&
      <p>{!meaning ? (g.at!=='cafe'?'走到咖啡店需要'+walkingMinutes(g.at,'cafe')+'分钟。':'')+'同一位客人的订单错两次会损失最多25 XP。每迟到15分钟扣25 XP，最多扣150 XP。' : <>{g.at !== 'cafe' && 'Đi bộ đến quán mất ' + walkingMinutes(g.at, 'cafe') + ' phút. '}
        Sai hai lần với cùng một khách, khách sẽ bỏ đi và bạn mất tối đa 25 XP. Trễ mỗi 15 phút mất 25 XP, tối đa 150 XP.</>}</p>}
    {hasCat(g) && !foodLeft(g) && <p>{short("猫粮吃完了，去超市或宠物店买吧！","Hết thức ăn cho Mướp. Ghé siêu thị hoặc tiệm thú cưng nhé!")}</p>}
  </section>;
}
