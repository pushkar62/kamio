"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useEffect } from "react"

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setIsVisible(true)
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 6)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  // Pre-defined positions for floating elements to avoid hydration mismatch
  const floatingElements = [
    { top: "25%", left: "89%", delay: "2.5s", duration: "4s" },
    { top: "15%", left: "98%", delay: "1.3s", duration: "2.9s" },
    { top: "99%", left: "79%", delay: "0.7s", duration: "3.1s" },
    { top: "23%", left: "87%", delay: "2.0s", duration: "2.9s" },
    { top: "97%", left: "16%", delay: "2.5s", duration: "3.6s" },
    { top: "36%", left: "62%", delay: "0.2s", duration: "3.0s" },
    { top: "87%", left: "43%", delay: "1.6s", duration: "2.3s" },
    { top: "99%", left: "35%", delay: "2.3s", duration: "2.6s" },
    { top: "42%", left: "90%", delay: "1.1s", duration: "3.3s" },
    { top: "97%", left: "73%", delay: "0.05s", duration: "3.5s" },
    { top: "89%", left: "88%", delay: "0.7s", duration: "2.3s" },
    { top: "52%", left: "15%", delay: "2.9s", duration: "2.1s" },
    { top: "9%", left: "57%", delay: "1.3s", duration: "3.6s" },
    { top: "9%", left: "55%", delay: "0.3s", duration: "3.6s" },
    { top: "15%", left: "59%", delay: "0.9s", duration: "2.6s" },
    { top: "61%", left: "28%", delay: "0.7s", duration: "3.1s" },
    { top: "52%", left: "5%", delay: "2.2s", duration: "2.3s" },
    { top: "75%", left: "33%", delay: "1.4s", duration: "3.1s" },
    { top: "2%", left: "31%", delay: "2.1s", duration: "3.0s" },
    { top: "35%", left: "29%", delay: "2.5s", duration: "2.6s" },
  ]

  const slides = [
    {
      type: "esports",
      title: "ESPORTS",
      subtitle: "JERSEY",
      color: "text-cyan-400",
      bgGradient: "from-blue-900 via-blue-800 to-cyan-600",
      jerseyImage: "/esports-gaming-jersey-collection-with-multiple-col.png",
      showCustomization: true,
      showSportsIcons: false,
      layout: "default",
    },
    {
      type: "customize",
      title: "CUSTOMIZE YOUR",
      subtitle: "SPORTS",
      color: "text-orange-400",
      bgGradient: "from-gray-900 via-gray-800 to-gray-700",
      jerseyImage: "/blue-gradient-sports-jersey-with-name-and-number.png",
      showCustomization: true,
      showSportsIcons: true,
      layout: "centered",
    },
    {
      type: "cricket",
      title: "Customized",
      subtitle: "Cricket Jersey",
      description: "New Collection",
      color: "text-orange-500",
      bgGradient: "from-gray-900 via-gray-800 to-gray-700",
      jerseyImage: "/blue-cricket-jersey-with-name-number-customization.png",
      showPromo: true,
      layout: "promo",
    },
    {
      type: "printed",
      title: "WE Create",
      subtitle: "custom printed",
      description: "Single jersey",
      color: "text-black",
      bgGradient: "from-orange-500 via-orange-400 to-orange-300",
      jerseyImage: "/blue-sports-jersey-with-sponsor-and-number.png",
      showPromo: true,
      layout: "curved",
    },
    {
      type: "lifestyle",
      title: "CUSTOMIZED",
      subtitle: "JERSEY LOWER",
      description: "SHORTS",
      color: "text-orange-500",
      bgGradient: "from-gray-900 via-gray-800 to-gray-700",
      jerseyImage: "/person-wearing-custom-sports-jersey.png",
      showFeatures: true,
      layout: "person",
    },
    {
      type: "kamio",
      title: "KAMIO",
      subtitle: "CUSTOM LIFESTYLE",
      color: "text-red-500",
      bgGradient: "from-red-900 via-red-800 to-red-600",
      jerseyImage: "/premium-jersey-collection-showcase.png",
      showCustomization: true,
      layout: "brand",
    },
  ]

  const currentSlideData = slides[currentSlide]

  const sportsIcons = [
    { name: "CRICKET", icon: "🏏" },
    { name: "FOOTBALL", icon: "⚽" },
    { name: "VOLLEYBALL", icon: "🏐" },
    { name: "BASKETBALL", icon: "🏀" },
  ]

  // Don't render floating elements until mounted to prevent hydration mismatch
  if (!mounted) {
    return (
      <section className={`relative bg-gradient-to-r ${slides[0].bgGradient} py-8 md:py-16 overflow-hidden transition-all duration-1000`}>
        <div className="container mx-auto px-4 relative">
          <div className="flex items-center justify-center">
            <div className="text-white text-2xl">Loading...</div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      className={`relative bg-gradient-to-r ${currentSlideData.bgGradient} py-8 md:py-16 overflow-hidden transition-all duration-1000`}
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[url('/abstract-tech-pattern.png')] bg-cover bg-center animate-pulse"></div>
        <div className="absolute inset-0 bg-[url('/abstract-geometric-shapes.png')] bg-cover bg-center opacity-30"></div>
        {currentSlideData.layout === "curved" && (
          <div className="absolute inset-0">
            <svg viewBox="0 0 1200 800" className="w-full h-full">
              <path
                d="M0,400 Q300,200 600,400 T1200,400 L1200,800 L0,800 Z"
                fill="url(#orangeGradient)"
                className="animate-pulse"
              />
              <defs>
                <linearGradient id="orangeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f97316" />
                  <stop offset="100%" stopColor="#ea580c" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        )}
      </div>

      {/* Floating animation elements - Fixed positions */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-4 h-4 bg-white/20 rounded-full animate-ping"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-1/4 w-3 h-3 bg-white/30 rounded-full animate-bounce"></div>
        <div className="absolute bottom-40 right-1/3 w-5 h-5 bg-white/15 rounded-full animate-ping"></div>
        {floatingElements.map((element, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full animate-pulse"
            style={{
              top: element.top,
              left: element.left,
              animationDelay: element.delay,
              animationDuration: element.duration,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="flex items-center justify-between">
          {/* Left arrow */}
          <Button
            variant="ghost"
            size="icon"
            className="hidden lg:flex text-white hover:bg-white/10 transition-all duration-300 hover:scale-110 z-10"
            onClick={() => setCurrentSlide((prev) => (prev - 1 + 6) % 6)}
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>

          <div className="flex flex-col lg:flex-row items-center justify-between w-full lg:max-w-6xl lg:mx-8 space-y-8 lg:space-y-0">
            {/* Layout: Default/Brand */}
            {(currentSlideData.layout === "default" || currentSlideData.layout === "brand") && (
              <>
                {/* Jersey showcase */}
                <div
                  className={`flex items-center justify-center lg:justify-start order-2 lg:order-1 transition-all duration-1000 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"}`}
                >
                  <div className="relative group">
                    <img
                      src={currentSlideData.jerseyImage || "/placeholder.svg"}
                      alt="KAMIO Custom Lifestyle Jerseys"
                      className="h-48 sm:h-64 md:h-80 lg:h-96 w-auto max-w-full transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                  </div>
                </div>

                {/* Text content */}
                <div
                  className={`text-center lg:text-right order-1 lg:order-2 max-w-lg lg:max-w-none transition-all duration-1000 delay-300 ${isVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
                >
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 lg:mb-6 transition-all duration-500">
                    {currentSlideData.title}
                    <br />
                    <span className={`${currentSlideData.color} transition-colors duration-500`}>
                      {currentSlideData.subtitle}
                    </span>
                  </h1>

                  {currentSlideData.showCustomization && (
                    <div className="mb-6 lg:mb-8">
                      <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white mb-4 lg:mb-6 animate-fade-in">
                        LOGO | NAME | NUMBER
                      </h2>

                      {/* Jersey type options */}
                      <div className="flex justify-center lg:justify-end space-x-2 sm:space-x-3 md:space-x-4 mb-6 lg:mb-8 flex-wrap gap-y-4">
                        {["ROUND", "STAND", "V NECK", "V-COLLAR", "BUTTON COLLAR"].map((type, index) => (
                          <div
                            key={type}
                            className={`text-center transition-all duration-500 hover:scale-110 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
                            style={{ transitionDelay: `${index * 100}ms` }}
                          >
                            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 border-2 border-white rounded mb-2 flex items-center justify-center hover:bg-white/20 hover:border-red-400 transition-all duration-300 cursor-pointer">
                              <div className="w-4 h-3 sm:w-6 sm:h-4 md:w-8 md:h-6 lg:w-10 lg:h-8 border border-white rounded-sm"></div>
                            </div>
                            <span className="text-xs sm:text-sm text-white font-medium">{type}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 inline-block transform skew-x-12 hover:skew-x-6 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/50 cursor-pointer">
                    <span className="text-xs sm:text-sm md:text-base font-semibold">STARTS FROM</span>
                    <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold animate-pulse">RS.799/-</div>
                    <span className="text-xs sm:text-sm md:text-base">FOR BULK ORDERS ONLY</span>
                  </div>
                </div>
              </>
            )}

            {/* Layout: Centered with Sports Icons */}
            {currentSlideData.layout === "centered" && (
              <div className="w-full flex flex-col lg:flex-row items-center justify-between space-y-8 lg:space-y-0 lg:space-x-12">
                {/* Left side - Customization options */}
                <div className="flex-1 text-center lg:text-left">
                  <div className="mb-8">
                    <div className="text-orange-500 text-sm font-semibold mb-2">FLAT 10% OFF</div>
                    <div className="bg-orange-500 text-white px-3 py-1 inline-block text-sm font-bold">NEW10</div>
                  </div>

                  <h2 className="text-white text-lg mb-6">LOGO | NAME | NUMBER</h2>

                  <div className="flex justify-center lg:justify-start space-x-4 mb-8">
                    {["ROUND", "STAND", "V NECK", "V-COLLAR", "BUTTON COLLAR"].map((type, index) => (
                      <div key={type} className="text-center">
                        <div className="w-10 h-10 border-2 border-white rounded mb-2 flex items-center justify-center hover:bg-white/20 transition-all duration-300 cursor-pointer">
                          <div className="w-6 h-4 border border-white rounded-sm"></div>
                        </div>
                        <span className="text-xs text-white">{type}</span>
                      </div>
                    ))}
                  </div>

                  <div className="text-white text-lg font-semibold">COLOR | DESIGN | PATTERN</div>
                </div>

                {/* Center - Jersey */}
                <div className="flex-1 flex justify-center">
                  <div className="relative group">
                    <img
                      src={currentSlideData.jerseyImage || "/placeholder.svg"}
                      alt="Custom Jersey"
                      className="h-64 md:h-80 lg:h-96 w-auto transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Right side - Sports categories */}
                <div className="flex-1 text-center lg:text-right">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8">
                    {currentSlideData.title}
                    <br />
                    <span className={currentSlideData.color}>{currentSlideData.subtitle}</span>
                  </h1>

                  <div className="space-y-4 mb-8">
                    {sportsIcons.map((sport, index) => (
                      <div
                        key={sport.name}
                        className="flex items-center justify-center lg:justify-end space-x-4 text-white hover:text-orange-400 transition-colors duration-300 cursor-pointer"
                      >
                        <span className="text-2xl">{sport.icon}</span>
                        <span className="text-xl font-semibold">{sport.name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 inline-block transform skew-x-12">
                    <span className="text-sm font-semibold">STARTS FROM</span>
                    <div className="text-2xl font-bold">RS.399/-</div>
                    <span className="text-sm">FOR BULK ORDERS ONLY</span>
                  </div>
                </div>
              </div>
            )}

            {/* Layout: Promo */}
            {currentSlideData.layout === "promo" && (
              <div className="w-full flex flex-col lg:flex-row items-center justify-between space-y-8 lg:space-y-0">
                {/* Left side - Promo */}
                <div className="flex-1 text-center lg:text-left">
                  <div className="mb-6">
                    <div className="text-orange-500 text-sm font-semibold mb-2">FLAT 10% OFF</div>
                    <div className="bg-orange-500 text-white px-3 py-1 inline-block text-sm font-bold">NEW10</div>
                  </div>

                  <div className="text-white space-y-2 mb-8">
                    <div>Logo</div>
                    <div>Name</div>
                    <div>Number</div>
                    <div>Design</div>
                  </div>
                </div>

                {/* Center - Content */}
                <div className="flex-1 text-center">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                    {currentSlideData.title}
                    <br />
                    <span className={currentSlideData.color}>{currentSlideData.subtitle}</span>
                    {currentSlideData.description && (
                      <div className="text-2xl md:text-3xl text-white mt-2">{currentSlideData.description}</div>
                    )}
                  </h1>

                  <div className="relative group mt-8">
                    <img
                      src={currentSlideData.jerseyImage || "/placeholder.svg"}
                      alt="Custom Jersey"
                      className="h-48 md:h-64 lg:h-80 w-auto mx-auto transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Right side - Pricing */}
                <div className="flex-1 text-center lg:text-right">
                  <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-4 inline-block transform skew-x-12">
                    <div className="text-2xl font-bold italic">Start</div>
                    <div className="text-sm">From</div>
                    <div className="text-3xl font-bold">Rs.399/-</div>
                    <div className="text-sm italic">for bulk orders*</div>
                  </div>

                  <Button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-none transform skew-x-12">
                    ORDER NOW
                  </Button>
                </div>
              </div>
            )}

            {/* Layout: Person */}
            {currentSlideData.layout === "person" && (
              <div className="w-full flex flex-col lg:flex-row items-center justify-between space-y-8 lg:space-y-0">
                {/* Left side - Person image */}
                <div className="flex-1">
                  <div className="relative">
                    <img
                      src={currentSlideData.jerseyImage || "/placeholder.svg"}
                      alt="Person wearing custom jersey"
                      className="h-64 md:h-80 lg:h-96 w-auto mx-auto transition-transform duration-500 hover:scale-105"
                    />

                    {/* Feature callouts */}
                    <div className="absolute top-1/4 left-0 text-white text-sm">
                      <div className="bg-black/50 px-3 py-1 rounded">HIGH QUALITY</div>
                      <div className="bg-black/50 px-3 py-1 rounded mt-2">SUBLIMATION PRINTING</div>
                    </div>

                    <div className="absolute top-1/3 right-0 text-white text-sm">
                      <div className="bg-black/50 px-3 py-1 rounded">WIDE RANGE OF</div>
                      <div className="bg-black/50 px-3 py-1 rounded mt-2">BREATHABLE FABRIC</div>
                    </div>
                  </div>
                </div>

                {/* Center - Sports list */}
                <div className="flex-1 text-center">
                  <div className="text-white space-y-4 text-2xl md:text-3xl font-bold">
                    <div>FOOTBALL</div>
                    <div>CRICKET</div>
                    <div>BADMINTON</div>
                    <div>ESPORTS</div>
                  </div>
                </div>

                {/* Right side - Title */}
                <div className="flex-1 text-center lg:text-right">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                    {currentSlideData.title}
                    <br />
                    <span className={currentSlideData.color}>{currentSlideData.subtitle}</span>
                    <br />
                    <span className="text-white">{currentSlideData.description}</span>
                  </h1>
                </div>
              </div>
            )}
          </div>

          {/* Right arrow */}
          <Button
            variant="ghost"
            size="icon"
            className="hidden lg:flex text-white hover:bg-white/10 transition-all duration-300 hover:scale-110 z-10"
            onClick={() => setCurrentSlide((prev) => (prev + 1) % 6)}
          >
            <ChevronRight className="h-8 w-8" />
          </Button>
        </div>

        <div className="flex justify-center mt-8 space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === index ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
