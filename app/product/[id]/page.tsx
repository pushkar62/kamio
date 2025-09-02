"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { useCart } from "@/context/cart-context"
import { formatPrice } from "@/lib/utils"
import { ChevronLeft, ShoppingCart, Heart, Star, Truck, Shield, RotateCcw } from "lucide-react"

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

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const { addToCart } = useCart()
  
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedVariant, setSelectedVariant] = useState<any>(null)
  const [selectedSize, setSelectedSize] = useState("")
  const [selectedColor, setSelectedColor] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [customization, setCustomization] = useState({
    name: "",
    number: "",
    logo: "",
    additionalNotes: ""
  })
  const [selectedImage, setSelectedImage] = useState(0)

  useEffect(() => {
    if (params.id) {
      fetchProduct()
    }
  }, [params.id])

  const fetchProduct = async () => {
    try {
      const response = await fetch(`/api/products/${params.id}`)
      if (!response.ok) throw new Error("Product not found")
      
      const data = await response.json()
      setProduct(data)
      
      // Set first variant as default
      if (data.variants.length > 0) {
        setSelectedVariant(data.variants[0])
        setSelectedSize(data.variants[0].size)
        setSelectedColor(data.variants[0].color)
      }
    } catch (error) {
      console.error("Error fetching product:", error)
      toast({
        title: "Error",
        description: "Failed to load product details",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    if (!product || !selectedVariant) {
      toast({
        title: "Error",
        description: "Please select size and color",
        variant: "destructive",
      })
      return
    }

    if (selectedVariant.stock < quantity) {
      toast({
        title: "Error",
        description: "Not enough stock available",
        variant: "destructive",
      })
      return
    }

    const cartItem = {
      productId: product.id,
      variantId: selectedVariant.id,
      quantity,
      customization: product.isCustomizable ? customization : null,
      name: `${product.name} - ${selectedVariant.size} ${selectedVariant.color}`,
      image: selectedVariant.image || product.image,
      price: selectedVariant.price || product.price,
    }

    addToCart(cartItem)
    toast({
      title: "Success",
      description: "Added to cart successfully",
    })
  }

  const handleBuyNow = () => {
    handleAddToCart()
    router.push("/cart")
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="h-96 bg-gray-200 rounded"></div>
            <div className="space-y-4">
              <div className="h-8 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Button onClick={() => router.push("/catalogue")}>
            Back to Catalogue
          </Button>
        </div>
      </div>
    )
  }

  const availableSizes = [...new Set(product.variants.map(v => v.size))]
  const availableColors = [...new Set(product.variants.map(v => v.color))]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ChevronLeft className="h-4 w-4 mr-1" />
          Back
        </Button>
        <span>/</span>
        <span>{product.category.name}</span>
        <span>/</span>
        <span className="font-medium">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={product.images[selectedImage] || product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index ? "border-blue-500" : "border-transparent"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <Badge variant="secondary" className="mb-2">
              {product.category.name}
            </Badge>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                <span>4.8 (120 reviews)</span>
              </div>
              <span>•</span>
              <span>SKU: {selectedVariant?.sku || "N/A"}</span>
            </div>
          </div>

          <div className="text-3xl font-bold text-blue-600">
            {formatPrice(selectedVariant?.price || product.price)}
          </div>

          <p className="text-gray-600 leading-relaxed">
            {product.description}
          </p>

          {/* Size Selection */}
          <div>
            <Label className="text-sm font-medium">Size</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {availableSizes.map((size) => (
                <Button
                  key={size}
                  variant={selectedSize === size ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </Button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div>
            <Label className="text-sm font-medium">Color</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {availableColors.map((color) => (
                <Button
                  key={color}
                  variant={selectedColor === color ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedColor(color)}
                >
                  {color}
                </Button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <Label className="text-sm font-medium">Quantity</Label>
            <div className="flex items-center space-x-2 mt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </Button>
              <Input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-20 text-center"
                min="1"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </Button>
            </div>
          </div>

          {/* Customization Options */}
          {product.isCustomizable && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Customization Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Name on Jersey</Label>
                    <Input
                      id="name"
                      value={customization.name}
                      onChange={(e) => setCustomization(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="number">Jersey Number</Label>
                    <Input
                      id="number"
                      value={customization.number}
                      onChange={(e) => setCustomization(prev => ({ ...prev, number: e.target.value }))}
                      placeholder="Enter number"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="logo">Logo/Sponsor</Label>
                  <Input
                    id="logo"
                    value={customization.logo}
                    onChange={(e) => setCustomization(prev => ({ ...prev, logo: e.target.value }))}
                    placeholder="Enter logo text"
                  />
                </div>
                <div>
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    value={customization.additionalNotes}
                    onChange={(e) => setCustomization(prev => ({ ...prev, additionalNotes: e.target.value }))}
                    placeholder="Any special requirements..."
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="flex-1"
              onClick={handleAddToCart}
              disabled={!selectedVariant || selectedVariant.stock < quantity}
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Add to Cart
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="flex-1"
              onClick={handleBuyNow}
              disabled={!selectedVariant || selectedVariant.stock < quantity}
            >
              Buy Now
            </Button>
            <Button size="lg" variant="ghost">
              <Heart className="h-5 w-5" />
            </Button>
          </div>

          {/* Stock Status */}
          {selectedVariant && (
            <div className="text-sm">
              {selectedVariant.stock > 0 ? (
                <span className="text-green-600">
                  ✓ In Stock ({selectedVariant.stock} available)
                </span>
              ) : (
                <span className="text-red-600">✗ Out of Stock</span>
              )}
            </div>
          )}

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t">
            <div className="flex items-center space-x-2 text-sm">
              <Truck className="h-4 w-4 text-blue-600" />
              <span>Free Shipping</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Shield className="h-4 w-4 text-blue-600" />
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <RotateCcw className="h-4 w-4 text-blue-600" />
              <span>Easy Returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Tabs */}
      <div className="mt-16">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="mt-6">
            <Card>
              <CardContent className="pt-6">
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="specifications" className="mt-6">
            <Card>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Material</h4>
                    <p className="text-gray-600">100% Polyester</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Care Instructions</h4>
                    <p className="text-gray-600">Machine wash cold</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Print Method</h4>
                    <p className="text-gray-600">Sublimation Printing</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Fit</h4>
                    <p className="text-gray-600">Regular Fit</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="reviews" className="mt-6">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center text-gray-500">
                  <Star className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p>No reviews yet</p>
                  <p className="text-sm">Be the first to review this product!</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
