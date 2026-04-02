import React from 'react';
import Link from "next/link";
import { Search, ShoppingBag, Star, Leaf, User } from "lucide-react";
import { Bodoni_Moda } from "next/font/google";
const zaraFont = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const StyleNestPage = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* --- Navigation --- */}
     <nav className="flex items-center justify-between px-10 py-4 border-b border-gray-100">
       <Link
  href="/home"
  className={`${zaraFont.className} text-2xl italic tracking-[0.2em] cursor-pointer`}
>
  StyleNest
</Link>



       <div className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest">
          <span className="cursor-pointer hover:text-gray-500">New Arrivals</span>
          <span className="cursor-pointer hover:text-gray-500">Men</span>
          <span className="cursor-pointer hover:text-gray-500">Women</span>
          <span className="cursor-pointer hover:text-gray-500">Accessories</span>
          <span className="cursor-pointer hover:text-gray-500">About Us</span>
        </div>

        <div className="flex items-center space-x-4 cursor-pointer">
          <Search size={20} strokeWidth={1.5} />
          <ShoppingBag size={20} strokeWidth={1.5} />
        </div>
      </nav>

      {/* --- Hero Section (MATCHES HOME) --- */}
      <section className="relative h-[80vh] w-full bg-black overflow-hidden flex items-center justify-center">
        <div 
  className="absolute inset-0 bg-cover bg-center grayscale opacity-60"
  style={{ backgroundImage: "url('/top.png')" }}
/>

        <h1 className="relative text-white text-7xl md:text-8xl font-serif italic tracking-tighter">
          STYLE NEST
        </h1>
      </section>

      {/* --- Our Story Section --- */}
      <section className="max-w-6xl mx-auto px-10 py-24 flex flex-col md:flex-row items-center gap-20">
        <div className="md:w-1/2">
          <h2 className="text-5xl font-light mb-12 tracking-tight">Our Story</h2>
          <div className="space-y-8 text-gray-600 text-[15px] leading-[1.9] max-w-md">

            <p>
              Founded with a passion for exceptional style and quality, we've been
              serving fashion-forward individuals with carefully curated collections
              that blend contemporary trends with timeless elegance.
            </p>
            <p>
              What started as a small boutique has grown into a trusted destination
              for men's and women's clothing and accessories.
            </p>
            <p>
              Every item in our collection is handpicked by our expert team, ensuring
              that quality, comfort, and style are never compromised.
            </p>
          </div>
        </div>

        {/* IMAGE LAYOUT FIXED TO MATCH HOME */}
        <div className="md:w-1/2 h-[600px] flex items-center justify-center">
          <img 
  src="/middle.png"
  alt="StyleNest story"
  className="w-full h-full object-cover"
/>

        </div>
      </section>

      {/* --- Our Values Section --- */}
      <section className="bg-[#fcfcfc] py-24 px-10 text-center border-t border-gray-50">
        <h2 className="text-2xl uppercase tracking-[0.3em] mb-3 font-medium">
          Our Values
        </h2>
        <p className="text-gray-500 text-[11px] mb-16 tracking-wide">
          We believe in creating exceptional innerwear that combines style, comfort,
          and sustainability.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-5xl mx-auto mb-20">

  {/* Premium Quality */}
  <div className="flex flex-col items-center text-center">
    <div className="w-14 h-14 bg-white border border-gray-300 flex items-center justify-center mb-6">
      <Star size={22} strokeWidth={1.2} />
    </div>
    <h3 className="font-semibold text-sm mb-3 uppercase">
      Premium Quality
    </h3>
    <p className="text-gray-500 text-[11px] leading-relaxed px-6">
      Crafted from the finest materials with meticulous attention to every detail and stitch.
    </p>
  </div>

  {/* Sustainable Fashion */}
  <div className="flex flex-col items-center text-center">
    <div className="w-14 h-14 bg-white border border-gray-300 flex items-center justify-center mb-6">
      <Leaf size={22} strokeWidth={1.2} />
    </div>
    <h3 className="font-semibold text-sm mb-3 uppercase">
      Sustainable Fashion
    </h3>
    <p className="text-gray-500 text-[11px] leading-relaxed px-6">
      Committed to ethical production and environmentally responsible manufacturing practices.
    </p>
  </div>

  {/* Customer First */}
  <div className="flex flex-col items-center text-center">
    <div className="w-14 h-14 bg-white border border-gray-300 flex items-center justify-center mb-6">
      <User size={22} strokeWidth={1.2} />
    </div>
    <h3 className="font-semibold text-sm mb-3 uppercase">
      Customer First
    </h3>
    <p className="text-gray-500 text-[11px] leading-relaxed px-6">
      Dedicated to providing exceptional service and ensuring complete customer satisfaction.
    </p>
  </div>

</div>


        <button
  className="
    bg-white
    text-black
    border border-black
    px-12 py-3
    text-[10px]
    uppercase
    tracking-widest
    transition-all
    duration-300
    hover:bg-black
    hover:text-white
  "
>
  Shop Now
</button>

      </section>

      {/* --- Contact Section --- */}
      <section className="bg-black text-white py-20 px-10 text-center">
        <h2 className="text-4xl font-bold uppercase tracking-[0.1em] mb-4">
          Contact Us
        </h2>
        <p className="text-gray-400 text-[11px] tracking-widest mb-10">
          Subscribe to receive updates, access to exclusive deals, and more.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="enter your email" 
            className="w-full sm:flex-grow bg-white text-black px-4 py-2.5 text-xs focus:outline-none"
          />
          <button className="w-full sm:w-auto bg-white text-black px-8 py-2.5 text-[10px] font-bold uppercase border-l border-gray-200">
            Connect
          </button>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-20 px-10 border-t border-gray-100">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 text-[11px] tracking-wider">
          <div>
            <h4 className="font-bold mb-6 uppercase">About</h4>
            <ul className="space-y-3 text-gray-500">
              <li>Our story</li>
              <li>Careers</li>
              <li>Sustainability</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase">Shop</h4>
            <ul className="space-y-3 text-gray-500">
              <li>Men</li>
              <li>Women</li>
              <li>Accessories</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase">Help</h4>
            <ul className="space-y-3 text-gray-500">
              <li>Contact us</li>
              <li>Shipping</li>
              <li>Returns</li>
              <li>FAQ</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default StyleNestPage;
