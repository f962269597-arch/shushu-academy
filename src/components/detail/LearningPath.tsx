interface LearningStep {
  step: number
  title: string
  description: string
}

interface LearningPathProps {
  steps: LearningStep[]
}

export default function LearningPath({ steps }: LearningPathProps) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-5 top-0 bottom-0 w-px bg-gold/20" />

      <div className="space-y-6">
        {steps.map((step, i) => (
          <div key={i} className="relative flex gap-4 pl-2">
            {/* Circle node */}
            <div className="relative z-10 flex-shrink-0 w-8 h-8 rounded-full bg-ink-800 border-2 border-gold/40 flex items-center justify-center">
              <span className="text-xs font-display text-gold">{step.step}</span>
            </div>

            {/* Content */}
            <div className="flex-1 pb-2">
              <h4 className="text-sm font-display text-gold mb-1">{step.title}</h4>
              <p className="text-xs text-parchment/60 leading-relaxed">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
