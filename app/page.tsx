"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesBanner } from "@/components/features-banner"
import { SportsCategories } from "@/components/sports-categories"
import { ProductGrid } from "@/components/product-grid"
import { BestSellerSection } from "@/components/best-seller-section"
import { BenefitsSection } from "@/components/benefits-section"
import { ContentSections } from "@/components/content-sections"
import { Footer } from "@/components/footer"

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

export default function HomePage() {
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

  // Filter products by category
  const cricketJerseys = products.filter(p => p.category.name === "Cricket")
  const footballJerseys = products.filter(p => p.category.name === "Football")
  const esportsJerseys = products.filter(p => p.category.name === "Esports")

  if (loading) {
    return (
      <div className="min-h-screen bg-white text-gray-900">
        <Header />
        <div className="animate-pulse">
          <div className="h-96 bg-gray-200"></div>
          <div className="container mx-auto px-4 py-12">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-64 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <HeroSection />
      <FeaturesBanner />
      <SportsCategories />
      
      {cricketJerseys.length > 0 && (
        <ProductGrid title="CUSTOMIZED CRICKET JERSEY" products={cricketJerseys} />
      )}
      
      {footballJerseys.length > 0 && (
        <ProductGrid title="CUSTOMIZED FOOTBALL JERSEY" products={footballJerseys} />
      )}
      
      {esportsJerseys.length > 0 && (
        <ProductGrid title="CUSTOMIZED ESPORTS JERSEY" products={esportsJerseys} />
      )}
      
      <BestSellerSection />
      <BenefitsSection />
      <ContentSections />
      <Footer />
    </div>
  )
}
