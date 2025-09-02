"use client"

import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import { useCart } from "@/context/cart-context"
import { toast } from "sonner"
import { useMemo, useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { TShirtCanvas } from "@/components/three/TShirtCanvas"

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

interface ProductGridProps {
  title: string
  products: Product[]
}

const COLORS = ["#111111", "#c1121f", "#1d4ed8", "#16a34a", "#f59e0b", "#ffffff"]
const SIZES = ["S", "M", "L", "XL", "XXL"]

export function ProductGrid({ title, products }: ProductGridProps) {
  const { addToCart } = useCart()

  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<Product | null>(null)
  const [color, setColor] = useState(COLORS[0])
  const [size, setSize] = useState("M")
  const [qty, setQty] = useState(1)

  const add = (p: Product, q: number) => {
    const name = `${p.name} (${size})`
    
    // If the product has variants, try to find a matching one
    let selectedVariant = null
    if (p.variants && p.variants.length > 0) {
      selectedVariant = p.variants.find(v => v.size === size && v.color.toLowerCase() === color.toLowerCase())
      if (!selectedVariant) {
        selectedVariant = p.variants[0]
      }
    }
    
    addToCart({
      productId: p.id,
      variantId: selectedVariant?.id,
      name,
      image: selectedVariant?.image || p.image,
      price: selectedVariant?.price || p.price,
      quantity: q,
      customization: {
        size,
        color
      }
    })
    toast.success("Added to cart", { description: `${q} × ${name}` })
  }

  const openOptions = (p: Product) => {
    setActive(p)
    setColor(COLORS[0])
    setSize("M")
    setQty(1)
    setOpen(true)
  }

  return (
    <section className="bg-white py-8 md:py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 text-center mb-8 md:mb-12">{title}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Product image */}
              <div className="relative">
                <div className="aspect-square bg-gray-100 flex items-center justify-center p-2 sm:p-4">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Quick action overlay */}
                <div className="absolute top-2 sm:top-4 right-2 sm:right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="bg-black/50 text-white hover:bg-black/70 h-6 w-6 sm:h-8 sm:w-8"
                  >
                    <Heart className="h-3 w-3 sm:h-4 sm:w-4" />
                  </Button>
                </div>

                {/* Customization badge */}
                {product.isCustomizable && (
                  <div className="absolute top-2 sm:top-4 left-2 sm:left-4 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    Customizable
                  </div>
                )}
              </div>

              {/* Product info */}
              <div className="p-3 sm:p-4">
                <h3 className="font-semibold text-sm sm:text-base mb-2 text-gray-900 line-clamp-2 leading-tight">
                  {product.name}
                </h3>
                <p className="text-xs text-gray-600 mb-3">{product.category.name}</p>
                
                {/* Variant info if available */}
                {product.variants && product.variants.length > 0 && (
                  <div className="mb-3">
                    <p className="text-xs text-gray-500 mb-2">
                      {product.variants.length} variant{product.variants.length > 1 ? 's' : ''} available
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {product.variants.slice(0, 3).map((variant, idx) => (
                        <span 
                          key={variant.id}
                          className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full"
                        >
                          {variant.size} - {variant.color}
                        </span>
                      ))}
                      {product.variants.length > 3 && (
                        <span className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full">
                          +{product.variants.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                )}
                
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-900 font-bold text-base sm:text-lg">₹{product.price}</span>
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={() => openOptions(product)}
                    className="text-xs sm:text-sm"
                  >
                    Select Options
                  </Button>
                </div>
                
                {/* Quick add button for mobile */}
                <Button 
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white text-sm py-2 sm:hidden"
                  onClick={() => {
                    add(product, 1)
                    toast.success("Added to cart", { description: `1 × ${product.name}` })
                  }}
                >
                  Quick Add
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Load more button */}
        <div className="text-center mt-8 md:mt-12">
          <Button
            variant="outline"
            className="border-gray-300 text-gray-900 hover:bg-gray-100 px-6 md:px-8 py-2 bg-transparent text-sm md:text-base"
          >
            LOAD MORE PRODUCTS
          </Button>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl sm:text-2xl">{active?.name}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <TShirtCanvas color={color} />
              
              {/* Product details */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Product Details</h3>
                <p className="text-gray-600 text-sm mb-3">{active?.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-900">₹{active?.price}</span>
                  <span className="text-sm text-gray-500">Stock: {active?.stockQuantity}</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              {/* Color selection */}
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Color</h4>
                <div className="flex flex-wrap gap-3">
                  {COLORS.map((c) => (
                    <button
                      key={c}
                      onClick={() => setColor(c)}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${
                        color === c ? "border-orange-500 ring-2 ring-orange-200" : "border-gray-300"
                      }`}
                      style={{ backgroundColor: c }}
                      title={`Color ${c}`}
                    />
                  ))}
                </div>
              </div>

              {/* Size selection */}
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Size</h4>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`px-4 py-2 border rounded-lg transition-all text-sm font-medium ${
                        size === s 
                          ? "border-orange-500 bg-orange-50 text-orange-700" 
                          : "border-gray-300 text-gray-700 hover:border-gray-400"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity selection */}
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Quantity</h4>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
                  >
                    -
                  </button>
                  <span className="w-16 text-center text-lg font-semibold">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Total price */}
              <div className="bg-orange-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Total Price:</span>
                  <span className="text-2xl font-bold text-orange-600">₹{(active?.price || 0) * qty}</span>
                </div>
                <p className="text-xs text-gray-500">Price includes customization options</p>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => setOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1 bg-orange-500 hover:bg-orange-600" 
                  onClick={() => { 
                    if (active) { 
                      add(active, qty); 
                      setOpen(false) 
                    } 
                  }}
                >
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}

