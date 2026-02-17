import { Box, Skeleton, SkeletonCircle, Stack } from '@chakra-ui/react'

interface LoadingSkeletonProps {
  variant?: 'card' | 'table' | 'list'
}

export function LoadingSkeleton({ variant = 'card' }: LoadingSkeletonProps) {
  if (variant === 'table') {
    return (
      <Box className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-4 shadow-glass backdrop-blur">
        <Stack gap="10px">
          <Skeleton height="24px" />
          <Skeleton height="40px" />
          <Skeleton height="40px" />
          <Skeleton height="40px" />
          <Skeleton height="40px" />
        </Stack>
      </Box>
    )
  }

  if (variant === 'list') {
    return (
      <Stack
        gap="12px"
        className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-4 shadow-glass backdrop-blur"
      >
        {Array.from({ length: 5 }).map((_, idx) => (
          <Box key={idx} className="flex items-center gap-3">
            <SkeletonCircle size="10" />
            <Box className="flex-1">
              <Skeleton height="14px" />
              <Skeleton height="12px" className="mt-2" />
            </Box>
          </Box>
        ))}
      </Stack>
    )
  }

  return (
    <Box className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-4 shadow-glass backdrop-blur">
      <Stack gap="12px">
        <Skeleton height="16px" width="50%" />
        <Skeleton height="32px" />
        <Skeleton height="12px" width="60%" />
      </Stack>
    </Box>
  )
}

export default LoadingSkeleton


