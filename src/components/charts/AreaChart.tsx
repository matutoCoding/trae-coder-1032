import {
  AreaChart as RechartsAreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

interface AreaChartProps {
  data: Record<string, unknown>[]
  xKey: string
  yKey: string
  color?: string
  height?: number
}

const defaultColor = '#B8860B'

export default function AreaChart({
  data,
  xKey,
  yKey,
  color = defaultColor,
  height = 300,
}: AreaChartProps) {
  const gradientId = `area-gradient-${color.replace('#', '')}`

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsAreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.6} />
            <stop offset="100%" stopColor={color} stopOpacity={0.1} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#EAD1AE" />
        <XAxis dataKey={xKey} stroke="#6B3410" fontSize={12} />
        <YAxis stroke="#6B3410" fontSize={12} />
        <Tooltip
          contentStyle={{
            backgroundColor: '#FBF5EE',
            border: '1px solid #D2B48C',
            borderRadius: '8px',
          }}
          labelStyle={{ color: '#4A230A', fontWeight: 600 }}
        />
        <Area
          type="monotone"
          dataKey={yKey}
          stroke={color}
          strokeWidth={2}
          fill={`url(#${gradientId})`}
          dot={{ r: 3, fill: color }}
          activeDot={{ r: 5 }}
        />
      </RechartsAreaChart>
    </ResponsiveContainer>
  )
}
