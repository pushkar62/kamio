"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <main className="min-h-[50vh] container mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Contact</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <p className="text-gray-700 mb-4">We are happy to connect. This is a demo store; no real orders are processed.</p>
          <div className="space-y-2 text-gray-900">
            <div>Email: demo@kamio.example</div>
            <div>Phone: +91 00000 00000</div>
            <div>Address: 123 Demo Street, Bengaluru</div>
          </div>
        </div>
        <div>
          {sent ? (
            <div className="text-green-700">Thanks! Your message has been sent. (Demo)</div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Name</label>
                <input className="w-full border rounded px-3 py-2" required />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Email</label>
                <input type="email" className="w-full border rounded px-3 py-2" required />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Message</label>
                <textarea className="w-full border rounded px-3 py-2" rows={4} required />
              </div>
              <Button type="submit" className="bg-orange-500 hover:bg-orange-600">Send</Button>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}
