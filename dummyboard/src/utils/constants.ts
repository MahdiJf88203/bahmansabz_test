export const API_BASE_URL = 'https://dummyjson.com'

export const ROUTES = {
  dashboard: '/',
  login: '/login',
  products: '/products',
  productDetail: (id: number | string) => `/products/${id}`,
  users: '/users',
  userDetail: (id: number | string) => `/users/${id}`,
  posts: '/posts',
  todos: '/todos',
} as const


