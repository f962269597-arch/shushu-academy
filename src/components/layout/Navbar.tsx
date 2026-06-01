import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

const NAV_LINKS = [
  { to: '/', label: '术数阁', icon: '☯' },
  { to: '/compendium', label: '万象谱', icon: '📜' },
  { to: '/quiz', label: '问道阁', icon: '⚔' },
  { to: '/profile', label: '修行录', icon: '🏆' },
]

export default function Navbar() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-gold/10">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-2xl">🏮</span>
          <span className="text-xl font-display text-gold group-hover:text-gold-light transition-colors">
            术数阁
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = location.pathname === link.to ||
              (link.to !== '/' && location.pathname.startsWith(link.to))
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-lg text-sm transition-all duration-300 ${
                  isActive
                    ? 'bg-gold/20 text-gold border border-gold/30'
                    : 'text-parchment/70 hover:text-parchment hover:bg-ink-500/30'
                }`}
              >
                <span className="mr-1.5">{link.icon}</span>
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* Mobile burger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-parchment p-2"
          aria-label="菜单"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`block h-0.5 bg-parchment transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-0.5 bg-parchment transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 bg-parchment transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden glass border-t border-gold/10 px-4 py-3 space-y-1">
          {NAV_LINKS.map((link) => {
            const isActive = location.pathname === link.to ||
              (link.to !== '/' && location.pathname.startsWith(link.to))
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg text-sm transition-all ${
                  isActive
                    ? 'bg-gold/20 text-gold border border-gold/30'
                    : 'text-parchment/70 hover:text-parchment hover:bg-ink-500/30'
                }`}
              >
                <span className="mr-2">{link.icon}</span>
                {link.label}
              </Link>
            )
          })}
        </div>
      )}
    </nav>
  )
}
