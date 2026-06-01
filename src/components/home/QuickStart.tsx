import { Link } from 'react-router-dom'
import GlassCard from '../shared/GlassCard'

const QUICK_ENTRIES = [
  {
    title: '小六壬',
    desc: '3分钟学会掌诀推算，随时随地掐指一算',
    emoji: '🤚',
    color: 'border-jade/30 hover:border-jade/60',
    link: '/divination/xiaoliuren',
  },
  {
    title: '塔罗牌',
    desc: '78张牌的直觉之旅，探索潜意识',
    emoji: '🃏',
    color: 'border-purple-500/30 hover:border-purple-500/60',
    link: '/divination/tarot',
  },
  {
    title: '六爻起卦',
    desc: '摇动铜钱，观卦象以明事理',
    emoji: '🪙',
    color: 'border-gold/30 hover:border-gold/60',
    link: '/divination/liuyao',
  },
  {
    title: '八字排盘',
    desc: '输入生辰，揭开命盘的面纱',
    emoji: '📅',
    color: 'border-cinnabar/30 hover:border-cinnabar/60',
    link: '/divination/bazi',
  },
  {
    title: '知识闯关',
    desc: '测测你的玄学段位',
    emoji: '⚔️',
    color: 'border-amber-500/30 hover:border-amber-500/60',
    link: '/quiz',
  },
  {
    title: '万象图鉴',
    desc: '14种术数全览，找到你的方向',
    emoji: '📜',
    color: 'border-sky-500/30 hover:border-sky-500/60',
    link: '/compendium',
  },
]

export default function QuickStart() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-display text-gold mb-2">速通玄门</h2>
        <p className="text-parchment/40 text-sm">选一条路，即刻开始你的修行</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {QUICK_ENTRIES.map((entry) => (
          <Link key={entry.title} to={entry.link}>
            <GlassCard className={`p-6 border-l-2 ${entry.color}`}>
              <div className="text-3xl mb-3">{entry.emoji}</div>
              <h3 className="text-lg font-display text-parchment mb-1">{entry.title}</h3>
              <p className="text-sm text-parchment/50 leading-relaxed">{entry.desc}</p>
            </GlassCard>
          </Link>
        ))}
      </div>
    </section>
  )
}
