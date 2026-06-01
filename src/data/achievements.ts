export interface Achievement {
  id: string
  name: string
  description: string
  emoji: string
  category: 'explore' | 'practice' | 'mastery' | 'special'
  condition: (state: {
    visitedSystems: string[]
    divinationCounts: Record<string, number>
    quizCorrect: number
    quizStreak: number
    loginDays: number
    totalXP: number
  }) => boolean
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-step',
    name: '初窥门径',
    description: '完成首次占卜',
    emoji: '🪙',
    category: 'explore',
    condition: (s) => Object.values(s.divinationCounts).reduce((a, b) => a + b, 0) >= 1,
  },
  {
    id: 'bookworm',
    name: '博览群书',
    description: '浏览全部14种术数介绍',
    emoji: '📚',
    category: 'explore',
    condition: (s) => s.visitedSystems.length >= 14,
  },
  {
    id: 'halfway',
    name: '半程修行',
    description: '浏览7种术数介绍',
    emoji: '📖',
    category: 'explore',
    condition: (s) => s.visitedSystems.length >= 7,
  },
  {
    id: 'bullseye',
    name: '百发百中',
    description: '连续答对10道题',
    emoji: '🎯',
    category: 'mastery',
    condition: (s) => s.quizStreak >= 10,
  },
  {
    id: 'scholar',
    name: '玄门学子',
    description: '累计答对50道题',
    emoji: '🎓',
    category: 'mastery',
    condition: (s) => s.quizCorrect >= 50,
  },
  {
    id: 'tarot-master',
    name: '塔罗大师',
    description: '完成20次塔罗占卜',
    emoji: '🔮',
    category: 'practice',
    condition: (s) => (s.divinationCounts['tarot'] ?? 0) >= 20,
  },
  {
    id: 'liuyao-master',
    name: '六爻传人',
    description: '完成20次六爻占卜',
    emoji: '☯️',
    category: 'practice',
    condition: (s) => (s.divinationCounts['liuyao'] ?? 0) >= 20,
  },
  {
    id: 'daily-devotee',
    name: '持之以恒',
    description: '累计登录7天',
    emoji: '🔥',
    category: 'special',
    condition: (s) => s.loginDays >= 7,
  },
  {
    id: 'all-master',
    name: '诸法皆通',
    description: '使用过所有6种占卜模拟器',
    emoji: '🌟',
    category: 'special',
    condition: (s) => {
      const simulators = ['xiaoliuren', 'tarot', 'liuyao', 'yijing', 'bazi', 'meihua']
      return simulators.every((id) => (s.divinationCounts[id] ?? 0) > 0)
    },
  },
  {
    id: 'level-5',
    name: '卦童出世',
    description: '达到修行等级5级',
    emoji: '👶',
    category: 'special',
    condition: (s) => s.totalXP >= 500,
  },
  {
    id: 'level-10',
    name: '卦师认证',
    description: '达到修行等级10级',
    emoji: '🧙',
    category: 'special',
    condition: (s) => s.totalXP >= 1200,
  },
  {
    id: 'quick-learner',
    name: '神速入门',
    description: '3分钟学会小六壬',
    emoji: '⚡',
    category: 'practice',
    condition: (s) => (s.divinationCounts['xiaoliuren'] ?? 0) >= 3,
  },
]
