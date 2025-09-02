export default function AboutPage() {
  return (
    <main className="min-h-[50vh] container mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About KAMIO</h1>
      <p className="text-gray-700 mb-6">
        KAMIO is a demo brand focused on custom lifestyle sportswear. This site showcases a prototype store
        experience for cricket, football, esports, and badminton jerseys.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <img src="/premium-jersey-collection-showcase.png" alt="Collection" className="rounded-lg border" />
        <img src="/person-wearing-custom-sports-jersey.png" alt="Model" className="rounded-lg border" />
        <img src="/esports-gaming-jersey-collection-with-multiple-col.png" alt="Esports" className="rounded-lg border" />
      </div>
    </main>
  )
}
