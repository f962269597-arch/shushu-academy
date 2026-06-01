import type { DivinationSystem } from '../../data/systems'
import DifficultyStars from '../compendium/DifficultyStars'
import RadarChart from './RadarChart'
import LearningPath from './LearningPath'
import GlassCard from '../shared/GlassCard'

interface SystemDetailProps {
  system: DivinationSystem
}

export default function SystemDetail({ system }: SystemDetailProps) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="text-6xl mb-4">{system.emoji}</div>
        <h1 className="text-4xl font-display text-gold mb-2">{system.name}</h1>
        {system.altNames.length > 0 && (
          <p className="text-parchment/40 text-sm mb-3">又名：{system.altNames.join(' · ')}</p>
        )}
        <p className="text-parchment/60 max-w-xl mx-auto">{system.tagline}</p>
        <div className="flex justify-center mt-4 gap-4">
          <DifficultyStars difficulty={system.difficulty} size="md" />
          {system.hasSimulator && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-cinnabar/20 text-cinnabar-light border border-cinnabar/30">
              🔮 支持占卜模拟
            </span>
          )}
        </div>
      </div>

      {/* Grid: description + radar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Overview */}
        <div className="lg:col-span-2 space-y-6">
          <GlassCard className="p-6">
            <h2 className="text-lg font-display text-gold mb-3">📖 概述</h2>
            <p className="text-sm text-parchment/70 leading-relaxed">{system.description}</p>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="text-lg font-display text-gold mb-3">📜 历史渊源</h2>
            <p className="text-sm text-parchment/70 leading-relaxed">{system.history}</p>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="text-lg font-display text-gold mb-3">⚙️ 基本原理</h2>
            <p className="text-sm text-parchment/70 leading-relaxed">{system.principle}</p>
          </GlassCard>

          {/* Use cases */}
          <GlassCard className="p-6">
            <h2 className="text-lg font-display text-gold mb-3">🎯 适用场景</h2>
            <div className="flex flex-wrap gap-2">
              {system.useCases.map((uc) => (
                <span key={uc} className="px-3 py-1 rounded-full text-xs bg-ink-600/50 text-parchment/60 border border-gold/10">
                  {uc}
                </span>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Right: Radar chart + stats */}
        <div className="space-y-6">
          <GlassCard className="p-6">
            <h2 className="text-lg font-display text-gold mb-4 text-center">难度评估</h2>
            <RadarChart stats={system.radarStats} />
            <div className="mt-4 space-y-2">
              <StatRow label="记忆量" value={system.radarStats.memory} />
              <StatRow label="理解难度" value={system.radarStats.comprehension} />
              <StatRow label="实践难度" value={system.radarStats.practice} />
              <StatRow label="资料丰富度" value={system.radarStats.resources} />
              <StatRow label="建议入门周期" value={system.radarStats.timeToLearn} suffix=" 天" />
            </div>
          </GlassCard>

          {/* Related systems */}
          {system.relatedSystems.length > 0 && (
            <GlassCard className="p-6">
              <h2 className="text-lg font-display text-gold mb-3">🔗 相关术数</h2>
              <div className="flex flex-wrap gap-2">
                {system.relatedSystems.map((rs) => (
                  <span key={rs} className="text-xs px-2 py-1 rounded bg-ink-600/50 text-parchment/50">
                    {rs}
                  </span>
                ))}
              </div>
            </GlassCard>
          )}
        </div>
      </div>

      {/* Learning path */}
      <GlassCard className="p-6">
        <h2 className="text-lg font-display text-gold mb-6">🗺️ 修习路径</h2>
        <LearningPath steps={system.learningPath} />
      </GlassCard>
    </div>
  )
}

function StatRow({ label, value, suffix = '' }: { label: string; value: number; suffix?: string }) {
  const pct = Math.min(value, 100)
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="text-parchment/50 w-14 sm:w-20 text-right flex-shrink-0 text-[10px] sm:text-xs">{label}</span>
      <div className="flex-1 h-1.5 bg-ink-600 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-gold-dark to-gold transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-parchment/40 w-8 sm:w-12 text-right text-[10px] sm:text-xs">{value}{suffix}</span>
    </div>
  )
}
