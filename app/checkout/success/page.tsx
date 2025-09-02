"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Suspense } from "react"

function SuccessContent() {
  const params = useSearchParams()
  const orderId = params.get("orderId")

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-4 text-gray-900">Thank you!</h1>
      <p className="text-gray-700 mb-4">Your order has been placed successfully.</p>
      {orderId && (
        <p className="text-gray-900 mb-6">Order ID: <span className="font-mono">{orderId}</span></p>
      )}
      <div className="flex gap-4">
        <Link href="/" className="text-red-600 underline">Continue shopping</Link>
        <Link href="/profile" className="text-red-600 underline">View your orders</Link>
      </div>
    </main>
  )
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-10 text-gray-700">Loading...</div>}>
      <SuccessContent />
    </Suspense>
  )
}
