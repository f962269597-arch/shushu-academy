import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GlassCard from '../shared/GlassCard'
import type { QuizQuestion } from '../../data/quizQuestions'

interface QuizCardProps {
  question: QuizQuestion
  onAnswer: (correct: boolean) => void
  onNext: () => void
  questionNumber: number
  totalQuestions: number
}

export default function QuizCard({ question, onAnswer, onNext, questionNumber, totalQuestions }: QuizCardProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)

  const handleSelect = (index: number) => {
    if (answered) return
    setSelected(index)
    setAnswered(true)
    onAnswer(index === question.correct)
  }

  const handleNext = () => {
    setSelected(null)
    setAnswered(false)
    onNext()
  }

  return (
    <GlassCard className="p-8">
      {/* Progress */}
      <div className="flex items-center justify-between mb-6">
        <span className="text-xs text-parchment/40">
          第 {questionNumber} / {totalQuestions} 题
        </span>
        <span className={`text-[10px] px-2 py-0.5 rounded-full ${
          question.difficulty === 1 ? 'bg-jade/20 text-jade-light' :
          question.difficulty === 2 ? 'bg-gold/20 text-gold' :
          'bg-cinnabar/20 text-cinnabar-light'
        }`}>
          {question.difficulty === 1 ? '★ 基础' : question.difficulty === 2 ? '★★ 进阶' : '★★★ 挑战'}
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-ink-600/50 text-parchment/40">
          {question.category}
        </span>
      </div>

      {/* Question */}
      <h3 className="text-lg text-parchment/90 mb-8 leading-relaxed">{question.question}</h3>

      {/* Options */}
      <div className="space-y-3 mb-6">
        {question.options.map((option, i) => {
          const isSelected = selected === i
          const isCorrect = i === question.correct

          let borderClass = 'border-ink-500 hover:border-gold/30'
          if (answered) {
            if (isCorrect) borderClass = 'border-jade-light bg-jade/10'
            else if (isSelected) borderClass = 'border-cinnabar-light bg-cinnabar/10'
            else borderClass = 'border-ink-600 opacity-50'
          }

          return (
            <motion.button
              key={i}
              onClick={() => handleSelect(i)}
              whileHover={!answered ? { scale: 1.01 } : {}}
              whileTap={!answered ? { scale: 0.99 } : {}}
              disabled={answered}
              className={`w-full text-left px-5 py-4 rounded-lg border transition-all ${borderClass} ${
                !answered ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs border ${
                  answered && isCorrect ? 'border-jade-light text-jade-light bg-jade/20' :
                  answered && isSelected ? 'border-cinnabar-light text-cinnabar-light bg-cinnabar/20' :
                  'border-ink-500 text-parchment/40'
                }`}>
                  {answered && isCorrect ? '✓' : answered && isSelected ? '✗' : String.fromCharCode(65 + i)}
                </span>
                <span className={`text-sm ${
                  answered && isCorrect ? 'text-jade-light' :
                  answered && isSelected ? 'text-cinnabar-light' :
                  'text-parchment/70'
                }`}>
                  {option}
                </span>
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Explanation (shown after answer) */}
      <AnimatePresence>
        {answered && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mb-6"
          >
            <GlassCard className="p-4 bg-ink-700/50">
              <p className="text-xs text-parchment/50 leading-relaxed">
                <span className="text-gold">💡 </span>
                {question.explanation}
              </p>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Next button */}
      <AnimatePresence>
        {answered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <button
              onClick={handleNext}
              className="px-6 py-2 bg-gold/20 hover:bg-gold/30 text-gold rounded-lg border border-gold/30 transition-colors font-display"
            >
              {questionNumber < totalQuestions ? '下一题 →' : '查看结果 →'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  )
}
