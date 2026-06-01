import type { Difficulty } from '../../data/systems'

interface DifficultyStarsProps {
  difficulty: Difficulty
  size?: 'sm' | 'md'
}

export default function DifficultyStars({ difficulty, size = 'sm' }: DifficultyStarsProps) {
  const starSize = size === 'sm' ? 'text-xs' : 'text-sm'

  return (
    <div className={`flex items-center gap-0.5 ${starSize}`} title={`难度: ${difficulty}/5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={i < difficulty ? 'text-gold' : 'text-ink-500'}
        >
          ★
        </span>
      ))}
      <span className="text-parchment/40 text-xs ml-1">
        {difficulty <= 2 ? '入门' : difficulty <= 3 ? '进阶' : '高难'}
      </span>
    </div>
  )
}
