import { useState, useEffect } from 'react'
import GlassCard from '../shared/GlassCard'

const ORACLES = [
  { hexagram: '☰ 乾为天', text: '天行健，君子以自强不息。今日宜积极进取，把握时机。', emoji: '☀️' },
  { hexagram: '☷ 坤为地', text: '地势坤，君子以厚德载物。今日宜沉稳包容，静待花开。', emoji: '🌍' },
  { hexagram: '☵ 坎为水', text: '水流而不盈，行险而不失其信。今日宜谨慎行事，戒骄戒躁。', emoji: '💧' },
  { hexagram: '☲ 离为火', text: '明两作，离。大人以继明照于四方。今日宜发扬光明，照亮他人。', emoji: '🔥' },
  { hexagram: '☳ 震为雷', text: '洊雷，震。君子以恐惧修省。今日宜反思自省，化惊为进。', emoji: '⚡' },
  { hexagram: '☴ 巽为风', text: '随风，巽。君子以申命行事。今日宜顺势而为，柔以克刚。', emoji: '🌬️' },
  { hexagram: '☶ 艮为山', text: '兼山，艮。君子以思不出其位。今日宜知止知足，安守本分。', emoji: '⛰️' },
  { hexagram: '☱ 兑为泽', text: '丽泽，兑。君子以朋友讲习。今日宜交流分享，以友辅仁。', emoji: '🌊' },
]

function getDailyOracle() {
  const today = new Date()
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate()
  return ORACLES[seed % ORACLES.length]
}

export default function DailyOracle() {
  const [oracle] = useState(getDailyOracle)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 600)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-display text-gold mb-2">今日一签</h2>
        <p className="text-parchment/40 text-sm">每日一卦，以启一日之思</p>
      </div>

      <GlassCard className={`p-5 sm:p-8 text-center transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="text-3xl sm:text-5xl mb-3 sm:mb-4">{oracle.emoji}</div>
        <h3 className="text-lg sm:text-2xl font-display text-gold mb-2 sm:mb-3">{oracle.hexagram}</h3>
        <p className="text-sm sm:text-base text-parchment/70 leading-relaxed max-w-lg mx-auto">{oracle.text}</p>
        <div className="mt-3 sm:mt-4 text-[10px] sm:text-xs text-parchment/30">
          {new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}
        </div>
      </GlassCard>
    </section>
  )
}
