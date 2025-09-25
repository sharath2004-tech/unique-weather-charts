"use client"

import { useState, useEffect } from "react"
import { LoginForm } from "@/components/auth/login-form"
import { SignupForm } from "@/components/auth/signup-form"
import { WeatherDashboard } from "@/components/weather/weather-dashboard"
import { authService, type User } from "@/lib/auth"
import { Toaster } from "@/components/ui/toaster"

export default function Page() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [authMode, setAuthMode] = useState<"login" | "signup">("login")

  useEffect(() => {
    // Check if user is already logged in
    const currentUser = authService.getCurrentUser()
    setUser(currentUser)
    setIsLoading(false)
  }, [])

  const handleLogin = async (email: string, password: string): Promise<boolean> => {
    const success = await authService.login(email, password)
    if (success) {
      setUser(authService.getCurrentUser())
    }
    return success
  }

  const handleSignup = async (email: string, password: string, name: string): Promise<boolean> => {
    const success = await authService.signup(email, password, name)
    if (success) {
      setUser(authService.getCurrentUser())
    }
    return success
  }

  const handleLogout = () => {
    authService.logout()
    setUser(null)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen gradient-mesh flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen gradient-mesh flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {authMode === "login" ? (
            <LoginForm onLogin={handleLogin} onSwitchToSignup={() => setAuthMode("signup")} />
          ) : (
            <SignupForm onSignup={handleSignup} onSwitchToLogin={() => setAuthMode("login")} />
          )}
        </div>
        <Toaster />
      </div>
    )
  }

  return (
    <>
      <WeatherDashboard user={user} onLogout={handleLogout} />
      <Toaster />
    </>
  )
}
