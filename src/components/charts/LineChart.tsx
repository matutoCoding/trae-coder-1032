import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

interface LineChartProps {
  data: Record<string, unknown>[]
  xKey: string
  yKeys: { key: string; name: string }[] | string[]
  colors?: string[]
  height?: number
}

const defaultColors = [
  '#B8860B',
  '#8B4513',
  '#C4956A',
  '#D2B48C',
  '#6B3410',
]

export default function LineChart({
  data,
  xKey,
  yKeys,
  colors = defaultColors,
  height = 300,
}: LineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsLineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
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
        <Legend
          wrapperStyle={{ paddingTop: '20px' }}
          iconType="line"
        />
        {yKeys.map((yKey, index) => {
          const key = typeof yKey === 'string' ? yKey : yKey.key;
          const name = typeof yKey === 'string' ? yKey : yKey.name;
          return (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              name={name}
              stroke={colors[index % colors.length]}
              strokeWidth={2}
              dot={{ r: 4, fill: colors[index % colors.length] }}
              activeDot={{ r: 6 }}
            />
          );
        })}
      </RechartsLineChart>
    </ResponsiveContainer>
  )
}
