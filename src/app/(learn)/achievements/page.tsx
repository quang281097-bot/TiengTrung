import FeaturePageLayout from '../../../components/dashboard/FeaturePageLayout';
import { achievementsPageData } from '../../../data/featureMenuData';
import { getSessionUser } from '../../../lib/auth';
import { badgeToFeatureCard, getUserLearningStats } from '../../../lib/userStatsRepo';

export const dynamic = 'force-dynamic';

export default async function AchievementsPage() {
  const sessionUser = await getSessionUser();
  const stats = await getUserLearningStats(sessionUser?.id);

  return (
    <FeaturePageLayout
      data={{
        ...achievementsPageData,
        stats: [
          {
            label: 'Streak',
            value: `${stats.streak} ngày`,
            hint: stats.longestStreak > 0 ? `Kỷ lục: ${stats.longestStreak} ngày` : 'liên tiếp',
          },
          {
            label: 'XP',
            value: stats.totalXp.toLocaleString('en-US'),
            hint: `Level ${stats.level}`,
          },
          {
            label: 'Huy chương',
            value: `${stats.unlockedBadges}/${stats.badges.length}`,
            hint: 'đã mở khóa',
          },
        ],
        sections: [
          {
            title: 'Cột mốc & Huy chương của bạn',
            cards: stats.badges.map(badgeToFeatureCard),
          },
        ],
      }}
    />
  );
}
