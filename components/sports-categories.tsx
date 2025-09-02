"use client"

import { Button } from "@/components/ui/button"
import { useState, useEffect, useRef } from "react"

export function SportsCategories() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const sports = [
    {
      name: "CRICKET",
      image: "/cricket-player-batting-with-dramatic-lighting.png",
      buttonText: "TO SHOP",
    },
    {
      name: "FOOTBALL",
      image: "/football-players-in-action-with-dramatic-lighting.png",
      buttonText: "TO SHOP",
    },
    {
      name: "BADMINTON",
      image: "/badminton-player-with-racket-dramatic-lighting.png",
      buttonText: "TO SHOP",
    },
    {
      name: "BASKETBALL",
      image: "/basketball-dribbling-dramatic.png",
      buttonText: "TO SHOP",
    },
  ]

  return (
    <section
      ref={sectionRef}
      className="bg-white py-8 md:py-12 lg:py-16 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 border border-red-500 rounded-full animate-spin"></div>
        <div className="absolute top-40 right-20 w-16 h-16 border border-red-500 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 border border-red-500 rounded-full animate-bounce"></div>
        <div className="absolute bottom-40 right-1/3 w-24 h-24 border border-red-500 rounded-full animate-ping"></div>
      </div>

      <div className="container mx-auto px-4 relative">
        <h2
          className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 text-center mb-8 md:mb-12 lg:mb-16 tracking-wide transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          CHOOSE YOUR <span className="text-red-600 animate-pulse">SPORTS</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 lg:gap-8 max-w-6xl mx-auto">
          {sports.map((sport, index) => (
            <div
              key={sport.name}
              className={`relative group overflow-hidden rounded-lg shadow-2xl cursor-pointer transition-all duration-700 hover:shadow-red-500/20 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"}`}
              style={{ transitionDelay: `${index * 200}ms` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="aspect-[4/3] sm:aspect-[3/2] md:aspect-[4/3] relative">
                <img
                  src={sport.image || "/placeholder.svg"}
                  alt={sport.name}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/60 to-white/30 group-hover:from-red-50/70 group-hover:via-white/50 group-hover:to-white/20 transition-all duration-500"></div>

                {/* Animated border effect */}
                <div
                  className={`absolute inset-0 border-2 border-transparent group-hover:border-red-500 transition-all duration-500 ${hoveredIndex === index ? "animate-pulse" : ""}`}
                ></div>

                {/* Content overlay */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-4">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6 lg:mb-8 tracking-wider transition-all duration-500 group-hover:scale-110 group-hover:text-red-700">
                    {sport.name}
                  </h3>
                  <Button
                    variant="outline"
                    className="border-2 border-red-500 text-red-600 hover:bg-red-500 hover:text-white hover:border-red-600 hover:shadow-lg hover:shadow-red-500/50 px-6 sm:px-8 md:px-10 py-2 sm:py-3 bg-transparent text-sm sm:text-base md:text-lg font-bold transition-all duration-300 transform hover:scale-110 group-hover:animate-bounce"
                  >
                    {sport.buttonText}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className={`mt-8 md:mt-12 lg:mt-16 max-w-5xl mx-auto transition-all duration-1000 delay-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"}`}
        >
          <div className="relative group overflow-hidden rounded-lg shadow-2xl cursor-pointer hover:shadow-red-500/30 transition-all duration-500">
            <div className="aspect-[16/9] sm:aspect-[2/1] md:aspect-[16/7] relative">
              <img
                src="/esports-gaming-setup-with-vr-headset-dramatic-ligh.png"
                alt="Esports"
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/60 to-white/30 group-hover:from-red-50/70 group-hover:via-white/50 group-hover:to-white/20 transition-all duration-500"></div>

              {/* Animated particles effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
                <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-red-400 rounded-full animate-pulse"></div>
                <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-red-300 rounded-full animate-bounce"></div>
              </div>

              <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-4">
                <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6 lg:mb-8 tracking-wider transition-all duration-500 group-hover:scale-110 group-hover:text-red-700">
                  ESPORTS
                </h3>
                <Button
                  variant="default"
                  className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 hover:shadow-xl hover:shadow-red-500/50 text-white px-6 sm:px-8 md:px-12 py-2 sm:py-3 text-sm sm:text-base md:text-lg font-bold transition-all duration-300 transform hover:scale-110 hover:rotate-1 group-hover:animate-pulse"
                >
                  BUY NOW
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`text-center mt-12 md:mt-16 lg:mt-20 transition-all duration-1000 delay-1500 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-wide">
            BEST SELLER CUSTOMIZED JERSEY
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent mx-auto mt-4 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
