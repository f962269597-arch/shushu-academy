import { useState } from 'react'
import { motion } from 'framer-motion'
import GlassCard from '../shared/GlassCard'
import { calcXiaoLiuRen, type XiaoLiuRenResult } from '../../utils/xiaoliuren'

const PALM_POSITIONS = [
  { name: '大安', angle: -90, color: '#5b8c5a', desc: '吉' },
  { name: '留连', angle: -30, color: '#b8860b', desc: '凶' },
  { name: '速喜', angle: 30, color: '#c41e3a', desc: '大吉' },
  { name: '赤口', angle: 90, color: '#a0a0a0', desc: '大凶' },
  { name: '小吉', angle: 150, color: '#5b8c5a', desc: '大吉' },
  { name: '空亡', angle: 210, color: '#333333', desc: '大凶' },
]

export default function PalmDiagram() {
  const [month, setMonth] = useState(1)
  const [day, setDay] = useState(1)
  const [hour, setHour] = useState<number | undefined>()
  const [result, setResult] = useState<XiaoLiuRenResult | null>(null)
  const [animating, setAnimating] = useState(false)

  const handleCalc = () => {
    setAnimating(true)
    setResult(null)
    setTimeout(() => {
      setResult(calcXiaoLiuRen(month, day, hour))
      setAnimating(false)
    }, 600)
  }

  const shichenOptions = ['自动', '子时(23-1)', '丑时(1-3)', '寅时(3-5)', '卯时(5-7)', '辰时(7-9)', '巳时(9-11)', '午时(11-13)', '未时(13-15)', '申时(15-17)', '酉时(17-19)', '戌时(19-21)', '亥时(21-23)']

  return (
    <div className="space-y-6">
      {/* Palm visual */}
      <div className="relative w-64 h-64 mx-auto">
        {/* Hand outline */}
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Palm circle */}
          <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(212,165,116,0.2)" strokeWidth="1" />
          <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(212,165,116,0.1)" strokeWidth="1" />

          {/* Position markers */}
          {PALM_POSITIONS.map((pos, i) => {
            const rad = (pos.angle * Math.PI) / 180
            const cx = 100 + 70 * Math.cos(rad)
            const cy = 100 + 70 * Math.sin(rad)
            const isActive = result?.position === i

            return (
              <g key={pos.name}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={isActive ? 16 : 12}
                  fill={isActive ? pos.color : 'rgba(26,26,46,0.8)'}
                  stroke={isActive ? pos.color : 'rgba(212,165,116,0.3)'}
                  strokeWidth={isActive ? 2 : 1}
                  className="transition-all duration-500"
                />
                <text
                  x={cx}
                  y={cy + 1}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={isActive ? '#fff' : 'rgba(232,213,183,0.6)'}
                  fontSize="11"
                  fontFamily="var(--font-display)"
                >
                  {pos.name[0]}
                </text>
                <text
                  x={cx}
                  y={cy - 18}
                  textAnchor="middle"
                  fill={isActive ? 'rgba(232,213,183,0.9)' : 'rgba(232,213,183,0.3)'}
                  fontSize="9"
                >
                  {pos.name}
                </text>
              </g>
            )
          })}

          {/* Center label */}
          <text x="100" y="100" textAnchor="middle" dominantBaseline="middle" fill="rgba(232,213,183,0.4)" fontSize="12" fontFamily="var(--font-display)">
            掌诀
          </text>
        </svg>

        {/* Animation overlay */}
        {animating && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-8 h-8 border-2 border-gold rounded-full border-t-transparent" />
          </motion.div>
        )}
      </div>

      {/* Input controls */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
        <div>
          <label className="block text-xs text-parchment/40 mb-1">农历月</label>
          <input
            type="number"
            min={1}
            max={12}
            value={month}
            onChange={(e) => setMonth(Math.max(1, Math.min(12, +e.target.value || 1)))}
            className="w-full px-3 py-2 bg-ink-800 border border-gold/20 rounded-lg text-parchment text-center text-sm focus:outline-none focus:border-gold/50"
          />
        </div>
        <div>
          <label className="block text-xs text-parchment/40 mb-1">农历日</label>
          <input
            type="number"
            min={1}
            max={30}
            value={day}
            onChange={(e) => setDay(Math.max(1, Math.min(30, +e.target.value || 1)))}
            className="w-full px-3 py-2 bg-ink-800 border border-gold/20 rounded-lg text-parchment text-center text-sm focus:outline-none focus:border-gold/50"
          />
        </div>
        <div>
          <label className="block text-xs text-parchment/40 mb-1">时辰</label>
          <select
            value={hour === undefined ? 0 : hour + 1}
            onChange={(e) => {
              const v = +e.target.value
              setHour(v === 0 ? undefined : v - 1)
            }}
            className="w-full px-2 py-2 bg-ink-800 border border-gold/20 rounded-lg text-parchment text-center text-xs focus:outline-none focus:border-gold/50"
          >
            {shichenOptions.map((label, i) => (
              <option key={i} value={i}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={handleCalc}
          disabled={animating}
          className="px-6 py-2 bg-cinnabar/80 hover:bg-cinnabar text-parchment rounded-lg font-display text-sm transition-colors disabled:opacity-50"
        >
          🤚 掐指一算
        </button>
      </div>

      {/* Result */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GlassCard className={`p-6 border-l-4 ${
            result.luck === '大吉' ? 'border-jade-light' :
            result.luck === '吉' ? 'border-jade/50' :
            result.luck === '凶' ? 'border-amber-500/50' :
            'border-cinnabar'
          }`}>
            <div className="text-center mb-4">
              <span className="text-4xl mr-3">{result.emoji}</span>
              <span className={`text-2xl font-display ${
                result.luck.includes('吉') ? 'text-jade-light' : 'text-cinnabar-light'
              }`}>
                {result.name}
              </span>
              <span className={`ml-3 text-sm px-2 py-0.5 rounded ${
                result.luck.includes('吉') ? 'bg-jade/20 text-jade-light' : 'bg-cinnabar/20 text-cinnabar-light'
              }`}>
                {result.luck}
              </span>
            </div>
            <p className="text-sm text-parchment/70 leading-relaxed mb-3">{result.description}</p>
            <p className="text-xs text-parchment/50 leading-relaxed italic">{result.details}</p>
          </GlassCard>
        </motion.div>
      )}
    </div>
  )
}
