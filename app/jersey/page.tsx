"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProductGrid } from "@/components/product-grid"

const cricket = [
  { id: 101, name: "Blue Feather Cricket Jersey", category: "Cricket", originalPrice: 1599, salePrice: 699, discount: 38, image: "/blue-cricket-jersey-with-feather-pattern.png" },
  { id: 102, name: "Grey Tricolor Cricket Jersey", category: "Cricket", originalPrice: 1399, salePrice: 649, discount: 38, image: "/grey-cricket-jersey-with-tricolor-design.png" },
  { id: 103, name: "Rising Eagle Cricket Jersey", category: "Cricket", originalPrice: 1599, salePrice: 699, discount: 38, image: "/cricket-jersey-with-eagle-design.png" },
]

const football = [
  { id: 201, name: "Curve Lines Blue Football", category: "Football", originalPrice: 1499, salePrice: 649, discount: 43, image: "/blue-football-jersey-with-curved-lines.png" },
  { id: 202, name: "White Stripes Blue Football", category: "Football", originalPrice: 1499, salePrice: 649, discount: 43, image: "/blue-football-jersey-with-white-stripes.png" },
  { id: 203, name: "Magenta White Blue Football", category: "Football", originalPrice: 1499, salePrice: 649, discount: 43, image: "/magenta-white-blue-football-jersey.png" },
]

const esports = [
  { id: 301, name: "Blue Inox Esports Jersey", category: "Esports", originalPrice: 1499, salePrice: 649, discount: 43, image: "/blue-esports-gaming-jersey-with-modern-design.png" },
  { id: 302, name: "Galaxy Esports Jersey", category: "Esports", originalPrice: 1499, salePrice: 649, discount: 43, image: "/galaxy-themed-esports-jersey-with-space-design.png" },
  { id: 303, name: "Red Thunder Esports Jersey", category: "Esports", originalPrice: 1499, salePrice: 649, discount: 43, image: "/red-thunder-esports-jersey-with-lightning-design.png" },
]

const badminton = [
  { id: 401, name: "Badminton Classic Yellow", category: "Badminton", originalPrice: 1499, salePrice: 649, discount: 43, image: "/badminton-player-with-racket-dramatic-lighting.png" },
  { id: 402, name: "Badminton Pro Blue", category: "Badminton", originalPrice: 1499, salePrice: 649, discount: 43, image: "/placeholder.svg" },
]

export default function JerseyPage() {
  return (
    <main className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Jerseys</h1>
      <p className="text-gray-700 mb-8">Browse our customizable jerseys by sport. All images and data are for demo purposes.</p>

      <Tabs defaultValue="cricket" className="w-full">
        <div className="flex justify-center">
          <TabsList>
            <TabsTrigger value="cricket">Cricket</TabsTrigger>
            <TabsTrigger value="football">Football</TabsTrigger>
            <TabsTrigger value="esports">Esports</TabsTrigger>
            <TabsTrigger value="badminton">Badminton</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="cricket">
          <ProductGrid title="Cricket Jerseys" products={cricket as any} />
        </TabsContent>
        <TabsContent value="football">
          <ProductGrid title="Football Jerseys" products={football as any} />
        </TabsContent>
        <TabsContent value="esports">
          <ProductGrid title="Esports Jerseys" products={esports as any} />
        </TabsContent>
        <TabsContent value="badminton">
          <ProductGrid title="Badminton Jerseys" products={badminton as any} />
        </TabsContent>
      </Tabs>
    </main>
  )
}
