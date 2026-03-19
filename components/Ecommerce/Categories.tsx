// app/components/Categories.tsx
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const categories = [
  {
    name: "Electronics",
    image: "https://images.unsplash.com/photo-1498049860654-af1a5c5668ba?w=600&auto=format&fit=crop",
    itemCount: 1240,
    color: "bg-blue-500",
  },
  {
    name: "Fashion",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&auto=format&fit=crop",
    itemCount: 850,
    color: "bg-rose-500",
  },
  {
    name: "Home & Living",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&auto=format&fit=crop",
    itemCount: 620,
    color: "bg-amber-500",
  },
  {
    name: "Sports",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&auto=format&fit=crop",
    itemCount: 430,
    color: "bg-green-500",
  },
];

export default function Categories() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Shop by Category
            </h2>
            <p className="text-gray-600">
              Browse our curated collections
            </p>
          </div>
          <Link
            href="#"
            className="hidden sm:flex items-center gap-1 text-indigo-600 font-semibold hover:gap-2 transition-all"
          >
            View All <ArrowUpRight size={20} />
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              href="#"
              className="group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Image Container */}
              <div className="aspect-[4/5] relative overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {/* Category Badge */}
                <div className={`absolute top-4 left-4 ${category.color} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                  {category.itemCount} Items
                </div>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-bold text-white mb-1">
                  {category.name}
                </h3>
                <div className="flex items-center gap-1 text-white/80 text-sm group-hover:text-white transition-colors">
                  <span>Explore</span>
                  <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-8 text-center sm:hidden">
          <Link
            href="#"
            className="inline-flex items-center gap-1 text-indigo-600 font-semibold"
          >
            View All Categories <ArrowUpRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}