import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  Cell,
} from 'recharts'

interface GaugeChartProps {
  value: number
  min?: number
  max?: number
  threshold?: number
  color?: string
  height?: number
}

const defaultColor = '#B8860B'

export default function GaugeChart({
  value,
  min = 0,
  max = 100,
  threshold,
  color = defaultColor,
  height = 200,
}: GaugeChartProps) {
  const percentage = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100))
  const safeThreshold = threshold !== undefined ? threshold : max * 0.8
  const isWarning = value >= safeThreshold

  const data = [
    { name: 'progress', value: percentage, fill: isWarning ? '#CD5C5C' : color },
    { name: 'background', value: 100 - percentage, fill: '#EAD1AE' },
  ]

  return (
    <div className="relative" style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          cx="50%"
          cy="100%"
          innerRadius="80%"
          outerRadius="100%"
          barSize={10}
          data={data}
          startAngle={180}
          endAngle={0}
        >
          <RadialBar
            dataKey="value"
            cornerRadius={10}
            data={data}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </RadialBar>
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 flex-col items-center">
        <span className="text-3xl font-bold" style={{ color: isWarning ? '#CD5C5C' : '#4A230A' }}>
          {value}
        </span>
        <span className="text-sm" style={{ color: '#6B3410' }}>
          {percentage.toFixed(1)}%
        </span>
      </div>
    </div>
  )
}
