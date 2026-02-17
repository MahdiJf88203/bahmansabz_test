import type { Todo, TodosResponse } from '../types/todo.types'
import { publicApi } from './axios.config'

export async function getTodos(params: { limit: number; skip: number }) {
  const response = await publicApi.get<TodosResponse>('/todos', {
    params: { limit: params.limit, skip: params.skip },
  })
  return response.data
}

export async function getRandomTodo() {
  const response = await publicApi.get<Todo>('/todos/random')
  return response.data
}


