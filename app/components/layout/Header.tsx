"use client";

import { useState } from 'react';
import Image from "next/image";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { contactInformation } from '@/app/data/contactData';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();
    const applicationLink = contactInformation.applicationFormLink ?? '#';
    const handleJoinClick = () => {
        if (!contactInformation.applicationFormLink) return;
        window.open(contactInformation.applicationFormLink, '_blank', 'noopener,noreferrer');
    };

    const navItems = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Programs', href: '/programs' },
        { name: 'Centers', href: '/centers' },
        { name: 'News', href: '/news' },
        { name: 'Contact', href: '/contact' }
    ];

    const isActive = (href: string) => {
        if (href === '/') return pathname === '/';
        return pathname?.startsWith(href);
    };

    return (
        <>
            <style jsx>{`
                @keyframes sparkle {
                    0%, 100% { opacity: 0; transform: scale(0) rotate(0deg); }
                    50% { opacity: 1; transform: scale(1) rotate(180deg); }
                }
                
                @keyframes shimmer {
                    0% { background-position: -200% 0; }
                    100% { background-position: 200% 0; }
                }
                
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-3px); }
                }
                
                @keyframes pulse-glow {
                    0%, 100% { box-shadow: 0 0 20px rgba(203, 1, 0, 0.3); }
                    50% { box-shadow: 0 0 30px rgba(203, 1, 0, 0.6), 0 0 40px rgba(203, 1, 0, 0.4); }
                }
                
                @keyframes gradient-shift {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                
                @keyframes color-wave {
                    0% { background-position: 0% 0%; }
                    25% { background-position: 100% 0%; }
                    50% { background-position: 100% 100%; }
                    75% { background-position: 0% 100%; }
                    100% { background-position: 0% 0%; }
                }
                
                @keyframes navy-red-pulse {
                    0% { filter: brightness(1); }
                    50% { filter: brightness(1.1); }
                    100% { filter: brightness(1); }
                }
                
                @keyframes button-pulse {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.02); }
                    100% { transform: scale(1); }
                }
                
                @keyframes button-glow {
                    0% { box-shadow: 0 4px 20px rgba(203, 1, 0, 0.3); }
                    50% { box-shadow: 0 8px 30px rgba(203, 1, 0, 0.6), 0 0 40px rgba(203, 1, 0, 0.4); }
                    100% { box-shadow: 0 4px 20px rgba(203, 1, 0, 0.3); }
                }
                
                .glitter-text {
                    position: relative;
                    overflow: hidden;
                }
                
                .glitter-text::before {
                    content: '';
                    position: absolute;
                    top: -50%;
                    left: -50%;
                    width: 200%;
                    height: 200%;
                    background: linear-gradient(
                        45deg,
                        transparent 30%,
                        rgba(255, 255, 255, 0.8) 50%,
                        transparent 70%
                    );
                    background-size: 200% 200%;
                    animation: shimmer 3s infinite;
                    pointer-events: none;
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }
                
                .glitter-text:hover::before {
                    opacity: 1;
                }
                
                .sparkle {
                    position: absolute;
                    width: 6px;
                    height: 6px;
                    background: linear-gradient(45deg, #ffeb3b, #ffd700, #ff6b35);
                    border-radius: 50%;
                    animation: sparkle 2s infinite;
                    box-shadow: 0 0 10px rgba(255, 215, 0, 0.8);
                }
                
                .sparkle:nth-child(1) { top: 10%; left: 20%; animation-delay: 0s; }
                .sparkle:nth-child(2) { top: 20%; left: 80%; animation-delay: 0.5s; }
                .sparkle:nth-child(3) { top: 80%; left: 10%; animation-delay: 1s; }
                .sparkle:nth-child(4) { top: 70%; left: 90%; animation-delay: 1.5s; }
                .sparkle:nth-child(5) { top: 50%; left: 50%; animation-delay: 0.8s; }
                
                .nav-item {
                    position: relative;
                    overflow: hidden;
                    background: linear-gradient(135deg, transparent, transparent);
                    background-size: 200% 200%;
                    transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                    color: #2c3e50;
                }
                
                .nav-item::after {
                    content: '';
                    position: absolute;
                    bottom: -2px;
                    left: 0;
                    width: 0;
                    height: 2px;
                    background: linear-gradient(90deg, #cb0100, #a50100, #cb0100);
                    transition: width 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                }
                
                .nav-item:hover {
                    background: linear-gradient(135deg, 
                        rgba(203, 1, 0, 0.1) 0%,
                        rgba(44, 62, 80, 0.1) 50%,
                        rgba(203, 1, 0, 0.1) 100%
                    );
                    background-size: 300% 300%;
                    animation: gradient-shift 2s ease infinite;
                    color: #cb0100;
                    text-shadow: 0 0 10px rgba(203, 1, 0, 0.3);
                }
                
                .nav-item:hover::after {
                    width: 100%;
                }
                
                .floating-logo {
                    animation: float 3s ease-in-out infinite;
                    transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                }
                
                .floating-logo:hover {
                    filter: drop-shadow(0 0 20px rgba(203, 1, 0, 0.5));
                    animation: navy-red-pulse 2s ease-in-out infinite;
                }
                
                .logo-title {
                    font-family: var(--font-dancing);
                    font-weight: 700;
                    background: linear-gradient(45deg, #cb0100, #2c3e50);
                    background-size: 200% 200%;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    letter-spacing: 0.5px;
                }
                
                .join-button {
                    position: relative;
                    overflow: hidden;
                    font-family: 'Poppins', sans-serif;
                    font-weight: 600;
                    background: linear-gradient(135deg, #cb0100, #2c3e50);
                    background-size: 200% 200%;
                    transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                    border: 2px solid transparent;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    font-size: 13px;
                }
                
                .join-button::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(
                        90deg,
                        transparent,
                        rgba(255, 255, 255, 0.4),
                        transparent
                    );
                    transition: left 0.5s;
                }
                
                .join-button::after {
                    content: '✨';
                    position: absolute;
                    top: 50%;
                    right: 15px;
                    transform: translateY(-50%);
                    opacity: 0;
                    transition: all 0.3s ease;
                    font-size: 16px;
                }
                
                .join-button:hover {
                    background: linear-gradient(135deg, 
                        #cb0100 0%,
                        #2c3e50 50%,
                        #cb0100 100%
                    );
                    background-size: 300% 300%;
                    animation: gradient-shift 2s ease infinite;
                    transform: translateY(-2px);
                    border-color: rgba(255, 255, 255, 0.3);
                    padding-right: 45px;
                }
                
                .join-button:hover::before {
                    left: 100%;
                }
                
                .join-button:hover::after {
                    opacity: 1;
                }
                
                .join-button:active {
                    transform: translateY(0px);
                    animation: button-pulse 0.2s ease;
                }
                
                .mobile-menu-button {
                    transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                    background: linear-gradient(135deg, transparent, transparent);
                    background-size: 200% 200%;
                    color: #2c3e50;
                }
                
                .mobile-menu-button:hover {
                    background: linear-gradient(135deg, 
                        rgba(203, 1, 0, 0.1) 0%,
                        rgba(44, 62, 80, 0.1) 50%,
                        rgba(203, 1, 0, 0.1) 100%
                    );
                    background-size: 300% 300%;
                    animation: gradient-shift 2s ease infinite;
                    color: #cb0100;
                    box-shadow: 0 0 15px rgba(203, 1, 0, 0.3);
                }
                
                .mobile-nav-item {
                    background: linear-gradient(135deg, transparent, transparent);
                    background-size: 200% 200%;
                    transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
                    color: #2c3e50;
                }
                
                .mobile-nav-item:hover {
                    background: linear-gradient(135deg, 
                        rgba(203, 1, 0, 0.15) 0%,
                        rgba(44, 62, 80, 0.15) 25%,
                        rgba(255, 26, 26, 0.15) 50%,
                        rgba(44, 62, 80, 0.15) 75%,
                        rgba(203, 1, 0, 0.15) 100%
                    );
                    background-size: 300% 300%;
                    animation: gradient-shift 2s ease infinite;
                    color: #cb0100;
                    text-shadow: 0 0 8px rgba(203, 1, 0, 0.3);
                    box-shadow: 0 0 15px rgba(203, 1, 0, 0.2);
                }
                
                .glass-effect {
                    backdrop-filter: blur(20px);
                    background: linear-gradient(
                        135deg,
                        rgba(255, 255, 255, 0.1),
                        rgba(255, 255, 255, 0.05)
                    );
                    border: 1px solid rgba(255, 255, 255, 0.18);
                }
            `}</style>

            <header className="relative border-b border-gray-200/30 shadow-2xl sticky top-0 z-50" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #fff8f8 50%, #fef9f9 100%)' }}>
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <div className="flex items-center space-x-3">
                            <Link href="/" className="flex items-center space-x-3">
                                <div className="relative floating-logo">
                                    <Image
                                        className="object-contain"
                                        src="/logo.png"
                                        alt="U&I Logo"
                                        width={55}
                                        height={55}
                                    />
                                </div>
                                <div className="hidden md:block">
                                    <h1 className="text-3xl font-bold tracking-wide cursor-pointer group relative">
                                        <span className="logo-title inline-block">
                                            Coimbatore
                                        </span>
                                    </h1>
                                </div>
                            </Link>
                        </div>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center space-x-8">
                            {navItems.map((item, index) => (
                                <Link
                                    key={index}
                                    href={item.href}
                                    className={`relative font-medium transition-all duration-300 group py-2 ${isActive(item.href)
                                        ? 'text-[#cb0100]'
                                        : 'text-gray-700 hover:text-[#cb0100]'
                                        }`}
                                >
                                    {item.name}
                                    <span
                                        className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#cb0100] to-[#2c3e50] transition-all duration-300 ${isActive(item.href) ? 'w-full' : 'w-0 group-hover:w-full'
                                            }`}
                                    ></span>
                                </Link>
                            ))}
                        </nav>

                        {/* Enhanced CTA Button */}
                        <div className="hidden md:flex items-center space-x-4">
                            <button
                                type="button"
                                onClick={handleJoinClick}
                                className="join-button text-white px-6 py-2.5 rounded-full"
                            >
                                Join Us
                            </button>
                        </div>

                        {/* Enhanced Mobile Menu Button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="lg:hidden p-2 rounded-lg mobile-menu-button"
                            aria-label="Toggle menu"
                        >
                            <svg className="w-6 h-6 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>

                    {/* Enhanced Mobile Navigation */}
                    <div className={`lg:hidden overflow-hidden transition-all duration-500 ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="py-4 space-y-3 border-t border-gray-200/30 backdrop-blur-sm">
                            {navItems.map((item, index) => (
                                <Link
                                    key={index}
                                    href={item.href}
                                    className={`block px-4 py-3 rounded-lg transition-all duration-200 font-medium ${isActive(item.href)
                                        ? 'text-[#cb0100] bg-gray-50'
                                        : 'text-gray-700 hover:text-[#cb0100] hover:bg-gray-50'
                                        }`}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <div className="px-4 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        handleJoinClick();
                                        setIsMenuOpen(false);
                                    }}
                                    className="join-button w-full text-white px-5 py-2.5 rounded-full inline-flex justify-center"
                                >
                                    Join Us
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
}