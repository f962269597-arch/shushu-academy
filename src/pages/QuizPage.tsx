import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { QUIZ_QUESTIONS } from '../data/quizQuestions'
import { useGameStore } from '../store/useGameStore'
import QuizCard from '../components/quiz/QuizCard'
import QuizResult from '../components/quiz/QuizResult'
import DragMatch from '../components/quiz/DragMatch'
import GlassCard from '../components/shared/GlassCard'

type QuizMode = 'menu' | 'quiz' | 'match' | 'result'

export default function QuizPage() {
  const [mode, setMode] = useState<QuizMode>('menu')
  const [questionCount, setQuestionCount] = useState(10)
  const [questions, setQuestions] = useState<typeof QUIZ_QUESTIONS>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [xpEarned, setXpEarned] = useState(0)

  const recordQuizAnswer = useGameStore((s) => s.recordQuizAnswer)
  const totalXP = useGameStore((s) => s.totalXP)
  const addXP = useGameStore((s) => s.addXP)

  const startQuiz = useCallback(() => {
    const shuffled = [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, questionCount)
    setQuestions(shuffled)
    setCurrentIndex(0)
    setCorrectCount(0)
    setXpEarned(0)
    setMode('quiz')
  }, [questionCount])

  const handleAnswer = useCallback((correct: boolean) => {
    recordQuizAnswer(correct)
    if (correct) {
      setCorrectCount((c) => c + 1)
      setXpEarned((x) => x + 10)
      addXP(10)
    }
  }, [recordQuizAnswer, addXP])

  const handleNext = useCallback(() => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1)
    } else {
      setMode('result')
    }
  }, [currentIndex, questions.length])

  const handleRetry = useCallback(() => {
    setMode('menu')
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-2xl mx-auto px-4 py-12"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-display text-gold mb-2">问道阁</h1>
        <p className="text-parchment/50 text-sm">以问答叩玄门，以修习证真知</p>
      </div>

      {/* Menu */}
      {mode === 'menu' && (
        <div className="space-y-6">
          {/* Quiz setup */}
          <GlassCard className="p-8 text-center">
            <div className="text-5xl mb-4">⚔️</div>
            <h2 className="text-xl font-display text-gold mb-4">知识闯关</h2>
            <p className="text-sm text-parchment/50 mb-6">随机从题库中抽取题目，测测你的玄学功底</p>

            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="text-sm text-parchment/50">题目数量：</span>
              {[5, 10, 15, 20].map((n) => (
                <button
                  key={n}
                  onClick={() => setQuestionCount(n)}
                  className={`w-10 h-10 rounded-full text-sm border transition-all ${
                    questionCount === n
                      ? 'bg-gold/20 border-gold text-gold'
                      : 'bg-ink-700/50 border-ink-500 text-parchment/50 hover:border-gold/30'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>

            <button
              onClick={startQuiz}
              className="px-8 py-3 bg-cinnabar/80 hover:bg-cinnabar text-parchment rounded-lg font-display transition-colors"
            >
              🎯 开始闯关
            </button>
          </GlassCard>

          {/* Matching game */}
          <GlassCard className="p-8 text-center">
            <div className="text-5xl mb-4">🧩</div>
            <h2 className="text-xl font-display text-gold mb-4">配对练习</h2>
            <p className="text-sm text-parchment/50 mb-6">拖拽配对，轻松记忆五行八卦等基础概念</p>
            <button
              onClick={() => setMode('match')}
              className="px-8 py-3 glass border-gold/30 text-gold rounded-lg font-display hover:bg-gold/10 transition-colors"
            >
              🧩 开始配对
            </button>
          </GlassCard>
        </div>
      )}

      {/* Quiz mode */}
      {mode === 'quiz' && questions.length > 0 && (
        <QuizCard
          question={questions[currentIndex]}
          onAnswer={handleAnswer}
          onNext={handleNext}
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
        />
      )}

      {/* Match mode */}
      {mode === 'match' && (
        <div>
          <DragMatch />
          <div className="text-center mt-6">
            <button
              onClick={() => setMode('menu')}
              className="text-xs text-parchment/30 hover:text-parchment/60 transition-colors"
            >
              ← 返回问道阁
            </button>
          </div>
        </div>
      )}

      {/* Result */}
      {mode === 'result' && (
        <QuizResult
          correct={correctCount}
          total={questions.length}
          xpEarned={xpEarned}
          onRetry={handleRetry}
          currentXP={totalXP}
        />
      )}
    </motion.div>
  )
}
