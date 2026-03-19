// app/components/Hero.tsx
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative bg-gray-900 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&auto=format&fit=crop"
          alt="Hero background"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-1 bg-indigo-600 text-white text-sm font-semibold rounded-full mb-6">
            New Collection 2024
          </span>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Elevate Your Style with{" "}
            <span className="text-indigo-400">Premium</span> Selections
          </h1>
          
          <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-lg">
            Discover curated products that blend quality craftsmanship with modern design. 
            Free shipping on your first order.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Link
              href="#"
              className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white font-semibold rounded-full hover:bg-indigo-700 transition-all duration-200 hover:gap-3"
            >
              Shop Now
              <ArrowRight size={20} />
            </Link>
            <Link
              href="#"
              className="inline-flex items-center px-8 py-4 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-200 backdrop-blur-sm"
            >
              View Collection
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex items-center gap-8 text-gray-400 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              <span>50k+ Happy Customers</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              <span>Premium Quality</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}