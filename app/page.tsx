"use client"

import { useEffect } from "react"

export default function HomePage() {
  useEffect(() => {
    window.location.href = "/login"
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#FFF9F5" }}>
      <div className="text-center">
        <h1 className="text-2xl font-bold" style={{ color: "#3E2723" }}>
          Redirecting to GourmetHub...
        </h1>
      </div>
    </div>
  )
}
