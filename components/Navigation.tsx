'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Search, Menu, Globe, Heart } from 'lucide-react'
import { useState } from 'react'

export default function Navigation() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="text-xl font-semibold text-gray-900">StudentRental</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/how-it-works" 
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              How it works
            </Link>
            <Link 
              href="/listings" 
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              Browse
            </Link>
            <Link 
              href="/signin" 
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              Sign in
            </Link>
            <Link 
              href="/signup" 
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Sign up
            </Link>
            <Link 
              href="/landlord" 
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              I'm a landlord
            </Link>
            <button className="text-gray-700 hover:text-gray-900 transition-colors">
              <Globe className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-700 hover:text-gray-900"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 animate-fadeIn">
            <div className="flex flex-col space-y-4">
              <Link href="/how-it-works" className="text-gray-700 hover:text-gray-900 font-medium">
                How it works
              </Link>
              <Link href="/listings" className="text-gray-700 hover:text-gray-900 font-medium">
                Browse
              </Link>
              <Link href="/signin" className="text-gray-700 hover:text-gray-900 font-medium">
                Sign in
              </Link>
              <Link href="/signup" className="text-gray-700 hover:text-gray-900 font-medium">
                Sign up
              </Link>
              <Link href="/landlord" className="text-gray-700 hover:text-gray-900 font-medium">
                I'm a landlord
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
