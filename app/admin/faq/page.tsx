import React from 'react';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import LogoutButton from '@/components/admin/LogoutButton';
import { ArrowLeft, HelpCircle, Package } from 'lucide-react';
import { DEFAULT_FAQS, FAQItem } from '@/lib/faqs';
import FAQManagerClient from './FAQManagerClient';

export default async function AdminFAQPage() {
    const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    let faqs: FAQItem[] = [];

    const { data, error } = await supabase
        .from('faqs')
        .select('*')
        .order('display_order', { ascending: true })
        .order('created_at', { ascending: true });

    if (!error && data) {
        faqs = data as FAQItem[];
    } else {
        faqs = DEFAULT_FAQS as FAQItem[];
    }

    return (
        <div className="p-4 md:p-8 bg-gray-50 min-h-screen">
            {/* Top Navigation */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <Link
                            href="/admin/orders"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-pink-600 transition-colors"
                        >
                            <ArrowLeft size={14} /> Back to Orders
                        </Link>
                    </div>
                    <h1 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2">
                        FAQ Content Manager
                    </h1>
                    <p className="text-gray-500 text-xs md:text-sm">
                        Add, edit, or hide questions on your customer FAQ page
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <Link
                        href="/admin/orders"
                        className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-xs font-bold rounded-xl hover:bg-gray-50 flex items-center gap-1.5 shadow-sm"
                    >
                        <Package size={14} /> Orders
                    </Link>
                    <LogoutButton />
                </div>
            </div>

            {/* CMS Client Interface */}
            <FAQManagerClient initialFaqs={faqs} />
        </div>
    );
}
