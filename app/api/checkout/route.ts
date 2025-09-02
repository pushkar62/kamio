import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { createStripeCheckoutSession } from "@/lib/stripe"
import { CheckoutItem, OrderWithItems, StripeCheckoutItem } from "@/types/api"
import { Prisma } from "@prisma/client"

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const body = await req.json()
    const { items, addressId }: { items: CheckoutItem[]; addressId: string } = body

    if (!items?.length || !addressId) {
      return new NextResponse("Missing required fields", { status: 400 })
    }

    // Calculate total
    const total = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    )

    // Create order in database
    const order = await prisma.$transaction(async (tx) => {
      // Fetch product details for all items
      const products = await Promise.all(
        items.map(item => 
          tx.product.findUniqueOrThrow({
            where: { id: item.productId },
            include: { variants: { where: { id: item.variantId } } }
          })
        )
      );

      // Create the order
      const newOrder = await tx.order.create({
        data: {
          userId: session.user.id,
          addressId,
          total,
          subtotal: total,
          status: 'PENDING',
          paymentStatus: 'PENDING',
        },
      })

      // Create order items with product details
      await tx.orderItem.createMany({
        data: items.map((item, index) => ({
          orderId: newOrder.id,
          productId: item.productId,
          variantId: item.variantId,
          name: products[index].name,
          image: products[index].images[0] || null,
          quantity: item.quantity,
          price: item.price,
          customization: item.customization || null,
        })),
      })

      // Return order with included relations
      return tx.order.findUniqueOrThrow({
        where: { id: newOrder.id },
        include: {
          items: {
            include: {
              product: {
                select: {
                  id: true,
                  name: true,
                  images: true,
                }
              }
            },
          },
        },
      })
    })

    // Create Stripe checkout session
    const stripeSession = await createStripeCheckoutSession({
      orderId: order.id,
      customerEmail: session.user.email || undefined,
      items: order.items.map((item) => ({
        name: `${item.product.name} - ${item.variant.name}`,
        description: item.customization
          ? `Custom design: ${JSON.stringify(item.customization)}`
          : undefined,
        amount: item.price,
        quantity: item.quantity,
      })),
    })

    if (!stripeSession.url) {
      throw new Error("Failed to create checkout session")
    }

    return new NextResponse(JSON.stringify({ url: stripeSession.url }), {
      status: 200,
    })
  } catch (error) {
    console.error("Checkout error:", error)
    return new NextResponse(
      `Checkout Error: ${error instanceof Error ? error.message : "Unknown error"}`,
      { status: 500 }
    )
  }
}
