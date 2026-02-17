import { Alert, Avatar, Box, Button, Flex, Text } from '@chakra-ui/react'
import { useMemo } from 'react'
import { PageWrapper } from '../../components/layout/PageWrapper'
import { StatCard } from '../../components/common/StatCard'
import { DataTable, type Column } from '../../components/common/DataTable'
import { BarChartCard } from '../../components/charts/BarChartCard'
import { PieChartCard } from '../../components/charts/PieChartCard'
import { useProducts, useProductCategories, productKeys } from '../../hooks/useProducts'
import { useUsers } from '../../hooks/useUsers'
import { usePosts } from '../../hooks/usePosts'
import { useTodos } from '../../hooks/useTodos'
import type { Product } from '../../types/product.types'
import type { User } from '../../types/user.types'
import { truncate, formatPrice } from '../../utils/formatters'
import { useQuery } from '@tanstack/react-query'
import { getProductsByCategory } from '../../api/products.api'

function IconBox({ label }: { label: string }) {
  return (
    <Box aria-hidden="true" className="font-mono text-lg">
      {label}
    </Box>
  )
}

export function DashboardPage() {
  const productsTotalQuery = useProducts({ page: 1, limit: 1 })
  const usersTotalQuery = useUsers({ page: 1, limit: 1 })
  const postsTotalQuery = usePosts({ page: 1, limit: 1 })
  const todosTotalQuery = useTodos({ page: 1, limit: 1 })

  const topProductsQuery = useProducts({ page: 1, limit: 100 })
  const recentProductsQuery = useProducts({ page: 1, limit: 5 })
  const recentUsersQuery = useUsers({ page: 1, limit: 5 })
  const categoriesQuery = useProductCategories()

  const categoryCountsQuery = useQuery({
    queryKey: [...productKeys.categories(), 'counts'] as const,
    queryFn: async () => {
      const categories = await categoriesQuery.refetch().then((r) => r.data ?? [])
      const counts = await Promise.all(
        categories.map(async (category) => {
          const result = await getProductsByCategory({ category, limit: 1, skip: 0 })
          return { category, count: result.total }
        }),
      )
      return counts
    },
    enabled: categoriesQuery.isSuccess,
  })

  const topByPrice = useMemo(() => {
    const products = topProductsQuery.data?.products ?? []
    return [...products]
      .sort((a, b) => b.price - a.price)
      .slice(0, 8)
      .map((p) => ({ name: truncate(p.title, 12), price: p.price }))
  }, [topProductsQuery.data])

  const categoryPie = useMemo(() => {
    const counts = categoryCountsQuery.data ?? []
    return [...counts]
      .sort((a, b) => b.count - a.count)
      .slice(0, 8)
      .map((c) => ({ category: truncate(c.category, 14), count: c.count }))
  }, [categoryCountsQuery.data])

  const productColumns = useMemo<Column<Product>[]>(
    () => [
      { key: 'title', label: 'Title', render: (v) => <span className="text-text-primary">{String(v)}</span> },
      { key: 'category', label: 'Category' },
      { key: 'price', label: 'Price', render: (v) => formatPrice(Number(v)) },
      { key: 'rating', label: 'Rating' },
      { key: 'stock', label: 'Stock' },
    ],
    [],
  )

  const recentUsers = recentUsersQuery.data?.users ?? []
  const recentProducts = recentProductsQuery.data?.products ?? []

  const isAnyLoading =
    productsTotalQuery.isLoading ||
    usersTotalQuery.isLoading ||
    postsTotalQuery.isLoading ||
    todosTotalQuery.isLoading

  return (
    <PageWrapper title="Dashboard" description="Overview of your DummyJSON data.">
      {isAnyLoading ? (
        <Box className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Box className="h-[108px] rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)]" />
          <Box className="h-[108px] rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)]" />
          <Box className="h-[108px] rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)]" />
          <Box className="h-[108px] rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)]" />
        </Box>
      ) : (
        <Box className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Products"
            value={productsTotalQuery.data?.total ?? 0}
            icon={<IconBox label="📦" />}
            trend={2.4}
            trendDirection="up"
            color="var(--accent-blue)"
          />
          <StatCard
            title="Total Users"
            value={usersTotalQuery.data?.total ?? 0}
            icon={<IconBox label="👥" />}
            trend={1.1}
            trendDirection="up"
            color="var(--accent-purple)"
          />
          <StatCard
            title="Total Posts"
            value={postsTotalQuery.data?.total ?? 0}
            icon={<IconBox label="📝" />}
            trend={-0.6}
            trendDirection="down"
            color="var(--accent-green)"
          />
          <StatCard
            title="Total Todos"
            value={todosTotalQuery.data?.total ?? 0}
            icon={<IconBox label="✅" />}
            trend={0.9}
            trendDirection="up"
            color="var(--accent-red)"
          />
        </Box>
      )}

      <Box className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <BarChartCard title="Top products by price" data={topByPrice} xKey="name" yKey="price" />
        <PieChartCard title="Products by category (top 8)" data={categoryPie} nameKey="category" valueKey="count" />
      </Box>

      {(topProductsQuery.isError || categoryCountsQuery.isError) && (
        <Box className="mt-4">
          <Alert.Root className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-4 shadow-glass backdrop-blur">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title className="text-text-primary">Some dashboard data failed to load</Alert.Title>
              <Alert.Description className="text-text-secondary">
                Please retry.
              </Alert.Description>
            </Alert.Content>
            <Button
              size="sm"
              variant="outline"
              className="ml-auto"
              onClick={() => {
                topProductsQuery.refetch()
                categoryCountsQuery.refetch()
              }}
            >
              Retry
            </Button>
          </Alert.Root>
        </Box>
      )}

      <Box className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Box className="xl:col-span-2">
          <Text className="mb-2 text-sm font-semibold text-text-primary">Recent products</Text>
          <DataTable columns={productColumns} data={recentProducts} isLoading={recentProductsQuery.isLoading} />
        </Box>
        <Box>
          <Text className="mb-2 text-sm font-semibold text-text-primary">Recent users</Text>
          <Box className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-4 shadow-glass backdrop-blur">
            <Flex direction="column" gap="10px">
              {recentUsersQuery.isLoading ? (
                <Text className="text-sm text-text-secondary">Loading…</Text>
              ) : recentUsers.length ? (
                recentUsers.map((u: User) => (
                  <Flex key={u.id} align="center" justify="space-between" className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary px-3 py-2">
                    <Flex align="center" gap="10px">
                      <Avatar.Root size="sm">
                        <Avatar.Fallback name={`${u.firstName} ${u.lastName}`} />
                        <Avatar.Image src={u.image} />
                      </Avatar.Root>
                      <Box>
                        <Text className="text-sm font-medium text-text-primary">
                          {u.firstName} {u.lastName}
                        </Text>
                        <Text className="text-xs text-text-secondary">{u.email}</Text>
                      </Box>
                    </Flex>
                    <Text className="text-xs font-mono text-text-muted">@{u.username}</Text>
                  </Flex>
                ))
              ) : (
                <Text className="text-sm text-text-secondary">No users.</Text>
              )}
            </Flex>
          </Box>
        </Box>
      </Box>
    </PageWrapper>
  )
}

export default DashboardPage


