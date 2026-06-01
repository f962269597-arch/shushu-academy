import { useState } from 'react'
import { motion } from 'framer-motion'
import GlassCard from '../shared/GlassCard'
import { HEXAGRAMS } from '../../data/hexagramData'

interface YiJingSimulatorProps {
  onComplete?: () => void
}

export default function YiJingSimulator({ onComplete }: YiJingSimulatorProps) {
  const [hexagram, setHexagram] = useState<typeof HEXAGRAMS[0] | null>(null)
  const [rolling, setRolling] = useState(false)

  const generateHexagram = () => {
    setRolling(true)
    setHexagram(null)

    setTimeout(() => {
      const idx = Math.floor(Math.random() * HEXAGRAMS.length)
      setHexagram(HEXAGRAMS[idx])
      setRolling(false)
      onComplete?.()
    }, 800)
  }

  return (
    <div className="space-y-6">
      <p className="text-center text-parchment/50 text-sm">
        心中默念所问之事，然后求取一卦
      </p>

      {/* Generate button */}
      <div className="text-center">
        <motion.button
          onClick={generateHexagram}
          disabled={rolling}
          whileTap={{ scale: 0.9, rotate: [0, -10, 10, 0] }}
          className="text-6xl cursor-pointer disabled:opacity-50"
        >
          <motion.span
            animate={rolling ? { rotate: [0, 360] } : {}}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="inline-block"
          >
            ☯️
          </motion.span>
        </motion.button>
        {rolling && (
          <motion.p animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity }}
            className="text-parchment/60 mt-3 text-sm">
            天机运转中...
          </motion.p>
        )}
      </div>

      {/* Result */}
      {hexagram && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          {/* Hexagram card */}
          <GlassCard className="p-8 text-center">
            <div className="text-7xl mb-4">{hexagram.symbol}</div>
            <h3 className="text-3xl font-display text-gold mb-2">{hexagram.name}</h3>
            <div className="text-4xl mb-4">{hexagram.upper}{hexagram.lower}</div>
            <p className="text-parchment/50 text-sm">{hexagram.description}</p>
          </GlassCard>

          {/* Judgment */}
          <GlassCard className="p-6">
            <h4 className="text-sm font-display text-gold mb-3">📜 卦辞</h4>
            <p className="text-lg text-parchment/80 font-display text-center">{hexagram.judgment}</p>
          </GlassCard>

          {/* Image */}
          <GlassCard className="p-6">
            <h4 className="text-sm font-display text-gold mb-3">🌄 大象</h4>
            <p className="text-parchment/70 text-center italic">{hexagram.image}</p>
          </GlassCard>

          {/* Lines */}
          <GlassCard className="p-6">
            <h4 className="text-sm font-display text-gold mb-4">📝 六爻爻辞</h4>
            <div className="space-y-2">
              {hexagram.lines.map((line, i) => (
                <div key={i} className="flex gap-3 p-2 rounded bg-ink-700/30">
                  <span className="text-xs text-parchment/40 w-8 flex-shrink-0">
                    {['初', '二', '三', '四', '五', '上'][i]}
                  </span>
                  <p className="text-sm text-parchment/60">{line}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Regenerate */}
          <div className="text-center">
            <button onClick={generateHexagram}
              className="text-sm text-parchment/40 hover:text-parchment transition-colors">
              再求一卦
            </button>
          </div>
        </motion.div>
      )}
    </div>
  )
}
