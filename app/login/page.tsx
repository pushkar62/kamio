"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const res = await signIn("credentials", { email, password, redirect: false })
    setLoading(false)
    if (res?.ok) router.push("/")
    else setError("Invalid email or password")
  }

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Login</h1>
      <form onSubmit={onSubmit} className="max-w-md space-y-4">
        <div>
          <label className="block text-sm text-gray-700 mb-1">Email</label>
          <input 
            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-300" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required
          />
        </div>
        <div>
          <label className="block text-sm text-gray-700 mb-1">Password</label>
          <input 
            type="password" 
            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-300" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required
          />
        </div>
        {error && <div className="text-sm text-red-600">{error}</div>}
        <Button disabled={loading} className="bg-orange-500 hover:bg-orange-600 transition-all duration-300 transform hover:scale-105" type="submit">
          {loading ? "Signing in..." : "Sign In"}
        </Button>
        <div className="text-sm text-gray-600">
          Don't have an account? <Link href="/register" className="text-orange-500 hover:underline">Register here</Link>
        </div>
      </form>
    </main>
  )
}
