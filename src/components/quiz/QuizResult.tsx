import { motion } from 'framer-motion'
import GlassCard from '../shared/GlassCard'
import { getLevelInfo } from '../../store/useGameStore'

interface QuizResultProps {
  correct: number
  total: number
  xpEarned: number
  onRetry: () => void
  currentXP: number
}

export default function QuizResult({ correct, total, xpEarned, onRetry, currentXP }: QuizResultProps) {
  const ratio = total > 0 ? correct / total : 0
  const { title, level } = getLevelInfo(currentXP)

  const getGrade = () => {
    if (ratio >= 0.9) return { emoji: '🏆', label: '玄学天才', color: 'text-gold' }
    if (ratio >= 0.7) return { emoji: '🎉', label: '颇有慧根', color: 'text-jade-light' }
    if (ratio >= 0.5) return { emoji: '📚', label: '还需努力', color: 'text-amber-400' }
    return { emoji: '🌱', label: '初入玄门', color: 'text-parchment/60' }
  }

  const grade = getGrade()

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center space-y-6"
    >
      <GlassCard className="p-8">
        <div className="text-6xl mb-4">{grade.emoji}</div>
        <h2 className={`text-2xl font-display ${grade.color} mb-2`}>{grade.label}</h2>
        <p className="text-parchment/40 text-sm">
          答对 <span className="text-gold text-lg">{correct}</span> / {total} 题
        </p>

        {/* Score bar */}
        <div className="mt-6 w-full max-w-xs mx-auto">
          <div className="h-3 bg-ink-600 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${ratio * 100}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className={`h-full rounded-full ${
                ratio >= 0.9 ? 'bg-gradient-to-r from-gold to-amber-400' :
                ratio >= 0.7 ? 'bg-gradient-to-r from-jade to-jade-light' :
                ratio >= 0.5 ? 'bg-gradient-to-r from-amber-500 to-yellow-500' :
                'bg-gradient-to-r from-ink-500 to-parchment/30'
              }`}
            />
          </div>
          <p className="text-xs text-parchment/30 mt-2">{Math.round(ratio * 100)}% 正确率</p>
        </div>

        {/* XP earned */}
        <div className="mt-6">
          <span className="text-gold text-sm">+{xpEarned} XP</span>
          <p className="text-xs text-parchment/40 mt-1">
            当前修行：{title} (Lv.{level})
          </p>
        </div>
      </GlassCard>

      <button
        onClick={onRetry}
        className="px-8 py-3 bg-cinnabar/80 hover:bg-cinnabar text-parchment rounded-lg font-display transition-colors"
      >
        🔄 再来一轮
      </button>
    </motion.div>
  )
}
