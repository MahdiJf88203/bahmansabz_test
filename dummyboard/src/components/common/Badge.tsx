import { Box } from '@chakra-ui/react'
import React from 'react'

export interface BadgeProps {
  label: string
  tone?: 'neutral' | 'success' | 'danger' | 'warning' | 'info'
}

export const Badge = React.memo(function Badge({ label, tone = 'neutral' }: BadgeProps) {
  const classes =
    tone === 'success'
      ? 'bg-[rgba(16,185,129,0.14)] text-[rgba(16,185,129,0.95)]'
      : tone === 'danger'
        ? 'bg-[rgba(239,68,68,0.14)] text-[rgba(239,68,68,0.95)]'
        : tone === 'warning'
          ? 'bg-[rgba(245,158,11,0.16)] text-[rgba(245,158,11,0.95)]'
          : tone === 'info'
            ? 'bg-[rgba(79,142,247,0.14)] text-[rgba(79,142,247,0.95)]'
            : 'bg-[rgba(255,255,255,0.10)] text-text-secondary'

  return (
    <Box as="span" className={['inline-flex rounded-full px-2 py-1 text-xs font-semibold', classes].join(' ')}>
      {label}
    </Box>
  )
})

export default Badge


