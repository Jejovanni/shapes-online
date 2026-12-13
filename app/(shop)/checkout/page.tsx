"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CartItem } from '@/types';
import { DELIVERY_ZONES } from '@/lib/delivery';
import { CheckCircle, Receipt, X, Camera, Loader2, ShieldCheck, Truck, ArrowLeft, Lock } from 'lucide-react';

export default function CheckoutPage() {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [selectedZoneId, setSelectedZoneId] = useState<string>(DELIVERY_ZONES[0].id);
    const [isHydrated, setIsHydrated] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [screenshot, setScreenshot] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const router = useRouter();

    // --- HELPER: Currency Formatter ---
    const formatNaira = (amount: number) => {
        return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN',
            minimumFractionDigits: 0,
        }).format(amount).replace('NGN', '₦');
    };

    // 1. Safe Hydration for LocalStorage
    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            try {
                setCartItems(JSON.parse(savedCart));
            } catch (e) {
                console.error("Failed to parse cart", e);
            }
        }
        const savedZone = localStorage.getItem('selectedDeliveryZone');
        if (savedZone && DELIVERY_ZONES.some(z => z.id === savedZone)) {
            setSelectedZoneId(savedZone);
        }
        setIsHydrated(true);
    }, []);

    const handleZoneChange = (zoneId: string) => {
        setSelectedZoneId(zoneId);
        localStorage.setItem('selectedDeliveryZone', zoneId);
    };

    const currentZone = DELIVERY_ZONES.find(z => z.id === selectedZoneId) || DELIVERY_ZONES[0];

    // 2. Robust Calculation Logic (Prevents NaN)
    const subtotal = cartItems.reduce((acc, item) => {
        const price = Number(item.price) || 0;
        const quantity = Number(item.quantity) || 1;
        return acc + (price * quantity);
    }, 0);

    // Only charge delivery if there are items
    const deliveryFee = cartItems.length > 0 ? currentZone.fee : 0;
    const total = subtotal + deliveryFee;

    // 3. File Handling
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (previewUrl) URL.revokeObjectURL(previewUrl);
            setScreenshot(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const removeImage = () => {
        setScreenshot(null);
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
            setPreviewUrl(null);
        }
    };

    // 4. Submit Logic
    const handleCheckout = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!screenshot) {
            alert("Please upload a screenshot of your transfer to complete your order.");
            return;
        }

        setIsProcessing(true);

        // Create a readable summary string for the DB
        const itemsSummary = cartItems
            .map(item => `${item.quantity || 1}x ${item.name}`)
            .join(', ');

        const formData = new FormData(e.currentTarget);
        formData.append('items_summary', itemsSummary);
        formData.append('delivery_zone', currentZone.label);
        formData.append('delivery_fee', deliveryFee.toString());
        formData.append('total', total.toString());
        formData.append('screenshot', screenshot);

        try {
            const response = await fetch('/api/checkout', {
                method: 'POST',
                body: formData,
            });

            if (response.ok) {
                localStorage.removeItem('cart');
                window.dispatchEvent(new Event('cartUpdated'));
                router.push('/checkout/success');
            } else {
                const errorData = await response.json();
                alert(`Order failed: ${errorData.error || 'Server error'}`);
            }
        } catch (err) {
            console.error("Checkout Error:", err);
            alert("Network error. Please check your connection.");
        } finally {
            setIsProcessing(false);
        }
    };

    if (!isHydrated) return null;

    return (
        <div className="min-h-screen bg-gray-950 text-white font-sans pt-24 pb-20 px-4 relative overflow-hidden">
            {/* Subtle Ambient Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Top Header */}
                <div className="mb-8 sm:mb-10">
                    <Link
                        href="/cart"
                        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-pink-400 transition-colors mb-4"
                    >
                        <ArrowLeft size={16} /> Back to Cart
                    </Link>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                        Secure <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-pink-500">Checkout</span>
                    </h1>
                </div>

                <form onSubmit={handleCheckout} className="grid lg:grid-cols-2 gap-8 lg:gap-12">

                    {/* LEFT COLUMN: Inputs */}
                    <div className="space-y-8">

                        {/* Shipping Details */}
                        <section className="bg-gray-900/90 backdrop-blur-sm p-6 sm:p-8 rounded-3xl shadow-2xl border border-gray-800">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2.5 text-white">
                                <div className="p-2 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400">
                                    <ShieldCheck size={20} />
                                </div>
                                Shipping Details
                            </h2>

                            {/* Delivery Location Picker */}
                            <div className="mb-6">
                                <label className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-1.5">
                                    <Truck size={14} className="text-pink-400" />
                                    Select Delivery Location
                                </label>
                                <div className="relative">
                                    <select
                                        value={selectedZoneId}
                                        onChange={(e) => handleZoneChange(e.target.value)}
                                        aria-label="Select Delivery Location"
                                        className="w-full p-4 rounded-xl border border-gray-800 bg-gray-950 text-white font-semibold text-base focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all cursor-pointer appearance-none pr-10"
                                    >
                                        {DELIVERY_ZONES.map((zone) => (
                                            <option key={zone.id} value={zone.id} className="bg-gray-900 text-white">
                                                {zone.label} — {formatNaira(zone.fee)}
                                            </option>
                                        ))}
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">
                                        ▼
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-4">
                                <input
                                    required
                                    name="firstName"
                                    placeholder="Full Name"
                                    className="w-full p-4 rounded-xl border border-gray-800 bg-gray-950 text-white placeholder:text-gray-500 text-base focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all"
                                />
                                <input
                                    required
                                    name="email"
                                    type="email"
                                    placeholder="Email Address"
                                    className="w-full p-4 rounded-xl border border-gray-800 bg-gray-950 text-white placeholder:text-gray-500 text-base focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all"
                                />
                                <input
                                    required
                                    name="phone"
                                    type="tel"
                                    placeholder="WhatsApp Number"
                                    className="w-full p-4 rounded-xl border border-gray-800 bg-gray-950 text-white placeholder:text-gray-500 text-base focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all"
                                />
                                <textarea
                                    required
                                    name="address"
                                    placeholder="Full Delivery Address (Street, City, State)"
                                    rows={3}
                                    className="w-full p-4 rounded-xl border border-gray-800 bg-gray-950 text-white placeholder:text-gray-500 text-base focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all"
                                />
                            </div>
                        </section>

                        {/* Bank Transfer Details */}
                        <section className="bg-gray-900/90 backdrop-blur-sm p-6 sm:p-8 rounded-3xl shadow-2xl border border-gray-800">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-white">Bank Transfer</h2>
                                <div className="px-3 py-1 bg-pink-500/10 border border-pink-500/30 text-pink-400 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                                    <Lock size={10} /> Secure
                                </div>
                            </div>

                            <div className="p-6 bg-gray-950 rounded-2xl border border-gray-800 text-white mb-8">
                                <h4 className="text-pink-400 font-bold mb-4 flex items-center gap-2 text-xs uppercase tracking-widest">
                                    <Receipt className="w-4 h-4" /> Official Business Account
                                </h4>
                                <div className="space-y-4">
                                    <div className="flex justify-between border-b border-gray-800 pb-2.5">
                                        <span className="text-gray-400 text-sm">Bank</span>
                                        <span className="font-bold text-white">Opay</span>
                                    </div>
                                    <div className="flex justify-between border-b border-gray-800 pb-2.5">
                                        <span className="text-gray-400 text-sm">Account Name</span>
                                        <span className="font-bold uppercase text-white text-right">ShapesLagos International</span>
                                    </div>
                                    <div className="flex justify-between items-center pt-1">
                                        <span className="text-gray-400 text-sm">Account Number</span>
                                        <span className="text-pink-400 text-2xl font-mono font-bold tracking-tighter">6101715635</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="block text-sm font-bold text-gray-300">Upload Transfer Proof</label>
                                {!previewUrl ? (
                                    <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-700 bg-gray-950/60 rounded-2xl cursor-pointer hover:bg-gray-950 hover:border-pink-500/60 group transition-all">
                                        <Camera className="w-10 h-10 text-gray-500 group-hover:text-pink-400 mb-2 transition-colors" />
                                        <p className="text-sm text-gray-300 font-medium">Click to upload transfer receipt</p>
                                        <p className="text-[11px] text-gray-500 mt-1">PNG, JPG or JPEG</p>
                                        <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                                    </label>
                                ) : (
                                    <div className="relative rounded-2xl overflow-hidden border-2 border-pink-500 shadow-lg">
                                        <div className="relative h-64 w-full bg-gray-950">
                                            <Image src={previewUrl} alt="Receipt preview" fill className="object-contain" />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={removeImage}
                                            aria-label="Remove receipt image"
                                            className="absolute top-3 right-3 p-2 bg-black/80 text-white rounded-full hover:bg-red-500 transition-colors shadow-xl"
                                        >
                                            <X className="w-5 h-5" />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </section>
                    </div>

                    {/* RIGHT COLUMN: Summary */}
                    <div className="lg:sticky lg:top-28 h-fit">
                        <div className="bg-gray-900/90 backdrop-blur-sm p-6 sm:p-8 rounded-3xl shadow-2xl border border-gray-800">
                            <h3 className="text-xl font-bold text-white mb-6 border-b border-gray-800 pb-4">Final Summary</h3>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-gray-400 font-medium">
                                    <span>Subtotal</span>
                                    <span className="text-white font-semibold">{formatNaira(subtotal)}</span>
                                </div>
                                <div className="flex justify-between text-gray-400 font-medium gap-4">
                                    <span>Delivery Fee ({currentZone.label})</span>
                                    <span className="text-white font-semibold whitespace-nowrap">{formatNaira(deliveryFee)}</span>
                                </div>
                                <div className="pt-4 border-t border-gray-800 flex justify-between items-end">
                                    <span className="font-bold text-gray-200">Total to Pay</span>
                                    <div className="text-right">
                                        <div className="text-3xl sm:text-4xl font-black text-pink-400 leading-none">
                                            {formatNaira(total)}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isProcessing || !screenshot}
                                className={`w-full py-5 text-white font-black rounded-2xl text-lg sm:text-xl transition-all flex items-center justify-center gap-3 shadow-xl ${isProcessing || !screenshot
                                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed shadow-none border border-gray-700'
                                    : 'bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 active:scale-[0.99] shadow-pink-500/20 cursor-pointer'
                                    }`}
                            >
                                {isProcessing ? (
                                    <Loader2 className="w-6 h-6 animate-spin" />
                                ) : (
                                    <>
                                        <CheckCircle className="w-6 h-6" />
                                        <span>Submit Order</span>
                                    </>
                                )}
                            </button>

                            <p className="mt-6 text-[10px] text-center text-gray-500 uppercase tracking-widest font-bold">
                                Orders are verified within 1-2 hours
                            </p>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
