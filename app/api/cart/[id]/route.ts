import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { quantity, customization } = body

    const cartItem = await prisma.cartItem.update({
      where: {
        id: params.id,
        userId: session.user.id,
      },
      data: {
        quantity,
        customization,
      },
      include: {
        product: true,
        variant: true,
      }
    })

    return NextResponse.json(cartItem)

  } catch (error) {
    console.error("Cart update error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    await prisma.cartItem.delete({
      where: {
        id: params.id,
        userId: session.user.id,
      }
    })

    return NextResponse.json({ message: "Cart item deleted successfully" })

  } catch (error) {
    console.error("Cart delete error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}



