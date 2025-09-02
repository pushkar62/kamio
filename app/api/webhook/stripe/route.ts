import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import Stripe from "stripe"
import { headers } from "next/headers"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-12-18.acacia",
})

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const headersList = await headers()
    const signature = headersList.get("stripe-signature")

    if (!signature) {
      return NextResponse.json(
        { error: "No signature" },
        { status: 400 }
      )
    }

    let event: Stripe.Event

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    } catch (err) {
      console.error("Webhook signature verification failed:", err)
      return NextResponse.json(
        { error: "Invalid signature" },
        { status: 400 }
      )
    }

    switch (event.type) {
      case "payment_intent.succeeded":
        const paymentIntent = event.data.object as Stripe.PaymentIntent
        await handlePaymentSuccess(paymentIntent)
        break

      case "payment_intent.payment_failed":
        const failedPayment = event.data.object as Stripe.PaymentIntent
        await handlePaymentFailure(failedPayment)
        break

      case "charge.refunded":
        const refund = event.data.object as Stripe.Charge
        await handleRefund(refund)
        break

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })

  } catch (error) {
    console.error("Webhook error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

async function handlePaymentSuccess(paymentIntent: Stripe.PaymentIntent) {
  try {
    const order = await prisma.order.findUnique({
      where: { paymentIntentId: paymentIntent.id },
      include: { items: true }
    })

    if (!order) {
      console.error("Order not found for payment intent:", paymentIntent.id)
      return
    }

    // Update order status
    await prisma.order.update({
      where: { id: order.id },
      data: {
        status: "PROCESSING",
        paymentStatus: "PAID",
        updatedAt: new Date(),
      }
    })

    // Update product stock
    for (const item of order.items) {
      await prisma.variant.update({
        where: { id: item.variantId },
        data: {
          stock: {
            decrement: item.quantity
          }
        }
      })
    }

    console.log(`Payment succeeded for order: ${order.id}`)

  } catch (error) {
    console.error("Error handling payment success:", error)
  }
}

async function handlePaymentFailure(paymentIntent: Stripe.PaymentIntent) {
  try {
    const order = await prisma.order.findUnique({
      where: { paymentIntentId: paymentIntent.id }
    })

    if (!order) {
      console.error("Order not found for failed payment:", paymentIntent.id)
      return
    }

    await prisma.order.update({
      where: { id: order.id },
      data: {
        status: "CANCELLED",
        paymentStatus: "FAILED",
        updatedAt: new Date(),
      }
    })

    console.log(`Payment failed for order: ${order.id}`)

  } catch (error) {
    console.error("Error handling payment failure:", error)
  }
}

async function handleRefund(charge: Stripe.Charge) {
  try {
    const paymentIntent = await stripe.paymentIntents.retrieve(charge.payment_intent as string)
    
    const order = await prisma.order.findUnique({
      where: { paymentIntentId: paymentIntent.id }
    })

    if (!order) {
      console.error("Order not found for refund:", paymentIntent.id)
      return
    }

    await prisma.order.update({
      where: { id: order.id },
      data: {
        status: "REFUNDED",
        paymentStatus: "REFUNDED",
        updatedAt: new Date(),
      }
    })

    console.log(`Refund processed for order: ${order.id}`)

  } catch (error) {
    console.error("Error handling refund:", error)
  }
}
