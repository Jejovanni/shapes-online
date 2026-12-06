"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Truck, Search, ExternalLink, PackageCheck, Mail, ArrowLeft } from 'lucide-react';

export default function TrackOrderPage() {
    const [trackingNumber, setTrackingNumber] = useState('');

    const handleTrack = (e: React.FormEvent) => {
        e.preventDefault();
        const cleaned = trackingNumber.trim();
        if (!cleaned) return;

        // Open DHL's official tracking portal with the pre-filled tracking number
        const dhlUrl = `https://www.dhl.com/ng-en/home/tracking.html?tracking-id=${encodeURIComponent(cleaned)}`;
        window.open(dhlUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="min-h-screen bg-gray-950 text-white font-sans pt-24 pb-20 px-4">
            <div className="max-w-2xl mx-auto">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-pink-400 transition-colors mb-8"
                >
                    <ArrowLeft size={16} /> Back to Home
                </Link>

                {/* Main Card */}
                <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-pink-500/10 border border-pink-500/30 text-pink-400 mb-4">
                            <Truck size={28} />
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-3">
                            Track Your <span className="text-pink-500">Order</span>
                        </h1>
                        <p className="text-gray-400 text-sm sm:text-base max-w-md mx-auto">
                            Enter your DHL Waybill / Tracking Number below to check the live delivery status of your Shapes Lagos package.
                        </p>
                    </div>

                    {/* DHL Tracking Form */}
                    <form onSubmit={handleTrack} className="space-y-4">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                            <input
                                type="text"
                                required
                                value={trackingNumber}
                                onChange={(e) => setTrackingNumber(e.target.value)}
                                placeholder="Enter DHL Tracking Number (e.g. 1234567890)"
                                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-950 border border-gray-800 text-white placeholder:text-gray-500 text-base focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-4 px-6 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-bold rounded-2xl text-base sm:text-lg shadow-xl shadow-pink-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
                        >
                            <span>Track with DHL</span>
                            <ExternalLink size={18} />
                        </button>
                    </form>

                    {/* Helpful Info */}
                    <div className="mt-8 pt-8 border-t border-gray-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-400">
                        <div className="flex items-start gap-3 bg-gray-950/60 p-4 rounded-2xl border border-gray-800/80">
                            <Mail className="text-pink-400 flex-shrink-0 mt-0.5" size={18} />
                            <div>
                                <p className="font-bold text-gray-200 mb-1">Where is my number?</p>
                                <p>Your DHL tracking number is sent to your email or WhatsApp once your order ships.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 bg-gray-950/60 p-4 rounded-2xl border border-gray-800/80">
                            <PackageCheck className="text-pink-400 flex-shrink-0 mt-0.5" size={18} />
                            <div>
                                <p className="font-bold text-gray-200 mb-1">Need help?</p>
                                <p>
                                    Still waiting for your tracking number?{' '}
                                    <Link href="/contact" className="text-pink-400 hover:underline font-semibold">
                                        Contact us
                                    </Link>
                                    .
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
