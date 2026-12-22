"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Product } from '@/types';
import Button from '@/components/Button'; // Importing the shared button

interface ProductCardProps {
    product: Product;
    onQuickView: (product: Product) => void;
    onAddToCart: (product: Product) => void;
}

const formatNaira = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        minimumFractionDigits: 0,
    }).format(amount).replace('NGN', '₦');
};

export default function ProductCard({ product, onQuickView, onAddToCart }: ProductCardProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const isLong = product.description.length > 100;
    const displayDescription =
        isLong && !isExpanded
            ? `${product.description.slice(0, 100).trim()}...`
            : product.description;

    return (
        <div className="group bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-pink-500/50 transition-all duration-300 flex flex-col h-full w-full">

            <div className="relative aspect-square overflow-hidden bg-gray-800 group">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {product.originalPrice && product.originalPrice > product.price && (
                    <span className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-full bg-pink-600 text-white text-[10px] font-black uppercase tracking-wider shadow-lg">
                        ₦{(product.originalPrice - product.price).toLocaleString()} OFF
                    </span>
                )}
                <button
                    onClick={() => onQuickView(product)}
                    className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold backdrop-blur-sm z-10"
                >
                    Quick View
                </button>
            </div>

            <div className="p-4 sm:p-6 flex flex-col flex-grow">
                <h3 className="text-lg sm:text-xl font-bold mb-2">{product.name}</h3>
                <div className="flex items-baseline gap-2.5 mb-3 flex-wrap">
                    <p className="text-pink-400 text-xl sm:text-2xl font-black">{formatNaira(product.price)}</p>
                    {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-gray-500 text-sm sm:text-base font-semibold line-through">
                            {formatNaira(product.originalPrice)}
                        </span>
                    )}
                </div>
                <p className="text-gray-400 text-xs sm:text-sm mb-6 flex-grow leading-relaxed">
                    {displayDescription}
                    {isLong && (
                        <button
                            type="button"
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="text-pink-400 hover:text-pink-300 font-semibold ml-1.5 cursor-pointer underline-offset-2 hover:underline"
                        >
                            {isExpanded ? 'Show less' : 'Read more'}
                        </button>
                    )}
                </p>

                {/* Using the shared Button here */}
                <Button
                    onClick={() => onAddToCart(product)}
                    variant="emerald"
                    size="md"
                    className="w-full"
                >
                    Add to Cart
                </Button>
            </div>
        </div>
    );
}