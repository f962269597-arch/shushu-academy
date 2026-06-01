import { motion } from 'framer-motion'
import { getLevelInfo } from '../../store/useGameStore'

interface LevelBadgeProps {
  xp: number
}

export default function LevelBadge({ xp }: LevelBadgeProps) {
  const { level, title, nextXP, progress } = getLevelInfo(xp)

  const emojis = ['🌱', '👶', '📚', '🧙', '🎓', '🌟']

  return (
    <div className="text-center">
      <motion.div
        className="text-6xl mb-4 inline-block"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {emojis[Math.min(level - 1, emojis.length - 1)]}
      </motion.div>
      <h2 className="text-2xl font-display text-gold mb-1">{title}</h2>
      <p className="text-parchment/40 text-sm mb-4">修行等级 Lv.{level}</p>

      {/* XP bar */}
      <div className="max-w-xs mx-auto">
        <div className="flex justify-between text-xs text-parchment/40 mb-1">
          <span>{xp} XP</span>
          <span>{nextXP} XP</span>
        </div>
        <div className="h-2 bg-ink-600 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-gold-dark via-gold to-gold-light rounded-full"
          />
        </div>
        <p className="text-[10px] text-parchment/30 mt-1">
          距离下一级还需 {nextXP - xp > 0 ? nextXP - xp : 0} XP
        </p>
      </div>
    </div>
  )
}
