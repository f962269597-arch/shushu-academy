import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useParams, Link } from 'react-router-dom'
import { getSystemById } from '../data/systems'
import { useGameStore } from '../store/useGameStore'
import DivinationLayout from '../components/divination/DivinationLayout'
import CoinToss from '../components/divination/CoinToss'
import HexagramDisplay from '../components/divination/HexagramDisplay'
import TarotSpread from '../components/divination/TarotSpread'
import PalmDiagram from '../components/divination/PalmDiagram'
import BaziSimulator from '../components/divination/BaziSimulator'
import MeiHuaSimulator from '../components/divination/MeiHuaSimulator'
import YiJingSimulator from '../components/divination/YiJingSimulator'
import type { YaoType, YaoSymbol } from '../utils/liuyao'

export default function DivinationPage() {
  const { systemId } = useParams<{ systemId: string }>()
  const system = systemId ? getSystemById(systemId) : undefined
  const recordDivination = useGameStore((s) => s.recordDivination)

  // Liu Yao state
  const [liuyaoStep, setLiuyaoStep] = useState(0)
  const [liuyaoResult, setLiuyaoResult] = useState<{
    lines: { yaotype: YaoType; symbol: YaoSymbol; changing: boolean }[]
    originalHexagram: number
    changedHexagram: number | null
  } | null>(null)

  const handleCoinTossComplete = useCallback((lines: { yaotype: YaoType; symbol: YaoSymbol; changing: boolean }[]) => {
    let origVal = 0
    let changedVal = 0
    lines.forEach((line, i) => {
      const isYang = line.yaotype === '老阳' || line.yaotype === '少阳'
      const changedYang = line.yaotype === '老阴' ? true : line.yaotype === '老阳' ? false : isYang
      if (isYang) origVal |= (1 << i)
      if (changedYang) changedVal |= (1 << i)
    })
    const hasChanges = lines.some((l) => l.changing)
    setLiuyaoResult({
      lines,
      originalHexagram: origVal,
      changedHexagram: hasChanges ? changedVal : null,
    })
    setLiuyaoStep(2)
    if (systemId) recordDivination(systemId)
  }, [systemId, recordDivination])

  const handleDivinationComplete = useCallback(() => {
    if (systemId) recordDivination(systemId)
  }, [systemId, recordDivination])

  if (!system) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-6xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-4">🔮</div>
        <h1 className="text-3xl font-display text-gold mb-4">此术未收录</h1>
        <Link to="/compendium" className="text-gold hover:text-gold-light transition-colors">← 返回万象谱</Link>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="px-4 py-12"
    >
      <Link to={`/detail/${system.id}`} className="inline-flex items-center gap-1 text-sm text-parchment/40 hover:text-gold transition-colors mb-8">
        ← 返回{system.name}详情
      </Link>

      {/* Render correct simulator */}
      {system.id === 'liuyao' && (
        <DivinationLayout
          title={`${system.name}占卜`}
          emoji={system.emoji}
          steps={[
            { label: '摇卦', description: '摇六次铜钱' },
            { label: '成卦', description: '观看卦象' },
            { label: '解卦', description: '解读卦意' },
          ]}
          currentStep={liuyaoStep}
          onReset={() => { setLiuyaoStep(0); setLiuyaoResult(null) }}
        >
          {liuyaoStep === 0 && (
            <div className="text-center">
              <p className="text-parchment/50 text-sm mb-6">心中默念所问之事，然后摇动龟壳</p>
              <CoinToss onComplete={(lines) => { handleCoinTossComplete(lines) }} />
            </div>
          )}
          {liuyaoStep === 2 && liuyaoResult && (
            <HexagramDisplay
              lines={liuyaoResult.lines}
              originalHexagram={liuyaoResult.originalHexagram}
              changedHexagram={liuyaoResult.changedHexagram}
            />
          )}
        </DivinationLayout>
      )}

      {system.id === 'tarot' && (
        <DivinationLayout
          title="塔罗占卜"
          emoji="🃏"
          steps={[
            { label: '选牌阵', description: '选择布局' },
            { label: '洗牌', description: '冥想问题' },
            { label: '解读', description: '翻开解读' },
          ]}
          currentStep={1}
        >
          <TarotSpread onComplete={handleDivinationComplete} />
        </DivinationLayout>
      )}

      {system.id === 'xiaoliuren' && (
        <DivinationLayout
          title="小六壬"
          emoji="🤚"
          steps={[
            { label: '输入', description: '月日时' },
            { label: '推算', description: '掌诀计算' },
            { label: '知晓', description: '看结果' },
          ]}
          currentStep={1}
        >
          <PalmDiagram />
        </DivinationLayout>
      )}

      {system.id === 'bazi' && (
        <DivinationLayout
          title="八字排盘"
          emoji="📅"
          steps={[
            { label: '输入', description: '出生时间' },
            { label: '排盘', description: '生成八字' },
            { label: '解读', description: '理解命盘' },
          ]}
          currentStep={1}
        >
          <BaziSimulator onComplete={handleDivinationComplete} />
        </DivinationLayout>
      )}

      {system.id === 'meihua' && (
        <DivinationLayout
          title="梅花易数"
          emoji="🌸"
          steps={[
            { label: '取数', description: '三个数字' },
            { label: '起卦', description: '体用生克' },
            { label: '断卦', description: '解读卦意' },
          ]}
          currentStep={1}
        >
          <MeiHuaSimulator onComplete={handleDivinationComplete} />
        </DivinationLayout>
      )}

      {system.id === 'yijing' && (
        <DivinationLayout
          title="易经占卜"
          emoji="☯️"
          steps={[
            { label: '起卦', description: '生成卦象' },
            { label: '观卦', description: '查看卦辞' },
            { label: '领悟', description: '体会易理' },
          ]}
          currentStep={1}
        >
          <YiJingSimulator onComplete={handleDivinationComplete} />
        </DivinationLayout>
      )}

      {/* Systems without simulators yet */}
      {!['liuyao', 'tarot', 'xiaoliuren', 'bazi', 'meihua', 'yijing'].includes(system.id) && (
        <div className="max-w-2xl mx-auto text-center py-16">
          <div className="text-6xl mb-6">{system.emoji}</div>
          <h1 className="text-2xl font-display text-gold mb-4">{system.name}模拟器</h1>
          <p className="text-parchment/50 mb-8">
            {system.name}的互动模拟器正在开发中。目前你可以先学习理论知识，为实践做好准备。
          </p>
          <Link
            to={`/detail/${system.id}`}
            className="inline-block px-6 py-3 glass border-gold/30 text-gold rounded-lg hover:bg-gold/10 transition-colors"
          >
            📖 查看{system.name}修习指南
          </Link>
        </div>
      )}
    </motion.div>
  )
}
