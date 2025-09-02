"use client"

import React, { createContext, useContext, useReducer, useEffect } from "react"
import { useSession } from "next-auth/react"
import { toast } from "sonner"

interface CartItem {
  id?: string
  productId: string
  variantId?: string
  name: string
  image?: string
  price: number
  quantity: number
  customization?: any
}

interface CartState {
  items: CartItem[]
  loading: boolean
  error: string | null
}

type CartAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null }
  | { type: "SET_CART"; payload: CartItem[] }
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "UPDATE_ITEM"; payload: { id: string; quantity: number; customization?: any } }
  | { type: "REMOVE_ITEM"; payload: string }
  | { type: "CLEAR_CART" }

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload }
    case "SET_ERROR":
      return { ...state, error: action.payload }
    case "SET_CART":
      return { ...state, items: action.payload, loading: false }
    case "ADD_ITEM":
      const existingItemIndex = state.items.findIndex(
        item => item.productId === action.payload.productId && 
                item.variantId === action.payload.variantId
      )
      
      if (existingItemIndex > -1) {
        const updatedItems = [...state.items]
        updatedItems[existingItemIndex].quantity += action.payload.quantity
        return { ...state, items: updatedItems }
      } else {
        // Generate a local ID for items added without server sync
        const newItem = {
          ...action.payload,
          id: action.payload.id || `local-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
        }
        return { ...state, items: [...state.items, newItem] }
      }
    case "UPDATE_ITEM":
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity, customization: action.payload.customization }
            : item
        )
      }
    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      }
    case "CLEAR_CART":
      return { ...state, items: [] }
    default:
      return state
  }
}

interface CartContextType {
  state: CartState
  addToCart: (item: CartItem) => void
  updateCartItem: (id: string, quantity: number, customization?: any) => void
  removeFromCart: (id: string) => void
  clearCart: () => void
  getCartTotal: () => number
  getCartCount: () => number
  syncCartWithServer: () => Promise<void>
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession()
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    loading: false,
    error: null
  })

  // Load cart from server when user logs in
  useEffect(() => {
    if (session?.user) {
      syncCartWithServer()
    } else {
      // Don't clear cart when user logs out - keep local cart
      // dispatch({ type: "CLEAR_CART" })
    }
  }, [session?.user])

  const syncCartWithServer = async () => {
    if (!session?.user) return

    dispatch({ type: "SET_LOADING", payload: true })
    try {
      const response = await fetch("/api/cart")
      if (response.ok) {
        const cartItems = await response.json()
        dispatch({ type: "SET_CART", payload: cartItems })
      } else {
        dispatch({ type: "SET_ERROR", payload: "Failed to load cart" })
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Failed to load cart" })
    }
  }

  const addToCart = async (item: CartItem) => {
    console.log("Adding to cart:", item) // Debug log
    console.log("Session user:", session?.user) // Debug log
    console.log("Session status:", session?.status) // Debug log
    
    if (!session?.user) {
      console.log("No session, adding to local cart") // Debug log
      // If not logged in, just add to local state
      dispatch({ type: "ADD_ITEM", payload: item })
      toast.success("Added to cart", { 
        description: `${item.quantity} × ${item.name}` 
      })
      return
    }

    console.log("User logged in, adding to server cart") // Debug log
    console.log("User ID:", session.user.id) // Debug log

    try {
      const requestBody = {
        productId: item.productId,
        variantId: item.variantId,
        quantity: item.quantity,
        customization: item.customization
      }
      
      console.log("Sending request body:", requestBody) // Debug log
      console.log("Product ID being sent:", item.productId) // Debug log
      
      const response = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody)
      })

      console.log("Response status:", response.status) // Debug log
      console.log("Response ok:", response.ok) // Debug log

      if (response.ok) {
        const cartItem = await response.json()
        console.log("Cart item created:", cartItem) // Debug log
        dispatch({ type: "ADD_ITEM", payload: cartItem })
        toast.success("Added to cart", { 
          description: `${item.quantity} × ${item.name}` 
        })
      } else {
        let errorMessage = "Failed to add item to cart"
        try {
          const errorData = await response.json()
          errorMessage = errorData.error || errorMessage
          console.log("Error data:", errorData) // Debug log
          console.log("Error message:", errorMessage) // Debug log
        } catch (parseError) {
          // If we can't parse the error response, use the status text
          errorMessage = response.statusText || errorMessage
          console.log("Parse error:", parseError) // Debug log
        }
        
        console.error("Cart API error:", errorMessage)
        console.error("Product ID that failed:", item.productId)
        console.error("Response status:", response.status)
        
        dispatch({ type: "SET_ERROR", payload: errorMessage })
        toast.error("Failed to add to cart", { 
          description: errorMessage 
        })
      }
    } catch (error) {
      console.error("Cart API error:", error)
      console.error("Product ID that failed:", item.productId)
      const errorMessage = error instanceof Error ? error.message : "Network error"
      dispatch({ type: "SET_ERROR", payload: errorMessage })
      toast.error("Failed to add to cart", { 
        description: "Please check your connection and try again" 
      })
    }
  }

  const updateCartItem = async (id: string, quantity: number, customization?: any) => {
    if (!session?.user) {
      dispatch({ type: "UPDATE_ITEM", payload: { id, quantity, customization } })
      return
    }

    try {
      const response = await fetch(`/api/cart/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity, customization })
      })

      if (response.ok) {
        dispatch({ type: "UPDATE_ITEM", payload: { id, quantity, customization } })
      } else {
        dispatch({ type: "SET_ERROR", payload: "Failed to update cart item" })
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Failed to update cart item" })
    }
  }

  const removeFromCart = async (id: string) => {
    if (!session?.user) {
      dispatch({ type: "REMOVE_ITEM", payload: id })
      toast.success("Item removed from cart")
      return
    }

    try {
      const response = await fetch(`/api/cart/${id}`, {
        method: "DELETE"
      })

      if (response.ok) {
        dispatch({ type: "REMOVE_ITEM", payload: id })
        toast.success("Item removed from cart")
      } else {
        dispatch({ type: "SET_ERROR", payload: "Failed to remove item from cart" })
      }
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Failed to remove item from cart" })
    }
  }

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" })
  }

  const getCartTotal = () => {
    return state.items.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getCartCount = () => {
    return state.items.reduce((count, item) => count + item.quantity, 0)
  }

  const value: CartContextType = {
    state,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    getCartTotal,
    getCartCount,
    syncCartWithServer
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
