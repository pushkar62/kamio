"use client"

import React from "react"
import { CartProvider } from "@/context/cart-context"
import { OrdersProvider } from "@/context/orders-context"
import { SessionProvider } from "next-auth/react"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <CartProvider>
        <OrdersProvider>{children}</OrdersProvider>
      </CartProvider>
    </SessionProvider>
  )
}
