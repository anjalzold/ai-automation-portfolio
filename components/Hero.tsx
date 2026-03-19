// app/components/Hero.tsx
"use client";

import Link from "next/link";
import React from "react";

export default function Hero() {
  return (
    <section className="bg-gray-900">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left: copy */}
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-indigo-400">Your Company</p>

            <div className="mt-6">
              <p className="text-sm font-medium text-indigo-300">Whats new</p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Just shipped v1.0
              </h1>
              <p className="mt-4 text-2xl font-semibold text-white/90">
                Deploy to the cloud with confidence
              </p>
              <p className="mt-6 text-lg text-gray-300">
                Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui
                lorem cupidatat commodo. Elit sunt amet fugiat veniam occaecat.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="#"
                className="inline-flex items-center justify-center rounded-md bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-500"
              >
                Get started
              </Link>

              <Link
                href="#"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-gray-200"
              >
                Learn more <span aria-hidden>→</span>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-3">
                <span className="inline-block rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white">
                  App
                </span>
                <span className="text-gray-400">screenshot</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-gray-400">Version</span>
                <span className="inline-block rounded-md bg-white/3 px-2 py-0.5 text-xs font-medium text-white">
                  v1.0
                </span>
              </div>
            </div>
          </div>

          {/* Right: screenshot */}
          <div className="relative flex items-center justify-center">
            <div className="w-full max-w-3xl rounded-xl bg-gradient-to-tr from-indigo-900/40 to-pink-900/20 p-6 ring-1 ring-white/5">
              <div className="overflow-hidden rounded-lg bg-gray-800/60 shadow-xl">
                <img
                  src="https://tailwindcss.com/plus-assets/img/component-images/dark-project-app-screenshot.png"
                  alt="App screenshot showing dashboard and analytics"
                  className="w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
