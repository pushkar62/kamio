"use client"

import { Truck, Package, MousePointer, Palette } from "lucide-react"
import { useState, useEffect, useRef } from "react"

export function FeaturesBanner() {
  const [isVisible, setIsVisible] = useState(false)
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

  const features = [
    {
      icon: Package,
      title: "CUSTOM MADE",
      description: "Personalized designs",
    },
    {
      icon: Truck,
      title: "FREE SHIPPING",
      description: "On all orders",
    },
    {
      icon: MousePointer,
      title: "NO MINIMUM ORDER",
      description: "Order any quantity",
    },
    {
      icon: Palette,
      title: "FREE CUSTOMIZATION",
      description: "Design your jersey",
    },
  ]

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-to-r from-gray-900 via-black to-gray-900 py-8 md:py-12 border-y border-red-500/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`flex items-center space-x-3 md:space-x-4 group cursor-pointer transition-all duration-500 hover:scale-105 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="bg-gradient-to-br from-red-500 to-red-600 p-2.5 md:p-3 rounded-full flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-lg group-hover:shadow-red-500/50">
                <feature.icon className="h-5 w-5 md:h-6 md:w-6 text-white transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div className="transition-all duration-300 group-hover:translate-x-2">
                <h3 className="text-white font-semibold text-base md:text-lg group-hover:text-red-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
