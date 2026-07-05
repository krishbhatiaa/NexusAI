export interface LoginRequest { email: string; password: string }
export interface RegisterRequest { name: string; email: string; password: string }
export interface UserProfile {
  id: string; name: string; email: string
  role: 'ADMIN' | 'MEMBER' | 'VIEWER'; createdAt: string
}
export interface AuthResponse {
  accessToken: string; tokenType: string; expiresIn: number; user: UserProfile
}
