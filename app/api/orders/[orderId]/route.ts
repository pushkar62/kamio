import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function getDeviceId(request: Request): string {
  const header = request.headers.get("x-device-id");
  if (header && header.trim()) return header;
  // Fallback to a simple hash of user-agent for demo
  const ua = request.headers.get("user-agent") ?? "anon";
  return `dev-${Buffer.from(ua).toString("base64").slice(0, 16)}`;
}

export async function GET(
  request: Request,
  { params }: { params: { orderId: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    const deviceId = getDeviceId(request);
    
    // Base query to find the order by ID
    const baseQuery = {
      where: {
        id: params.orderId,
      },
      include: {
        items: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                images: true,
                price: true,
              },
            },
            variant: true,
          },
        },
        shippingAddress: true,
      },
    };

    // If user is authenticated, restrict to their orders
    if (session?.user) {
      baseQuery.where = {
        ...baseQuery.where,
        userId: session.user.id,
      };
    } else {
      // For guest users, restrict to their device ID
      baseQuery.where = {
        ...baseQuery.where,
        deviceId: deviceId,
      };
    }

    const order = await prisma.order.findUnique(baseQuery);

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    return NextResponse.json(order);
  } catch (error) {
    console.error("Order fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch order details" },
      { status: 500 }
    );
  }
}