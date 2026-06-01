import GlassCard from '../shared/GlassCard'
import { HEXAGRAM_NAMES, type YaoType, type YaoSymbol } from '../../utils/liuyao'

interface HexagramDisplayProps {
  lines: { yaotype: YaoType; symbol: YaoSymbol; changing: boolean }[]
  originalHexagram: number
  changedHexagram: number | null
}

export default function HexagramDisplay({ lines, originalHexagram, changedHexagram }: HexagramDisplayProps) {
  const origName = HEXAGRAM_NAMES[originalHexagram] ?? `卦${originalHexagram}`
  const changedName = changedHexagram !== null ? (HEXAGRAM_NAMES[changedHexagram] ?? `卦${changedHexagram}`) : null

  const hasChanging = lines.some((l) => l.changing)

  return (
    <div className="space-y-6">
      {/* Hexagram visual */}
      <div className="text-center">
        <div className="text-6xl font-mono mb-2">{getHexagramSymbol(originalHexagram)}</div>
        <h3 className="text-2xl font-display text-gold mb-1">{origName}</h3>
        <p className="text-xs text-parchment/40">本卦</p>
      </div>

      {/* Lines detail */}
      <GlassCard className="p-6">
        <h4 className="text-sm font-display text-gold mb-4 text-center">六爻详情（从下往上）</h4>
        <div className="space-y-2">
          {lines.map((line, i) => (
            <div
              key={i}
              className={`flex items-center gap-3 p-2 rounded ${
                line.changing ? 'bg-cinnabar/10 border border-cinnabar/20' : ''
              }`}
            >
              <span className="text-xs text-parchment/40 w-8">
                {['初', '二', '三', '四', '五', '上'][i]}爻
              </span>
              <span className={`text-xl font-mono ${line.changing ? 'text-cinnabar-light' : 'text-parchment'}`}>
                {line.symbol}
              </span>
              <span className="text-xs text-parchment/50">{line.yaotype}</span>
              {line.changing && (
                <span className="text-[10px] text-cinnabar-light">动爻 → 变</span>
              )}
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Changed hexagram */}
      {hasChanging && changedHexagram !== null && (
        <div className="text-center">
          <div className="text-4xl font-mono mb-1 text-parchment/60">{getHexagramSymbol(changedHexagram)}</div>
          <h3 className="text-xl font-display text-gold/70 mb-1">{changedName}</h3>
          <p className="text-xs text-parchment/40">变卦</p>
        </div>
      )}

      {/* Interpretation placeholder */}
      <GlassCard className="p-6 text-center">
        <h4 className="text-sm font-display text-gold mb-3">📜 卦象解读</h4>
        <p className="text-sm text-parchment/60 leading-relaxed">
          {hasChanging
            ? `本卦「${origName}」为当前状态，变卦「${changedName}」为发展趋势。${lines.filter(l => l.changing).length}个动爻表示变化的力度${lines.filter(l => l.changing).length >= 3 ? '较大' : '适中'}。请结合所问之事，综合判断吉凶。`
            : `「${origName}」六爻安静，表示事情相对稳定，没有大的变动。请结合所问之事，参考卦辞爻辞来理解。`
          }
        </p>
        <p className="text-xs text-parchment/30 mt-3">
          ※ 深度解读请参考《周易》原文或六爻专业书籍
        </p>
      </GlassCard>
    </div>
  )
}

function getHexagramSymbol(value: number): string {
  const upperTrigram = ['☷', '☳', '☵', '☱', '☶', '☲', '☴', '☰'][(value >> 3) & 0b111]
  const lowerTrigram = ['☷', '☳', '☵', '☱', '☶', '☲', '☴', '☰'][value & 0b111]
  return `${upperTrigram}${lowerTrigram}`
}
