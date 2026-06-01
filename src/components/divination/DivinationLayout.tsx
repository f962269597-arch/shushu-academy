import { type ReactNode, useState } from 'react'
import GlassCard from '../shared/GlassCard'

interface DivinationLayoutProps {
  title: string
  emoji: string
  steps: { label: string; description: string }[]
  currentStep: number
  children: ReactNode
  onReset?: () => void
}

export default function DivinationLayout({ title, emoji, steps, currentStep, children, onReset }: DivinationLayoutProps) {
  const [showGuide, setShowGuide] = useState(false)

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="text-5xl mb-3">{emoji}</div>
        <h1 className="text-3xl font-display text-gold mb-2">{title}</h1>
        <button
          onClick={() => setShowGuide(!showGuide)}
          className="text-xs text-parchment/40 hover:text-gold transition-colors"
        >
          {showGuide ? '收起引导' : '📖 查看步骤引导'}
        </button>
      </div>

      {/* Step guide (collapsible) */}
      {showGuide && (
        <GlassCard className="p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            {steps.map((_step, i) => (
              <div key={i} className="flex items-center gap-2 flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-display transition-all ${
                  i === currentStep
                    ? 'bg-gold/30 text-gold border border-gold'
                    : i < currentStep
                      ? 'bg-jade/20 text-jade-light border border-jade/40'
                      : 'bg-ink-600/50 text-parchment/30 border border-ink-500'
                }`}>
                  {i < currentStep ? '✓' : i + 1}
                </div>
                {i < steps.length - 1 && (
                  <div className="flex-1 h-px bg-gold/20" />
                )}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1 sm:gap-2 text-center">
            {steps.map((step, i) => (
              <div key={i}>
                <p className={`text-[10px] sm:text-xs font-display ${i === currentStep ? 'text-gold' : 'text-parchment/40'}`}>
                  {step.label}
                </p>
                <p className="hidden sm:block text-[10px] text-parchment/30">{step.description}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Main content */}
      <GlassCard className="p-8">
        {children}
      </GlassCard>

      {/* Reset */}
      {onReset && (
        <div className="text-center mt-6">
          <button
            onClick={onReset}
            className="text-xs text-parchment/30 hover:text-parchment/60 transition-colors"
          >
            重新开始
          </button>
        </div>
      )}
    </div>
  )
}
