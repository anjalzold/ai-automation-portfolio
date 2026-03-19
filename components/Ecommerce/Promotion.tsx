// app/components/PromoBanner.tsx
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

export default function PromoBanner() {
  return (
    <section className="py-16 bg-indigo-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-1 rounded-full text-sm font-medium mb-4">
              <Clock size={16} />
              Limited Time Offer
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Summer Sale Up to{" "}
              <span className="text-amber-400">50% Off</span>
            </h2>
            <p className="text-indigo-200 text-lg max-w-xl">
              Don&qout;t miss out on our biggest sale of the season. Premium products at unbeatable prices.
            </p>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="text-center lg:text-right text-white">
              <p className="text-sm text-indigo-300 mb-1">Offer ends in</p>
              <div className="flex gap-2 text-2xl font-bold font-mono">
                <span className="bg-white/10 px-3 py-1 rounded">02</span>
                <span>:</span>
                <span className="bg-white/10 px-3 py-1 rounded">14</span>
                <span>:</span>
                <span className="bg-white/10 px-3 py-1 rounded">35</span>
              </div>
            </div>
            <Link
              href="#"
              className="inline-flex items-center gap-2 px-8 py-4 bg-amber-400 text-gray-900 font-bold rounded-full hover:bg-amber-300 transition-colors shadow-lg hover:shadow-xl"
            >
              Shop Sale
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}