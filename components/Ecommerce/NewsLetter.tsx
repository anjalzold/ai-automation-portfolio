// app/components/Newsletter.tsx
import { Send } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="py-16 bg-indigo-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-indigo-700 rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-center lg:text-left">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-indigo-200">
              Get 10% off your first order and exclusive access to new arrivals
            </p>
          </div>
          
          <form className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/50 w-full sm:w-80"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-white text-indigo-600 font-bold rounded-full hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2"
            >
              Subscribe
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}