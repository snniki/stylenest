"use client";
import Link from "next/link";
import { Bodoni_Moda } from "next/font/google";
import { useRouter } from "next/navigation";
import { Search, ShoppingBag, Truck, ShieldCheck, Star, Leaf } from "lucide-react";

const zaraFont = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export default function HomePage() {
  const router = useRouter(); // ✅ FIX

  const handleShopNow = () => {
    const start = window.scrollY;
    const target = window.innerHeight * 1.1;
    const duration = 700; // smoother & faster = no stuck feeling
    let startTime = null;

    const scrollStep = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percent = Math.min(progress / duration, 1);

      // cubic ease-in-out (premium feel)
      const ease =
        percent < 0.5
          ? 4 * percent * percent * percent
          : 1 - Math.pow(-2 * percent + 2, 3) / 2;

      window.scrollTo(0, start + (target - start) * ease);

      if (percent < 1) {
        requestAnimationFrame(scrollStep);
      } else {
        // slight delay makes transition feel intentional
        setTimeout(() => {
          router.push("/products");
        }, 80);
      }
    };

    requestAnimationFrame(scrollStep);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-10 py-4 border-b border-gray-100">
        <Link
          href="/home"
          className={`text-2xl italic tracking-[0.2em] ${zaraFont.className}`}
        >
          StyleNest
        </Link>

        <div className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest">
          <span className="cursor-pointer hover:text-gray-500">New Arrivals</span>
          <span className="cursor-pointer hover:text-gray-500">Men</span>
          <span className="cursor-pointer hover:text-gray-500">Women</span>
          <span className="cursor-pointer hover:text-gray-500">Accessories</span>
          <Link href="/about" className="hover:text-gray-500">
            About Us
          </Link>
        </div>

        <div className="flex items-center space-x-4 cursor-pointer">
          <Search size={20} strokeWidth={1.5} />
          <ShoppingBag size={20} strokeWidth={1.5} />
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative h-[80vh] bg-[#E5E2DD] flex items-center overflow-hidden">
        <img
          src="/hero.png"
          alt="Elegance"
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />

        <div className="relative z-10 max-w-xl ml-24">
          <h1 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
            MEET THE ELEGANCE <br /> THROUGH US
          </h1>

          <button
            onClick={handleShopNow}
            className="bg-white text-black px-10 py-3 text-sm uppercase tracking-widest
                       hover:bg-black hover:text-white transition-all duration-300"
          >
            Shop Now
          </button>
        </div>
      </section>

      {/* COLLECTION SECTION */}
      <section className="py-20 px-6 md:px-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="h-[600px] overflow-hidden">
          <img
            src="/collection.png"
            alt="Summer Collection"
            className="w-full h-full object-contain"
          />
        </div>

        <div className="space-y-6 max-w-lg">
          <span className="uppercase tracking-[0.3em] text-xs font-semibold text-gray-500">
            Summer Collection
          </span>

          <h2 className="text-4xl md:text-5xl font-serif">
            TIMELESS ELEGANCE
          </h2>

          <p className="text-gray-600 leading-relaxed">
            Discover our carefully curated selection of wardrobe essentials.
            Each piece is designed with meticulous attention to detail,
            crafted from premium materials, and built to last beyond seasons.
          </p>

          <button
            onClick={handleShopNow}
            className="border border-black px-8 py-2 text-sm uppercase tracking-widest
                       hover:bg-black hover:text-white transition-colors"
          >
            Explore Collection
          </button>
        </div>
      </section>

      {/* FEATURES STRIP */}
      <section className="bg-[#DEDEDE] py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <Feature icon={Truck} title="Free shipping" desc="Orders over $500" />
          <Feature icon={ShieldCheck} title="Secure Payment" desc="100% protected checkout" />
          <Feature icon={Star} title="Premium Quality" desc="Finest materials used" />
          <Feature icon={Leaf} title="Sustainable" desc="Eco-friendly production" />
        </div>
      </section>
    </div>
  );
}

function Feature({ icon: Icon, title, desc }) {
  return (
    <div className="flex flex-col items-center text-center space-y-3">
      <div className="bg-white p-4 border border-gray-300">
        <Icon size={24} strokeWidth={1} />
      </div>
      <div>
        <h4 className="text-sm font-bold uppercase">{title}</h4>
        <p className="text-xs text-gray-500 mt-1">{desc}</p>
      </div>
    </div>
  );
}
