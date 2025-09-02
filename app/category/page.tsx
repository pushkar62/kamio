"use client"

import Link from "next/link"

const categories = [
  { href: "/jersey", label: "Cricket", image: "/cricket-player-batting-with-dramatic-lighting.png" },
  { href: "/jersey", label: "Football", image: "/football-players-in-action-with-dramatic-lighting.png" },
  { href: "/jersey", label: "Esports", image: "/esports-gaming-setup-with-vr-headset-dramatic-ligh.png" },
  { href: "/jersey", label: "Badminton", image: "/badminton-player-with-racket-dramatic-lighting.png" },
]

export default function CategoryPage() {
  return (
    <main className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Categories</h1>
      <p className="text-gray-700 mb-8">Choose a sport to browse demo jerseys.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((c) => (
          <Link key={c.label} href={c.href} className="group block border rounded-lg overflow-hidden hover:shadow-md transition">
            <div className="aspect-[4/3] bg-gray-100">
              <img src={c.image} alt={c.label} className="w-full h-full object-cover group-hover:scale-105 transition" />
            </div>
            <div className="p-3 text-center font-semibold text-gray-900">{c.label}</div>
          </Link>
        ))}
      </div>
    </main>
  )
}
