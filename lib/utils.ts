import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(price)
}

export function generateSKU(category: string, variant: string): string {
  const timestamp = Date.now().toString().slice(-6)
  const random = Math.random().toString(36).substring(2, 5).toUpperCase()
  return `${category.slice(0, 3).toUpperCase()}-${variant.slice(0, 3).toUpperCase()}-${timestamp}-${random}`
}

export function validatePhoneNumber(phone: string): boolean {
  const phoneRegex = /^[6-9]\d{9}$/
  return phoneRegex.test(phone)
}

export function calculateShippingCost(subtotal: number): number {
  return subtotal > 1000 ? 0 : 100
}

export function calculateBulkDiscount(quantity: number): number {
  if (quantity >= 50) return 0.15
  if (quantity >= 25) return 0.10
  if (quantity >= 10) return 0.05
  return 0
}
