export interface AddressCoordinates {
  lat: number
  lng: number
}

export interface Address {
  address: string
  city: string
  state: string
  stateCode?: string
  postalCode: string
  coordinates?: AddressCoordinates
  country: string
}

export interface Company {
  department?: string
  name: string
  title?: string
  address?: Address
}

export interface User {
  id: number
  firstName: string
  lastName: string
  maidenName?: string
  age: number
  gender?: string
  email: string
  phone: string
  username: string
  password?: string
  birthDate?: string
  image: string
  bloodGroup?: string
  height?: number
  weight?: number
  eyeColor?: string
  ip?: string
  address?: Address
  company?: Company
}

export interface UsersResponse {
  users: User[]
  total: number
  skip: number
  limit: number
}


