import { Alert, Avatar, Box, Button, Text } from '@chakra-ui/react'
import { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DataTable, type Column } from '../../components/common/DataTable'
import { SearchInput } from '../../components/common/SearchInput'
import { PageWrapper } from '../../components/layout/PageWrapper'
import { useUsers, useUsersSearch } from '../../hooks/useUsers'
import type { User } from '../../types/user.types'

export function UsersPage() {
  const navigate = useNavigate()
  const [page, setPage] = useState(1)
  const limit = 10
  const [query, setQuery] = useState('')

  const listQuery = useUsers({ page, limit })
  const searchQuery = useUsersSearch({ q: query, page, limit })
  const activeQuery = query.trim().length ? searchQuery : listQuery

  const users = activeQuery.data?.users ?? []
  const total = activeQuery.data?.total ?? 0

  const onRowClick = useCallback(
    (user: User) => {
      navigate(`/users/${user.id}`)
    },
    [navigate],
  )

  const columns = useMemo<Column<User>[]>(
    () => [
      {
        key: 'image',
        label: 'Avatar',
        width: '72px',
        render: (value, row) => (
          <Avatar.Root size="sm">
            <Avatar.Fallback name={`${row.firstName} ${row.lastName}`} />
            <Avatar.Image src={String(value)} />
          </Avatar.Root>
        ),
      },
      {
        key: 'firstName',
        label: 'Full Name',
        render: (_v, row) => (
          <span className="text-text-primary">
            {row.firstName} {row.lastName}
          </span>
        ),
      },
      { key: 'email', label: 'Email' },
      { key: 'phone', label: 'Phone' },
      { key: 'username', label: 'Username', render: (v) => <span className="font-mono text-text-secondary">@{String(v)}</span> },
      { key: 'age', label: 'Age' },
      {
        key: 'id',
        label: 'Actions',
        render: (_v, row) => (
          <Button
            size="sm"
            variant="outline"
            onClick={(e) => {
              e.stopPropagation()
              navigate(`/users/${row.id}`)
            }}
          >
            View
          </Button>
        ),
      },
    ],
    [navigate],
  )

  const rightSlot = (
    <Box className="w-full md:w-[320px]">
      <SearchInput
        value={query}
        onChange={(v) => {
          setPage(1)
          setQuery(v)
        }}
        placeholder="Search users…"
        debounceMs={300}
      />
    </Box>
  )

  return (
    <PageWrapper title="Users" description="Search and browse users." rightSlot={rightSlot}>
      {activeQuery.isError ? (
        <Alert.Root className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-4 shadow-glass backdrop-blur">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title className="text-text-primary">Failed to load users</Alert.Title>
            <Alert.Description className="text-text-secondary">Please retry.</Alert.Description>
          </Alert.Content>
          <Button size="sm" variant="outline" className="ml-auto" onClick={() => activeQuery.refetch()}>
            Retry
          </Button>
        </Alert.Root>
      ) : (
        <>
          <DataTable
            columns={columns}
            data={users}
            isLoading={activeQuery.isLoading}
            onRowClick={onRowClick}
            pagination={{ total, page, limit, onPageChange: setPage }}
            emptyTitle="No users"
            emptyDescription="Try changing your search query."
          />
          <Text className="mt-3 text-xs text-text-muted">
            Showing <span className="text-text-secondary">{users.length}</span> users.
          </Text>
        </>
      )}
    </PageWrapper>
  )
}

export default UsersPage


