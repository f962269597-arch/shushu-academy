import { motion } from 'framer-motion'
import type { TarotCard as TarotCardType } from '../../utils/tarot'

interface TarotCardProps {
  card: TarotCardType | null
  revealed: boolean
  onClick?: () => void
  size?: 'sm' | 'md' | 'lg'
  index?: number
}

const SUIT_COLORS: Record<string, string> = {
  cups: 'from-blue-500/30 to-blue-700/30 border-blue-400/30',
  swords: 'from-yellow-500/30 to-amber-700/30 border-yellow-400/30',
  wands: 'from-red-500/30 to-orange-700/30 border-red-400/30',
  pentacles: 'from-green-500/30 to-emerald-700/30 border-green-400/30',
}

export default function TarotCardDisplay({ card, revealed, onClick, size = 'md', index = 0 }: TarotCardProps) {
  const sizes: Record<string, string> = {
    sm: 'w-20 h-28 sm:w-24 sm:h-36',
    md: 'w-24 h-36 sm:w-32 sm:h-48',
    lg: 'w-28 h-44 sm:w-40 sm:h-60',
  }

  if (!card) {
    return (
      <div className={`${sizes[size]} rounded-lg border border-dashed border-ink-500 flex items-center justify-center`}>
        <span className="text-ink-500 text-2xl">?</span>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotateY: 180 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
      onClick={onClick}
      className={`${sizes[size]} rounded-lg border cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg relative overflow-hidden ${
        revealed
          ? card.arcana === 'major'
            ? 'bg-gradient-to-br from-purple-900/60 to-indigo-900/60 border-purple-400/40'
            : `bg-gradient-to-br ${SUIT_COLORS[card.suit ?? 'cups']}`
          : 'bg-gradient-to-br from-ink-700 to-ink-600 border-gold/30'
      }`}
    >
      {revealed ? (
        <div className="p-3 h-full flex flex-col">
          <div className="text-2xl mb-1">{card.emoji}</div>
          <h4 className="text-xs font-display text-parchment leading-tight mb-1">{card.name}</h4>
          {card.arcana === 'major' ? (
            <span className="text-[9px] text-purple-300/60">{card.number}</span>
          ) : (
            <span className="text-[9px] text-parchment/40">{card.nameEn}</span>
          )}
          <p className="text-[9px] text-parchment/60 mt-auto leading-tight line-clamp-3">{card.meaning}</p>
        </div>
      ) : (
        <div className="h-full flex flex-col items-center justify-center">
          <div className="text-3xl mb-2">🃏</div>
          <div className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center">
            <span className="text-gold/60 text-xs">✦</span>
          </div>
        </div>
      )}
    </motion.div>
  )
}
