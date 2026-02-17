import { Box, Input } from '@chakra-ui/react'
import React, { useEffect, useMemo, useState } from 'react'

interface SearchInputProps {
  placeholder?: string
  value: string
  onChange: (value: string) => void
  debounceMs?: number
}

function useDebounce<T>(value: T, delayMs: number) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const handle = window.setTimeout(() => setDebounced(value), delayMs)
    return () => window.clearTimeout(handle)
  }, [value, delayMs])

  return debounced
}

export const SearchInput = React.memo(function SearchInput({
  placeholder = 'Search…',
  value,
  onChange,
  debounceMs = 300,
}: SearchInputProps) {
  const [localValue, setLocalValue] = useState(value)

  useEffect(() => {
    setLocalValue(value)
  }, [value])

  const debouncedValue = useDebounce(localValue, debounceMs)

  useEffect(() => {
    onChange(debouncedValue)
  }, [debouncedValue, onChange])

  const leftIcon = useMemo(
    () => (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M20 20l-4.2-4.2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
    [],
  )

  return (
    <Box className="relative">
      <Box className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
        {leftIcon}
      </Box>
      <Input
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        placeholder={placeholder}
        className="h-10 rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary pl-10 text-text-primary placeholder:text-text-muted"
      />
    </Box>
  )
})

export default SearchInput


