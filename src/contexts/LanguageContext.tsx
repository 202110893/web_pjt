"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useRouter, usePathname } from "next/navigation"

type Language = "ko" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [language, setLanguageState] = useState<Language>("ko")

  // 초기 언어 설정 (경로 기반)
  useEffect(() => {
    if (pathname.startsWith("/en")) {
      setLanguageState("en")
    } else {
      setLanguageState("ko")
    }
  }, [pathname])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    
    // 현재 경로를 기반으로 언어별 경로로 이동
    let newPath = pathname
    
    if (lang === "en") {
      // 한국어 -> 영어
      if (!pathname.startsWith("/en")) {
        newPath = pathname === "/" ? "/en" : `/en${pathname}`
      }
    } else {
      // 영어 -> 한국어
      if (pathname.startsWith("/en")) {
        newPath = pathname.replace("/en", "") || "/"
      }
    }
    
    if (newPath !== pathname) {
      router.push(newPath)
    }
  }

  const toggleLanguage = () => {
    setLanguage(language === "ko" ? "en" : "ko")
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}

