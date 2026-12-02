"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

interface TestimonialImage {
    name: string;
    url: string;
}

export default function TestimonialsSlider({ images }: { images: TestimonialImage[] }) {
    const hasMultiple = images.length > 1;
    const extendedImages = hasMultiple ? [...images, images[0]] : images;

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(true);
    const [isPaused, setIsPaused] = useState(false);

    const nextSlide = useCallback(() => {
        if (!hasMultiple) return;
        setIsTransitioning(true);
        setCurrentIndex((prev) => (prev >= images.length ? 1 : prev + 1));
    }, [hasMultiple, images.length]);

    const prevSlide = useCallback(() => {
        if (!hasMultiple) return;
        if (currentIndex === 0) {
            setIsTransitioning(false);
            setCurrentIndex(images.length);
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    setIsTransitioning(true);
                    setCurrentIndex(images.length - 1);
                });
            });
        } else {
            setIsTransitioning(true);
            setCurrentIndex((prev) => prev - 1);
        }
    }, [currentIndex, hasMultiple, images.length]);

    const handleTransitionEnd = () => {
        if (hasMultiple && currentIndex === images.length) {
            setIsTransitioning(false);
            setCurrentIndex(0);
        }
    };

    useEffect(() => {
        if (!hasMultiple || isPaused) return;
        const timer = setInterval(nextSlide, 4000);
        return () => clearInterval(timer);
    }, [hasMultiple, isPaused, nextSlide]);

    if (!images || images.length === 0) return null;

    const activeDotIndex = currentIndex % images.length;

    return (
        <div
            className="relative max-w-4xl mx-auto select-none"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            {/* Main Slider Frame */}
            <div className="relative aspect-[4/5] sm:aspect-[16/10] w-full bg-gray-900 rounded-3xl overflow-hidden border border-gray-800 shadow-2xl shadow-pink-500/10">
                <div
                    onTransitionEnd={handleTransitionEnd}
                    className={`flex h-full ${isTransitioning ? 'transition-transform duration-700 ease-out' : ''}`}
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                    {extendedImages.map((item, index) => (
                        <div key={`${item.name}-${index}`} className="relative w-full h-full flex-shrink-0 bg-gray-950">
                            <Image
                                src={item.url}
                                alt={`Shapes Lagos Customer Transformation ${(index % images.length) + 1}`}
                                fill
                                sizes="(max-width: 768px) 100vw, 896px"
                                className="object-contain"
                                priority={index === 0}
                            />
                        </div>
                    ))}
                </div>

                {/* Top Overlay Badge */}
                <div className="absolute top-4 left-4 pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-bold text-pink-300">
                        <CheckCircle2 size={14} className="text-pink-400" />
                        Verified Result
                    </span>
                </div>

                {/* Left / Right Controls */}
                {hasMultiple && (
                    <>
                        <button
                            type="button"
                            onClick={prevSlide}
                            aria-label="Previous testimonial"
                            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-pink-600 text-white backdrop-blur-md border border-white/15 flex items-center justify-center transition-all active:scale-95 cursor-pointer"
                        >
                            <ChevronLeft size={22} />
                        </button>
                        <button
                            type="button"
                            onClick={nextSlide}
                            aria-label="Next testimonial"
                            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-pink-600 text-white backdrop-blur-md border border-white/15 flex items-center justify-center transition-all active:scale-95 cursor-pointer"
                        >
                            <ChevronRight size={22} />
                        </button>
                    </>
                )}
            </div>

            {/* Pagination Dots */}
            {hasMultiple && (
                <div className="flex items-center justify-center gap-2 mt-6 flex-wrap">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            type="button"
                            onClick={() => {
                                setIsTransitioning(true);
                                setCurrentIndex(index);
                            }}
                            aria-label={`Go to slide ${index + 1}`}
                            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                index === activeDotIndex
                                    ? 'w-8 bg-pink-500'
                                    : 'w-2 bg-gray-700 hover:bg-gray-500'
                            }`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
