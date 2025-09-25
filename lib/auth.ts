// Simple authentication system for demo purposes
// In production, use Firebase or similar service

interface User {
  id: string
  email: string
  name: string
  createdAt: Date
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

class AuthService {
  private users: Map<string, User & { password: string }> = new Map()
  private currentUser: User | null = null

  constructor() {
    // Load from localStorage if available
    if (typeof window !== "undefined") {
      const savedUser = localStorage.getItem("weather-app-user")
      if (savedUser) {
        this.currentUser = JSON.parse(savedUser)
      }
    }
  }

  async signup(email: string, password: string, name: string): Promise<boolean> {
    if (this.users.has(email)) {
      return false // User already exists
    }

    const user: User & { password: string } = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      password,
      createdAt: new Date(),
    }

    this.users.set(email, user)

    // Set current user
    this.currentUser = { ...user, password: undefined } as User

    // Save to localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem("weather-app-user", JSON.stringify(this.currentUser))
    }

    return true
  }

  async login(email: string, password: string): Promise<boolean> {
    const user = this.users.get(email)
    if (!user || user.password !== password) {
      return false
    }

    this.currentUser = { ...user, password: undefined } as User

    // Save to localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem("weather-app-user", JSON.stringify(this.currentUser))
    }

    return true
  }

  logout(): void {
    this.currentUser = null
    if (typeof window !== "undefined") {
      localStorage.removeItem("weather-app-user")
    }
  }

  getCurrentUser(): User | null {
    return this.currentUser
  }

  isAuthenticated(): boolean {
    return this.currentUser !== null
  }
}

export const authService = new AuthService()
export type { User, AuthState }
