import { useQuery } from '@tanstack/react-query'
import {
  getUserById,
  getUserCarts,
  getUserPosts,
  getUserTodos,
  getUsers,
  searchUsers,
} from '../api/users.api'

export const userKeys = {
  all: ['users'] as const,
  list: (params: { page: number; limit: number }) => [...userKeys.all, 'list', params] as const,
  detail: (id: number) => [...userKeys.all, 'detail', id] as const,
  search: (params: { q: string; page: number; limit: number }) => [...userKeys.all, 'search', params] as const,
  carts: (userId: number) => [...userKeys.all, 'carts', userId] as const,
  todos: (userId: number) => [...userKeys.all, 'todos', userId] as const,
  posts: (userId: number) => [...userKeys.all, 'posts', userId] as const,
}

export function useUsers(params: { page: number; limit: number }) {
  return useQuery({
    queryKey: userKeys.list(params),
    queryFn: () => getUsers({ limit: params.limit, skip: (params.page - 1) * params.limit }),
  })
}

export function useUsersSearch(params: { q: string; page: number; limit: number }) {
  return useQuery({
    queryKey: userKeys.search(params),
    queryFn: () =>
      searchUsers({ q: params.q, limit: params.limit, skip: (params.page - 1) * params.limit }),
    enabled: params.q.trim().length > 0,
  })
}

export function useUser(id: number) {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => getUserById(id),
    enabled: Number.isFinite(id) && id > 0,
  })
}

export function useUserCarts(userId: number) {
  return useQuery({
    queryKey: userKeys.carts(userId),
    queryFn: () => getUserCarts(userId),
    enabled: Number.isFinite(userId) && userId > 0,
  })
}

export function useUserTodos(userId: number) {
  return useQuery({
    queryKey: userKeys.todos(userId),
    queryFn: () => getUserTodos(userId),
    enabled: Number.isFinite(userId) && userId > 0,
  })
}

export function useUserPosts(userId: number) {
  return useQuery({
    queryKey: userKeys.posts(userId),
    queryFn: () => getUserPosts(userId),
    enabled: Number.isFinite(userId) && userId > 0,
  })
}


