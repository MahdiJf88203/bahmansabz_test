import { Box, Heading, Text } from '@chakra-ui/react'
import type { ReactNode } from 'react'

interface PageWrapperProps {
  title: string
  description?: string
  children: ReactNode
  rightSlot?: ReactNode
}

export function PageWrapper({ title, description, children, rightSlot }: PageWrapperProps) {
  return (
    <Box className="min-h-full px-4 py-4 md:px-8 md:py-6">
      <Box className="mb-5 flex flex-col gap-2 md:mb-6 md:flex-row md:items-end md:justify-between">
        <Box>
          <Heading
            as="h1"
            className="font-heading text-[22px] font-semibold tracking-tight text-text-primary md:text-[26px]"
          >
            {title}
          </Heading>
          {description ? (
            <Text className="mt-1 text-sm text-text-secondary md:text-[15px]">{description}</Text>
          ) : null}
        </Box>
        {rightSlot ? <Box className="md:ml-6">{rightSlot}</Box> : null}
      </Box>

      {children}
    </Box>
  )
}

export default PageWrapper


