"use client"

import { useOrders } from "@/context/orders-context"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"

interface ApiOrder {
  orderId: string
  createdAt: string
  subtotal: number
  discount: number
  shipping: number
  total: number
  items: { id: number; name: string; price: number; quantity: number }[]
}

export default function ProfilePage() {
  const { data: session, status } = useSession()
  const { orders } = useOrders()
  const [apiOrders, setApiOrders] = useState<ApiOrder[] | null>(null)

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("/api/orders")
        const data = await res.json()
        setApiOrders(data.orders as ApiOrder[])
      } catch {
        setApiOrders([])
      }
    }
    fetchOrders()
  }, [])

  if (status === "loading") {
    return (
      <main className="container mx-auto px-4 py-10 text-gray-700">Loading...</main>
    )
  }

  if (!session?.user) {
    return (
      <main className="container mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-4 text-gray-900">Profile</h1>
        <p className="text-gray-700">You are not logged in. <Link href="/login" className="text-red-600 underline">Login</Link></p>
      </main>
    )
  }

  const displayOrders = apiOrders && apiOrders.length > 0 ? apiOrders : orders

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Profile</h1>
      <div className="mb-8">
        <div className="text-gray-900 font-semibold">{session.user.name ?? session.user.email}</div>
        {session.user.email && <div className="text-gray-700">{session.user.email}</div>}
      </div>

      <h2 className="text-2xl font-semibold mb-4 text-gray-900">Order history</h2>
      {!displayOrders || displayOrders.length === 0 ? (
        <div className="text-gray-700">No orders yet.</div>
      ) : (
        <div className="space-y-4">
          {displayOrders.map((o: any) => (
            <div key={o.orderId} className="border rounded-lg p-4">
              <div className="flex justify-between text-gray-900 mb-2">
                <span className="font-mono">{o.orderId}</span>
                <span>{new Date(o.createdAt).toLocaleString()}</span>
              </div>
              <ul className="text-gray-700 list-disc pl-6 mb-2">
                {o.items.map((i: any) => (
                  <li key={i.id}>
                    {i.name} × {i.quantity} — ₹{i.price * i.quantity}.00
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-gray-900">
                <div>Subtotal: ₹{o.subtotal}.00</div>
                <div>Shipping: ₹{o.shipping}.00</div>
                <div>Discount: -₹{o.discount}.00</div>
                <div className="font-semibold">Total: ₹{o.total}.00</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
