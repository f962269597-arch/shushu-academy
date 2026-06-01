import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { ACHIEVEMENTS, type Achievement } from '../data/achievements'

export type LevelTitle =
  | '玄门学徒'
  | '卦童'
  | '见习卦师'
  | '卦师'
  | '玄学大师'
  | '天机真人'

export const LEVEL_THRESHOLDS: { xp: number; title: LevelTitle }[] = [
  { xp: 0, title: '玄门学徒' },
  { xp: 100, title: '卦童' },
  { xp: 300, title: '见习卦师' },
  { xp: 600, title: '卦师' },
  { xp: 1200, title: '玄学大师' },
  { xp: 2500, title: '天机真人' },
]

export function getLevelInfo(xp: number): { level: number; title: LevelTitle; currentXP: number; nextXP: number; progress: number } {
  let level = 1
  let title: LevelTitle = '玄门学徒'
  let nextXP = 100

  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i].xp) {
      title = LEVEL_THRESHOLDS[i].title
      level = i + 1
      nextXP = i < LEVEL_THRESHOLDS.length - 1 ? LEVEL_THRESHOLDS[i + 1].xp : LEVEL_THRESHOLDS[i].xp * 2
      break
    }
  }

  const currentThreshold = LEVEL_THRESHOLDS[level - 1].xp
  const range = nextXP - currentThreshold
  const progress = range > 0 ? ((xp - currentThreshold) / range) * 100 : 100

  return { level, title, currentXP: xp, nextXP, progress: Math.min(progress, 100) }
}

interface GameState {
  // Profile
  totalXP: number
  loginDays: number
  lastLoginDate: string

  // Tracking
  visitedSystems: string[]
  divinationCounts: Record<string, number>
  quizCorrect: number
  quizTotal: number
  quizStreak: number
  bestQuizStreak: number

  // Unlocked achievements (achievement ids)
  unlockedAchievements: string[]

  // Actions
  addXP: (amount: number) => void
  visitSystem: (systemId: string) => void
  recordDivination: (systemId: string) => void
  recordQuizAnswer: (correct: boolean) => void
  checkAchievements: () => string[]
  checkLoginDay: () => void
  getUnlockedAchievementObjects: () => Achievement[]
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      totalXP: 0,
      loginDays: 1,
      lastLoginDate: new Date().toDateString(),
      visitedSystems: [],
      divinationCounts: {},
      quizCorrect: 0,
      quizTotal: 0,
      quizStreak: 0,
      bestQuizStreak: 0,
      unlockedAchievements: [],

      addXP: (amount: number) => {
        set((s) => ({ totalXP: s.totalXP + amount }))
        get().checkAchievements()
      },

      visitSystem: (systemId: string) => {
        set((s) => {
          if (s.visitedSystems.includes(systemId)) return s
          return { visitedSystems: [...s.visitedSystems, systemId] }
        })
        get().addXP(5)
        get().checkAchievements()
      },

      recordDivination: (systemId: string) => {
        set((s) => ({
          divinationCounts: {
            ...s.divinationCounts,
            [systemId]: (s.divinationCounts[systemId] ?? 0) + 1,
          },
        }))
        get().addXP(15)
        get().checkAchievements()
      },

      recordQuizAnswer: (correct: boolean) => {
        set((s) => ({
          quizTotal: s.quizTotal + 1,
          quizCorrect: correct ? s.quizCorrect + 1 : s.quizCorrect,
          quizStreak: correct ? s.quizStreak + 1 : 0,
          bestQuizStreak: correct ? Math.max(s.bestQuizStreak, s.quizStreak + 1) : s.bestQuizStreak,
        }))
        if (correct) {
          get().addXP(10)
        }
        get().checkAchievements()
      },

      checkAchievements: () => {
        const state = get()
        const newUnlocks: string[] = []

        ACHIEVEMENTS.forEach((ach) => {
          if (state.unlockedAchievements.includes(ach.id)) return
          if (ach.condition({
            visitedSystems: state.visitedSystems,
            divinationCounts: state.divinationCounts,
            quizCorrect: state.quizCorrect,
            quizStreak: state.quizStreak,
            loginDays: state.loginDays,
            totalXP: state.totalXP,
          })) {
            newUnlocks.push(ach.id)
          }
        })

        if (newUnlocks.length > 0) {
          set((s) => ({
            unlockedAchievements: [...s.unlockedAchievements, ...newUnlocks],
          }))
        }

        return newUnlocks
      },

      checkLoginDay: () => {
        const today = new Date().toDateString()
        const state = get()
        if (state.lastLoginDate !== today) {
          const yesterday = new Date(Date.now() - 86400000).toDateString()
          const isConsecutive = state.lastLoginDate === yesterday
          set({
            lastLoginDate: today,
            loginDays: isConsecutive ? state.loginDays + 1 : 1,
          })
          get().checkAchievements()
        }
      },

      getUnlockedAchievementObjects: () => {
        const state = get()
        return ACHIEVEMENTS.filter((a) => state.unlockedAchievements.includes(a.id))
      },
    }),
    {
      name: 'shushu-academy-progress',
    }
  )
)
