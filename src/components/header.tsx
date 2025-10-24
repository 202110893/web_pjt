"use client"

import Link from "next/link"
import { useState } from "react"

export function Header() {
  const [language, setLanguage] = useState<"ko" | "en">("ko")

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-white/10">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4ZM12 14C8.67 14 2 15.67 2 19V20H22V19C22 15.67 15.33 14 12 14Z"
                  fill="currentColor"
                  className="text-white"
                />
              </svg>
            </div>
            <span className="text-xl font-bold text-blue-400">PotatoNet</span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-8">
            <Link href="#about" className="text-white hover:text-blue-400 transition-colors">
              회사소개
            </Link>
            <Link href="#solution" className="text-white hover:text-blue-400 transition-colors">
              솔루션
            </Link>
            <Link href="#contact" className="text-white hover:text-blue-400 transition-colors">
              contact us
            </Link>
            <button
              onClick={() => setLanguage(language === "ko" ? "en" : "ko")}
              className="text-white hover:text-blue-400 transition-colors"
            >
              한글/EN
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}
