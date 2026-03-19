// app/components/FeaturePage.tsx
"use client";

import React from "react";
import Link from "next/link";

const features = [
  {
    title: "Push to deploy",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit aute id magna.",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6 text-indigo-400" aria-hidden>
        <path d="M5.5 17a4.5 4.5 0 0 1-1.44-8.765 4.5 4.5 0 0 1 8.302-3.046 3.5 3.5 0 0 1 4.504 4.272A4 4 0 0 1 15 17H5.5Zm3.75-2.75a.75.75 0 0 0 1.5 0V9.66l1.95 2.1a.75.75 0 1 0 1.1-1.02l-3.25-3.5a.75.75 0 0 0-1.1 0l-3.25 3.5a.75.75 0 1 0 1.1 1.02l1.95-2.1v4.59Z" clipRule="evenodd" fillRule="evenodd" />
      </svg>
    ),
  },
  {
    title: "SSL certificates",
    description:
      "Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo.",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6 text-indigo-400" aria-hidden>
        <path d="M10 1a4.5 4.5 0 0 0-4.5 4.5V9H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-.5V5.5A4.5 4.5 0 0 0 10 1Zm3 8V5.5a3 3 0 1 0-6 0V9h6Z" clipRule="evenodd" fillRule="evenodd" />
      </svg>
    ),
  },
  {
    title: "Simple queues",
    description:
      "Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus.",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6 text-indigo-400" aria-hidden>
        <path d="M4.632 3.533A2 2 0 0 1 6.577 2h6.846a2 2 0 0 1 1.945 1.533l1.976 8.234A3.489 3.489 0 0 0 16 11.5H4c-.476 0-.93.095-1.344.267l1.976-8.234Z" />
        <path d="M4 13a2 2 0 1 0 0 4h12a2 2 0 1 0 0-4H4Zm11.24 2a.75.75 0 0 1 .75-.75H16a.75.75 0 0 1 .75.75v.01a.75.75 0 0 1-.75.75h-.01a.75.75 0 0 1-.75-.75V15Zm-2.25-.75a.75.75 0 0 0-.75.75v.01c0 .414.336.75.75.75H13a.75.75 0 0 0 .75-.75V15a.75.75 0 0 0-.75-.75h-.01Z" clipRule="evenodd" fillRule="evenodd" />
      </svg>
    ),
  },
  {
    title: "Advanced security",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit aute id magna.",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6 text-indigo-400" aria-hidden>
        <path d="M4.632 3.533A2 2 0 0 1 6.577 2h6.846a2 2 0 0 1 1.945 1.533l1.976 8.234A3.489 3.489 0 0 0 16 11.5H4c-.476 0-.93.095-1.344.267l1.976-8.234Z" />
      </svg>
    ),
  },
  {
    title: "Powerful API",
    description:
      "Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo.",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6 text-indigo-400" aria-hidden>
        <path d="M10 1a4.5 4.5 0 0 0-4.5 4.5V9H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-.5V5.5A4.5 4.5 0 0 0 10 1Z" />
      </svg>
    ),
  },
  {
    title: "Database backups",
    description:
      "Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus.",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6 text-indigo-400" aria-hidden>
        <path d="M4 13a2 2 0 1 0 0 4h12a2 2 0 1 0 0-4H4Z" />
      </svg>
    ),
  },
];

export default function FeaturePage() {
  return (
    <section className="bg-gray-900 min-h-screen flex items-center justify-center px-6">
      <div className=" text-center">
      <div className="grid grid-cols-1 items-center  gap-12 lg:items-center">
          {/* Left: copy */}
          <div className="max-w-xl text-center ">
            <p className="text-base font-semibold text-indigo-400">Everything you need</p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              No server? No problem.
            </h2>

            <p className="mt-6 text-lg text-gray-400">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maiores impedit perferendis suscipit eaque, iste dolor cupiditate blanditiis.
            </p>

       
          </div>

          {/* Right: large screenshot */}
          <div className="relative">
            <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-tr from-indigo-900/40 to-pink-900/20 p-6 ring-1 ring-white/5">
              <div className="relative overflow-hidden rounded-xl bg-gray-800 shadow-2xl">
                <img
                  src="https://tailwindcss.com/plus-assets/img/component-images/dark-project-app-screenshot.png"
                  alt="App screenshot showing dashboard and analytics"
                  className="w-full h-[520px] object-cover sm:h-[560px] md:h-[640px]"
                />
                <div className="absolute left-6 bottom-6 rounded-md bg-white/6 px-3 py-2 text-sm font-medium text-white">
                  <span className="font-semibold">App screenshot</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8">
              <div className="rounded-lg bg-gray-800/40 p-6 ring-1 ring-white/5">
                <h3 className="text-lg font-semibold text-white">Key features</h3>

                <ul className="mt-6 grid gap-6 sm:grid-cols-2">
                  {features.map((f) => (
                    <li key={f.title} className="flex gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/3 text-white">
                        {f.icon}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{f.title}</p>
                        <p className="mt-1 text-sm text-gray-400">{f.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex gap-4">
                  <Link
                    href="#"
                    className="inline-flex items-center rounded-md bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-400 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-500"
                  >
                    Get started
                  </Link>

                  <Link href="#" className="inline-flex items-center text-sm font-semibold text-white hover:text-gray-200">
                    Learn more <span aria-hidden className="ml-2">→</span>
                  </Link>
                </div>
              </div>
            </div>

        {/* Feature details below screenshot for wider context */}
        {/* <div className="mt-16 max-w-4xl">
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="rounded-lg bg-gray-800/30 p-6 ring-1 ring-white/5">
              <h4 className="text-lg font-semibold text-white">Push to deploy</h4>
              <p className="mt-2 text-sm text-gray-400">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit aute id magna.
              </p>
            </div>

            <div className="rounded-lg bg-gray-800/30 p-6 ring-1 ring-white/5">
              <h4 className="text-lg font-semibold text-white">SSL certificates</h4>
              <p className="mt-2 text-sm text-gray-400">
                Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo.
              </p>
            </div>

            <div className="rounded-lg bg-gray-800/30 p-6 ring-1 ring-white/5">
              <h4 className="text-lg font-semibold text-white">Simple queues</h4>
              <p className="mt-2 text-sm text-gray-400">
                Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus.
              </p>
            </div>

            <div className="rounded-lg bg-gray-800/30 p-6 ring-1 ring-white/5">
              <h4 className="text-lg font-semibold text-white">Advanced security</h4>
              <p className="mt-2 text-sm text-gray-400">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit aute id magna.
              </p>
            </div>

            <div className="rounded-lg bg-gray-800/30 p-6 ring-1 ring-white/5">
              <h4 className="text-lg font-semibold text-white">Powerful API</h4>
              <p className="mt-2 text-sm text-gray-400">
                Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui lorem cupidatat commodo.
              </p>
            </div>

            <div className="rounded-lg bg-gray-800/30 p-6 ring-1 ring-white/5">
              <h4 className="text-lg font-semibold text-white">Database backups</h4>
              <p className="mt-2 text-sm text-gray-400">
                Ac tincidunt sapien vehicula erat auctor pellentesque rhoncus.
              </p>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}
