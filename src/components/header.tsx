"use client"

import Link from "next/link"
import { useLanguage } from "@/contexts/LanguageContext"
import { useState } from "react"

export function Header() {
  const { language, toggleLanguage } = useLanguage()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const translations = {
    ko: {
      about: "회사소개",
      team: "팀소개",
      solution: "솔루션",
      contact: "Contact Us",
      langButton: "EN",
    },
    en: {
      about: "About",
      team: "Team",
      solution: "Solutions",
      contact: "Contact Us",
      langButton: "한글",
    },
  }

  const t = translations[language]

  return (
    <nav className="fixed top-0 left-0 right-0 z-30 bg-black/80 backdrop-blur-md border-b border-cyan-400/20">
      <div className="container mx-auto px-6 py-4 flex items-center">
        {/* Logo - Left */}
        <div className="flex items-center space-x-3">
          <Link href="/" className="relative">
            {/* Logo image */}
            <img 
              src="/ponet_logo.png" 
              alt="PotatoNet Logo" 
              className="h-16 w-auto object-contain drop-shadow-2xl brightness-150 filter contrast-125 hover:brightness-175 transition-all duration-300 cursor-pointer"
            />
          </Link>
        </div>

        {/* Desktop Navigation - Center */}
        <div className="hidden md:flex space-x-20 text-white flex-1 justify-end">
          <Link 
            href={language === "ko" ? "/about" : "/en/about"} 
            className="hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative group"
          >
            {t.about}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link 
            href={language === "ko" ? "/solutions" : "/en/solutions"} 
            className="hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative group"
          >
            {t.solution}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link 
            href={language === "ko" ? "/team" : "/en/team"} 
            className="hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative group"
          >
            {t.team}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link 
            href={language === "ko" ? "/contact" : "/en/contact"} 
            className="hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative group"
          >
            {t.contact}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </div>

        {/* Language Selector - Right */}
        <div className="hidden md:flex items-center space-x-2 ml-20">
          <button 
            onClick={() => language === "en" && toggleLanguage()}
            className="text-white hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative group"
          >
            한글
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
          </button>
          <span className="text-gray-400">|</span>
          <button 
            onClick={() => language === "ko" && toggleLanguage()}
            className="text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:scale-105 relative group"
          >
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
            <Link 
              href={language === "ko" ? "/about" : "/en/about"} 
              className="block text-white hover:text-cyan-400 transition-colors py-2"
            >
              {t.about}
            </Link>
            <Link 
              href={language === "ko" ? "/solutions" : "/en/solutions"} 
              className="block text-white hover:text-cyan-400 transition-colors py-2"
            >
              {t.solution}
            </Link>
            <Link 
              href={language === "ko" ? "/team" : "/en/team"} 
              className="block text-white hover:text-cyan-400 transition-colors py-2"
            >
              {t.team}
            </Link>
            <Link 
              href={language === "ko" ? "/contact" : "/en/contact"} 
              className="block text-white hover:text-cyan-400 transition-colors py-2"
            >
              {t.contact}
            </Link>
            
            {/* Mobile Language Selector */}
            <div className="pt-4 border-t border-gray-700">
              <div className="flex items-center space-x-4">
                <span className="text-gray-400 text-sm">언어 선택:</span>
                <button 
                  onClick={() => language === "en" && toggleLanguage()}
                  className="text-white hover:text-cyan-400 transition-colors"
                >
                  한글
                </button>
                <span className="text-gray-400">|</span>
                <button 
                  onClick={() => language === "ko" && toggleLanguage()}
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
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
