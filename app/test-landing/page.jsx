"use client";
import React from "react";

export default function LandingTestPage() {
  const testimonials = [
    {
      text: "The quality is exceptional. Every piece I've purchased has become a staple in my wardrobe.",
      author: "Franklin Clinton",
    },
    {
      text: "Minimalist design at its finest. The attention to detail is remarkable.",
      author: "Trevor Philips",
    },
    {
      text: "Finally, a brand that understands timeless style. Worth every penny.",
      author: "Michael De Santa",
    },
  ];

  return (
    <div className="bg-white font-sans text-gray-900">
      {/* SHOP NOW SECTION */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-center text-3xl tracking-widest mb-12 font-light">
          SHOP NOW
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Women Category */}
          <div className="relative group cursor-pointer overflow-hidden aspect-[4/5]">
            <img
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800"
              alt="Women's Fashion"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 flex flex-col items-center justify-center">
              <h3 className="text-white text-4xl font-bold tracking-widest">
                WOMEN
              </h3>
              <div className="w-16 h-1 bg-white mt-2" />
            </div>
          </div>

          {/* Men Category */}
          <div className="relative group cursor-pointer overflow-hidden aspect-[4/5]">
            <img
              src="https://images.unsplash.com/photo-1505022610485-0249ba5b3675?auto=format&fit=crop&q=80&w=800"
              alt="Men's Fashion"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 flex flex-col items-center justify-center">
              <h3 className="text-white text-4xl font-bold tracking-widest">
                MEN
              </h3>
              <div className="w-16 h-1 bg-white mt-2" />
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="bg-[#f8f8f8] py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl tracking-widest mb-16 font-light uppercase">
            What our customers say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 flex flex-col items-center text-center shadow-sm"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-sm">
                      ★
                    </span>
                  ))}
                </div>

                <p className="text-sm leading-relaxed text-gray-700 italic mb-8 flex-grow">
                  "{item.text}"
                </p>

                <div className="w-full border-t border-gray-300 pt-6">
                  <p className="text-xs uppercase tracking-widest font-semibold text-gray-600">
                    {item.author}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
