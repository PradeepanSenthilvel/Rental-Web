'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { Heart, MapPin, Bed, Bath, Square, Wifi, Car, Pet, Check, ArrowLeft } from 'lucide-react'

export default function ListingDetailPage({ params }: { params: { id: string } }) {
  const [favorited, setFavorited] = useState(false)

  // Mock data - will be replaced with API call
  const listing = {
    id: params.id,
    title: 'Modern Studio in Le Marais',
    location: 'Le Marais, Paris',
    price: 650,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1200&q=80',
    ],
    beds: 1,
    baths: 1,
    size: 25,
    verified: true,
    description: 'Beautiful modern studio apartment in the heart of Le Marais. Perfect for students with all amenities included. Fully furnished with modern appliances and fast WiFi.',
    amenities: ['WiFi', 'Parking', 'Pet Friendly', 'Furnished', 'Heating', 'Washing Machine'],
    landlord: {
      name: 'Jean Dupont',
      verified: true,
      rating: 4.8,
    },
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/listings"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to listings
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Images */}
            <div className="mb-8">
              <div className="grid grid-cols-2 gap-2 h-96 rounded-xl overflow-hidden">
                <div className="col-span-2">
                  <img
                    src={listing.images[0]}
                    alt={listing.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <img
                    src={listing.images[1]}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <img
                    src={listing.images[2]}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Title & Location */}
            <div className="mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{listing.title}</h1>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-5 h-5 mr-2" />
                    <span className="text-lg">{listing.location}</span>
                  </div>
                </div>
                <button
                  onClick={() => setFavorited(!favorited)}
                  className={`p-3 rounded-full border-2 transition-colors ${
                    favorited
                      ? 'border-red-500 bg-red-50 text-red-600'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <Heart className={`w-6 h-6 ${favorited ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-200">
              <div className="flex items-center text-gray-700">
                <Bed className="w-5 h-5 mr-2" />
                <span>{listing.beds} bed{listing.beds > 1 ? 's' : ''}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <Bath className="w-5 h-5 mr-2" />
                <span>{listing.baths} bath{listing.baths > 1 ? 's' : ''}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <Square className="w-5 h-5 mr-2" />
                <span>{listing.size} m²</span>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About this place</h2>
              <p className="text-gray-700 leading-relaxed">{listing.description}</p>
            </div>

            {/* Amenities */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Amenities</h2>
              <div className="grid grid-cols-2 gap-4">
                {listing.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center text-gray-700">
                    <Check className="w-5 h-5 text-green-600 mr-3" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <div className="mb-6">
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  €{listing.price}
                </div>
                <div className="text-gray-600">per month</div>
              </div>

              <Link
                href="/payment"
                className="btn-primary w-full mb-4 text-center block"
              >
                Book Now
              </Link>

              <button className="btn-secondary w-full mb-6">
                Contact Landlord
              </button>

              {/* Landlord Info */}
              <div className="pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900">Landlord</span>
                  {listing.landlord.verified && (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                      Verified
                    </span>
                  )}
                </div>
                <div className="text-gray-700 mb-1">{listing.landlord.name}</div>
                <div className="text-sm text-gray-600">⭐ {listing.landlord.rating} rating</div>
              </div>

              {/* Safety Features */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">Safety & Security</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Check className="w-4 h-4 text-green-600 mr-2" />
                    <span>Verified landlord</span>
                  </div>
                  <div className="flex items-center">
                    <Check className="w-4 h-4 text-green-600 mr-2" />
                    <span>Secure payment</span>
                  </div>
                  <div className="flex items-center">
                    <Check className="w-4 h-4 text-green-600 mr-2" />
                    <span>24/7 support</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
