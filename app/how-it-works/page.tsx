import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { Search, CheckCircle, Home, Shield } from 'lucide-react'
import Link from 'next/link'

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Finding your perfect student accommodation in France has never been easier
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-primary-600" />
            </div>
            <div className="text-2xl font-bold text-primary-600 mb-2">1</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Search</h3>
            <p className="text-gray-600">
              Browse through verified student accommodations across France
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-primary-600" />
            </div>
            <div className="text-2xl font-bold text-primary-600 mb-2">2</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Select</h3>
            <p className="text-gray-600">
              Choose your perfect studio with detailed listings and photos
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-primary-600" />
            </div>
            <div className="text-2xl font-bold text-primary-600 mb-2">3</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Secure</h3>
            <p className="text-gray-600">
              Complete secure payment with full protection and support
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Home className="w-8 h-8 text-primary-600" />
            </div>
            <div className="text-2xl font-bold text-primary-600 mb-2">4</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Move In</h3>
            <p className="text-gray-600">
              Get the keys and move into your new student home
            </p>
          </div>
        </div>

        <div className="bg-primary-50 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Find Your Home?</h2>
          <p className="text-gray-600 mb-6">
            Start searching for your perfect student accommodation today
          </p>
          <Link href="/listings" className="btn-primary inline-flex">
            Browse Listings
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  )
}
