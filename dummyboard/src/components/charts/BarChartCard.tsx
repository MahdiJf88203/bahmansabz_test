import { Box, Text } from '@chakra-ui/react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

interface BarChartCardProps<TData extends Record<string, unknown>> {
  title: string
  data: TData[]
  xKey: keyof TData
  yKey: keyof TData
}

export function BarChartCard<TData extends Record<string, unknown>>({
  title,
  data,
  xKey,
  yKey,
}: BarChartCardProps<TData>) {
  return (
    <Box className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-4 shadow-glass backdrop-blur">
      <Text className="mb-3 text-sm font-semibold text-text-primary">{title}</Text>
      <Box className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis
              dataKey={String(xKey)}
              tick={{ fill: 'rgba(139,154,180,0.9)', fontSize: 12 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'rgba(139,154,180,0.9)', fontSize: 12 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: 'rgba(17,19,24,0.92)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 12,
              }}
              labelStyle={{ color: 'rgba(241,245,249,0.95)' }}
              itemStyle={{ color: 'rgba(79,142,247,0.95)' }}
            />
            <Bar dataKey={String(yKey)} fill="rgba(79,142,247,0.85)" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  )
}

export default BarChartCard


