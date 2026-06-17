import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from 'recharts'

interface BarChartProps {
  data: Record<string, unknown>[]
  xKey: string
  yKey: string
  color?: string
  height?: number
}

const defaultColor = '#8B4513'

export default function BarChart({
  data,
  xKey,
  yKey,
  color = defaultColor,
  height = 300,
}: BarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsBarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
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
        <Bar
          dataKey={yKey}
          fill={color}
          radius={[8, 8, 0, 0]}
          barSize={40}
        >
          <LabelList
            dataKey={yKey}
            position="top"
            fill="#4A230A"
            fontSize={12}
            fontWeight={600}
          />
        </Bar>
      </RechartsBarChart>
    </ResponsiveContainer>
  )
}
