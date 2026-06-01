import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import ParticleBg from '../shared/ParticleBg'

export default function Layout() {
  return (
    <div className="min-h-screen bg-ink-900 relative">
      <ParticleBg />
      <Navbar />
      <main className="relative z-10 pt-16">
        <Outlet />
      </main>
    </div>
  )
}
