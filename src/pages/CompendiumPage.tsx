import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { DIVINATION_SYSTEMS, type SystemCategory } from '../data/systems'
import SystemCard from '../components/compendium/SystemCard'
import FilterBar from '../components/compendium/FilterBar'

export default function CompendiumPage() {
  const [category, setCategory] = useState<SystemCategory | 'all'>('all')
  const [difficulty, setDifficulty] = useState<number | 'all'>('all')

  const filteredSystems = useMemo(() => {
    return DIVINATION_SYSTEMS.filter((s) => {
      if (category !== 'all' && s.category !== category) return false
      if (difficulty !== 'all' && s.difficulty !== difficulty) return false
      return true
    })
  }, [category, difficulty])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-6xl mx-auto px-4 py-12"
    >
      <div className="text-center mb-8">
        <h1 className="text-4xl font-display text-gold mb-3">万象谱</h1>
        <p className="text-parchment/50">一谱览万象，天下术数尽收于此</p>
        <p className="text-parchment/30 text-sm mt-1">
          共收录 {DIVINATION_SYSTEMS.length} 种术数 · 当前显示 {filteredSystems.length} 种
        </p>
      </div>

      <div className="mb-10">
        <FilterBar
          activeCategory={category}
          activeDifficulty={difficulty}
          onCategoryChange={setCategory}
          onDifficultyChange={setDifficulty}
        />
      </div>

      {filteredSystems.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-5xl mb-4">🔍</div>
          <p className="text-parchment/50">没有找到匹配的术数</p>
          <button
            onClick={() => { setCategory('all'); setDifficulty('all') }}
            className="mt-4 text-sm text-gold hover:text-gold-light transition-colors"
          >
            清除筛选条件
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSystems.map((system, i) => (
            <SystemCard key={system.id} system={system} index={i} />
          ))}
        </div>
      )}
    </motion.div>
  )
}
