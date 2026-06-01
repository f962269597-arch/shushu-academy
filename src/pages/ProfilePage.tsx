import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '../store/useGameStore'
import LevelBadge from '../components/profile/LevelBadge'
import AchievementWall from '../components/profile/AchievementWall'
import StatsPanel from '../components/profile/StatsPanel'

export default function ProfilePage() {
  const totalXP = useGameStore((s) => s.totalXP)
  const checkLoginDay = useGameStore((s) => s.checkLoginDay)

  useEffect(() => {
    checkLoginDay()
  }, [checkLoginDay])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-3xl mx-auto px-4 py-12"
    >
      <div className="text-center mb-8">
        <h1 className="text-4xl font-display text-gold mb-2">修行录</h1>
        <p className="text-parchment/50 text-sm">观修行之迹，证玄门之道</p>
      </div>

      <div className="space-y-8">
        <LevelBadge xp={totalXP} />
        <StatsPanel />
        <AchievementWall />

        {/* Reset hint */}
        <p className="text-center text-[10px] text-parchment/20">
          修行数据存储于本地浏览器中，清除浏览器数据会重置进度
        </p>
      </div>
    </motion.div>
  )
}
