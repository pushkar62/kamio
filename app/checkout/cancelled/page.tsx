"use client"

import Link from "next/link"

export default function CheckoutCancelledPage() {
  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-4 text-gray-900">Payment Cancelled</h1>
      <p className="text-gray-700 mb-6">Your payment was cancelled. No charges were made.</p>
      <div className="flex gap-4">
        <Link href="/checkout" className="text-red-600 underline">Return to checkout</Link>
        <Link href="/" className="text-red-600 underline">Continue shopping</Link>
      </div>
    </main>
  )
}