import api from './api'
import type { AuthResponse, LoginRequest, RegisterRequest } from '@/types/auth.types'

export const authService = {
  login: async (req: LoginRequest): Promise<AuthResponse> =>
    (await api.post<AuthResponse>('/v1/auth/login', req)).data,
  register: async (req: RegisterRequest): Promise<AuthResponse> =>
    (await api.post<AuthResponse>('/v1/auth/register', req)).data,
}
