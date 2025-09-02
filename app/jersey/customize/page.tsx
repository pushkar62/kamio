"use client"

import { useRef, useState } from "react"
import { TShirtCanvas, type TShirtCanvasHandle } from "@/components/three/TShirtCanvas"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/cart-context"
import { toast } from "sonner"

const COLORS = ["#111111", "#c1121f", "#1d4ed8", "#16a34a", "#f59e0b", "#ffffff"]
const SIZES = ["S", "M", "L", "XL", "XXL"]

export default function CustomizePage() {
  const [color, setColor] = useState(COLORS[0])
  const [size, setSize] = useState("M")
  const [qty, setQty] = useState(1)
  const [logoUrl, setLogoUrl] = useState<string | null>(null)
  const canvasRef = useRef<TShirtCanvasHandle>(null)
  const { addItem } = useCart()

  const name = `Custom ${color.toUpperCase()} Jersey (${size})`
  const price = 799

  const onUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Logo too large", { description: "Max 5MB" })
      return
    }
    const reader = new FileReader()
    reader.onload = () => setLogoUrl(reader.result as string)
    reader.readAsDataURL(file)
  }

  const handleStripe = async () => {
    const successUrl = `${window.location.origin}/checkout/success`
    const cancelUrl = `${window.location.origin}/cart`
    try {
      const res = await fetch("/api/checkout/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: [{ name, amount: price, quantity: qty }],
          successUrl,
          cancelUrl,
        }),
      })
      if (!res.ok) throw new Error("Not configured")
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url as string
        return
      }
    } catch (_) {
      window.location.href = `${successUrl}?orderId=DEMO-STRIPE`
    }
  }

  const add = () => {
    addItem({ id: 999001, name, image: logoUrl || "/placeholder.svg", price }, qty)
    toast.success("Added to cart", { description: `${qty} × ${name}` })
  }

  const exportDesign = () => {
    const dataUrl = canvasRef.current?.capture()
    if (!dataUrl) {
      toast.error("Unable to export design")
      return
    }
    const a = document.createElement("a")
    a.href = dataUrl
    a.download = `kamio-jersey-${Date.now()}.png`
    a.click()
  }

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Customize Jersey</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <TShirtCanvas ref={canvasRef} color={color} logoUrl={logoUrl} />
        <div>
          <div className="mb-4">
            <div className="text-gray-900 font-semibold mb-2">Choose color</div>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button
                  key={c}
                  aria-label={`Color ${c}`}
                  onClick={() => setColor(c)}
                  className={`h-8 w-8 rounded-full border ${color === c ? "ring-2 ring-offset-2 ring-orange-500" : ""}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <div className="mb-4">
            <div className="text-gray-900 font-semibold mb-2">Add logo (max 5MB)</div>
            <input type="file" accept="image/*" onChange={onUpload} />
            {logoUrl && <div className="mt-2 text-xs text-gray-600">Logo added</div>}
          </div>

          <div className="mb-4 flex gap-4 items-center">
            <div>
              <div className="text-gray-900 font-semibold mb-1">Size</div>
              <select className="border rounded px-2 py-1" value={size} onChange={(e) => setSize(e.target.value)}>
                {SIZES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <div className="text-gray-900 font-semibold mb-1">Quantity</div>
              <input type="number" min={1} className="border rounded px-2 py-1 w-20" value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value || 1)))} />
            </div>
          </div>

          <div className="text-2xl font-bold text-gray-900 mb-2">₹{price}.00</div>
          <div className="text-gray-700 mb-6">A demo 3D jersey with live color/size preview. Upload your logo, add to cart, export the design, or pay via Stripe Checkout.</div>
          <div className="flex flex-wrap gap-3">
            <Button className="bg-orange-500 hover:bg-orange-600" onClick={add}>Add to cart</Button>
            <Button variant="outline" onClick={handleStripe}>Buy now (Stripe)</Button>
            <Button variant="secondary" onClick={exportDesign}>Export design</Button>
          </div>
        </div>
      </div>
    </main>
  )
}
