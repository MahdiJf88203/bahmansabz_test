import { Alert, Box, Button, Image, Text } from '@chakra-ui/react'
import { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DataTable, type Column } from '../../components/common/DataTable'
import { SearchInput } from '../../components/common/SearchInput'
import { PageWrapper } from '../../components/layout/PageWrapper'
import { useProductCategories, useProducts, useProductsByCategory, useProductsSearch } from '../../hooks/useProducts'
import { Badge } from '../../components/common/Badge'
import type { Product } from '../../types/product.types'
import { formatPrice, truncate } from '../../utils/formatters'

type SortOption = 'none' | 'price_asc' | 'price_desc' | 'rating_desc'

export function ProductsPage() {
  const navigate = useNavigate()

  const [page, setPage] = useState(1)
  const limit = 10

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState<SortOption>('none')

  const categoriesQuery = useProductCategories()

  const listQuery = useProducts({ page, limit })
  const searchQuery = useProductsSearch({ q: query, page, limit })
  const categoryQuery = useProductsByCategory({ category, page, limit })

  const activeQuery = query.trim().length
    ? searchQuery
    : category.trim().length
      ? categoryQuery
      : listQuery

  const products = useMemo(() => {
    const items = activeQuery.data?.products ?? []
    if (sort === 'price_asc') return [...items].sort((a, b) => a.price - b.price)
    if (sort === 'price_desc') return [...items].sort((a, b) => b.price - a.price)
    if (sort === 'rating_desc') return [...items].sort((a, b) => b.rating - a.rating)
    return items
  }, [activeQuery.data, sort])

  const total = activeQuery.data?.total ?? 0

  const onRowClick = useCallback(
    (product: Product) => {
      navigate(`/products/${product.id}`)
    },
    [navigate],
  )

  const columns = useMemo<Column<Product>[]>(
    () => [
      {
        key: 'thumbnail',
        label: 'Image',
        width: '72px',
        render: (value, row) => (
          <Box className="size-10 overflow-hidden rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary">
            <Image src={String(value)} alt={row.title} className="size-full object-cover" />
          </Box>
        ),
      },
      {
        key: 'title',
        label: 'Title',
        render: (value) => <span className="text-text-primary">{truncate(String(value), 28)}</span>,
      },
      { key: 'category', label: 'Category' },
      { key: 'price', label: 'Price', render: (v) => formatPrice(Number(v)) },
      { key: 'rating', label: 'Rating', render: (v) => <Badge label={Number(v).toFixed(1)} tone="info" /> },
      { key: 'stock', label: 'Stock', render: (v) => <Badge label={String(v)} tone={Number(v) > 0 ? 'success' : 'danger'} /> },
      {
        key: 'id',
        label: 'Actions',
        render: (_v, row) => (
          <Button
            size="sm"
            variant="outline"
            onClick={(e) => {
              e.stopPropagation()
              navigate(`/products/${row.id}`)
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
    <Box className="flex flex-col gap-2 md:flex-row md:items-center">
      <Box className="w-full md:w-[260px]">
        <SearchInput
          value={query}
          onChange={(v) => {
            setPage(1)
            setCategory('')
            setQuery(v)
          }}
          placeholder="Search products…"
          debounceMs={300}
        />
      </Box>

      <Box className="flex gap-2">
        <select
          value={category}
          onChange={(e) => {
            setPage(1)
            setQuery('')
            setCategory(e.target.value)
          }}
          className="h-10 rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary px-3 text-sm text-text-primary"
        >
          <option value="">All categories</option>
          {(categoriesQuery.data ?? []).map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortOption)}
          className="h-10 rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary px-3 text-sm text-text-primary"
        >
          <option value="none">Sort: Default</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
          <option value="rating_desc">Rating: High → Low</option>
        </select>
      </Box>
    </Box>
  )

  return (
    <PageWrapper title="Products" description="Browse products with search, filters, and pagination." rightSlot={rightSlot}>
      {activeQuery.isError ? (
        <Alert.Root className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-4 shadow-glass backdrop-blur">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title className="text-text-primary">Failed to load products</Alert.Title>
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
            data={products}
            isLoading={activeQuery.isLoading}
            onRowClick={onRowClick}
            pagination={{
              total,
              page,
              limit,
              onPageChange: setPage,
            }}
            emptyTitle="No products"
            emptyDescription="Try changing your search query or filters."
          />
          <Text className="mt-3 text-xs text-text-muted">
            Showing <span className="text-text-secondary">{products.length}</span> items.
          </Text>
        </>
      )}
    </PageWrapper>
  )
}

export default ProductsPage


