"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useCart } from "@/context/cart-context"
import { useToast } from "@/hooks/use-toast"
import { formatPrice } from "@/lib/utils"
import { 
  MapPin, 
  Plus, 
  CreditCard, 
  Lock, 
  ArrowLeft,
  CheckCircle,
  Truck
} from "lucide-react"

interface Address {
  id: string
  street: string
  city: string
  state: string
  postalCode: string
  country: string
  phoneNumber?: string
  isDefault: boolean
}

export default function CheckoutPage() {
  const router = useRouter()
  const { data: session } = useSession()
  const { state, getCartTotal, clearCart } = useCart()
  const { toast } = useToast()

  const [addresses, setAddresses] = useState<Address[]>([])
  const [selectedAddress, setSelectedAddress] = useState<string>("")
  const [showNewAddress, setShowNewAddress] = useState(false)
  const [loading, setLoading] = useState(false)
  const [orderId, setOrderId] = useState<string>("")

  const [newAddress, setNewAddress] = useState({
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
    phoneNumber: "",
    isDefault: false,
  })

  useEffect(() => {
    if (!session) {
      router.push("/login?redirect=/checkout")
      return
    }

    if (state.items.length === 0) {
      router.push("/cart")
      return
    }

    fetchAddresses()
  }, [session, state.items])

  const fetchAddresses = async () => {
    try {
      const response = await fetch("/api/addresses")
      if (response.ok) {
        const data = await response.json()
        setAddresses(data)
        if (data.length > 0) {
          const defaultAddress = data.find((addr: Address) => addr.isDefault)
          setSelectedAddress(defaultAddress?.id || data[0].id)
        }
      }
    } catch (error) {
      console.error("Error fetching addresses:", error)
    }
  }

  const handleAddAddress = async () => {
    try {
      const response = await fetch("/api/addresses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAddress),
      })

      if (response.ok) {
        const address = await response.json()
        setAddresses([...addresses, address])
        setSelectedAddress(address.id)
        setShowNewAddress(false)
        setNewAddress({
          street: "",
          city: "",
          state: "",
          postalCode: "",
          country: "India",
          phoneNumber: "",
          isDefault: false,
        })
        toast({
          title: "Address added",
          description: "New address has been added successfully",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add address",
        variant: "destructive",
      })
    }
  }

  const handleCreateOrder = async () => {
    if (!selectedAddress) {
      toast({
        title: "Error",
        description: "Please select a shipping address",
        variant: "destructive",
      })
      return
    }

    setLoading(true)
    try {
      const orderData = {
        items: state.items.map(item => ({
          productId: item.productId,
          variantId: item.variantId,
          name: item.name,
          image: item.image,
          quantity: item.quantity,
          price: item.price,
          customization: item.customization,
        })),
        addressId: selectedAddress,
      }

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      })

      if (response.ok) {
        const { order, clientSecret } = await response.json()
        setOrderId(order.id)
        
        // Redirect to Stripe checkout
        const checkoutResponse = await fetch("/api/checkout/session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: order.id }),
        })

        if (checkoutResponse.ok) {
          const { url } = await checkoutResponse.json()
          window.location.href = url
        }
      } else {
        throw new Error("Failed to create order")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to process order",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const subtotal = getCartTotal()
  const shipping = subtotal > 1000 ? 0 : 100
  const total = subtotal + shipping

  if (!session) {
    return null
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-8">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back
        </Button>
        <h1 className="text-3xl font-bold ml-4">Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Order Details & Address */}
        <div className="space-y-6">
          {/* Order Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {state.items.map((item, index) => (
                  <div key={item.id || `${item.productId}-${item.variantId || index}`} className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.image || "/placeholder.jpg"}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{item.name}</h4>
                      <p className="text-sm text-gray-600">
                        Qty: {item.quantity} × {formatPrice(item.price)}
                      </p>
                      {item.customization && (
                        <div className="text-xs text-gray-500 mt-1">
                          {item.customization.name && `Name: ${item.customization.name}`}
                          {item.customization.number && ` | Number: ${item.customization.number}`}
                          {item.customization.size && ` | Size: ${item.customization.size}`}
                          {item.customization.color && ` | Color: ${item.customization.color}`}
                        </div>
                      )}
                    </div>
                    <div className="font-medium">
                      {formatPrice(item.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Shipping Address */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="h-5 w-5 mr-2" />
                Shipping Address
              </CardTitle>
            </CardHeader>
            <CardContent>
              {addresses.length > 0 && (
                <RadioGroup value={selectedAddress} onValueChange={setSelectedAddress}>
                  <div className="space-y-3">
                    {addresses.map((address) => (
                      <div key={address.id} className="flex items-center space-x-3">
                        <RadioGroupItem value={address.id} id={address.id} />
                        <Label htmlFor={address.id} className="flex-1 cursor-pointer">
                          <div className="border rounded-lg p-3 hover:bg-gray-50">
                            <div className="font-medium">
                              {address.street}
                            </div>
                            <div className="text-sm text-gray-600">
                              {address.city}, {address.state} {address.postalCode}
                            </div>
                            <div className="text-sm text-gray-600">
                              {address.country}
                            </div>
                            {address.phoneNumber && (
                              <div className="text-sm text-gray-600">
                                Phone: {address.phoneNumber}
                              </div>
                            )}
                            {address.isDefault && (
                              <Badge variant="secondary" className="mt-1">
                                Default
                              </Badge>
                            )}
                          </div>
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              )}

              {!showNewAddress ? (
                <Button
                  variant="outline"
                  className="w-full mt-4"
                  onClick={() => setShowNewAddress(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Address
                </Button>
              ) : (
                <div className="mt-4 space-y-4 border rounded-lg p-4">
                  <h4 className="font-medium">New Address</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="street">Street Address</Label>
                      <Input
                        id="street"
                        value={newAddress.street}
                        onChange={(e) => setNewAddress(prev => ({ ...prev, street: e.target.value }))}
                        placeholder="Enter street address"
                      />
                    </div>
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        value={newAddress.city}
                        onChange={(e) => setNewAddress(prev => ({ ...prev, city: e.target.value }))}
                        placeholder="Enter city"
                      />
                    </div>
                    <div>
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        value={newAddress.state}
                        onChange={(e) => setNewAddress(prev => ({ ...prev, state: e.target.value }))}
                        placeholder="Enter state"
                      />
                    </div>
                    <div>
                      <Label htmlFor="postalCode">Postal Code</Label>
                      <Input
                        id="postalCode"
                        value={newAddress.postalCode}
                        onChange={(e) => setNewAddress(prev => ({ ...prev, postalCode: e.target.value }))}
                        placeholder="Enter postal code"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phoneNumber">Phone Number</Label>
                      <Input
                        id="phoneNumber"
                        value={newAddress.phoneNumber}
                        onChange={(e) => setNewAddress(prev => ({ ...prev, phoneNumber: e.target.value }))}
                        placeholder="Enter phone number"
                      />
                    </div>
                    <div>
                      <Label htmlFor="country">Country</Label>
                      <Input
                        id="country"
                        value={newAddress.country}
                        onChange={(e) => setNewAddress(prev => ({ ...prev, country: e.target.value }))}
                        placeholder="Enter country"
                      />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="isDefault"
                      checked={newAddress.isDefault}
                      onChange={(e) => setNewAddress(prev => ({ ...prev, isDefault: e.target.checked }))}
                    />
                    <Label htmlFor="isDefault">Set as default address</Label>
                  </div>
                  <div className="flex space-x-2">
                    <Button onClick={handleAddAddress} className="flex-1">
                      Add Address
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setShowNewAddress(false)}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Payment & Total */}
        <div className="space-y-6">
          {/* Payment Method */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Method
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-4 border rounded-lg">
                  <CreditCard className="h-5 w-5 text-blue-600" />
                  <div>
                    <div className="font-medium">Credit/Debit Card</div>
                    <div className="text-sm text-gray-600">
                      Secure payment via Stripe
                    </div>
                  </div>
                  <CheckCircle className="h-5 w-5 text-green-600 ml-auto" />
                </div>
                
                <div className="flex items-center space-x-3 p-4 border rounded-lg">
                  <Truck className="h-5 w-5 text-blue-600" />
                  <div>
                    <div className="font-medium">Cash on Delivery</div>
                    <div className="text-sm text-gray-600">
                      Pay when you receive your order
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Total */}
          <Card>
            <CardHeader>
              <CardTitle>Order Total</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>

                {shipping > 0 && (
                  <div className="text-sm text-green-600 bg-green-50 p-3 rounded-lg">
                    Add {formatPrice(1000 - subtotal)} more for free shipping!
                  </div>
                )}

                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleCreateOrder}
                  disabled={loading || !selectedAddress}
                >
                  {loading ? (
                    "Processing..."
                  ) : (
                    <>
                      <Lock className="mr-2 h-4 w-4" />
                      Pay {formatPrice(total)}
                    </>
                  )}
                </Button>

                <div className="text-center text-sm text-gray-600">
                  By placing your order, you agree to our terms and conditions
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
