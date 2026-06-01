import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { DivinationSystem } from '../../data/systems'
import DifficultyStars from './DifficultyStars'
import { useGameStore } from '../../store/useGameStore'

interface SystemCardProps {
  system: DivinationSystem
  index: number
}

export default function SystemCard({ system, index }: SystemCardProps) {
  const visitedSystems = useGameStore((s) => s.visitedSystems)
  const isVisited = visitedSystems.includes(system.id)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <Link to={`/detail/${system.id}`}>
        <div className="glass card-hover p-5 h-full flex flex-col group relative overflow-hidden">
          {/* Category badge */}
          <div className="absolute top-3 right-3">
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-ink-500/50 text-parchment/40 uppercase tracking-wider">
              {CATEGORY_LABELS[system.category] ?? system.category}
            </span>
          </div>

          {/* Emoji & Name */}
          <div className="flex items-start gap-3 mb-3">
            <span className="text-3xl">{system.emoji}</span>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-display text-parchment group-hover:text-gold transition-colors truncate">
                {system.name}
              </h3>
              {system.altNames.length > 0 && (
                <p className="text-xs text-parchment/40 truncate">
                  {system.altNames.join(' · ')}
                </p>
              )}
            </div>
          </div>

          {/* Difficulty */}
          <div className="mb-3">
            <DifficultyStars difficulty={system.difficulty} />
          </div>

          {/* Tagline */}
          <p className="text-sm text-parchment/60 leading-relaxed flex-1 line-clamp-2">
            {system.tagline}
          </p>

          {/* Visited indicator */}
          <div className="mt-3 flex items-center justify-between">
            {isVisited && (
              <span className="text-xs text-jade-light flex items-center gap-1">
                <span>✓</span> 已浏览
              </span>
            )}
            {system.hasSimulator && (
              <span className="text-xs text-gold/60 flex items-center gap-1 ml-auto">
                🔮 可占卜
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

const CATEGORY_LABELS: Record<string, string> = {
  divination: '占卜',
  destiny: '命理',
  physiognomy: '相术',
  fengshui: '风水',
  western: '西方',
}
