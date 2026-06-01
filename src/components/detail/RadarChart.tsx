interface RadarChartProps {
  stats: {
    memory: number
    comprehension: number
    practice: number
    resources: number
    timeToLearn: number
  }
}

const LABELS = ['记忆量', '理解难度', '实践难度', '资料丰富度', '入门周期']
const KEYS: (keyof RadarChartProps['stats'])[] = ['memory', 'comprehension', 'practice', 'resources', 'timeToLearn']

export default function RadarChart({ stats }: RadarChartProps) {
  const size = 200
  const center = size / 2
  const radius = 80
  const angleStep = (Math.PI * 2) / KEYS.length

  const getPoint = (index: number, value: number) => {
    const angle = angleStep * index - Math.PI / 2
    const r = (value / 100) * radius
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    }
  }

  const labelPoint = (index: number) => {
    const angle = angleStep * index - Math.PI / 2
    const r = radius + 30
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    }
  }

  // Grid lines
  const gridLevels = [0.25, 0.5, 0.75, 1]
  const gridPaths = gridLevels.map((level) => {
    return KEYS.map((_, i) => {
      const p = getPoint(i, level * 100)
      return `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`
    }).join(' ') + ' Z'
  })

  // Normalize timeToLearn (max 365 days -> 100)
  const normalizedStats = {
    ...stats,
    timeToLearn: Math.min((stats.timeToLearn / 365) * 100, 100),
  }

  const normDataPath = KEYS.map((key, i) => {
    const p = getPoint(i, normalizedStats[key])
    return `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`
  }).join(' ') + ' Z'

  return (
    <div className="flex justify-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Grid */}
        {gridPaths.map((path, i) => (
          <path
            key={i}
            d={path}
            fill="none"
            stroke="rgba(212, 165, 116, 0.15)"
            strokeWidth="1"
          />
        ))}

        {/* Axis lines */}
        {KEYS.map((_, i) => {
          const p = getPoint(i, 100)
          return (
            <line
              key={i}
              x1={center}
              y1={center}
              x2={p.x}
              y2={p.y}
              stroke="rgba(212, 165, 116, 0.1)"
              strokeWidth="1"
            />
          )
        })}

        {/* Data area */}
        <path
          d={normDataPath}
          fill="rgba(196, 30, 58, 0.2)"
          stroke="#c41e3a"
          strokeWidth="1.5"
        />

        {/* Data points */}
        {KEYS.map((key, i) => {
          const p = getPoint(i, normalizedStats[key])
          return (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r="3"
              fill="#c41e3a"
            />
          )
        })}

        {/* Labels */}
        {KEYS.map((_, i) => {
          const p = labelPoint(i)
          const anchor = p.x < center ? 'end' : p.x > center ? 'start' : 'middle'
          return (
            <text
              key={i}
              x={p.x}
              y={p.y}
              textAnchor={anchor}
              dominantBaseline="middle"
              fill="rgba(232, 213, 183, 0.7)"
              fontSize="11"
              fontFamily="var(--font-body)"
            >
              {LABELS[i]}
            </text>
          )
        })}
      </svg>
    </div>
  )
}
