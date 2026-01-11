'use client'

import { useState } from 'react'
import { Search, MapPin, Calendar, DollarSign } from 'lucide-react'
import Link from 'next/link'
import PremiumCalendar from './PremiumCalendar'

export default function SearchBar() {
  const [city, setCity] = useState('Paris, France')
  const [showCalendar, setShowCalendar] = useState(false)
  const [selectedDates, setSelectedDates] = useState({ start: null as Date | null, end: null as Date | null })

  return (
    <div className="card p-6 shadow-xl">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* City Input */}
        <div className="relative">
          <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="input-field pl-12"
            placeholder="City"
          />
        </div>

        {/* Dates Input */}
        <div className="relative">
          <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <button
            onClick={() => setShowCalendar(!showCalendar)}
            className="input-field pl-12 text-left cursor-pointer"
          >
            {selectedDates.start && selectedDates.end
              ? `${selectedDates.start.toLocaleDateString()} - ${selectedDates.end.toLocaleDateString()}`
              : 'Select dates'}
          </button>
          {showCalendar && (
            <div className="absolute top-full left-0 mt-2 z-50">
              <PremiumCalendar
                onDateSelect={(start, end) => {
                  setSelectedDates({ start, end })
                  setShowCalendar(false)
                }}
                onClose={() => setShowCalendar(false)}
              />
            </div>
          )}
        </div>

        {/* Price Range */}
        <div className="relative">
          <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <select className="input-field pl-12 appearance-none cursor-pointer">
            <option>Price range</option>
            <option>€300 - €500</option>
            <option>€500 - €700</option>
            <option>€700 - €1000</option>
            <option>€1000+</option>
          </select>
        </div>

        {/* Search Button */}
        <Link href="/listings" className="btn-primary flex items-center justify-center space-x-2">
          <Search className="w-5 h-5" />
          <span>Search</span>
        </Link>
      </div>

      {/* Additional Filters */}
      <div className="mt-4 flex flex-wrap gap-3">
        <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors border border-gray-200">
          Move-in - Move-out
        </button>
        <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors border border-gray-200">
          Studios
        </button>
        <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors border border-gray-200">
          Neighborhoods
        </button>
        <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors border border-gray-200 relative">
          All filters
          <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            1
          </span>
        </button>
        <button className="ml-auto px-4 py-2 text-sm font-medium bg-accent hover:bg-accent-hover text-white rounded-lg transition-colors flex items-center space-x-2">
          <span>🔔</span>
          <span>Get alerts</span>
        </button>
      </div>
    </div>
  )
}
