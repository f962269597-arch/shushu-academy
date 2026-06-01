import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 text-center overflow-hidden">
      {/* Bagua decoration */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06]">
        <svg viewBox="0 0 400 400" className="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] animate-spin" style={{ animationDuration: '60s' }}>
          <circle cx="200" cy="200" r="190" fill="none" stroke="currentColor" strokeWidth="1" className="text-gold" />
          <circle cx="200" cy="200" r="140" fill="none" stroke="currentColor" strokeWidth="1" className="text-gold" />
          <circle cx="200" cy="200" r="90" fill="none" stroke="currentColor" strokeWidth="1" className="text-gold" />
          {/* Yin-Yang fish */}
          <path d="M200,60 A140,140 0 0,1 200,340 A70,70 0 0,0 200,200 A70,70 0 0,1 200,60Z" fill="currentColor" className="text-gold" />
          <circle cx="200" cy="130" r="12" fill="currentColor" className="text-ink-900" />
          <circle cx="200" cy="270" r="12" fill="currentColor" className="text-gold" />
        </svg>
      </div>

      {/* Main content */}
      <div className="relative z-10">
        <div className="text-5xl sm:text-7xl mb-4 sm:mb-6 animate-float">🏮</div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-display text-gold text-glow-gold mb-4 sm:mb-6 tracking-wider">
          术 数 阁
        </h1>

        <p className="text-base sm:text-xl md:text-2xl text-parchment/70 mb-2 sm:mb-3 font-display">
          观天之道 · 执天之行
        </p>
        <p className="text-xs sm:text-sm md:text-base text-parchment/40 max-w-xs sm:max-w-md mx-auto mb-8 sm:mb-12 leading-relaxed px-2">
          一卦藏千相，万象隐玄机。从易经到塔罗，从小六壬到紫微斗数
          —— 这里是你的玄学入门第一站。
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/compendium"
            className="px-5 sm:px-8 py-3 sm:py-4 bg-cinnabar/80 hover:bg-cinnabar text-parchment rounded-lg font-display text-base sm:text-lg transition-all duration-300 active:scale-95 sm:hover:scale-105 sm:hover:shadow-lg sm:hover:shadow-cinnabar/30"
          >
            📜 浏览万象谱
          </Link>
          <Link
            to="/divination/xiaoliuren"
            className="px-5 sm:px-8 py-3 sm:py-4 glass border-gold/30 text-gold hover:bg-gold/10 rounded-lg font-display text-base sm:text-lg transition-all duration-300 active:scale-95 sm:hover:scale-105"
          >
            🔮 快速起一卦
          </Link>
        </div>

        {/* Stats teaser */}
        <div className="mt-16 flex gap-8 justify-center text-center">
          {[
            { value: '14', label: '术数体系' },
            { value: '6', label: '占卜模拟器' },
            { value: '5', label: '修行境界' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl font-display text-gold">{stat.value}</div>
              <div className="text-xs text-parchment/40 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll down hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="text-parchment/30 text-sm">向下探索 ↓</div>
      </div>
    </section>
  )
}
