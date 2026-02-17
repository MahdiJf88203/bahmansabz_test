export interface LoginPayload {
  username: string
  password: string
  expiresInMins?: number
}

export interface AuthUser {
  id: number
  username: string
  email: string
  firstName: string
  lastName: string
  gender?: string
  image?: string
}

/**
 * DummyJSON auth endpoints have historically returned `token` (access token).
 * Some responses may also include `refreshToken`.
 */
export interface TokenResponse {
  token: string
  refreshToken?: string
}

export interface LoginResponse extends AuthUser, TokenResponse {}


