import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    console.log("GET /api/cart - Session:", session)
    
    if (!session?.user) {
      console.log("GET /api/cart - No session or user")
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    console.log("GET /api/cart - User ID:", session.user.id)

    const cartItems = await prisma.cartItem.findMany({
      where: { userId: session.user.id },
      include: {
        product: true,
        variant: true,
      },
      orderBy: { createdAt: "desc" }
    })

    console.log("GET /api/cart - Found items:", cartItems.length)
    return NextResponse.json(cartItems)

  } catch (error) {
    console.error("Cart fetch error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    console.log("POST /api/cart - Session:", session)
    
    if (!session?.user) {
      console.log("POST /api/cart - No session or user")
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    console.log("POST /api/cart - User ID:", session.user.id)

    const body = await request.json()
    console.log("POST /api/cart - Request body:", body)
    
    const { productId, variantId, quantity, customization } = body

    // Validate required fields
    if (!productId || !quantity) {
      console.log("POST /api/cart - Missing required fields:", { productId, quantity })
      return NextResponse.json(
        { error: "Product ID and quantity are required" },
        { status: 400 }
      )
    }

    // Validate that product exists
    const product = await prisma.product.findUnique({
      where: { id: productId }
    })

    if (!product) {
      console.log("POST /api/cart - Product not found:", productId)
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      )
    }

    // Validate variant if provided
    if (variantId) {
      const variant = await prisma.variant.findUnique({
        where: { id: variantId }
      })

      if (!variant) {
        console.log("POST /api/cart - Variant not found:", variantId)
        return NextResponse.json(
          { error: "Variant not found" },
          { status: 404 }
        )
      }
    }

    // Check if item already exists in cart
    const existingItem = await prisma.cartItem.findFirst({
      where: {
        userId: session.user.id,
        productId,
        variantId: variantId || null,
      }
    })

    let cartItem

    if (existingItem) {
      console.log("POST /api/cart - Updating existing item:", existingItem.id)
      // Update quantity
      cartItem = await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: {
          quantity: existingItem.quantity + quantity,
          customization,
        },
        include: {
          product: true,
          variant: true,
        }
      })
    } else {
      console.log("POST /api/cart - Creating new item")
      // Create new cart item
      cartItem = await prisma.cartItem.create({
        data: {
          userId: session.user.id,
          productId,
          variantId: variantId || null,
          quantity,
          customization: customization || null,
        },
        include: {
          product: true,
          variant: true,
        }
      })
    }

    console.log("POST /api/cart - Success:", cartItem.id)
    return NextResponse.json(cartItem, { status: 201 })

  } catch (error) {
    console.error("Cart add error:", error)
    console.error("Error details:", {
      message: error instanceof Error ? error.message : "Unknown error",
      stack: error instanceof Error ? error.stack : undefined,
      name: error instanceof Error ? error.name : "Unknown"
    })
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

