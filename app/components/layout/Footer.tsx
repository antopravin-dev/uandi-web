"use client";

import Image from "next/image";
import { Instagram, Facebook, Linkedin, Youtube } from "lucide-react";
import { contactInformation } from "@/app/data/contactData";

const footerSocials = [
  { key: "instagram", icon: Instagram, label: "Instagram" },
  { key: "facebook", icon: Facebook, label: "Facebook" },
  { key: "linkedin", icon: Linkedin, label: "LinkedIn" },
  { key: "youtube", icon: Youtube, label: "YouTube" },
] as const;

export default function Footer() {
  const phoneHref = contactInformation.phone.replace(/\s+/g, "");

  return (
    <footer className="relative bg-gradient-to-br from-[#2c3e50] via-[#34495e] to-[#2c3e50] text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Mission */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative">
                <Image
                  src="/logo-white.png"
                  alt="U&I Logo"
                  width={75}
                  height={75}
                  className="object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div>
                <h2 className="text-2xl font-bold">
                  <span
                    className="bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent"
                    style={{
                      background: 'linear-gradient(45deg, #ffffff, #f8f9fa)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}
                  >
                    U&I
                  </span>
                </h2>
                <p className="text-sm text-gray-300">Trust</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed text-sm">
              Empowering lives and building futures through education, community support, and meaningful connections.
            </p>

            {/* Social Media Icons */}
            <div className="flex space-x-4 mt-6">
              {footerSocials.map(({ key, icon: Icon, label }) => {
                const href = contactInformation.socials[key];
                if (!href) return null;
                return (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`U&I on ${label}`}
                    className="p-3 rounded-full bg-white/10 hover:bg-[#cb0100] transition-all duration-300 hover:scale-110 backdrop-blur-sm"
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* About Us */}
          <div>
            <h4 className="text-lg font-bold mb-6 relative">
              <span
                className="bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent"
                style={{
                  background: 'linear-gradient(45deg, #ffffff, #f8f9fa)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                About Us
              </span>
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-[#cb0100] to-[#a50100]"></div>
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 transform inline-block">
                  Teaching Program
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 transform inline-block">
                  Community Outreach
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 transform inline-block">
                  Educational Support
                </a>
              </li>
            </ul>
          </div>

          {/* Our Centers */}
          <div>
            <h4 className="text-lg font-bold mb-6 relative">
              <span
                className="bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent"
                style={{
                  background: 'linear-gradient(45deg, #ffffff, #f8f9fa)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Our Centers
              </span>
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-[#cb0100] to-[#a50100]"></div>
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 transform inline-block">
                  Mount Carmel 1
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 transform inline-block">
                  Mount Carmel 2
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 transform inline-block">
                  Mariyalaya
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 transform inline-block">
                  Don Bosco
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 hover:translate-x-1 transform inline-block">
                  Open Hands
                </a>
              </li>
            </ul>
          </div>

          {/* Get in Touch */}
          <div>
            <h4 className="text-lg font-bold mb-6 relative">
              <span
                className="bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent"
                style={{
                  background: 'linear-gradient(45deg, #ffffff, #f8f9fa)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Get in Touch
              </span>
              <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-[#cb0100] to-[#a50100]"></div>
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3">
                <div className="p-2 rounded-full bg-white/10">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <a href={`tel:${phoneHref}`} className="text-gray-300 hover:text-white transition-colors duration-300">
                  {contactInformation.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <div className="p-2 rounded-full bg-white/10">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <a href={`mailto:${contactInformation.email}`} className="text-gray-300 hover:text-white transition-colors duration-300">
                  {contactInformation.email}
                </a>
              </li>
            </ul>

            {/* Newsletter Signup */}
            <div className="mt-6 hidden">
              <h5 className="text-sm font-semibold mb-3 text-gray-200">Stay Updated</h5>
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#cb0100] transition-colors duration-300"
                />
                <button
                  className="px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #cb0100, #a50100)',
                    boxShadow: '0 2px 10px rgba(203, 1, 0, 0.3)'
                  }}
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">
              © 2024 U&I Trust. All rights reserved. |
              <a href="#" className="hover:text-white transition-colors duration-300 ml-1">Privacy Policy</a> |
              <a href="#" className="hover:text-white transition-colors duration-300 ml-1">Terms of Service</a>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-400">Made with</span>
              <div className="flex items-center space-x-1">
                <svg className="w-4 h-4 text-[#cb0100]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                <span className="text-sm text-gray-400">for community</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}