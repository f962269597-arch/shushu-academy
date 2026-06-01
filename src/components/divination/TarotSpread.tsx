import { useState } from 'react'
import { motion } from 'framer-motion'
import TarotCardDisplay from './TarotCard'
import GlassCard from '../shared/GlassCard'
import { drawTarotCards, type TarotCard } from '../../utils/tarot'

type SpreadType = 'single' | 'three' | 'celtic-cross'

const SPREAD_INFO: Record<SpreadType, { name: string; count: number; positions: string[] }> = {
  single: { name: '单张牌', count: 1, positions: ['今日指引'] },
  three: { name: '三张牌阵', count: 3, positions: ['过去', '现在', '未来'] },
  'celtic-cross': { name: '凯尔特十字', count: 10, positions: ['现状', '阻碍', '基础', '过去', '目标', '未来', '自我', '环境', '希望', '结果'] },
}

interface TarotSpreadProps {
  onComplete?: () => void
}

export default function TarotSpread({ onComplete }: TarotSpreadProps) {
  const [spreadType, setSpreadType] = useState<SpreadType>('three')
  const [cards, setCards] = useState<TarotCard[]>([])
  const [revealed, setRevealed] = useState<boolean[]>([])
  const [phase, setPhase] = useState<'select' | 'draw' | 'reveal'>('select')
  const [shuffling, setShuffling] = useState(false)

  const handleDraw = () => {
    setShuffling(true)
    setCards([])
    setRevealed([])

    setTimeout(() => {
      const drawn = drawTarotCards(SPREAD_INFO[spreadType].count)
      setCards(drawn)
      setRevealed(new Array(drawn.length).fill(false))
      setShuffling(false)
      setPhase('reveal')
      onComplete?.()
    }, 1000)
  }

  const revealCard = (index: number) => {
    const newRevealed = [...revealed]
    newRevealed[index] = true
    setRevealed(newRevealed)
  }

  const revealAll = () => {
    setRevealed(new Array(cards.length).fill(true))
  }

  const reset = () => {
    setPhase('select')
    setCards([])
    setRevealed([])
  }

  return (
    <div className="space-y-6">
      {/* Spread selection */}
      {phase === 'select' && (
        <div className="text-center space-y-6">
          <p className="text-parchment/50 text-sm">选择牌阵，然后洗牌抽牌</p>
          <div className="flex flex-wrap gap-2 sm:gap-3 justify-center">
            {(Object.entries(SPREAD_INFO) as [SpreadType, typeof SPREAD_INFO['single']][]).map(([key, info]) => (
              <button
                key={key}
                onClick={() => setSpreadType(key)}
                className={`px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-xs sm:text-sm transition-all ${
                  spreadType === key
                    ? 'bg-gold/20 text-gold border border-gold/40'
                    : 'bg-ink-600/50 text-parchment/50 border border-transparent hover:border-gold/20'
                }`}
              >
                <div className="font-display">{info.name}</div>
                <div className="text-[9px] sm:text-[10px] opacity-60">{info.count} 张牌</div>
              </button>
            ))}
          </div>

          <motion.button
            onClick={handleDraw}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-cinnabar/80 hover:bg-cinnabar text-parchment rounded-lg font-display transition-colors"
          >
            🔮 洗牌抽牌
          </motion.button>
        </div>
      )}

      {/* Shuffling animation */}
      {shuffling && (
        <div className="text-center py-12">
          <motion.div
            animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.1, 0.9, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="text-6xl inline-block"
          >
            🃏
          </motion.div>
          <motion.p
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-parchment/60 mt-4"
          >
            洗牌中... 静心冥想你的问题...
          </motion.p>
        </div>
      )}

      {/* Reveal phase */}
      {phase === 'reveal' && cards.length > 0 && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-4 justify-center">
            {cards.map((card, i) => (
              <div key={i} className="text-center">
                <p className="text-xs text-parchment/40 mb-2 font-display">
                  {SPREAD_INFO[spreadType].positions[i]}
                </p>
                <TarotCardDisplay
                  card={card}
                  revealed={revealed[i]}
                  onClick={() => revealCard(i)}
                  index={i}
                  size="sm"
                />
              </div>
            ))}
          </div>

          {!revealed.every(Boolean) && (
            <div className="text-center space-x-4">
              <button
                onClick={revealAll}
                className="text-sm text-gold hover:text-gold-light transition-colors"
              >
                全部翻开
              </button>
              <span className="text-parchment/30">|</span>
              <span className="text-xs text-parchment/40">
                逐张点击翻开
              </span>
            </div>
          )}

          {/* Summary when all revealed */}
          {revealed.every(Boolean) && (
            <GlassCard className="p-6">
              <h4 className="text-sm font-display text-gold mb-3 text-center">📜 牌阵解读</h4>
              <div className="space-y-3">
                {cards.map((card, i) => (
                  <div key={i} className="flex gap-3 items-start p-2 rounded bg-ink-700/30">
                    <span className="text-xl flex-shrink-0">{card.emoji}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-display text-gold">{card.name}</span>
                        <span className="text-[10px] text-parchment/30">{SPREAD_INFO[spreadType].positions[i]}</span>
                      </div>
                      <p className="text-xs text-parchment/60">{card.meaning}</p>
                      <div className="flex gap-1 mt-1">
                        {card.keywords.map((kw) => (
                          <span key={kw} className="text-[10px] px-1.5 py-0.5 rounded-full bg-ink-600/50 text-parchment/40">
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          )}

          <div className="text-center">
            <button onClick={reset} className="text-xs text-parchment/30 hover:text-parchment/60 transition-colors">
              重新抽牌
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
