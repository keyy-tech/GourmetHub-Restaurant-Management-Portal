"use client"

import type React from "react"

import { useAuth } from "@/contexts/auth-context"
import { useEffect } from "react"

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredPermission?: string
  allowedRoles?: string[]
}

export function ProtectedRoute({ children, requiredPermission, allowedRoles }: ProtectedRouteProps) {
  const { user, isLoading } = useAuth()

  useEffect(() => {
    if (!isLoading && !user) {
      window.location.href = "/login"
    }
  }, [user, isLoading])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#FFF9F5" }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p style={{ color: "#3E2723" }}>Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  // Check role permissions
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#FFF9F5" }}>
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4" style={{ color: "#3E2723" }}>
            Access Denied
          </h1>
          <p style={{ color: "#795548" }}>You don't have permission to access this page.</p>
        </div>
      </div>
    )
  }

  // Check specific permissions
  if (requiredPermission && !user.permissions.includes("all") && !user.permissions.includes(requiredPermission)) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#FFF9F5" }}>
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4" style={{ color: "#3E2723" }}>
            Access Denied
          </h1>
          <p style={{ color: "#795548" }}>You don't have the required permissions to access this page.</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
