// app/components/Footer.tsx
import Link from "next/link";
import React from "react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company / Mission */}
          <div>
            <h4 className="text-sm font-semibold text-indigo-400">Company</h4>
            <div className="mt-4">
              <div className="text-xl font-bold text-white">Your Company</div>
              <p className="mt-3 text-sm text-gray-300">
                <strong className="font-medium text-white">Mission:</strong>{" "}
                Making the world a better place through constructing elegant hierarchies.
              </p>
            </div>

            <div className="mt-6 flex items-center space-x-4">
              <a
                href="#"
                aria-label="Facebook"
                className="text-gray-300 hover:text-white"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07c0 4.99 3.66 9.13 8.44 9.93v-7.03H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.2 2.23.2v2.45h-1.25c-1.23 0-1.61.77-1.61 1.56v1.87h2.74l-.44 2.9h-2.3V22c4.78-.8 8.44-4.94 8.44-9.93z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="text-gray-300 hover:text-white"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.5A4.5 4.5 0 1 0 16.5 13 4.5 4.5 0 0 0 12 8.5zm6.5-3.75a1.125 1.125 0 1 0 1.125 1.125A1.125 1.125 0 0 0 18.5 4.75z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="X"
                className="text-gray-300 hover:text-white"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.5 3.5a1 1 0 0 0-1.4-.1L12 9.5 4.9 3.4A1 1 0 0 0 3.5 4.8L9.6 12 3.5 19.1a1 1 0 1 0 1.4 1.4L12 14.5l7.1 6a1 1 0 0 0 1.4-1.4L14.4 12l6.1-6.1a1 1 0 0 0 .0-1.4z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="GitHub"
                className="text-gray-300 hover:text-white"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1 1.6-.8 1.6-.8.9-1.6 2.4-1.1 3-.8.1-.7.4-1.1.7-1.4-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.7 4 18.7 4.3 18.7 4.3c.6 1.7.2 3 .1 3.3.8.8 1.2 1.9 1.2 3.2 0 4.5-2.7 5.5-5.3 5.8.4.3.8 1 .8 2v3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="text-gray-300 hover:text-white"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19.5 4.5 12 4.5 12 4.5s-7.5 0-8.9.6A3 3 0 0 0 .9 7.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .9 4.8 3 3 0 0 0 2.1 2.1c1.4.6 8.9.6 8.9.6s7.5 0 8.9-.6a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.9-4.8zM9.8 15.6V8.4L15.6 12 9.8 15.6z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-sm font-semibold text-white">Solutions</h4>
            <ul className="mt-6 space-y-3">
              <li>
                <Link href="#" className="text-sm text-gray-300 hover:text-white">
                  Marketing
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-gray-300 hover:text-white">
                  Analytics
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-gray-300 hover:text-white">
                  Automation
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-gray-300 hover:text-white">
                  Commerce
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-gray-300 hover:text-white">
                  Insights
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold text-white">Support</h4>
            <ul className="mt-6 space-y-3">
              <li>
                <Link href="#" className="text-sm text-gray-300 hover:text-white">
                  Submit ticket
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-gray-300 hover:text-white">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-gray-300 hover:text-white">
                  Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white">Company</h4>
            <ul className="mt-6 space-y-3">
              <li>
                <Link href="#" className="text-sm text-gray-300 hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-gray-300 hover:text-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-gray-300 hover:text-white">
                  Jobs
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-gray-300 hover:text-white">
                  Press
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal (span across bottom on small screens) */}
          <div className="lg:col-span-4 mt-6 border-t border-gray-800 pt-6 lg:mt-10 lg:border-t-0 lg:pt-10">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-center space-x-6">
                <Link href="#" className="text-sm text-gray-300 hover:text-white">
                  Terms of service
                </Link>
                <Link href="#" className="text-sm text-gray-300 hover:text-white">
                  Privacy policy
                </Link>
                <Link href="#" className="text-sm text-gray-300 hover:text-white">
                  License
                </Link>
              </div>

              <div className="text-sm text-gray-400">
                © {year} Your Company, Inc. All rights reserved.
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
