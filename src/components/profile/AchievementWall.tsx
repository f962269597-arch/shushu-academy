import { motion } from 'framer-motion'
import GlassCard from '../shared/GlassCard'
import { ACHIEVEMENTS } from '../../data/achievements'
import { useGameStore } from '../../store/useGameStore'

export default function AchievementWall() {
  const unlockedIds = useGameStore((s) => s.unlockedAchievements)

  return (
    <GlassCard className="p-6">
      <h3 className="text-lg font-display text-gold mb-6 text-center">🏅 成就徽章</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {ACHIEVEMENTS.map((ach) => {
          const unlocked = unlockedIds.includes(ach.id)

          return (
            <motion.div
              key={ach.id}
              whileHover={unlocked ? { scale: 1.05 } : {}}
              className={`p-4 rounded-lg border text-center transition-all ${
                unlocked
                  ? 'bg-gold/5 border-gold/30'
                  : 'bg-ink-700/30 border-ink-600/30 opacity-50'
              }`}
            >
              <div className={`text-3xl mb-2 ${unlocked ? '' : 'grayscale'}`}>
                {ach.emoji}
              </div>
              <h4 className={`text-xs font-display mb-1 ${unlocked ? 'text-gold' : 'text-parchment/30'}`}>
                {ach.name}
              </h4>
              <p className="text-[10px] text-parchment/40 leading-tight">
                {ach.description}
              </p>
              {!unlocked && (
                <div className="mt-2 text-[10px] text-ink-500">🔒 未解锁</div>
              )}
            </motion.div>
          )
        })}
      </div>
    </GlassCard>
  )
}
