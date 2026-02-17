import type { Product, ProductsResponse } from '../types/product.types'
import { publicApi } from './axios.config'

export async function getProducts(params: { limit: number; skip: number }) {
  const response = await publicApi.get<ProductsResponse>('/products', {
    params: { limit: params.limit, skip: params.skip },
  })
  return response.data
}

export async function getProductById(id: number) {
  const response = await publicApi.get<Product>(`/products/${id}`)
  return response.data
}

export async function searchProducts(params: { q: string; limit: number; skip: number }) {
  const response = await publicApi.get<ProductsResponse>('/products/search', {
    params: { q: params.q, limit: params.limit, skip: params.skip },
  })
  return response.data
}

export async function getProductCategories() {
  const response = await publicApi.get<string[]>('/products/categories')
  return response.data
}

export async function getProductsByCategory(params: { category: string; limit: number; skip: number }) {
  const response = await publicApi.get<ProductsResponse>(
    `/products/category/${encodeURIComponent(params.category)}`,
    { params: { limit: params.limit, skip: params.skip } },
  )
  return response.data
}


