"use client";

import { useState, useRef, useEffect } from 'react';
import { centers } from '@/app/data/centersData';
import Link from 'next/link';

export default function CenterSection() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [isPaused, setIsPaused] = useState(false);

    // Duplicate centers for infinite scroll
    const duplicatedCenters = [...centers, ...centers, ...centers];

    useEffect(() => {
        const container = scrollContainerRef.current;
        if (!container) return;

        let animationId: number;
        const scrollSpeed = 0.5; // Adjust speed as needed

        const animate = () => {
            if (!isPaused && container) {
                container.scrollLeft += scrollSpeed;

                // Reset scroll position when we've scrolled through one set of items
                const cardWidth = 420; // Card width + gap
                const totalWidth = centers.length * cardWidth;

                if (container.scrollLeft >= totalWidth) {
                    container.scrollLeft = 0;
                }
            }
            animationId = requestAnimationFrame(animate);
        };

        animationId = requestAnimationFrame(animate);

        return () => {
            if (animationId) {
                cancelAnimationFrame(animationId);
            }
        };
    }, [isPaused, centers.length]);

    return (
        <div
            className="py-16 px-4 overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, rgba(44, 62, 80, 0.05) 0%, rgba(203, 1, 0, 0.05) 100%)'
            }}
        >
            <div className="w-full">
                <div className="text-center mb-12">
                    <h1
                        className="text-5xl font-bold mb-4 bg-clip-text text-transparent"
                        style={{
                            background: 'linear-gradient(135deg, #cb0100, #2c3e50)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}
                    >
                        Centers That Shine With Us
                    </h1>
                    <p className="text-gray-600 text-xl max-w-2xl mx-auto leading-relaxed">
                        Safe havens where children find love, care, and hope for a brighter future
                    </p>
                    <div className="mt-4 flex justify-center">
                        <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-blue-900 rounded-full"></div>
                    </div>
                </div>

                {/* Infinite Scrolling Container */}
                <div
                    className="relative"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <div
                        ref={scrollContainerRef}
                        className="flex overflow-x-hidden gap-6 pb-4"
                        style={{
                            scrollbarWidth: 'none',
                            msOverflowStyle: 'none'
                        }}
                    >
                        {duplicatedCenters.map((center, index) => (
                            <Link href={`/centers/${center.slug}`} key={`${center.id}-${index}`} className="flex-shrink-0">
                                <div
                                    className="flex-shrink-0 w-96 h-80 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 hover:scale-105 cursor-pointer group overflow-hidden"
                                    style={{
                                        border: '1px solid rgba(203, 1, 0, 0.1)',
                                        backdropFilter: 'blur(10px)'
                                    }}
                                >
                                    {/* Image Container - Top */}
                                    <div className="relative overflow-hidden h-48">
                                        <img
                                            src={center.image}
                                            alt={center.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div
                                            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                            style={{
                                                background: 'linear-gradient(135deg, rgba(203, 1, 0, 0.3), rgba(44, 62, 80, 0.3))'
                                            }}
                                        ></div>

                                        {/* Floating Badge */}
                                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-gray-700">
                                            {center.established}
                                        </div>

                                        {/* Overlay Content */}
                                        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                                            <div className="flex items-center justify-between text-white">
                                                <span className="text-sm font-medium">{center.stats}</span>
                                                <div className="flex items-center space-x-1">
                                                    <span className="text-yellow-400">★</span>
                                                    <span className="text-sm">4.9</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content - Bottom */}
                                    <div className="p-6 flex flex-col justify-between h-32">
                                        <div>
                                            <h3
                                                className="text-2xl font-bold mb-2 transition-colors duration-300 group-hover:text-red-600"
                                                style={{
                                                    color: '#2c3e50'
                                                }}
                                            >
                                                {center.name}
                                            </h3>
                                            <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
                                                {center.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Gradient Overlays for Infinite Effect */}
                    <div
                        className="absolute left-0 top-0 bottom-0 w-20 pointer-events-none z-10"
                        style={{
                            background: 'linear-gradient(to right, rgba(248, 250, 252, 1), rgba(248, 250, 252, 0))'
                        }}
                    ></div>
                    <div
                        className="absolute right-0 top-0 bottom-0 w-20 pointer-events-none z-10"
                        style={{
                            background: 'linear-gradient(to left, rgba(248, 250, 252, 1), rgba(248, 250, 252, 0))'
                        }}
                    ></div>
                </div>

                {isPaused && (
                    <div className="text-center mt-4">
                        <p className="text-sm text-gray-500 italic">
                            Hover over cards to pause scrolling
                        </p>
                    </div>
                )}
            </div>

            {/* Custom Styles */}
            <style jsx>{`
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                
                .line-clamp-2 {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
                
                @keyframes shimmer {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
                
                .animate-shimmer {
                    animation: shimmer 2s infinite;
                }
            `}</style>
        </div>
    );
}