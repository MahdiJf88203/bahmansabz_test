import { Box, Text } from '@chakra-ui/react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

interface PieChartCardProps<TData extends Record<string, unknown>> {
  title: string
  data: TData[]
  nameKey: keyof TData
  valueKey: keyof TData
}

const COLORS = [
  'rgba(79,142,247,0.9)',
  'rgba(139,92,246,0.9)',
  'rgba(16,185,129,0.9)',
  'rgba(245,158,11,0.9)',
  'rgba(236,72,153,0.9)',
  'rgba(59,130,246,0.75)',
  'rgba(167,139,250,0.75)',
  'rgba(34,197,94,0.75)',
]

export function PieChartCard<TData extends Record<string, unknown>>({
  title,
  data,
  nameKey,
  valueKey,
}: PieChartCardProps<TData>) {
  return (
    <Box className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-4 shadow-glass backdrop-blur">
      <Text className="mb-3 text-sm font-semibold text-text-primary">{title}</Text>
      <Box className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip
              contentStyle={{
                background: 'rgba(17,19,24,0.92)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 12,
              }}
              labelStyle={{ color: 'rgba(241,245,249,0.95)' }}
              itemStyle={{ color: 'rgba(139,154,180,0.95)' }}
            />
            <Pie
              data={data}
              dataKey={String(valueKey)}
              nameKey={String(nameKey)}
              innerRadius={55}
              outerRadius={92}
              paddingAngle={2}
            >
              {data.map((_, idx) => (
                <Cell key={idx} fill={COLORS[idx % COLORS.length]} stroke="rgba(255,255,255,0.06)" />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  )
}

export default PieChartCard


