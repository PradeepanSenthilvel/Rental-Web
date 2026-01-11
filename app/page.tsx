import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import SearchBar from '@/components/SearchBar'
import FeaturedListings from '@/components/FeaturedListings'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <SearchBar />
      </div>
      <FeaturedListings />
      <Footer />
    </main>
  )
}
