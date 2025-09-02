import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    // Test database connection
    const productCount = await prisma.product.count()
    const variantCount = await prisma.variant.count()
    
    return NextResponse.json({
      message: "Database connection successful",
      productCount,
      variantCount,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error("Test API error:", error)
    return NextResponse.json(
      { error: "Database connection failed", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    )
  }
}
