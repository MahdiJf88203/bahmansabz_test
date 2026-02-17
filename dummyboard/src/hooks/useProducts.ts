import { useQuery } from '@tanstack/react-query'
import {
  getProductById,
  getProductCategories,
  getProducts,
  getProductsByCategory,
  searchProducts,
} from '../api/products.api'

export const productKeys = {
  all: ['products'] as const,
  list: (params: { page: number; limit: number }) => [...productKeys.all, 'list', params] as const,
  detail: (id: number) => [...productKeys.all, 'detail', id] as const,
  categories: () => [...productKeys.all, 'categories'] as const,
  search: (params: { q: string; page: number; limit: number }) =>
    [...productKeys.all, 'search', params] as const,
  category: (params: { category: string; page: number; limit: number }) =>
    [...productKeys.all, 'category', params] as const,
}

export function useProducts(params: { page: number; limit: number }) {
  return useQuery({
    queryKey: productKeys.list(params),
    queryFn: () => getProducts({ limit: params.limit, skip: (params.page - 1) * params.limit }),
  })
}

export function useProduct(id: number) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => getProductById(id),
    enabled: Number.isFinite(id) && id > 0,
  })
}

export function useProductCategories() {
  return useQuery({
    queryKey: productKeys.categories(),
    queryFn: () => getProductCategories(),
  })
}

export function useProductsSearch(params: { q: string; page: number; limit: number }) {
  return useQuery({
    queryKey: productKeys.search(params),
    queryFn: () =>
      searchProducts({ q: params.q, limit: params.limit, skip: (params.page - 1) * params.limit }),
    enabled: params.q.trim().length > 0,
  })
}

export function useProductsByCategory(params: { category: string; page: number; limit: number }) {
  return useQuery({
    queryKey: productKeys.category(params),
    queryFn: () =>
      getProductsByCategory({
        category: params.category,
        limit: params.limit,
        skip: (params.page - 1) * params.limit,
      }),
    enabled: params.category.trim().length > 0,
  })
}


