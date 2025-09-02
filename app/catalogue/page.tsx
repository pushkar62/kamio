"use client"

import { useState, useEffect } from "react"
import { ProductGrid } from "@/components/product-grid"

interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  images: string[]
  category: {
    id: string
    name: string
  }
  variants: Array<{
    id: string
    name: string
    sku: string
    price: number
    stock: number
    size: string
    color: string
    image?: string
  }>
  isCustomizable: boolean
  customizationOptions?: any
}

export default function CataloguePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products?limit=20')
      if (response.ok) {
        const data = await response.json()
        setProducts(data.products)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <main className="container mx-auto px-4 py-12">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-64 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Catalogue</h1>
      <p className="text-gray-700 mb-8">Explore our collection of customizable jerseys.</p>

      {products.length > 0 ? (
        <ProductGrid title="All Products" products={products} />
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">No products found.</p>
          <p className="text-sm text-gray-500">Please check back later or contact support.</p>
        </div>
      )}
    </main>
  )
}
