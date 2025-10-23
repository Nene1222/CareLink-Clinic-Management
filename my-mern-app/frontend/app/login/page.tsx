"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()
      if (!res.ok) {
        setError(data?.error || "Login failed")
        setIsLoading(false)
        return
      }

      // store token & redirect
      localStorage.setItem("token", data.token)
      localStorage.setItem("user", JSON.stringify(data.user || { email }))
      router.push("/")
    } catch (err) {
      setError("Network error, try again")
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#5B6EF5] to-[#4A5FE8] p-6">
      <Card className="w-full max-w-md shadow-xl bg-white/95 backdrop-blur-sm">
        <CardHeader className="space-y-3 text-center px-8 pt-8">
          <div className="flex justify-center mb-2">
            <div className="w-28 h-28 relative">
              <Image
                src="/images/carelink-logo.png"
                alt="CareLink Logo"
                fill
                className="object-contain drop-shadow-md"
                priority
              />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-slate-800">Welcome Back</CardTitle>
          <CardDescription className="text-sm text-slate-600">
            Sign in to access the CareLink Clinic Management System
          </CardDescription>
        </CardHeader>

        <CardContent className="px-8 pb-8 pt-4">
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-slate-700">
                Email address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@clinic.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium text-slate-700">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-11"
              />
            </div>

            {error && (
              <div className="bg-red-50 text-red-500 text-sm p-3 rounded-md">
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="w-full h-11"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="h-4 w-4 border-2 border-white/30 border-t-white animate-spin rounded-full" />
                  Signing in...
                </span>
              ) : (
                "Sign in"
              )}
            </Button>

            <div className="flex items-center justify-between pt-2">
              <Link
                href="/register"
                className="text-sm text-slate-600 hover:text-slate-900"
              >
                Create an account
              </Link>
              <button
                type="button"
                onClick={() => {
                  setEmail("Admin@gmail.com")
                  setPassword("123456")
                }}
                className="text-xs text-slate-500 hover:text-slate-700"
              >
                Fill test credentials
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}
