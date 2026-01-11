import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative h-[500px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1920&q=80")',
          }}
        />
      </div>
      
      {/* Overlay Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Student Studios in France
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Looking for the perfect student accommodation? With verified landlords and secure payment protection, 
              find your ideal student studio in France with confidence.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
