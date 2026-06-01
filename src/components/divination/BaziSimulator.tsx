import { useState } from 'react'
import { motion } from 'framer-motion'
import GlassCard from '../shared/GlassCard'
import { calcBazi, type BaziResult } from '../../utils/bazi'

interface BaziSimulatorProps {
  onComplete?: () => void
}

const TIAN_GAN_ELEMENTS: Record<string, string> = {
  '甲': '木', '乙': '木', '丙': '火', '丁': '火', '戊': '土',
  '己': '土', '庚': '金', '辛': '金', '壬': '水', '癸': '水',
}

const TIAN_GAN_YY: Record<string, string> = {
  '甲': '阳', '乙': '阴', '丙': '阳', '丁': '阴', '戊': '阳',
  '己': '阴', '庚': '阳', '辛': '阴', '壬': '阳', '癸': '阴',
}

export default function BaziSimulator({ onComplete }: BaziSimulatorProps) {
  const [year, setYear] = useState(2000)
  const [month, setMonth] = useState(1)
  const [day, setDay] = useState(1)
  const [hour, setHour] = useState(12)
  const [result, setResult] = useState<BaziResult | null>(null)

  const handleCalc = () => {
    const r = calcBazi(year, month, day, hour)
    setResult(r)
    onComplete?.()
  }

  const pillars = result
    ? [
        { label: '年柱', ...result.year },
        { label: '月柱', ...result.month },
        { label: '日柱', ...result.day },
        { label: '时柱', ...result.hour },
      ]
    : []

  return (
    <div className="space-y-6">
      {/* Input */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div>
          <label className="block text-xs text-parchment/40 mb-1">公历年</label>
          <input type="number" min={1900} max={2100} value={year}
            onChange={(e) => setYear(+e.target.value || 2000)}
            className="w-full px-3 py-2 bg-ink-800 border border-gold/20 rounded-lg text-parchment text-center text-sm focus:outline-none focus:border-gold/50" />
        </div>
        <div>
          <label className="block text-xs text-parchment/40 mb-1">月</label>
          <input type="number" min={1} max={12} value={month}
            onChange={(e) => setMonth(Math.max(1, Math.min(12, +e.target.value || 1)))}
            className="w-full px-3 py-2 bg-ink-800 border border-gold/20 rounded-lg text-parchment text-center text-sm focus:outline-none focus:border-gold/50" />
        </div>
        <div>
          <label className="block text-xs text-parchment/40 mb-1">日</label>
          <input type="number" min={1} max={31} value={day}
            onChange={(e) => setDay(Math.max(1, Math.min(31, +e.target.value || 1)))}
            className="w-full px-3 py-2 bg-ink-800 border border-gold/20 rounded-lg text-parchment text-center text-sm focus:outline-none focus:border-gold/50" />
        </div>
        <div>
          <label className="block text-xs text-parchment/40 mb-1">时 (0-23)</label>
          <input type="number" min={0} max={23} value={hour}
            onChange={(e) => setHour(Math.max(0, Math.min(23, +e.target.value || 0)))}
            className="w-full px-3 py-2 bg-ink-800 border border-gold/20 rounded-lg text-parchment text-center text-sm focus:outline-none focus:border-gold/50" />
        </div>
      </div>

      <div className="text-center">
        <button onClick={handleCalc}
          className="px-6 py-2 bg-cinnabar/80 hover:bg-cinnabar text-parchment rounded-lg font-display text-sm transition-colors">
          📅 排出八字
        </button>
      </div>

      {/* Result */}
      {result && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          {/* Four pillars table */}
          <GlassCard className="p-6">
            <div className="grid grid-cols-5 gap-2 text-center">
              <div className="text-xs text-parchment/40"></div>
              {pillars.map((p) => (
                <div key={p.label} className="text-xs font-display text-gold">{p.label}</div>
              ))}
              <div className="text-xs text-parchment/40">天干</div>
              {pillars.map((p, i) => (
                <div key={i} className="text-2xl font-display text-parchment">{p.tianGan}</div>
              ))}
              <div className="text-xs text-parchment/40">地支</div>
              {pillars.map((p, i) => (
                <div key={i} className="text-2xl font-display text-parchment">{p.diZhi}</div>
              ))}
            </div>
          </GlassCard>

          {/* Day master info */}
          <GlassCard className="p-6 text-center">
            <h4 className="text-sm font-display text-gold mb-3">日主信息</h4>
            <p className="text-lg text-parchment">
              日主为 <span className="text-gold text-2xl font-display">{result.riZhu}</span>
              <span className="text-sm ml-2">
                （{TIAN_GAN_YY[result.riZhu]}·{TIAN_GAN_ELEMENTS[result.riZhu]}）
              </span>
            </p>
            <p className="text-xs text-parchment/40 mt-2">
              日主代表命主本人，整个八字分析以此为中心
            </p>
          </GlassCard>

          <p className="text-xs text-parchment/30 text-center">
            ※ 此为简化版排盘，用于学习参考。完整十神、大运分析请使用专业软件。
          </p>
        </motion.div>
      )}
    </div>
  )
}
