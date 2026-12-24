"use client";

import React, { useState, useEffect } from 'react';
import { Product, CartItem } from '@/types';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';

// Imported UI Components
import ProductCard from '@/components/ProductCard';
const QuickViewModal = dynamic(() => import('@/components/QuickViewModal'), { ssr: false });
import Button from '@/components/Button';
import IconPlaceholder from '@/components/IconPlaceholder';

export default function HeroSection() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartCount, setCartCount] = useState<number>(0);
  const [toastProduct, setToastProduct] = useState<string | null>(null);

  // Initialize Cart Count
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        const currentCart: CartItem[] = JSON.parse(savedCart);
        setCartCount(currentCart.length);
      }
    } catch (e) {
      console.error("Error reading cart:", e);
    }
  }, []);

  const products: Product[] = [
    { id: "1", name: "Shapes Lagos Premium kit", price: 456000, originalPrice: 480000, description: "The 90 days total weightloss wellness plan, the top of our product line.", image: "/images/XMAS PROMO - PREMIUM.png" },
    { id: "2", name: "Shapes Lagos Platinum Kit", price: 304000, originalPrice: 326000, description: "Contains the new and improved Bum & slim tea. All natural ingredients.", image: "/images/XMAS PROMO - PLANTINUM.png" },
    { id: "3", name: "Shapes Lagos Signature kit", price: 152000, originalPrice: 164000, description: "Contains a comprehensive weight loss regimen including the skinny coffee and protein shake for healthy nutrition.", image: "/images/XMAS PROMO - SIGNATURE.png" },
    { id: "4", name: "Shapes Lagos VVIP Kit with Coffee & Protein Shake", price: 141000, originalPrice: 151000, description: "Our VVIP kit with skinny coffee and protein shake included.", image: "/images/XMAS PROMO - VVIP WITH COFFEE AND PROTEIN SHAKE.png" },
    { id: "11", name: "Shapes Lagos VVIP Kit with Coffee", price: 115000, originalPrice: 123000, description: "Our VVIP kit paired with our natural slimming coffee blend.", image: "/images/XMAS PROMO - VVIP KIT WITH COFFEE.png" },
    { id: "5", name: "Natural Slimming Coffee Blend", price: 25000, originalPrice: 28000, description: "Made with antioxidant rich natural ingredients, our coffee supports your weight management journey by supporting metabolism, appetite control, digestion and regular bowel movements. It also helps accelerate fat burning as part of your daily wellness routine.", image: "/images/Shapeslagos_coffee.png" },
    { id: "6", name: "Protein Shake", price: 25000, originalPrice: 28000, description: "Specially formulated with protein, essential nutrients and carefully selected ingredients to support fat burning, curb appetite, reduce cravings and support muscle maintenance during weight loss. Also helps to avoid loose skin.", image: "/images/Shapeslagos_protein_shake.jpg.jpeg" },
    { id: "7", name: "Oolong Tea Blend", price: 22000, originalPrice: 25000, description: "Your daily cup of goodness, naturally rich in antioxidants to support digestion, ease bloating and complement your body's natural cleansing processes. Enjoy a lighter, more comfortable feeling while supporting your weight loss management routine and tummy goals.", image: "/images/Shapeslagos_tea.jpg.jpeg" },
    { id: "8", name: "VVIP Fat Blaster", price: 42000, originalPrice: 45000, description: "Kick start your body's fat burning process and accelerate the burn from the start of your day! Your morning wellness fuel, formulated to support metabolism and help your body burn fat as you go about your daily activities.", image: "/images/Shapeslagos_Fat_balster food.png" },
    { id: "9", name: "Slim Capsule", price: 27000, originalPrice: 30000, description: "Burn & Slim is your nighttime wellness companion, designed to support your weight loss management journey while you enjoy a good night's rest. Sleep like a baby, stay consistent and wake up with a new body for a new day!", image: "/images/Shapeslagos_Slim_capsule.png" },
    { id: "10", name: "Magic Flat Tummy Blaster Herb", price: 22000, originalPrice: 25000, description: "Our Intense Detoxification formula is packed with powerful natural antioxidants and thoughtfully formulated for individuals who need more intensive digestive support. Especially suitable for those experiencing sluggish or difficult bowel movements, occasional constipation and frequent bloating. Designed to support intense digestive cleansing, improved bowel movement, relief from occasional constipation, reduction of bloating and digestive discomfort, and overall gut and digestive wellness.", image: "/images/Shapeslagos_Flat_Tummy_Herb.jpg.jpeg" },
  ];

  // Add to Cart Logic
  const addToCart = (product: Product) => {
    try {
      const savedCart = localStorage.getItem('cart');
      const currentCart: CartItem[] = savedCart ? JSON.parse(savedCart) : [];
      const existingItemIndex = currentCart.findIndex((item) => item.id === product.id);

      let newCart: CartItem[];
      if (existingItemIndex > -1) {
        newCart = [...currentCart];
        newCart[existingItemIndex].quantity = (newCart[existingItemIndex].quantity || 1) + 1;
      } else {
        newCart = [...currentCart, { ...product, quantity: 1 }];
      }

      localStorage.setItem('cart', JSON.stringify(newCart));
      setCartCount(newCart.length);
      window.dispatchEvent(new Event('cartUpdated'));
      setToastProduct(product.name);
      setTimeout(() => {
        setToastProduct((prev) => (prev === product.name ? null : prev));
      }, 3500);
    } catch (error) {
      console.error("Failed to add to cart", error);
    }
  };

  return (
    <main className="bg-gray-900 text-white font-sans min-h-screen">

      {/* PROMO ROLLING BANNER */}
      <Link
        href="#shop"
        className="block w-full bg-gradient-to-r from-pink-600 via-pink-500 to-pink-600 text-white border-b border-pink-400/30 overflow-hidden py-2.5 sm:py-3 shadow-md sticky top-20 z-40"
        aria-label="End of year appreciation sales from Dec 14th-Jan 4th. Take advantage and shop now!"
      >
        <div className="animate-marquee items-center whitespace-nowrap">
          {[...Array(6)].map((_, i) => (
            <span
              key={i}
              className="mx-6 sm:mx-10 text-xs sm:text-sm font-black tracking-wider uppercase flex items-center gap-3 animate-promo-flash"
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-current" />
              END OF YEAR APPRECIATION SALES FROM DEC 14TH-JAN 4TH. TAKE ADVANTAGE AND SHOP NOW!
            </span>
          ))}
        </div>
      </Link>

      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/images/Shapes_Banner2.jpeg" alt="Hero Background" fill priority fetchPriority="high" className="object-cover" sizes="100vw" quality={60} />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 via-gray-900/70 to-gray-500/90" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 md:px-12 py-20 relative z-10 text-center lg:text-left">
          <div className="max-w-4xl mx-auto lg:mx-0">
            <div className="space-y-6 sm:space-y-8 animate-entrance">
              <div className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 bg-pink-500/20 backdrop-blur-md rounded-full border border-pink-500/30">
                <span className="text-pink-300 font-semibold text-[10px] sm:text-xs md:text-sm tracking-widest uppercase">
                  #1 Shapes Lagos Transformation Formula
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-extrabold leading-tight tracking-tighter text-white">
                Transform Your Body in{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-pink-500">2 Weeks</span>
              </h1>
              <p className="text-base sm:text-lg md:text-2xl text-gray-200 leading-relaxed max-w-2xl mx-auto lg:mx-0 drop-shadow-md">
                Revolutionary nature-backed formula from Shapes Lagos that helps you shed pounds naturally, boost metabolism, and reclaim your confidence.
              </p>
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4">
                <Link href="#shop" className="inline-flex items-center justify-center rounded-xl transition-colors duration-300 font-bold whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 text-lg sm:text-xl px-8 sm:px-10 py-4 sm:py-5 h-auto w-full sm:w-auto bg-gradient-to-r from-pink-400 to-pink-500 hover:from-pink-600 hover:to-pink-700 shadow-2xl text-white active:scale-95">
                  Shop Now
                </Link>
                <Link
                  href="/results"
                  className="inline-flex items-center justify-center rounded-xl transition-all duration-300 font-bold whitespace-nowrap border border-white/40 bg-black/50 text-white backdrop-blur-sm hover:bg-pink-500 hover:border-pink-500 text-lg sm:text-xl px-8 sm:px-10 py-4 sm:py-5 h-auto w-full sm:w-auto active:scale-95 shadow-lg"
                >
                  See Results
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VALUE SECTION */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-gray-950 via-gray-900/50 to-gray-950 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-pink-400 bg-pink-500/10 border border-pink-500/20 px-3.5 py-1.5 rounded-full inline-block mb-3">
              Why Shapes Lagos?
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
              The Core <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-pink-500">Difference</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                title: '100% Natural',
                desc: 'Made with carefully selected natural ingredients to support fat burning, boost metabolism and help your body burn fat faster without stress.',
                icon: (
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2L4 9v11a2 2 0 002 2h12a2 2 0 002-2V9l-8-7z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 12v6" />
                  </svg>
                )
              },
              {
                title: 'Rapid Metabolism',
                desc: 'Accelerates calorie burn naturally to melt stubborn fat stores.',
                icon: (
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                )
              },
              {
                title: 'Sustained Energy',
                desc: 'Packed with essential nutrients your body needs to support daily activities, fuel your body, maintain energy levels and keep you feeling active throughout the day.',
                icon: (
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                )
              },
              {
                title: 'Non-Habit Forming',
                desc: 'Natural, safe with no negative side effect. The only side effect is drastic weight loss.',
                icon: (
                  <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                )
              }
            ].map((item, i) => (
              <div
                key={i}
                className="group relative text-center p-8 bg-gray-900/80 backdrop-blur-sm rounded-3xl border border-gray-800/80 hover:border-pink-500/50 hover:bg-gray-900 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-pink-500/5 hover:-translate-y-1"
              >
                {/* Icon Circle */}
                <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-pink-500/20 to-pink-600/5 border border-pink-500/30 text-pink-400 group-hover:text-pink-300 group-hover:scale-110 group-hover:border-pink-500/60 transition-all duration-300 flex items-center justify-center shadow-lg shadow-pink-500/10">
                  {item.icon}
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 tracking-tight group-hover:text-pink-100 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SHOP PRODUCTS SECTION */}
      <section className="py-16 sm:py-24 bg-gray-950" id="shop">
        <div className="container mx-auto px-4 sm:px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 sm:mb-16 gap-4">
            <div className="text-left">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-2 sm:mb-4">Shop <span className="text-pink-500">Shapes Lagos</span></h2>
              <p className="text-base sm:text-lg text-gray-400">Premium Shapes Lagos supplements tailored for your transformation.</p>
            </div>
            <Link href="/cart" className="text-pink-400 hover:text-pink-300 font-bold flex items-center gap-2 bg-pink-500/10 px-4 py-2 rounded-lg transition-colors w-full sm:w-auto justify-center">
              <span className="text-lg sm:text-xl">🛒</span> View Cart ({cartCount})
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {products.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onQuickView={setSelectedProduct}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </div>

        {/* COMPONENT: QUICK VIEW MODAL */}
        {selectedProduct && (
          <QuickViewModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={addToCart}
          />
        )}
      </section>

      <style jsx>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(2rem); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-entrance {
          animation: slideIn 1s ease-out forwards;
        }
      `}</style>
      {/* SLEEK ADD TO CART TOAST */}
      {toastProduct && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-gray-950/95 backdrop-blur-md border border-pink-500/40 text-white px-4 py-3.5 rounded-2xl shadow-2xl shadow-pink-500/20 flex items-center gap-3 animate-entrance"
        >
          <div className="w-8 h-8 rounded-full bg-pink-500/20 border border-pink-500/40 text-pink-400 flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="text-xs sm:text-sm min-w-0">
            <p className="font-bold text-white truncate">{toastProduct}</p>
            <p className="text-gray-400 text-[11px]">Added to your cart</p>
          </div>
          <Link
            href="/cart"
            className="ml-2 px-3 py-1.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs font-bold whitespace-nowrap transition-colors"
          >
            View Cart
          </Link>
        </div>
      )}
    </main>
  );
}
