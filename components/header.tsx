"use client"

import { Button } from "@/components/ui/button"
import { Search, Heart, ShoppingCart, User, Menu } from "lucide-react"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useCart } from "@/context/cart-context"
import { signIn, signOut, useSession } from "next-auth/react"

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { getCartCount } = useCart()
  const { data: session } = useSession()

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm">
      {/* Top banner */}
      <div className="bg-gradient-to-r from-red-900 to-red-700 text-center py-2 text-sm px-4 animate-pulse">
        Shop Smart with Our Bulk Buying Options
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 group">
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 transition-transform duration-300 group-hover:scale-110">
              <Image src="/kamio-logo.jpeg" alt="KAMIO Custom Lifestyle" fill className="object-contain rounded-full" />
            </div>
            <div className="flex flex-col">
              <span className="text-red-600 font-bold text-lg sm:text-xl tracking-wider">KAMIO</span>
              <span className="text-gray-600 text-xs sm:text-sm italic">Custom Lifestyle</span>
            </div>
            <span className="ml-2 text-[10px] sm:text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700 border">Demo Mode</span>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-gray-900 hover:text-red-600 transition-all duration-300 hover:scale-110"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="h-6 w-6" />
          </Button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <Link href="/" className="text-gray-900 hover:text-red-600 transition-all duration-300 text-sm xl:text-base relative group">
              HOME
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/jersey" className="text-gray-900 hover:text-red-600 transition-all duration-300 text-sm xl:text-base relative group">
              JERSEY
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/catalogue" className="text-gray-900 hover:text-red-600 transition-all duration-300 text-sm xl:text-base relative group">
              CATALOGUE
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/category" className="text-gray-900 hover:text-red-600 transition-all duration-300 text-sm xl:text-base relative group">
              CATEGORY
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/bulk-orders" className="text-gray-900 hover:text-red-600 transition-all duration-300 text-sm xl:text-base relative group">
              BULK ORDERS
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/about" className="text-gray-900 hover:text-red-600 transition-all duration-300 text-sm xl:text-base relative group">
              ABOUT
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/contact" className="text-gray-900 hover:text-red-600 transition-all duration-300 text-sm xl:text-base relative group">
              CONTACT
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </nav>

          {/* Right side icons */}
          <div className="hidden md:flex items-center space-x-2 lg:space-x-4">
            <Link href="/cart">
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-900 hover:text-red-600 relative transition-all duration-300 hover:scale-110"
              >
                <ShoppingCart className="h-4 w-4 lg:h-5 lg:w-5" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 min-w-4 px-1 flex items-center justify-center">
                  {getCartCount()}
                </span>
              </Button>
            </Link>
            {session?.user ? (
              <div className="flex items-center gap-2">
                <Link href="/profile" className="text-gray-900 text-sm underline">Hi, {session.user.name ?? session.user.email}</Link>
                <Button variant="outline" onClick={() => signOut({ callbackUrl: "/" })}>Logout</Button>
              </div>
            ) : (
              <div className="hidden lg:flex items-center space-x-2 text-gray-900 hover:text-red-600 transition-colors duration-300">
                <Link href="/login" className="text-xs lg:text-sm">LOGIN</Link>
                <span className="text-gray-400">/</span>
                <Link href="/register" className="text-xs lg:text-sm">REGISTER</Link>
              </div>
            )}
            <div className="text-gray-900 font-semibold text-sm lg:text-base bg-red-500/10 px-3 py-1 rounded-full">
              ₹0.00
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-200 animate-in slide-in-from-top duration-300">
            <nav className="flex flex-col space-y-4 pt-4">
              <Link href="/" className="text-gray-900 hover:text-red-600 transition-colors duration-300">
                HOME
              </Link>
              <Link href="/jersey" className="text-gray-900 hover:text-red-600 transition-colors duration-300">
                JERSEY
              </Link>
              <Link href="/catalogue" className="text-gray-900 hover:text-red-600 transition-colors duration-300">
                CATALOGUE
              </Link>
              <Link href="/category" className="text-gray-900 hover:text-red-600 transition-colors duration-300">
                CATEGORY
              </Link>
              <Link href="/bulk-orders" className="text-gray-900 hover:text-red-600 transition-colors duration-300">
                BULK ORDERS
              </Link>
              <Link href="/about" className="text-gray-900 hover:text-red-600 transition-colors duration-300">
                ABOUT
              </Link>
              <Link href="/contact" className="text-gray-900 hover:text-red-600 transition-colors duration-300">
                CONTACT
              </Link>
              {session?.user ? (
                <div className="flex items-center gap-4">
                  <Link href="/profile" className="text-gray-900 underline">Profile</Link>
                  <button className="text-left text-gray-900 hover:text-red-600" onClick={() => signOut({ callbackUrl: "/" })}>Logout</button>
                </div>
              ) : (
                <div className="flex gap-4">
                  <Link href="/login" className="text-gray-900 hover:text-red-600">Login</Link>
                  <Link href="/register" className="text-gray-900 hover:text-red-600">Register</Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
