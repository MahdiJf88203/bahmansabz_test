import { Box, Button, Table } from '@chakra-ui/react'
import React, { useCallback, useMemo } from 'react'
import { LoadingSkeleton } from './LoadingSkeleton'
import { EmptyState } from './EmptyState'

export interface Column<T> {
  key: keyof T
  label: string
  render?: (value: T[keyof T], row: T) => React.ReactNode
  sortable?: boolean
  width?: string
}

export interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  isLoading?: boolean
  pagination?: {
    total: number
    page: number
    limit: number
    onPageChange: (page: number) => void
  }
  onRowClick?: (row: T) => void
  emptyTitle?: string
  emptyDescription?: string
}

function DataTableInner<T extends { id: number | string }>({
  columns,
  data,
  isLoading,
  pagination,
  onRowClick,
  emptyTitle = 'No data',
  emptyDescription = 'Try adjusting your filters or search query.',
}: DataTableProps<T>) {
  const totalPages = useMemo(() => {
    if (!pagination) return 1
    return Math.max(1, Math.ceil(pagination.total / pagination.limit))
  }, [pagination])

  const canPrev = !!pagination && pagination.page > 1
  const canNext = !!pagination && pagination.page < totalPages

  const handlePrev = useCallback(() => {
    if (!pagination || !canPrev) return
    pagination.onPageChange(pagination.page - 1)
  }, [pagination, canPrev])

  const handleNext = useCallback(() => {
    if (!pagination || !canNext) return
    pagination.onPageChange(pagination.page + 1)
  }, [pagination, canNext])

  if (isLoading) return <LoadingSkeleton variant="table" />

  if (!data.length) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />
  }

  return (
    <Box className="overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] shadow-glass backdrop-blur">
      <Box className="overflow-x-auto">
        <Table.Root size="sm">
          <Table.Header className="bg-bg-secondary/40">
            <Table.Row>
              {columns.map((col) => (
                <Table.ColumnHeader
                  key={String(col.key)}
                  style={col.width ? { width: col.width } : undefined}
                  className="text-xs font-semibold uppercase tracking-wider text-text-muted"
                >
                  {col.label}
                </Table.ColumnHeader>
              ))}
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {data.map((row) => (
              <Table.Row
                key={String(row.id)}
                className={onRowClick ? 'cursor-pointer hover:bg-bg-tertiary/70' : undefined}
                onClick={() => onRowClick?.(row)}
              >
                {columns.map((col) => {
                  const value = row[col.key]
                  return (
                    <Table.Cell key={String(col.key)} className="text-sm text-text-secondary">
                      {col.render ? col.render(value, row) : String(value ?? '')}
                    </Table.Cell>
                  )
                })}
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </Box>

      {pagination ? (
        <Box className="flex items-center justify-between border-t border-[rgba(255,255,255,0.06)] px-4 py-3">
          <Box className="text-xs text-text-muted">
            Page <span className="text-text-secondary">{pagination.page}</span> of{' '}
            <span className="text-text-secondary">{totalPages}</span>
          </Box>
          <Box className="flex gap-2">
            <Button size="sm" variant="outline" onClick={handlePrev} disabled={!canPrev}>
              Prev
            </Button>
            <Button size="sm" variant="outline" onClick={handleNext} disabled={!canNext}>
              Next
            </Button>
          </Box>
        </Box>
      ) : null}
    </Box>
  )
}

export const DataTable = React.memo(DataTableInner) as <T extends { id: number | string }>(
  props: DataTableProps<T>,
) => React.ReactElement

export default DataTable


