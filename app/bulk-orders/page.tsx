"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function BulkOrdersPage() {
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <main className="min-h-[50vh] container mx-auto px-4 py-16">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Bulk Orders</h1>
        <p className="text-gray-700">Thanks! We'll reach out shortly. (Demo)</p>
      </main>
    )
  }

  return (
    <main className="min-h-[50vh] container mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Bulk Orders</h1>
      <p className="text-gray-700 mb-6">Request a quote for team or corporate orders. (Demo form)</p>
      <form onSubmit={onSubmit} className="max-w-xl space-y-4">
        <div>
          <label className="block text-sm text-gray-700 mb-1">Company/Team Name</label>
          <input className="w-full border rounded px-3 py-2" required />
        </div>
        <div>
          <label className="block text-sm text-gray-700 mb-1">Email</label>
          <input type="email" className="w-full border rounded px-3 py-2" required />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">Quantity</label>
            <input type="number" min={10} className="w-full border rounded px-3 py-2" required />
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-1">Sport</label>
            <select className="w-full border rounded px-3 py-2">
              <option>Cricket</option>
              <option>Football</option>
              <option>Esports</option>
              <option>Badminton</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm text-gray-700 mb-1">Message</label>
          <textarea className="w-full border rounded px-3 py-2" rows={4} placeholder="Colors, sizes, delivery timeline..." />
        </div>
        <Button type="submit" className="bg-orange-500 hover:bg-orange-600">Submit</Button>
      </form>
    </main>
  )
}
