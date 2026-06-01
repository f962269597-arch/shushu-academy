import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import CompendiumPage from './pages/CompendiumPage'
import DetailPage from './pages/DetailPage'
import DivinationPage from './pages/DivinationPage'
import QuizPage from './pages/QuizPage'
import ProfilePage from './pages/ProfilePage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="compendium" element={<CompendiumPage />} />
          <Route path="detail/:systemId" element={<DetailPage />} />
          <Route path="divination/:systemId" element={<DivinationPage />} />
          <Route path="quiz" element={<QuizPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </AnimatePresence>
  )
}

export default App
