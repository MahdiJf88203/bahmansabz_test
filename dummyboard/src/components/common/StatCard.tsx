import { Box, Flex, Text } from '@chakra-ui/react'
import type { ReactNode } from 'react'
import React from 'react'

export interface StatCardProps {
  title: string
  value: number | string
  icon: ReactNode
  trend?: number
  trendDirection?: 'up' | 'down'
  color?: string
}

function TrendBadge({
  trend,
  direction,
}: {
  trend: number
  direction: 'up' | 'down'
}) {
  const isUp = direction === 'up'
  const colorClass = isUp
    ? 'bg-[rgba(16,185,129,0.14)] text-[rgba(16,185,129,0.95)]'
    : 'bg-[rgba(239,68,68,0.14)] text-[rgba(239,68,68,0.95)]'

  return (
    <span
      className={[
        'inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold',
        colorClass,
      ].join(' ')}
    >
      <span aria-hidden="true">{isUp ? '▲' : '▼'}</span>
      {Math.abs(trend).toFixed(1)}%
    </span>
  )
}

export const StatCard = React.memo(function StatCard({
  title,
  value,
  icon,
  trend,
  trendDirection = 'up',
  color = 'var(--accent-blue)',
}: StatCardProps) {
  return (
    <Box className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-4 shadow-glass backdrop-blur transition duration-200 ease-soft hover:border-[rgba(255,255,255,0.10)]">
      <Flex align="center" justify="space-between">
        <Text className="text-sm font-medium text-text-secondary">{title}</Text>
        <Box
          className="grid size-10 place-items-center rounded-2xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary"
          style={{ color }}
        >
          {icon}
        </Box>
      </Flex>

      <Flex className="mt-3 items-end justify-between">
        <Text className="font-mono text-2xl font-semibold tracking-tight text-text-primary">
          {value}
        </Text>
        {typeof trend === 'number' ? <TrendBadge trend={trend} direction={trendDirection} /> : null}
      </Flex>
    </Box>
  )
})

export default StatCard


