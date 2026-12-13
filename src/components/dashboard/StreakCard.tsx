import type { StudyDay } from '../../data/homeData';
import Icon from '../ui/Icon';

export default function StreakCard({
  days,
  goalMinutes,
  streak,
}: {
  days: StudyDay[];
  goalMinutes: number;
  streak?: number;
}) {
  const activeStreak = streak ?? days.filter((day) => day.minutes > 0 || day.active).length;
  const today = days.find((day) => day.today) ?? days[days.length - 1];
  const todayMinutes = today?.minutes ?? 0;
  const percent = Math.min(100, Math.round((todayMinutes / goalMinutes) * 100));
  const remaining = Math.max(0, goalMinutes - todayMinutes);

  return (
    <article className="lx-streak">
      <p className="lx-streak-kicker">Chuỗi ngày học</p>
      <h3 className="lx-streak-title">{activeStreak} ngày liên tiếp</h3>
      <p className="lx-streak-sub">
        {activeStreak > 0
          ? `Bạn đang giữ chuỗi ${activeStreak} ngày học liên tiếp. Tiếp tục nhé!`
          : 'Bắt đầu học hôm nay để mở chuỗi ngày học nhé!'}
      </p>

      <ol className="lx-streak-days">
        {days.map((day) => {
          const isDone = day.minutes > 0 || Boolean(day.active);
          return (
            <li key={day.date} className={day.today ? 'is-today' : undefined} aria-current={day.today ? 'date' : undefined}>
              <span className="lx-streak-dow">{day.day}</span>
              <span className={`lx-streak-dot${isDone ? ' is-done' : ''}`}>
                {isDone && <Icon name="check" size={13} strokeWidth={2.4} />}
              </span>
              <span className="lx-streak-date">{day.date.split('/')[0]}</span>
            </li>
          );
        })}
      </ol>

      <div className="lx-streak-goal">
        <div className="lx-streak-goal-row">
          <span>Mục tiêu hôm nay</span>
          <strong>
            {todayMinutes} / {goalMinutes} phút
          </strong>
        </div>
        <div
          className="lx-progress"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Tiến độ mục tiêu hôm nay"
        >
          <span style={{ width: `${percent}%` }} />
        </div>
        <p className="lx-streak-note">
          {remaining > 0 ? `Chỉ ${remaining} phút nữa để hoàn thành mục tiêu.` : 'Bạn đã hoàn thành mục tiêu hôm nay!'}
        </p>
      </div>
    </article>
  );
}
