import GlassCard from '../shared/GlassCard'
import { useGameStore } from '../../store/useGameStore'

export default function StatsPanel() {
  const stats = useGameStore((s) => ({
    loginDays: s.loginDays,
    visitedSystems: s.visitedSystems.length,
    totalDivinations: Object.values(s.divinationCounts).reduce((a, b) => a + b, 0),
    quizCorrect: s.quizCorrect,
    quizTotal: s.quizTotal,
    bestStreak: s.bestQuizStreak,
    achievements: s.unlockedAchievements.length,
    totalAchievements: 12,
  }))

  const accuracy = stats.quizTotal > 0 ? Math.round((stats.quizCorrect / stats.quizTotal) * 100) : 0

  const statItems = [
    { label: '修行天数', value: stats.loginDays, unit: '天', emoji: '📅' },
    { label: '已阅术数', value: stats.visitedSystems, unit: '/ 14', emoji: '📖' },
    { label: '占卜次数', value: stats.totalDivinations, unit: '次', emoji: '🔮' },
    { label: '答题正确率', value: accuracy, unit: '%', emoji: '🎯' },
    { label: '最佳连对', value: stats.bestStreak, unit: '题', emoji: '🔥' },
    { label: '成就解锁', value: stats.achievements, unit: `/ ${stats.totalAchievements}`, emoji: '🏅' },
  ]

  return (
    <GlassCard className="p-6">
      <h3 className="text-lg font-display text-gold mb-6 text-center">📊 修行统计</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {statItems.map((item) => (
          <div key={item.label} className="text-center p-3 rounded-lg bg-ink-700/30">
            <div className="text-2xl mb-1">{item.emoji}</div>
            <div className="text-xl font-display text-gold">
              {item.value}
              <span className="text-sm text-parchment/40">{item.unit}</span>
            </div>
            <div className="text-xs text-parchment/40 mt-1">{item.label}</div>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}
