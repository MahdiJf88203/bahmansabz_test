import { Alert, Avatar, Box, Button, Flex, Text } from '@chakra-ui/react'
import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { DataTable, type Column } from '../../components/common/DataTable'
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton'
import { PageWrapper } from '../../components/layout/PageWrapper'
import { useUser, useUserCarts, useUserPosts, useUserTodos } from '../../hooks/useUsers'
import type { Cart } from '../../types/cart.types'
import type { Post } from '../../types/post.types'
import type { Todo } from '../../types/todo.types'
import { Badge } from '../../components/common/Badge'

type TabKey = 'carts' | 'todos' | 'posts'

export function UserDetailPage() {
  const navigate = useNavigate()
  const params = useParams()
  const id = useMemo(() => Number(params.id), [params.id])
  const [tab, setTab] = useState<TabKey>('carts')

  const userQuery = useUser(id)
  const user = userQuery.data

  const cartsQuery = useUserCarts(id)
  const todosQuery = useUserTodos(id)
  const postsQuery = useUserPosts(id)

  const carts = cartsQuery.data?.carts ?? []
  const todos = todosQuery.data?.todos ?? []
  const posts = postsQuery.data?.posts ?? []

  const cartsColumns = useMemo<Column<Cart>[]>(
    () => [
      { key: 'id', label: 'Cart ID', render: (v) => <span className="font-mono text-text-primary">#{String(v)}</span> },
      { key: 'totalProducts', label: 'Products' },
      { key: 'totalQuantity', label: 'Qty' },
      { key: 'total', label: 'Total' },
      { key: 'discountedTotal', label: 'Discounted' },
    ],
    [],
  )

  const todosColumns = useMemo<Column<Todo>[]>(
    () => [
      { key: 'id', label: 'ID', render: (v) => <span className="font-mono text-text-primary">#{String(v)}</span> },
      { key: 'todo', label: 'Todo', render: (v) => <span className="text-text-primary">{String(v)}</span> },
      {
        key: 'completed',
        label: 'Status',
        render: (v) => <Badge label={v ? 'Completed' : 'Pending'} tone={v ? 'success' : 'warning'} />,
      },
    ],
    [],
  )

  const postsColumns = useMemo<Column<Post>[]>(
    () => [
      { key: 'id', label: 'ID', render: (v) => <span className="font-mono text-text-primary">#{String(v)}</span> },
      { key: 'title', label: 'Title', render: (v) => <span className="text-text-primary">{String(v)}</span> },
      { key: 'views', label: 'Views', render: (v) => String(v ?? '—') },
    ],
    [],
  )

  const tabButton = (key: TabKey, label: string) => (
    <button
      type="button"
      onClick={() => setTab(key)}
      className={[
        'rounded-xl px-3 py-2 text-sm font-semibold transition duration-200 ease-soft',
        tab === key
          ? 'bg-[rgba(79,142,247,0.12)] text-text-primary'
          : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary',
      ].join(' ')}
    >
      {label}
    </button>
  )

  return (
    <PageWrapper
      title="User detail"
      description={user ? `${user.firstName} ${user.lastName}` : 'Loading user…'}
      rightSlot={
        <Button variant="outline" onClick={() => navigate(-1)}>
          Back
        </Button>
      }
    >
      {userQuery.isLoading ? (
        <LoadingSkeleton />
      ) : userQuery.isError || !user ? (
        <Alert.Root className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-4 shadow-glass backdrop-blur">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title className="text-text-primary">Failed to load user</Alert.Title>
            <Alert.Description className="text-text-secondary">Please retry.</Alert.Description>
          </Alert.Content>
          <Button size="sm" variant="outline" className="ml-auto" onClick={() => userQuery.refetch()}>
            Retry
          </Button>
        </Alert.Root>
      ) : (
        <>
          <Box className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-5 shadow-glass backdrop-blur">
            <Flex direction={{ base: 'column', md: 'row' }} gap="16px" align={{ md: 'center' }} justify="space-between">
              <Flex align="center" gap="12px">
                <Avatar.Root size="lg">
                  <Avatar.Fallback name={`${user.firstName} ${user.lastName}`} />
                  <Avatar.Image src={user.image} />
                </Avatar.Root>
                <Box>
                  <Text className="font-heading text-lg font-semibold text-text-primary">
                    {user.firstName} {user.lastName}
                  </Text>
                  <Text className="text-sm text-text-secondary">{user.email}</Text>
                  <Text className="mt-1 text-xs font-mono text-text-muted">@{user.username}</Text>
                </Box>
              </Flex>

              <Box className="grid grid-cols-2 gap-2 md:grid-cols-3">
                <Box className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary p-3">
                  <Text className="text-xs text-text-muted">Phone</Text>
                  <Text className="mt-1 text-sm text-text-primary">{user.phone}</Text>
                </Box>
                <Box className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary p-3">
                  <Text className="text-xs text-text-muted">Age</Text>
                  <Text className="mt-1 text-sm text-text-primary">{user.age}</Text>
                </Box>
                <Box className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary p-3">
                  <Text className="text-xs text-text-muted">Company</Text>
                  <Text className="mt-1 text-sm text-text-primary">{user.company?.name ?? '—'}</Text>
                </Box>
              </Box>
            </Flex>

            <Box className="mt-4 rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary p-3">
              <Text className="text-xs text-text-muted">Address</Text>
              <Text className="mt-1 text-sm text-text-primary">
                {user.address
                  ? `${user.address.address}, ${user.address.city}, ${user.address.country}`
                  : '—'}
              </Text>
            </Box>
          </Box>

          <Box className="mt-4 flex gap-2">{tabButton('carts', 'Carts')}{tabButton('todos', 'Todos')}{tabButton('posts', 'Posts')}</Box>

          <Box className="mt-3">
            {tab === 'carts' ? (
              <DataTable
                columns={cartsColumns}
                data={carts}
                isLoading={cartsQuery.isLoading}
                emptyTitle="No carts"
                emptyDescription="This user has no carts."
              />
            ) : tab === 'todos' ? (
              <DataTable
                columns={todosColumns}
                data={todos}
                isLoading={todosQuery.isLoading}
                emptyTitle="No todos"
                emptyDescription="This user has no todos."
              />
            ) : (
              <DataTable
                columns={postsColumns}
                data={posts}
                isLoading={postsQuery.isLoading}
                emptyTitle="No posts"
                emptyDescription="This user has no posts."
              />
            )}
          </Box>
        </>
      )}
    </PageWrapper>
  )
}

export default UserDetailPage


