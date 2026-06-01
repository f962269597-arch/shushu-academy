import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import GlassCard from '../shared/GlassCard'

interface PairItem {
  id: string
  left: string
  right: string
  leftEmoji?: string
}

// 五行配对游戏
const FIVE_ELEMENTS_MATCH: PairItem[] = [
  { id: 'wood', left: '木', right: '东方 · 春 · 青色', leftEmoji: '🌳' },
  { id: 'fire', left: '火', right: '南方 · 夏 · 赤色', leftEmoji: '🔥' },
  { id: 'earth', left: '土', right: '中央 · 长夏 · 黄色', leftEmoji: '⛰️' },
  { id: 'metal', left: '金', right: '西方 · 秋 · 白色', leftEmoji: '⚔️' },
  { id: 'water', left: '水', right: '北方 · 冬 · 黑色', leftEmoji: '💧' },
]

// 八卦配对
const BA_GUA_MATCH: PairItem[] = [
  { id: 'qian', left: '☰ 乾', right: '天 · 父 · 健', leftEmoji: '☰' },
  { id: 'kun', left: '☷ 坤', right: '地 · 母 · 顺', leftEmoji: '☷' },
  { id: 'zhen', left: '☳ 震', right: '雷 · 长男 · 动', leftEmoji: '☳' },
  { id: 'xun', left: '☴ 巽', right: '风 · 长女 · 入', leftEmoji: '☴' },
  { id: 'kan', left: '☵ 坎', right: '水 · 中男 · 陷', leftEmoji: '☵' },
  { id: 'li', left: '☲ 离', right: '火 · 中女 · 丽', leftEmoji: '☲' },
  { id: 'gen', left: '☶ 艮', right: '山 · 少男 · 止', leftEmoji: '☶' },
  { id: 'dui', left: '☱ 兑', right: '泽 · 少女 · 悦', leftEmoji: '☱' },
]

const GAMES = [
  { name: '五行配对', data: FIVE_ELEMENTS_MATCH, description: '将五行与其对应方位、季节、颜色配对' },
  { name: '八卦配对', data: BA_GUA_MATCH, description: '将八卦与其象征事物配对' },
]

export default function DragMatch() {
  const [gameIndex, setGameIndex] = useState(0)
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null)
  const [matches, setMatches] = useState<Record<string, string>>({})
  const [completed, setCompleted] = useState(false)

  const game = GAMES[gameIndex]
  const data = game.data

  const handleLeftClick = useCallback((leftId: string) => {
    if (completed) return
    if (matches[leftId]) return // already matched
    setSelectedLeft(leftId)
  }, [matches, completed])

  const handleMatch = (itemId: string) => {
    if (completed || !selectedLeft || matches[itemId]) return
    if (selectedLeft === itemId) {
      const newMatches = { ...matches, [itemId]: itemId }
      setMatches(newMatches)
      setSelectedLeft(null)
      if (Object.keys(newMatches).length === data.length) {
        setCompleted(true)
      }
    } else {
      setSelectedLeft(null)
    }
  }

  const reset = () => {
    setMatches({})
    setSelectedLeft(null)
    setCompleted(false)
  }

  const switchGame = () => {
    const next = (gameIndex + 1) % GAMES.length
    setGameIndex(next)
    reset()
  }

  return (
    <GlassCard className="p-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-display text-gold mb-1">{game.name}</h3>
        <p className="text-xs text-parchment/40">{game.description}</p>
      </div>

      {/* Game grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Left column */}
        <div className="space-y-2">
          <p className="text-xs text-parchment/30 text-center mb-2">选择</p>
          {data.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => handleLeftClick(item.id)}
              whileHover={!matches[item.id] ? { scale: 1.03 } : {}}
              className={`w-full px-3 py-3 rounded-lg border text-sm transition-all ${
                matches[item.id]
                  ? 'bg-jade/10 border-jade/40 text-jade-light cursor-default'
                  : selectedLeft === item.id
                    ? 'bg-gold/20 border-gold text-gold'
                    : 'bg-ink-700/50 border-ink-500 text-parchment/70 hover:border-gold/30 cursor-pointer'
              }`}
            >
              {item.leftEmoji && <span className="mr-2">{item.leftEmoji}</span>}
              {item.left}
              {matches[item.id] && <span className="ml-2 text-jade-light">✓</span>}
            </motion.button>
          ))}
        </div>

        {/* Right column (shuffled) */}
        <div className="space-y-2">
          <p className="text-xs text-parchment/30 text-center mb-2">配对</p>
          {data.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => handleMatch(item.id)}
              whileHover={!matches[item.id] ? { scale: 1.03 } : {}}
              className={`w-full px-3 py-3 rounded-lg border text-xs transition-all ${
                matches[item.id]
                  ? 'bg-jade/10 border-jade/40 text-jade-light cursor-default'
                  : 'bg-ink-700/50 border-ink-500 text-parchment/60 hover:border-gold/30 cursor-pointer'
              }`}
            >
              {item.right}
              {matches[item.id] && <span className="ml-2 text-jade-light">✓</span>}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Completion */}
      {completed && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 text-center">
          <p className="text-jade-light font-display mb-3">🎉 全部正确！</p>
          <div className="flex gap-3 justify-center">
            <button onClick={reset} className="px-4 py-2 bg-cinnabar/80 hover:bg-cinnabar text-parchment rounded-lg text-sm transition-colors">
              重新挑战
            </button>
            <button onClick={switchGame} className="px-4 py-2 glass border-gold/30 text-gold rounded-lg text-sm hover:bg-gold/10 transition-colors">
              换一个游戏
            </button>
          </div>
        </motion.div>
      )}

      {/* Bottom controls */}
      {!completed && (
        <div className="mt-6 text-center space-x-3">
          <button onClick={reset} className="text-xs text-parchment/30 hover:text-parchment/60 transition-colors">
            重置
          </button>
          <button onClick={switchGame} className="text-xs text-parchment/30 hover:text-parchment/60 transition-colors">
            换游戏
          </button>
        </div>
      )}
    </GlassCard>
  )
}
