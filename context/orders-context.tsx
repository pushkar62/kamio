"use client"

import React, { createContext, useContext, useEffect, useMemo, useState } from "react"

export interface OrderItem {
  id: number
  name: string
  price: number
  image: string
  quantity: number
}

export interface Order {
  orderId: string
  createdAt: string
  subtotal: number
  discount: number
  shipping: number
  total: number
  items: OrderItem[]
}

interface OrdersContextValue {
  orders: Order[]
  addOrder: (order: Omit<Order, "orderId" | "createdAt">) => string
  clearOrders: () => void
}

const OrdersContext = createContext<OrdersContextValue | undefined>(undefined)

function getInitialOrders(): Order[] {
  if (typeof window === "undefined") return []
  try {
    const raw = window.localStorage.getItem("orders:v1")
    return raw ? (JSON.parse(raw) as Order[]) : []
  } catch {
    return []
  }
}

export function OrdersProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(getInitialOrders)

  useEffect(() => {
    try {
      window.localStorage.setItem("orders:v1", JSON.stringify(orders))
    } catch {
      // ignore
    }
  }, [orders])

  const addOrder: OrdersContextValue["addOrder"] = (order) => {
    const orderId = `ORD-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
    const createdAt = new Date().toISOString()
    const full: Order = { orderId, createdAt, ...order }
    setOrders((prev) => [full, ...prev])
    return orderId
  }

  const clearOrders = () => setOrders([])

  const value = useMemo<OrdersContextValue>(() => ({ orders, addOrder, clearOrders }), [orders])

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
}

export function useOrders(): OrdersContextValue {
  const ctx = useContext(OrdersContext)
  if (!ctx) throw new Error("useOrders must be used within OrdersProvider")
  return ctx
}
