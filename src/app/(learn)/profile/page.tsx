import FeaturePageLayout from '../../../components/dashboard/FeaturePageLayout';
import ProfileAvatar from '../../../components/dashboard/ProfileAvatar';
import { profilePageData } from '../../../data/featureMenuData';
import { getSessionUser } from '../../../lib/auth';
import { getUserLearningStats } from '../../../lib/userStatsRepo';

export const dynamic = 'force-dynamic';

export default async function ProfilePage() {
  const sessionUser = await getSessionUser();
  const stats = await getUserLearningStats(sessionUser?.id);

  return (
    <>
      <ProfileAvatar
        displayName={sessionUser?.displayName ?? stats.displayName}
        avatarUrl={sessionUser?.avatarUrl ?? null}
      />
      <FeaturePageLayout
        data={{
          ...profilePageData,
          title: `${stats.displayName} · ${stats.role === 'admin' ? 'Quản trị viên hệ thống' : 'Người học tiếng Trung'}`,
          stats: [
            {
              label: 'Streak',
              value: `${stats.streak} ngày`,
              hint: stats.longestStreak > 0 ? `Kỷ lục: ${stats.longestStreak} ngày` : 'liên tiếp',
            },
            {
              label: 'XP',
              value: stats.totalXp.toLocaleString('en-US'),
              hint: 'của bạn',
            },
            {
              label: 'Mức',
              value: `Level ${stats.level}`,
              hint: `${stats.lessonsDone} bài đã học`,
            },
          ],
          sections: [
            {
              title: 'Hồ sơ học tập',
              cards: [
                {
                  id: 'profile-1',
                  title: 'Bài học hoàn thành',
                  subtitle: `${stats.lessonsDone} bài`,
                  meta: `+${stats.lessons7d} bài trong 7 ngày qua`,
                  cta: 'Học tiếp',
                  href: '/learn',
                  tone: 'primary',
                },
                {
                  id: 'profile-2',
                  title: 'Sổ tay & Từ vựng',
                  subtitle: `${stats.memorizedWords} từ đã thuộc`,
                  meta: stats.customDecks > 0 ? `${stats.customDecks} sổ tay cá nhân` : 'Sổ tay HSK 1–9',
                  cta: 'Mở sổ tay',
                  href: '/review',
                  tone: 'neutral',
                },
                {
                  id: 'profile-3',
                  title: 'Mục tiêu hằng ngày',
                  subtitle: `${stats.dailyGoalMinutes} phút/ngày`,
                  meta: `Hôm nay: ${stats.todayMinutes}/${stats.dailyGoalMinutes} phút · Tổng ${String(stats.totalHours).replace('.', ',')} giờ`,
                  cta: 'Xem thành tích',
                  href: '/achievements',
                  tone: 'success',
                },
              ],
            },
          ],
        }}
      />
    </>
  );
}
