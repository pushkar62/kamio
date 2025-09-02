import { Prisma } from "@prisma/client"

export type OrderWithItems = Prisma.OrderGetPayload<{
  include: {
    items: {
      include: {
        product: true
        variant: true
      }
    }
  }
}>

export interface CheckoutItem {
  productId: string
  variantId: string
  quantity: number
  price: number
  customization?: Record<string, any> | null
}

export type StripeCheckoutItem = {
  name: string
  description?: string
  amount: number
  quantity: number
}
