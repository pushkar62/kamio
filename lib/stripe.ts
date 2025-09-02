import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-07-30.basil',
  typescript: true,
})

export async function createPaymentIntent(amount: number, metadata: any = {}) {
  return await stripe.paymentIntents.create({
    amount: Math.round(amount * 100), // Convert to cents
    currency: 'usd',
    metadata,
    automatic_payment_methods: {
      enabled: true,
    },
  })
}

export async function createStripeCheckoutSession(orderData: {
  orderId: string
  items: Array<{
    name: string
    description?: string
    amount: number
    quantity: number
  }>
  customerId?: string
  customerEmail?: string
  metadata?: Record<string, string>
}) {
  const transformedItems = orderData.items.map((item) => ({
    quantity: item.quantity,
    price_data: {
      currency: 'usd',
      product_data: {
        name: item.name,
        description: item.description,
      },
      unit_amount: Math.round(item.amount * 100),
    },
  }))

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: transformedItems,
    mode: 'payment',
    success_url: `${process.env.NEXTAUTH_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXTAUTH_URL}/checkout/cancelled`,
    metadata: {
      orderId: orderData.orderId,
      ...orderData.metadata,
    },
    customer: orderData.customerId,
    customer_email: orderData.customerEmail,
  })

  return session
}

export async function getStripeSession(sessionId: string) {
  return await stripe.checkout.sessions.retrieve(sessionId)
}

export async function handleStripeWebhook(
  body: string,
  signature: string,
) {
  try {
    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )

    return event
  } catch (err) {
    throw new Error(`Webhook Error: ${err instanceof Error ? err.message : 'Unknown error'}`)
  }
}
