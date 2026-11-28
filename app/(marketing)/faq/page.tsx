import React from 'react';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import { HelpCircle, ArrowRight, MessageCircle } from 'lucide-react';
import { DEFAULT_FAQS, FAQItem } from '@/lib/faqs';
import FAQClientList from './FAQClientList';

export const revalidate = 60; // Refresh every 60s

export default async function FAQPage() {
    let faqs: FAQItem[] = [];

    try {
        const supabase = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        );

        const { data, error } = await supabase
            .from('faqs')
            .select('*')
            .eq('is_published', true)
            .order('display_order', { ascending: true })
            .order('created_at', { ascending: true });

        if (!error && data && data.length > 0) {
            faqs = data as FAQItem[];
        } else {
            // Fallback to default questions if table isn't populated yet
            faqs = DEFAULT_FAQS as FAQItem[];
        }
    } catch {
        faqs = DEFAULT_FAQS as FAQItem[];
    }

    return (
        <div className="min-h-screen bg-gray-950 text-white font-sans pt-24 pb-20">
            {/* Header */}
            <header className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl mb-12 sm:mb-16">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-500/10 border border-pink-500/30 rounded-full text-pink-400 text-xs sm:text-sm font-bold uppercase tracking-wider mb-6">
                    <HelpCircle size={16} /> Got Questions? We&apos;ve Got Answers
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-white mb-6">
                    Frequently Asked <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-pink-500">Questions</span>
                </h1>
                <p className="text-base sm:text-lg text-gray-400 leading-relaxed">
                    Everything you need to know about Shapes Lagos, our products, certifications, and transformation kits.
                </p>
            </header>

            {/* Questions List */}
            <main className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
                <FAQClientList faqs={faqs} />

                {/* Contact Box */}
                <div className="mt-16 bg-gray-900 border border-gray-800 rounded-3xl p-8 text-center shadow-xl">
                    <h3 className="text-xl font-bold text-white mb-2">Still have questions?</h3>
                    <p className="text-gray-400 text-sm mb-6">
                        We&apos;re here to help you choose the perfect kit for your body goals.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/contact"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gray-800 hover:bg-gray-750 text-white text-sm font-semibold transition-all border border-gray-700 w-full sm:w-auto"
                        >
                            <MessageCircle size={16} />
                            <span>Contact Support</span>
                        </Link>
                        <Link
                            href="/#shop"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-sm font-semibold transition-all w-full sm:w-auto"
                        >
                            <span>Explore Kits</span>
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
