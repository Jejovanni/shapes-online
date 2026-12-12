"use client";

import React, { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Target, MessageSquareText, Sparkles, ArrowRight } from 'lucide-react';

interface ValueCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

/**
 * About Us Page Content (route: /about)
 */
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans pt-24 pb-20 relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">

        {/* Hero Section */}
        <section className="text-center max-w-4xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-pink-500/10 border border-pink-500/30 rounded-full text-pink-400 text-xs sm:text-sm font-bold uppercase tracking-widest mb-6">
            <Sparkles size={14} /> Est. 2015 • Shapes Lagos
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-white mb-6">
            Our Story: The Art of{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-pink-500">
              Weight Loss
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed max-w-3xl mx-auto">
            We aren&apos;t just a lifestyle brand, we&apos;re dedicated to helping you achieve healthy, sustainable weight loss, and empowering you to live your best life.
          </p>
        </section>

        {/* Mission & Vision Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center bg-gray-900/80 backdrop-blur-sm p-6 sm:p-10 rounded-3xl shadow-2xl border border-gray-800 mb-20">
          <div className="lg:order-2 w-full">
            <div className="relative w-full overflow-hidden rounded-2xl shadow-xl bg-gray-950 aspect-video lg:aspect-square border border-gray-800">
              <Image
                src="/images/Shapes_lagos_About.JPG"
                alt="Shapes Lagos product line"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 500px"
                className="object-cover transition-transform duration-500 hover:scale-105"
                priority
                fetchPriority="high"
              />
            </div>
          </div>

          <div className="lg:order-1 space-y-6">
            <div className="inline-block text-xs font-bold uppercase tracking-widest text-pink-400">
              Our Mission &amp; Heritage
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight border-b border-pink-500/20 pb-4">
              Built on Precision and Passion
            </h2>
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
              With roots tracing back to 2015, Shapes Lagos has grown to become the number one weight loss brand on the continent, trusted by thousands for effective, results-driven solutions. Our passion for wellness drives us to keep pushing boundaries, so you can achieve your goals with confidence.
            </p>
            <div className="p-5 rounded-2xl bg-gray-950/80 border border-pink-500/20">
              <p className="text-gray-200 text-base sm:text-lg leading-relaxed">
                Our mission is simple:{" "}
                <span className="font-extrabold text-pink-400">YOU MUST LOSE WEIGHT AND SLAY!</span>{" "}
                This is the unshakable ethos behind Shapes Lagos that has allowed us to maintain our unparalleled consistency and quality of service and product for over a decade.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-pink-400 bg-pink-500/10 border border-pink-500/20 px-3.5 py-1.5 rounded-full inline-block mb-3">
              What We Stand For
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Our Core <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-pink-500">Values</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <ValueCard
              icon={<ShieldCheck className="h-7 w-7" />}
              title="Uncompromising Quality"
              description="At Shapes Lagos, we stand behind the quality of our products, and every item is meticulously checked to ensure it meets our uncompromising standards for product integrity, so you can trust what you put in your body."
            />
            <ValueCard
              icon={<Target className="h-7 w-7" />}
              title="Unfailing Precision"
              description="At Shapes Lagos, we craft every product with unfailing precision, delivering results you can trust."
            />
            <ValueCard
              icon={<MessageSquareText className="h-7 w-7" />}
              title="Instant Accessibility"
              description="At Shapes Lagos, we prioritize instant accessibility, ensuring our team is always ready to address your questions and help troubleshoot any issues, so you get the support you need, fast."
            />
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-gray-900 via-gray-900 to-pink-950/40 p-8 sm:p-14 rounded-3xl shadow-2xl border border-pink-500/20 text-center">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-4">
            Join the Weight Loss Revolution
          </h2>
          <p className="mb-8 text-gray-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            We believe the best transformations start with the right balance. Start exploring our weight loss solutions today and find the precise support you need to reach your goals.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/#shop"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-bold rounded-2xl shadow-xl shadow-pink-500/20 transition-all active:scale-95"
            >
              <span>View All Products</span>
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/results"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-gray-950/80 hover:bg-gray-800 text-white font-bold rounded-2xl border border-gray-700 transition-all active:scale-95"
            >
              See Real Results
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}

const ValueCard = ({ icon, title, description }: ValueCardProps) => (
  <div className="group text-center p-8 bg-gray-900/80 backdrop-blur-sm rounded-3xl border border-gray-800/80 hover:border-pink-500/50 hover:bg-gray-900 transition-all duration-300 shadow-xl hover:-translate-y-1">
    <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-pink-500/20 to-pink-600/5 border border-pink-500/30 text-pink-400 group-hover:text-pink-300 group-hover:scale-110 transition-all duration-300 flex items-center justify-center shadow-lg shadow-pink-500/10">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3 text-white tracking-tight">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
  </div>
);
