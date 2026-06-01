import { motion } from 'framer-motion'
import HeroSection from '../components/home/HeroSection'
import DailyOracle from '../components/home/DailyOracle'
import QuickStart from '../components/home/QuickStart'

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <HeroSection />
      <DailyOracle />
      <QuickStart />
    </motion.div>
  )
}
