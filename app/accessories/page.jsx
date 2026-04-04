import React from 'react';

// --- Sample Data ---
// In a real application, this would come from an API or external file.
const caps = [
  { id: 1, name: 'Twill-Effect Cap', price: '$29.99', image: 'https://images.unsplash.com/photo-1576871330029-023a13149512?q=80&w=200&auto=format&fit=crop' },
  { id: 2, name: 'Suede-Effect Cap', price: '$29.99', image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=200&auto=format&fit=crop' },
  { id: 3, name: 'Pique-Effect Cap', price: '$29.99', image: 'https://images.unsplash.com/photo-1517420861118-a6b16e456673?q=80&w=200&auto=format&fit=crop' },
  { id: 4, name: 'Technical-Fabric Cap', price: '$29.99', image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=200&auto=format&fit=crop' },
];

const bags = [
  { id: 1, name: 'Convertible Travel Bag', price: '$99.99', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=200&auto=format&fit=crop' },
  { id: 2, name: 'Two-Tone Crossbody', price: '$79.99', image: 'https://images.unsplash.com/photo-1622560480654-d96214fdc887?q=80&w=200&auto=format&fit=crop' },
  { id: 3, name: 'Padded Fabric Crossbody', price: '$69.99', image: 'https://images.unsplash.com/photo-1582298516139-44585f9e29a9?q=80&w=200&auto=format&fit=crop' },
  { id: 4, name: 'Tech Crossbody Bag', price: '$59.99', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=200&auto=format&fit=crop' },
];

const watches = [
  { id: 1, name: 'Classic Auto Stainless Steel', price: '$249.99', image: 'https://images.unsplash.com/photo-1619229666274-1b7774ae72e6?q=80&w=200&auto=format&fit=crop' },
  { id: 2, name: 'Skeleton Automatic Dark', price: '$299.99', image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=200&auto=format&fit=crop' },
  { id: 3, name: 'Sports Chrono Leather', price: '$199.99', image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=200&auto=format&fit=crop' },
  { id: 4, name: 'Automatic Dark Steel', price: '$349.99', image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=200&auto=format&fit=crop' },
];

const testimonials = [
  { id: 1, name: 'Cassandra', text: '“The quality is exceptional. From the leather to the details, everything feels luxurious.”' },
  { id: 2, name: 'Liam', text: '“Such a sleek design and very functional too. Highly recommend!”' },
  { id: 3, name: 'Olivia', text: '“Excellent customer service and incredibly fast delivery. I will be ordering again!”' },
];

// --- Helper Functions/Components ---

// Reusable Product Card Component
const ProductCard = ({ name, price, image }) => (
  <div className="flex flex-col items-start gap-3 bg-white border border-gray-100 p-4">
    <div className="aspect-[4/5] w-full overflow-hidden">
      <img src={image} alt={name} className="w-full h-full object-cover" />
    </div>
    <div className="flex flex-col gap-1 w-full text-left">
      <p className="text-sm font-medium text-gray-900 leading-tight truncate">{name}</p>
      <p className="text-sm font-semibold text-gray-900">{price}</p>
    </div>
  </div>
);

// Reusable Commitment Feature Component
const FeatureCard = ({ Icon, title, description }) => (
  <div className="flex flex-col items-center gap-4 text-center max-w-sm">
    <Icon className="w-12 h-12 text-gray-500" />
    <h3 className="text-xl font-medium text-gray-950">{title}</h3>
    <p className="text-base text-gray-700 leading-relaxed px-4">{description}</p>
  </div>
);

// Reusable Testimonial Card Component
const TestimonialCard = ({ name, text }) => (
  <div className="bg-white border border-gray-100 p-8 flex flex-col gap-6 w-[340px] text-center">
    <div className="flex items-center justify-center gap-1">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-5 h-5 text-gray-800" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
    <blockquote className="text-base text-gray-800 leading-relaxed italic">{text}</blockquote>
    <p className="text-lg font-medium text-gray-900 mt-auto">{name}</p>
  </div>
);

// --- Page Component ---

const AccessoriesPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-950 font-sans">
      {/* 1. Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <nav className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="w-10">
            <svg viewBox="0 0 100 100" className="w-full h-auto text-gray-900" fill="currentColor">
              <path d="M50,15 L75,40 L65,50 L85,70 L15,70 L35,50 L25,40 L50,15 Z" />
            </svg>
          </div>
          {/* Main Navigation */}
          <div className="flex items-center gap-10 text-sm font-medium text-gray-700 uppercase tracking-wide">
            {['NEW ARRIVALS', 'BAGS', 'WATCHES', 'ACCESSORIES', 'ABOUT US'].map(link => (
              <a key={link} href="#" className="hover:text-gray-950 transition-colors">{link}</a>
            ))}
          </div>
          {/* Icons */}
          <div className="flex items-center gap-6 text-gray-700">
            <svg className="w-6 h-6 hover:text-gray-950 cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <svg className="w-6 h-6 hover:text-gray-950 cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            <svg className="w-6 h-6 hover:text-gray-950 cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
          </div>
        </nav>
      </header>

      {/* 2. Hero Section */}
      <section className="relative h-[650px] overflow-hidden">
        {/* Placeholder image. Replace with actual hero background from image */}
        <img
          src="https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=2000&auto=format&fit=crop"
          alt="Men's accessories hero background"
          className="w-full h-full object-cover filter brightness-[0.85]"
        />
        <div className="absolute inset-0 flex flex-col justify-end items-start p-16 bg-gradient-to-t from-gray-950/20 to-transparent">
          <h1 className="text-[72px] font-medium leading-[1.1] text-gray-950 max-w-2xl font-serif">
            Men’s Accessories
          </h1>
          <a href="#" className="mt-10 px-10 py-4 bg-white text-gray-950 text-base font-semibold uppercase tracking-wider hover:bg-gray-100 transition-colors shadow-sm">
            Shop Now
          </a>
        </div>
      </section>

      {/* 3. Product Categories */}
      <div className="max-w-[1400px] mx-auto px-6 py-20 flex flex-col gap-24">

        {/* Caps */}
        <section>
          <h2 className="text-4xl font-semibold text-gray-950 mb-12">Caps</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {caps.map(product => <ProductCard key={product.id} {...product} />)}
          </div>
        </section>

        {/* Bag's (typo preserved) */}
        <section>
          <h2 className="text-4xl font-semibold text-gray-950 mb-12">Bag’s</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {bags.map(product => <ProductCard key={product.id} {...product} />)}
          </div>
        </section>

        {/* Watch's (typo preserved) */}
        <section>
          <h2 className="text-4xl font-semibold text-gray-950 mb-12">Watch’s</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {watches.map(product => <ProductCard key={product.id} {...product} />)}
          </div>
        </section>

      </div>

      {/* 4. Value Propositions - "Our Commitment" */}
      <section className="bg-gray-100 py-24 px-6 mt-16">
        <div className="max-w-[1400px] mx-auto flex flex-col items-center gap-16">
          <div className="text-center flex flex-col gap-3">
            <h2 className="text-4xl font-semibold text-gray-950">Our Commitment</h2>
            <p className="text-lg text-gray-700 max-w-2xl">We believe in creating unique accessories that combine style, comfort, and functionality.</p>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-16 md:gap-x-12">
            <FeatureCard
              Icon={(props) => <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>}
              title="Premium Quality"
              description="Crafted from the finest materials with meticulous attention to every detail and stitch."
            />
            <FeatureCard
              Icon={(props) => <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>}
              title="Sustainable Fashion"
              description="Committed to ethical production and implementing responsible manufacturing practices."
            />
            <FeatureCard
              Icon={(props) => <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>}
              title="Customer First"
              description="Dedicated to providing exceptional service and ensuring seamless customer experiences."
            />
          </div>
        </div>
      </section>

      {/* 5. Testimonials - "WHAT OUR CUSTOMERS SAY" */}
      <section className="bg-gray-50 py-24 px-6">
        <div className="max-w-[1400px] mx-auto flex flex-col items-center gap-16">
          <h2 className="text-3xl font-semibold text-gray-950 uppercase tracking-wider text-center">WHAT OUR CUSTOMERS SAY</h2>
          <div className="flex flex-wrap justify-center gap-10">
            {testimonials.map(testimonial => <TestimonialCard key={testimonial.id} {...testimonial} />)}
          </div>
        </div>
      </section>

      {/* 6. Contact/Newsletter Block */}
      <section className="bg-gray-950 text-white py-16 px-6 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-8">
          <h2 className="text-4xl font-semibold tracking-wide uppercase">CONTACT US</h2>
          <p className="text-lg text-gray-200">Subscribe to receive updates, access to exclusive deals, and more.</p>
          <div className="flex items-center gap-4 w-full max-w-xl">
            <input type="email" placeholder="Email Address" className="flex-grow px-6 py-3.5 text-base bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:ring-1 focus:ring-white outline-none" />
            <button className="px-10 py-3.5 bg-white text-gray-950 text-base font-semibold uppercase tracking-wider hover:bg-gray-200 transition-colors">Subscribe</button>
          </div>
        </div>
      </section>

      {/* 7. Footer */}
      <footer className="bg-white py-20 px-6 border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-y-12 text-sm text-gray-700 leading-relaxed">
          {/* About Column */}
          <div className="flex flex-col gap-6">
            <h4 className="font-semibold text-gray-950 uppercase tracking-wider mb-2">About</h4>
            <a href="#" className="hover:text-gray-950 transition-colors">Contact</a>
            <a href="#" className="hover:text-gray-950 transition-colors">Careers</a>
            <a href="#" className="hover:text-gray-950 transition-colors">Sustainability</a>
          </div>
          {/* Shop Column */}
          <div className="flex flex-col gap-6">
            <h4 className="font-semibold text-gray-950 uppercase tracking-wider mb-2">Shop</h4>
            <a href="#" className="hover:text-gray-950 transition-colors">Men</a>
            <a href="#" className="hover:text-gray-950 transition-colors">Women</a>
            <a href="#" className="hover:text-gray-950 transition-colors">Accessories</a>
          </div>
          {/* Help Column */}
          <div className="flex flex-col gap-6">
            <h4 className="font-semibold text-gray-950 uppercase tracking-wider mb-2">Help</h4>
            <a href="#" className="hover:text-gray-950 transition-colors">Contact us</a>
            <a href="#" className="hover:text-gray-950 transition-colors">Shipping</a>
            <a href="#" className="hover:text-gray-950 transition-colors">Returns</a>
            <a href="#" className="hover:text-gray-950 transition-colors">FAQ</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AccessoriesPage;