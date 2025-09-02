import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const bulkOrderSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerEmail: z.string().email("Invalid email address"),
  customerPhone: z.string().min(10, "Phone number must be at least 10 digits"),
  companyName: z.string().optional(),
  quantity: z.number().min(1, "Quantity must be at least 1"),
  productType: z.string().min(1, "Product type is required"),
  customization: z.object({}).optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = bulkOrderSchema.parse(body)

    // Calculate total amount (example pricing)
    const basePrice = 799
    const bulkDiscount = validatedData.quantity >= 50 ? 0.15 : 
                        validatedData.quantity >= 25 ? 0.10 : 
                        validatedData.quantity >= 10 ? 0.05 : 0
    
    const subtotal = basePrice * validatedData.quantity
    const discount = subtotal * bulkDiscount
    const totalAmount = subtotal - discount

    const bulkOrder = await prisma.bulkOrder.create({
      data: {
        ...validatedData,
        totalAmount,
      }
    })

    // Send email notification (implement email service)
    // await sendBulkOrderNotification(bulkOrder)

    return NextResponse.json({
      message: "Bulk order submitted successfully",
      bulkOrder
    }, { status: 201 })

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      )
    }

    console.error("Bulk order error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession()
    
    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const page = parseInt(searchParams.get("page") || "1")
    const limit = parseInt(searchParams.get("limit") || "10")
    const skip = (page - 1) * limit

    const where: any = {}
    if (status) {
      where.status = status
    }

    const [bulkOrders, total] = await Promise.all([
      prisma.bulkOrder.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" }
      }),
      prisma.bulkOrder.count({ where })
    ])

    return NextResponse.json({
      bulkOrders,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error("Bulk orders fetch error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
