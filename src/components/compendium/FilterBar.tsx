import type { SystemCategory } from '../../data/systems'

interface FilterBarProps {
  activeCategory: SystemCategory | 'all'
  activeDifficulty: number | 'all'
  onCategoryChange: (c: SystemCategory | 'all') => void
  onDifficultyChange: (d: number | 'all') => void
}

const CATEGORIES: { value: SystemCategory | 'all'; label: string; emoji: string }[] = [
  { value: 'all', label: '全部', emoji: '🔍' },
  { value: 'divination', label: '占卜', emoji: '🪙' },
  { value: 'destiny', label: '命理', emoji: '📅' },
  { value: 'physiognomy', label: '相术', emoji: '👤' },
  { value: 'fengshui', label: '风水', emoji: '🏔️' },
  { value: 'western', label: '西方', emoji: '🌟' },
]

const DIFFICULTIES: { value: number | 'all'; label: string }[] = [
  { value: 'all', label: '全部难度' },
  { value: 1, label: '⭐ 入门' },
  { value: 2, label: '⭐⭐ 初级' },
  { value: 3, label: '⭐⭐⭐ 进阶' },
  { value: 4, label: '⭐⭐⭐⭐ 高级' },
  { value: 5, label: '⭐⭐⭐⭐⭐ 大师' },
]

export default function FilterBar({ activeCategory, activeDifficulty, onCategoryChange, onDifficultyChange }: FilterBarProps) {
  return (
    <div className="space-y-3">
      {/* Category filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => onCategoryChange(cat.value)}
            className={`px-3 py-1.5 rounded-full text-sm transition-all ${
              activeCategory === cat.value
                ? 'bg-gold/20 text-gold border border-gold/40'
                : 'bg-ink-600/50 text-parchment/50 hover:text-parchment/80 border border-transparent'
            }`}
          >
            <span className="mr-1">{cat.emoji}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Difficulty filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {DIFFICULTIES.map((diff) => (
          <button
            key={diff.value}
            onClick={() => onDifficultyChange(diff.value)}
            className={`px-3 py-1 rounded-full text-xs transition-all ${
              activeDifficulty === diff.value
                ? 'bg-cinnabar/20 text-cinnabar-light border border-cinnabar/30'
                : 'bg-ink-600/30 text-parchment/40 hover:text-parchment/60 border border-transparent'
            }`}
          >
            {diff.label}
          </button>
        ))}
      </div>
    </div>
  )
}
