"use client";

import { Bodoni_Moda } from "next/font/google";

const zaraFont = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 animate-fadeIn">

      {/* HERO / TITLE SECTION */}
      <section className="h-screen flex flex-col items-center justify-center relative overflow-hidden">
        
        {/* Subtle background tone */}
        <div className="absolute inset-0 bg-[#E5E2DD] opacity-40" />

        <div className="relative z-10 text-center">
          <h1
            className={`text-4xl md:text-6xl font-serif mb-4 tracking-tight ${zaraFont.className}`}
          >
            Shop Collection
          </h1>

          <p className="text-sm uppercase tracking-[0.3em] text-gray-600">
            Curated pieces for modern elegance
          </p>
        </div>
      </section>

      {/* PLACEHOLDER FOR PRODUCTS (NEXT STEP) */}
      <section className="px-10 py-24">
        <div className="max-w-6xl mx-auto text-center text-gray-400 text-sm">
          Products grid coming next…
        </div>
      </section>

    </div>
  );
}
