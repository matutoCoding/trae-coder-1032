import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

interface PieChartProps {
  data: Record<string, unknown>[]
  dataKey: string
  nameKey: string
  colors?: string[]
  height?: number
  innerRadius?: number
  outerRadius?: number
}

const defaultColors = [
  '#B8860B',
  '#8B4513',
  '#C4956A',
  '#D2B48C',
  '#6B3410',
  '#EAD1AE',
  '#4A230A',
]

export default function PieChart({
  data,
  dataKey,
  nameKey,
  colors = defaultColors,
  height = 300,
  innerRadius = 60,
  outerRadius = 100,
}: PieChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsPieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          paddingAngle={2}
          dataKey={dataKey}
          nameKey={nameKey}
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
          labelLine={{ stroke: '#6B3410', strokeWidth: 1 }}
        >
          {data.map((_, index) => (
            <Cell
              key={`cell-${index}`}
              fill={colors[index % colors.length]}
              stroke="#FBF5EE"
              strokeWidth={2}
            />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            backgroundColor: '#FBF5EE',
            border: '1px solid #D2B48C',
            borderRadius: '8px',
          }}
          labelStyle={{ color: '#4A230A', fontWeight: 600 }}
        />
        <Legend
          wrapperStyle={{ paddingTop: '10px' }}
          iconType="circle"
        />
      </RechartsPieChart>
    </ResponsiveContainer>
  )
}
