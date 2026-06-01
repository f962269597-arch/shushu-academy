import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-6xl mx-auto px-4 py-24 text-center"
    >
      <div className="text-8xl mb-6">🔮</div>
      <h1 className="text-4xl font-display text-gold mb-4">此方无卦</h1>
      <p className="text-parchment/60 mb-8">天机未显，此页不存。不如回卦摊小坐？</p>
      <Link
        to="/"
        className="inline-block px-6 py-3 bg-gold/20 border border-gold/30 rounded-lg text-gold hover:bg-gold/30 transition-colors"
      >
        返回术数阁
      </Link>
    </motion.div>
  )
}
