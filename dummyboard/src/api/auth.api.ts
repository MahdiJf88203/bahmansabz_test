import type { AuthUser, LoginPayload, LoginResponse, TokenResponse } from '../types/auth.types'
import { privateApi, publicApi } from './axios.config'

export async function login(payload: LoginPayload) {
  const response = await publicApi.post<LoginResponse>('/auth/login', {
    ...payload,
    expiresInMins: payload.expiresInMins ?? 30,
  })
  return response.data
}

export async function getMe() {
  const response = await privateApi.get<AuthUser>('/auth/me')
  return response.data
}

export async function refreshToken(payload: { refreshToken: string; expiresInMins?: number }) {
  const response = await publicApi.post<TokenResponse>('/auth/refresh', {
    refreshToken: payload.refreshToken,
    expiresInMins: payload.expiresInMins ?? 30,
  })
  return response.data
}


