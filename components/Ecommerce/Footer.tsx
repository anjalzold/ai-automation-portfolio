// app/components/Footer.tsx
import Link from "next/link";
import { Facebook, Twitter, Instagram, Youtube, CreditCard } from "lucide-react";

const footerLinks = {
  shop: ["New Arrivals", "Best Sellers", "Sale", "Collections"],
  support: ["Contact Us", "FAQs", "Shipping", "Returns"],
  company: ["About Us", "Careers", "Press", "Sustainability"],
  legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <span className="text-xl font-bold text-white">LuxeMarket</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-xs">
              Your destination for premium products. Quality, style, and exceptional service.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-4">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="hover:text-white transition-colors text-sm"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © 2024 LuxeMarket. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">We accept:</span>
            <div className="flex gap-2">
              {["Visa", "Mastercard", "Amex", "PayPal"].map((payment) => (
                <div
                  key={payment}
                  className="w-12 h-8 bg-gray-800 rounded flex items-center justify-center text-xs text-gray-400"
                >
                  {payment[0]}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}