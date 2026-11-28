"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, HelpCircle, ArrowRight, Sparkles } from 'lucide-react';
import { FAQItem } from '@/lib/faqs';

export default function FAQClientList({ faqs }: { faqs: FAQItem[] }) {
    const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);

    const toggle = (id: string) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <div className="space-y-4">
            {faqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                    <div
                        key={faq.id}
                        className={`rounded-2xl transition-all duration-300 border ${
                            isOpen
                                ? 'bg-gray-900 border-pink-500/50 shadow-xl shadow-pink-500/5'
                                : 'bg-gray-900/60 border-gray-800 hover:border-gray-700'
                        }`}
                    >
                        <button
                            type="button"
                            onClick={() => toggle(faq.id)}
                            className="w-full p-6 text-left flex justify-between items-center gap-4 cursor-pointer"
                        >
                            <span className="text-base sm:text-lg font-bold text-white leading-snug">
                                {faq.question}
                            </span>
                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                                    isOpen ? 'bg-pink-500 text-white rotate-180' : 'bg-gray-800 text-gray-400'
                                }`}
                            >
                                <ChevronDown size={18} />
                            </div>
                        </button>

                        {isOpen && (
                            <div className="px-6 pb-6 pt-0 text-gray-300 text-sm sm:text-base leading-relaxed border-t border-gray-800/60 mt-2 pt-4">
                                <p className="whitespace-pre-line">{faq.answer}</p>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}
