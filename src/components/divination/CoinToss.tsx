import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { YaoType, YaoSymbol } from '../../utils/liuyao'

interface CoinTossProps {
  onComplete: (lines: { yaotype: YaoType; symbol: YaoSymbol; changing: boolean }[]) => void
}

function tossOnce(): { yaotype: YaoType; symbol: YaoSymbol; changing: boolean } {
  const coins = [Math.random() > 0.5, Math.random() > 0.5, Math.random() > 0.5]
  const tails = coins.filter((c) => !c).length

  if (tails === 3) return { yaotype: '老阳', symbol: '—◯', changing: true }
  if (tails === 2) return { yaotype: '少阴', symbol: '- -', changing: false }
  if (tails === 1) return { yaotype: '少阳', symbol: '—', changing: false }
  return { yaotype: '老阴', symbol: '- -✕', changing: true }
}

export default function CoinToss({ onComplete }: CoinTossProps) {
  const [lines, setLines] = useState<{ yaotype: YaoType; symbol: YaoSymbol; changing: boolean }[]>([])
  const [tossing, setTossing] = useState(false)
  const [coinResult, setCoinResult] = useState<number[] | null>(null)

  const toss = () => {
    if (tossing || lines.length >= 6) return
    setTossing(true)
    setCoinResult(null)

    // Animate then reveal
    setTimeout(() => {
      const result = tossOnce()
      const coins = [Math.random() > 0.5, Math.random() > 0.5, Math.random() > 0.5]
      setCoinResult(coins.map((c) => (c ? 1 : 0)))
      const newLines = [...lines, result]
      setLines(newLines)
      setTossing(false)

      if (newLines.length >= 6) {
        setTimeout(() => onComplete(newLines), 500)
      }
    }, 800)
  }

  const reset = () => {
    setLines([])
    setCoinResult(null)
  }

  return (
    <div className="text-center">
      <p className="text-parchment/50 text-sm mb-6">
        {lines.length === 0
          ? '点击龟壳摇动铜钱，共需六次成卦'
          : lines.length < 6
            ? `已完成 ${lines.length}/6 次，还需 ${6 - lines.length} 次`
            : '卦成！'}
      </p>

      {/* Lines display (bottom to top) */}
      <div className="mb-8 space-y-1.5">
        <AnimatePresence>
          {[...lines].reverse().map((line, i) => (
            <motion.div
              key={lines.length - 1 - i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className={`text-xl font-mono py-1 px-4 rounded inline-block ${
                line.changing ? 'text-cinnabar-light' : 'text-parchment'
              }`}
            >
              {line.symbol}
              <span className="text-xs text-parchment/30 ml-2">
                {line.yaotype}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
        {/* Empty slots */}
        {Array.from({ length: 6 - lines.length }, (_, i) => (
          <div key={`empty-${i}`} className="text-xl text-ink-500 py-1">
            - -
          </div>
        ))}
      </div>

      {/* Toss button / Turtle shell */}
      {lines.length < 6 ? (
        <motion.button
          onClick={toss}
          disabled={tossing}
          whileTap={{ scale: 0.9, rotate: [0, -15, 15, 0] }}
          className="text-6xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          title="摇卦"
        >
          <motion.span
            animate={tossing ? { rotate: [0, 360], scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block"
          >
            🐢
          </motion.span>
        </motion.button>
      ) : (
        <button
          onClick={reset}
          className="text-sm text-parchment/40 hover:text-parchment transition-colors"
        >
          重新摇卦
        </button>
      )}

      {tossing && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 text-gold text-sm animate-pulse"
        >
          铜钱正在转动...
        </motion.div>
      )}

      {/* Coin visualization */}
      {coinResult && (
        <div className="flex justify-center gap-3 mt-4">
          {coinResult.map((isHead, i) => (
            <motion.div
              key={i}
              initial={{ y: -30, opacity: 0, rotateX: 360 }}
              animate={{ y: 0, opacity: 1, rotateX: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-2xl"
            >
              {isHead ? '🪙' : '🪙'}
              <div className="text-[10px] text-parchment/40">{isHead ? '面' : '背'}</div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
