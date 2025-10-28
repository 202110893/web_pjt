"use client"

import { useState } from "react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-30 bg-black/80 backdrop-blur-md border-b border-cyan-400/20">
      <div className="container mx-auto px-6 py-4 flex items-center">
        {/* Logo - Left */}
        <div className="flex items-center space-x-3">
          <a href="/" className="relative">
            {/* Logo image */}
            <img 
              src="/ponet_logo.png" 
              alt="PotatoNet Logo" 
              className="h-16 w-auto object-contain drop-shadow-2xl brightness-150 filter contrast-125 hover:brightness-175 transition-all duration-300 cursor-pointer"
            />
          </a>
        </div>

        {/* Desktop Navigation - Center */}
        <div className="hidden md:flex space-x-20 text-white flex-1 justify-end">
          <a href="#" className="hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative group">
            회사소개
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="/solutions" className="hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative group">
            솔루션
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#" className="hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative group">
            TEAM
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#" className="hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative group">
            Contact Us
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>

        {/* Language Selector - Right */}
        <div className="hidden md:flex items-center space-x-2 ml-20">
          <button className="text-white hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative group">
            한글
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
          </button>
          <span className="text-gray-400">|</span>
          <button className="text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative group">
            EN
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white hover:text-cyan-400 transition-colors ml-auto"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-cyan-400/20">
          <div className="container mx-auto px-6 py-4 space-y-4">
            <a href="#" className="block text-white hover:text-cyan-400 transition-colors py-2">
              회사소개
            </a>
            <a href="/solutions" className="block text-white hover:text-cyan-400 transition-colors py-2">
              솔루션
            </a>
            <a href="#" className="block text-white hover:text-cyan-400 transition-colors py-2">
             TEAM
            </a>
            <a href="#" className="block text-white hover:text-cyan-400 transition-colors py-2">
              Contact Us
            </a>
            
            {/* Mobile Language Selector */}
            <div className="pt-4 border-t border-gray-700">
              <div className="flex items-center space-x-4">
                <span className="text-gray-400 text-sm">언어 선택:</span>
                <button className="text-white hover:text-cyan-400 transition-colors">
                  한글
                </button>
                <span className="text-gray-400">|</span>
                <button className="text-gray-400 hover:text-cyan-400 transition-colors">
                  EN
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
