import { useQuery } from '@tanstack/react-query'
import { getRandomTodo, getTodos } from '../api/todos.api'

export const todoKeys = {
  all: ['todos'] as const,
  list: (params: { page: number; limit: number }) => [...todoKeys.all, 'list', params] as const,
  random: () => [...todoKeys.all, 'random'] as const,
}

export function useTodos(params: { page: number; limit: number }) {
  return useQuery({
    queryKey: todoKeys.list(params),
    queryFn: () => getTodos({ limit: params.limit, skip: (params.page - 1) * params.limit }),
  })
}

export function useRandomTodo() {
  return useQuery({
    queryKey: todoKeys.random(),
    queryFn: () => getRandomTodo(),
  })
}


