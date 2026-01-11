import Link from 'next/link'
import { Heart, MapPin, Bed, Bath, Square } from 'lucide-react'

const mockListings = [
  {
    id: 1,
    title: 'Modern Studio in Le Marais',
    location: 'Le Marais, Paris',
    price: 650,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
    beds: 1,
    baths: 1,
    size: 25,
    verified: true,
  },
  {
    id: 2,
    title: 'Bright Studio Near University',
    location: 'Latin Quarter, Paris',
    price: 580,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    beds: 1,
    baths: 1,
    size: 22,
    verified: true,
  },
  {
    id: 3,
    title: 'Cozy Studio in Montmartre',
    location: 'Montmartre, Paris',
    price: 620,
    image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80',
    beds: 1,
    baths: 1,
    size: 24,
    verified: true,
  },
  {
    id: 4,
    title: 'Furnished Studio in 11th Arrondissement',
    location: '11th Arrondissement, Paris',
    price: 590,
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80',
    beds: 1,
    baths: 1,
    size: 23,
    verified: true,
  },
  {
    id: 5,
    title: 'Stylish Studio Near Metro',
    location: 'Châtelet, Paris',
    price: 670,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
    beds: 1,
    baths: 1,
    size: 26,
    verified: true,
  },
  {
    id: 6,
    title: 'Newly Renovated Studio',
    location: 'Bastille, Paris',
    price: 640,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    beds: 1,
    baths: 1,
    size: 25,
    verified: true,
  },
]

export default function FeaturedListings() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Featured Student Studios
            </h2>
            <p className="text-gray-600">
              Handpicked accommodations perfect for students in France
            </p>
          </div>
          <Link
            href="/listings"
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            View all →
          </Link>
        </div>
      </div>

      {/* Listings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockListings.map((listing) => (
          <Link
            key={listing.id}
            href={`/listings/${listing.id}`}
            className="card group overflow-hidden"
          >
            {/* Image */}
            <div className="relative h-64 overflow-hidden">
              <img
                src={listing.image}
                alt={listing.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <button className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-white rounded-full transition-colors">
                <Heart className="w-5 h-5 text-gray-700" />
              </button>
              {listing.verified && (
                <div className="absolute top-4 left-4 px-3 py-1 bg-primary-600 text-white text-xs font-semibold rounded-full">
                  Verified
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                {listing.title}
              </h3>
              <div className="flex items-center text-gray-600 mb-3">
                <MapPin className="w-4 h-4 mr-1" />
                <span className="text-sm">{listing.location}</span>
              </div>
              
              {/* Features */}
              <div className="flex items-center gap-4 text-gray-600 mb-4 text-sm">
                <div className="flex items-center">
                  <Bed className="w-4 h-4 mr-1" />
                  <span>{listing.beds}</span>
                </div>
                <div className="flex items-center">
                  <Bath className="w-4 h-4 mr-1" />
                  <span>{listing.baths}</span>
                </div>
                <div className="flex items-center">
                  <Square className="w-4 h-4 mr-1" />
                  <span>{listing.size}m²</span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div>
                  <span className="text-2xl font-bold text-gray-900">€{listing.price}</span>
                  <span className="text-gray-600 text-sm">/month</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
