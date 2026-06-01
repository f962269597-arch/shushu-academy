import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useParams, Link } from 'react-router-dom'
import { getSystemById } from '../data/systems'
import { useGameStore } from '../store/useGameStore'
import SystemDetail from '../components/detail/SystemDetail'

export default function DetailPage() {
  const { systemId } = useParams<{ systemId: string }>()
  const system = systemId ? getSystemById(systemId) : undefined
  const visitSystem = useGameStore((s) => s.visitSystem)

  useEffect(() => {
    if (systemId) visitSystem(systemId)
  }, [systemId, visitSystem])

  if (!system) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-6xl mx-auto px-4 py-24 text-center"
      >
        <div className="text-6xl mb-4">🔍</div>
        <h1 className="text-3xl font-display text-gold mb-4">术数未找到</h1>
        <p className="text-parchment/50 mb-6">"{systemId}" 暂未收录，或许它还在天机之中。</p>
        <Link to="/compendium" className="text-gold hover:text-gold-light transition-colors">
          ← 返回万象谱
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-6xl mx-auto px-4 py-12"
    >
      {/* Back link */}
      <Link
        to="/compendium"
        className="inline-flex items-center gap-1 text-sm text-parchment/40 hover:text-gold transition-colors mb-8"
      >
        ← 返回万象谱
      </Link>

      <SystemDetail system={system} />

      {/* CTA: Try simulator */}
      {system.hasSimulator && (
        <div className="mt-10 text-center">
          <Link
            to={`/divination/${system.id}`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-cinnabar/80 hover:bg-cinnabar text-parchment rounded-lg font-display text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cinnabar/30"
          >
            🔮 开始{system.name}占卜
          </Link>
        </div>
      )}
    </motion.div>
  )
}
