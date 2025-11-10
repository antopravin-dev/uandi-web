"use client";

import { useState, useEffect } from 'react';
import Image from "next/image";
import Link from "next/link";
import { contactInformation } from "@/app/data/contactData";
import cover1 from "../../assets/images/cover1.jpg";
import cover2 from "../../assets/images/cover2.jpg";
import cover3 from "../../assets/images/cover3.jpg";
import cover4 from "../../assets/images/cover4.jpg";

export default function HeroSection() {
    const images = [
        // cover1,
        // cover2,
        cover4,
        cover3,
    ]
    const applicationLink = contactInformation.applicationFormLink ?? '#';

    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        if (isHovered) return;

        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) =>
                prevIndex === images.length - 1 ? 0 : prevIndex + 1
            );
        }, 5000);

        return () => clearInterval(interval);
    }, [images.length, isHovered]);

    const goToPrevious = () => {
        setCurrentImageIndex(
            currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1
        );
    };

    const goToNext = () => {
        setCurrentImageIndex(
            currentImageIndex === images.length - 1 ? 0 : currentImageIndex + 1
        );
    };

    const goToSlide = (index: number) => {
        setCurrentImageIndex(index);
    };

    return (
        <div
            className="relative w-full h-[80vh] min-h-[500px] overflow-hidden shadow-2xl group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Image Container */}
            <div className="relative w-full h-full">
                {images.map((image, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-all duration-1000 ease-in-out transform ${index === currentImageIndex
                            ? 'opacity-100 scale-100'
                            : 'opacity-0 scale-105'
                            }`}
                    >
                        <Image
                            src={image}
                            alt={`Slide ${index + 1}`}
                            fill
                            className="object-cover"
                            priority={index === 0}
                        />
                    </div>
                ))}
            </div>

            {/* U&I + Trust Navy Gradient Overlay */}
            <div
                className="absolute inset-0"
                style={{
                    background: `linear-gradient(135deg, 
                        rgba(203, 1, 0, 0.7) 0%, 
                        rgba(203, 1, 0, 0.5) 25%, 
                        rgba(44, 62, 80, 0.6) 75%, 
                        rgba(44, 62, 80, 0.8) 100%
                    )`
                }}
            />

            {/* Hero Content */}
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white px-6 md:px-8 max-w-4xl">
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                        <span className="block">Empowering Lives,</span>
                        <span
                            className="block bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent"
                            style={{
                                background: 'linear-gradient(45deg, #ffffff, #f8f9fa)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent'
                            }}
                        >
                            Building Futures
                        </span>
                    </h1>
                    <p className="text-lg md:text-xl lg:text-2xl mb-8 opacity-90 font-light leading-relaxed">
                        At <span className="font-semibold text-white">U&I</span>, we believe every person deserves a chance to thrive.
                        Join us in creating lasting change through education, empowerment, and community support.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            href={applicationLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg border-2 border-white/30"
                            style={{
                                background: 'linear-gradient(135deg, #cb0100, #a50100)',
                                boxShadow: '0 4px 15px rgba(203, 1, 0, 0.4)'
                            }}
                            onMouseEnter={(e) => {
                                const target = e.currentTarget;
                                target.style.background = 'linear-gradient(135deg, #a50100, #8b0000)';
                                target.style.boxShadow = '0 6px 20px rgba(203, 1, 0, 0.6)';
                            }}
                            onMouseLeave={(e) => {
                                const target = e.currentTarget;
                                target.style.background = 'linear-gradient(135deg, #cb0100, #a50100)';
                                target.style.boxShadow = '0 4px 15px rgba(203, 1, 0, 0.4)';
                            }}
                        >
                            Get Involved
                        </Link>
                        <Link
                            href={"/about"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 border-2 border-white/30"
                            style={{
                                background: 'linear-gradient(135deg, rgba(44, 62, 80, 0.8), rgba(44, 62, 80, 0.9))',
                                backdropFilter: 'blur(10px)'
                            }}
                            onMouseEnter={(e) => {
                                const target = e.currentTarget;
                                target.style.background = 'linear-gradient(135deg, rgba(44, 62, 80, 0.9), rgba(44, 62, 80, 1))';
                                target.style.boxShadow = '0 4px 15px rgba(44, 62, 80, 0.5)';
                            }}
                            onMouseLeave={(e) => {
                                const target = e.currentTarget;
                                target.style.background = 'linear-gradient(135deg, rgba(44, 62, 80, 0.8), rgba(44, 62, 80, 0.9))';
                                target.style.boxShadow = 'none';
                            }}
                        >
                            Learn More
                        </Link>
                    </div>
                </div>
            </div>

            {/* Navigation Buttons */}
            <button
                onClick={goToPrevious}
                className="absolute top-1/2 left-6 transform -translate-y-1/2 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 opacity-0 group-hover:opacity-100"
                style={{
                    background: 'linear-gradient(135deg, rgba(203, 1, 0, 0.8), rgba(44, 62, 80, 0.8))',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
                aria-label="Previous image"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </button>

            <button
                onClick={goToNext}
                className="absolute top-1/2 right-6 transform -translate-y-1/2 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 opacity-0 group-hover:opacity-100"
                style={{
                    background: 'linear-gradient(135deg, rgba(203, 1, 0, 0.8), rgba(44, 62, 80, 0.8))',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
                aria-label="Next image"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </button>

            {/* Slide Indicators */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
                {images.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`relative transition-all duration-300 rounded-full border border-white/30 ${index === currentImageIndex
                            ? 'w-8 h-3'
                            : 'w-3 h-3 hover:scale-110'
                            }`}
                        style={{
                            background: index === currentImageIndex
                                ? 'linear-gradient(135deg, #cb0100, #2c3e50)'
                                : 'rgba(255, 255, 255, 0.4)'
                        }}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>

            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
                <div
                    className="h-full transition-all duration-300 ease-linear"
                    style={{
                        width: `${((currentImageIndex + 1) / images.length) * 100}%`,
                        background: 'linear-gradient(90deg, #cb0100, #2c3e50)'
                    }}
                />
            </div>
        </div>
    );
}