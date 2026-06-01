import { useState } from 'react'
import { motion } from 'framer-motion'
import GlassCard from '../shared/GlassCard'
import { calcMeiHua, timeBasedMeiHua, type MeiHuaResult } from '../../utils/meihua'

interface MeiHuaSimulatorProps {
  onComplete?: () => void
}

export default function MeiHuaSimulator({ onComplete }: MeiHuaSimulatorProps) {
  const [mode, setMode] = useState<'numbers' | 'time'>('numbers')
  const [num1, setNum1] = useState(3)
  const [num2, setNum2] = useState(6)
  const [num3, setNum3] = useState(9)
  const [result, setResult] = useState<MeiHuaResult | null>(null)

  const handleCalc = () => {
    let r: MeiHuaResult
    if (mode === 'time') {
      r = timeBasedMeiHua()
    } else {
      r = calcMeiHua(num1, num2, num3)
    }
    setResult(r)
    onComplete?.()
  }

  return (
    <div className="space-y-6">
      {/* Mode switch */}
      <div className="flex justify-center gap-2">
        {(['numbers', 'time'] as const).map((m) => (
          <button
            key={m}
            onClick={() => { setMode(m); setResult(null) }}
            className={`px-4 py-2 rounded-lg text-sm transition-all ${
              mode === m
                ? 'bg-gold/20 text-gold border border-gold/40'
                : 'bg-ink-600/50 text-parchment/50 border border-transparent'
            }`}
          >
            {m === 'numbers' ? '🔢 数字起卦' : '🕐 时间起卦'}
          </button>
        ))}
      </div>

      {/* Input */}
      {mode === 'numbers' ? (
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs text-parchment/40 mb-1">上卦数</label>
            <input type="number" min={1} value={num1}
              onChange={(e) => setNum1(Math.max(1, +e.target.value || 1))}
              className="w-full px-3 py-2 bg-ink-800 border border-gold/20 rounded-lg text-parchment text-center text-sm focus:outline-none focus:border-gold/50" />
          </div>
          <div>
            <label className="block text-xs text-parchment/40 mb-1">下卦数</label>
            <input type="number" min={1} value={num2}
              onChange={(e) => setNum2(Math.max(1, +e.target.value || 1))}
              className="w-full px-3 py-2 bg-ink-800 border border-gold/20 rounded-lg text-parchment text-center text-sm focus:outline-none focus:border-gold/50" />
          </div>
          <div>
            <label className="block text-xs text-parchment/40 mb-1">动爻数</label>
            <input type="number" min={1} value={num3}
              onChange={(e) => setNum3(Math.max(1, +e.target.value || 1))}
              className="w-full px-3 py-2 bg-ink-800 border border-gold/20 rounded-lg text-parchment text-center text-sm focus:outline-none focus:border-gold/50" />
          </div>
        </div>
      ) : (
        <p className="text-center text-parchment/50 text-sm">使用当前时间自动起卦</p>
      )}

      <div className="text-center">
        <button onClick={handleCalc}
          className="px-6 py-2 bg-cinnabar/80 hover:bg-cinnabar text-parchment rounded-lg font-display text-sm transition-colors">
          🌸 梅花起卦
        </button>
      </div>

      {/* Result */}
      {result && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          {/* Gua display */}
          <div className="grid grid-cols-2 gap-4">
            <GlassCard className="p-6 text-center">
              <h4 className="text-xs text-parchment/40 mb-2">上卦</h4>
              <div className="text-4xl mb-1">{result.upperGua.symbol}</div>
              <p className="text-lg font-display text-gold">{result.upperGua.name}</p>
              <p className="text-xs text-parchment/40">{result.upperGua.element} · {result.upperGua.nature}</p>
            </GlassCard>
            <GlassCard className="p-6 text-center">
              <h4 className="text-xs text-parchment/40 mb-2">下卦</h4>
              <div className="text-4xl mb-1">{result.lowerGua.symbol}</div>
              <p className="text-lg font-display text-gold">{result.lowerGua.name}</p>
              <p className="text-xs text-parchment/40">{result.lowerGua.element} · {result.lowerGua.nature}</p>
            </GlassCard>
          </div>

          {/* Ti-Yong */}
          <GlassCard className="p-6 text-center">
            <h4 className="text-sm font-display text-gold mb-4">体用分析</h4>
            <div className="flex items-center justify-center gap-6">
              <div>
                <p className="text-xs text-parchment/40">体（我）</p>
                <p className="text-xl font-display text-gold">{result.tiYong.ti}</p>
              </div>
              <div className="text-2xl text-parchment/30">→</div>
              <div>
                <p className="text-xs text-parchment/40">用（事）</p>
                <p className="text-xl font-display text-parchment">{result.tiYong.yong}</p>
              </div>
            </div>
            <p className={`mt-4 text-sm font-display ${
              result.tiYong.relation.includes('吉') || result.tiYong.relation === '比和' || result.tiYong.relation === '生我'
                ? 'text-jade-light'
                : 'text-cinnabar-light'
            }`}>
              {result.tiYong.relation}
            </p>
          </GlassCard>

          {/* Interpretation */}
          <GlassCard className="p-6">
            <h4 className="text-sm font-display text-gold mb-3 text-center">📜 卦象解读</h4>
            <p className="text-sm text-parchment/70 leading-relaxed">{result.interpretation}</p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-center text-xs">
              <div>
                <span className="text-parchment/40">互卦：</span>
                <span className="text-parchment/60">{result.mutualGua.name} {result.mutualGua.symbol}</span>
              </div>
              <div>
                <span className="text-parchment/40">变卦：</span>
                <span className="text-parchment/60">{result.changedGua.name} {result.changedGua.symbol}</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      )}
    </div>
  )
}
