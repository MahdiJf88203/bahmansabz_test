import { Box, Button, Text } from '@chakra-ui/react'

interface EmptyStateProps {
  title: string
  description?: string
  actionLabel?: string
  onAction?: () => void
}

function Illustration() {
  return (
    <svg width="88" height="88" viewBox="0 0 88 88" fill="none" aria-hidden="true">
      <path
        d="M16 30.5C16 26.3579 19.3579 23 23.5 23H64.5C68.6421 23 72 26.3579 72 30.5V57.5C72 61.6421 68.6421 65 64.5 65H23.5C19.3579 65 16 61.6421 16 57.5V30.5Z"
        stroke="rgba(255,255,255,0.18)"
      />
      <path
        d="M26 35H62"
        stroke="rgba(79,142,247,0.65)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M26 44H54"
        stroke="rgba(139,92,246,0.55)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M26 53H58"
        stroke="rgba(16,185,129,0.5)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="66.5" cy="24.5" r="6.5" fill="rgba(79,142,247,0.14)" />
      <circle cx="21.5" cy="66.5" r="5.5" fill="rgba(139,92,246,0.12)" />
    </svg>
  )
}

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <Box className="grid place-items-center rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] px-6 py-10 text-center shadow-glass backdrop-blur">
      <Box>
        <Box className="mx-auto mb-4 grid place-items-center">{<Illustration />}</Box>
        <Text className="font-heading text-lg font-semibold text-text-primary">{title}</Text>
        {description ? <Text className="mt-1 text-sm text-text-secondary">{description}</Text> : null}
        {actionLabel && onAction ? (
          <Button className="mt-5" variant="outline" onClick={onAction}>
            {actionLabel}
          </Button>
        ) : null}
      </Box>
    </Box>
  )
}

export default EmptyState


