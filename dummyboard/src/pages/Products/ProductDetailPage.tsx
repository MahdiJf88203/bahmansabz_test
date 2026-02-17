import { Alert, Box, Button, Image, Text } from '@chakra-ui/react'
import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton'
import { PageWrapper } from '../../components/layout/PageWrapper'
import { useProduct } from '../../hooks/useProducts'
import { formatPrice } from '../../utils/formatters'

export function ProductDetailPage() {
  const navigate = useNavigate()
  const params = useParams()
  const id = useMemo(() => Number(params.id), [params.id])

  const query = useProduct(id)
  const product = query.data

  return (
    <PageWrapper
      title="Product detail"
      description={product ? product.title : 'Loading product…'}
      rightSlot={
        <Button variant="outline" onClick={() => navigate(-1)}>
          Back
        </Button>
      }
    >
      {query.isLoading ? (
        <LoadingSkeleton />
      ) : query.isError || !product ? (
        <Alert.Root className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-4 shadow-glass backdrop-blur">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title className="text-text-primary">Failed to load product</Alert.Title>
            <Alert.Description className="text-text-secondary">Please retry.</Alert.Description>
          </Alert.Content>
          <Button size="sm" variant="outline" className="ml-auto" onClick={() => query.refetch()}>
            Retry
          </Button>
        </Alert.Root>
      ) : (
        <Box className="grid grid-cols-1 gap-4 lg:grid-cols-[360px_1fr]">
          <Box className="overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] shadow-glass backdrop-blur">
            <Image src={product.thumbnail} alt={product.title} className="h-[320px] w-full object-cover" />
            <Box className="p-4">
              <Text className="font-heading text-lg font-semibold text-text-primary">{product.title}</Text>
              <Text className="mt-1 text-sm text-text-secondary">{product.brand ?? '—'}</Text>
              <Text className="mt-3 font-mono text-2xl font-semibold text-text-primary">
                {formatPrice(product.price)}
              </Text>
            </Box>
          </Box>

          <Box className="rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(17,19,24,0.72)] p-5 shadow-glass backdrop-blur">
            <Text className="text-sm font-semibold text-text-primary">Details</Text>
            <Text className="mt-2 text-sm text-text-secondary">{product.description}</Text>

            <Box className="mt-4 grid grid-cols-2 gap-3">
              <Box className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary p-3">
                <Text className="text-xs text-text-muted">Category</Text>
                <Text className="mt-1 text-sm text-text-primary">{product.category}</Text>
              </Box>
              <Box className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary p-3">
                <Text className="text-xs text-text-muted">Rating</Text>
                <Text className="mt-1 text-sm text-text-primary">{product.rating.toFixed(1)}</Text>
              </Box>
              <Box className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary p-3">
                <Text className="text-xs text-text-muted">Stock</Text>
                <Text className="mt-1 text-sm text-text-primary">{product.stock}</Text>
              </Box>
              <Box className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-bg-tertiary p-3">
                <Text className="text-xs text-text-muted">SKU</Text>
                <Text className="mt-1 text-sm text-text-primary">{product.sku ?? '—'}</Text>
              </Box>
            </Box>

            {product.tags?.length ? (
              <Box className="mt-4">
                <Text className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">Tags</Text>
                <Box className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <Badge key={tag} label={tag} tone="neutral" />
                  ))}
                </Box>
              </Box>
            ) : null}
          </Box>
        </Box>
      )}
    </PageWrapper>
  )
}

export default ProductDetailPage


