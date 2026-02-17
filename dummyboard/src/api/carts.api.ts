import type { Cart, CartsResponse } from '../types/cart.types'
import { publicApi } from './axios.config'

export async function getCarts(params: { limit: number; skip: number }) {
  const response = await publicApi.get<CartsResponse>('/carts', {
    params: { limit: params.limit, skip: params.skip },
  })
  return response.data
}

export async function getCartById(id: number) {
  const response = await publicApi.get<Cart>(`/carts/${id}`)
  return response.data
}


