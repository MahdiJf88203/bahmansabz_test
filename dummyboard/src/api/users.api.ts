import type { CartsResponse } from '../types/cart.types'
import type { PostsResponse } from '../types/post.types'
import type { TodosResponse } from '../types/todo.types'
import type { User, UsersResponse } from '../types/user.types'
import { publicApi } from './axios.config'

export async function getUsers(params: { limit: number; skip: number }) {
  const response = await publicApi.get<UsersResponse>('/users', {
    params: { limit: params.limit, skip: params.skip },
  })
  return response.data
}

export async function getUserById(id: number) {
  const response = await publicApi.get<User>(`/users/${id}`)
  return response.data
}

export async function searchUsers(params: { q: string; limit: number; skip: number }) {
  // DummyJSON supports `/users/search?q=...`
  const response = await publicApi.get<UsersResponse>('/users/search', {
    params: { q: params.q, limit: params.limit, skip: params.skip },
  })
  return response.data
}

export async function getUserCarts(userId: number) {
  const response = await publicApi.get<CartsResponse>(`/users/${userId}/carts`)
  return response.data
}

export async function getUserTodos(userId: number) {
  const response = await publicApi.get<TodosResponse>(`/users/${userId}/todos`)
  return response.data
}

export async function getUserPosts(userId: number) {
  const response = await publicApi.get<PostsResponse>(`/users/${userId}/posts`)
  return response.data
}


