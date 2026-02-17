import { Alert, Box, Button, Text } from '@chakra-ui/react'
import { useMemo, useState } from 'react'
import { PageWrapper } from '../../components/layout/PageWrapper'
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton'
import { Badge } from '../../components/common/Badge'
import { useRandomTodo, useTodos } from '../../hooks/useTodos'

type Filter = 'all' | 'completed' | 'pending'

export function TodosPage() {
  const [filter, setFilter] = useState<Filter>('all')
  const [page, setPage] = useState(1)
  const limit = 10

  const todosQuery = useTodos({ page, limit })
  const randomQuery = useRandomTodo()

  const todos = useMemo(() => {
    const items = todosQuery.data?.todos ?? []
    if (filter === 'completed') return items.filter((t) => t.completed)
    if (filter === 'pending') return items.filter((t) => !t.completed)
    return items
  }, [todosQuery.data, filter])

  const total = todosQuery.data?.total ?? 0

  const rightSlot = (
    <Box className="flex gap-2">
      {(['all', 'completed', 'pending'] as const).map((key) => (
        <button
          key={key}
          type="button"
          onClick={() => {
            setPage(1)
            setFilter(key)
          }}
          className={[
            'rounded-xl px-3 py-2 text-sm font-semibold transition duration-200 ease-soft',
            filter === key
              ? 'bg-[rgba(79,142,247,0.12)] text-text-primary'
              : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary',
          ].join(' ')}
        >
          {key === 'all' ? 'All' : key === 'completed' ? 'Completed' : 'Pending'}
        </button>
      ))}
    </Box>
  )

  return (
    <PageWrapper title="Todos" description="Todos with completion filters." rightSlot={rightSlot}>
      <Box className="mb-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Box className="xl:col-span-2 rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-4 shadow-glass backdrop-blur">
          <Text className="text-sm font-semibold text-text-primary">Tip</Text>
          <Text className="mt-1 text-sm text-text-secondary">
            This list is read-only (visual checkbox only) as requested.
          </Text>
        </Box>
        <Box className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-4 shadow-glass backdrop-blur">
          <Text className="text-sm font-semibold text-text-primary">Random todo</Text>
          {randomQuery.isLoading ? (
            <Text className="mt-2 text-sm text-text-secondary">Loading…</Text>
          ) : randomQuery.data ? (
            <Box className="mt-3 rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary px-3 py-2">
              <Text className="text-sm text-text-primary">{randomQuery.data.todo}</Text>
              <Box className="mt-2 flex items-center justify-between">
                <Badge
                  label={randomQuery.data.completed ? 'Completed' : 'Pending'}
                  tone={randomQuery.data.completed ? 'success' : 'warning'}
                />
                <Text className="text-xs font-mono text-text-muted">User #{randomQuery.data.userId}</Text>
              </Box>
            </Box>
          ) : (
            <Text className="mt-2 text-sm text-text-secondary">No data.</Text>
          )}
        </Box>
      </Box>

      {todosQuery.isLoading ? (
        <LoadingSkeleton variant="list" />
      ) : todosQuery.isError ? (
        <Alert.Root className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-4 shadow-glass backdrop-blur">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title className="text-text-primary">Failed to load todos</Alert.Title>
            <Alert.Description className="text-text-secondary">Please retry.</Alert.Description>
          </Alert.Content>
          <Button size="sm" variant="outline" className="ml-auto" onClick={() => todosQuery.refetch()}>
            Retry
          </Button>
        </Alert.Root>
      ) : (
        <Box className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-4 shadow-glass backdrop-blur">
          <Box className="flex items-center justify-between">
            <Text className="text-sm font-semibold text-text-primary">Todos</Text>
            <Text className="text-xs text-text-muted">
              Total: <span className="text-text-secondary">{total}</span>
            </Text>
          </Box>

          <Box className="mt-3 flex flex-col gap-2">
            {todos.map((t) => (
              <Box key={t.id} className="flex items-start justify-between gap-4 rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary px-3 py-2">
                <Box className="flex items-start gap-3">
                  <input type="checkbox" checked={t.completed} readOnly className="mt-1 size-4 accent-[rgba(79,142,247,0.9)]" />
                  <Box>
                    <Text className="text-sm text-text-primary">{t.todo}</Text>
                    <Text className="mt-1 text-xs font-mono text-text-muted">ID #{t.id}</Text>
                  </Box>
                </Box>
                <Box className="flex flex-col items-end gap-2">
                  <Badge label={t.completed ? 'Completed' : 'Pending'} tone={t.completed ? 'success' : 'warning'} />
                  <Text className="text-xs font-mono text-text-muted">User #{t.userId}</Text>
                </Box>
              </Box>
            ))}
          </Box>

          <Box className="mt-4 flex items-center justify-between border-t border-[rgba(255,255,255,0.06)] pt-3">
            <Text className="text-xs text-text-muted">
              Page <span className="text-text-secondary">{page}</span>
            </Text>
            <Box className="flex gap-2">
              <Button size="sm" variant="outline" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
                Prev
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={page >= Math.ceil(total / limit)}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </Button>
            </Box>
          </Box>
        </Box>
      )}
    </PageWrapper>
  )
}

export default TodosPage


