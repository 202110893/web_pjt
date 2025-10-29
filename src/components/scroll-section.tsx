"use client"

import { useEffect, useState, useRef } from "react"

interface Sentence {
  text: string
  image: string
}

interface ScrollSectionProps {
  sentences: Sentence[]
  onComplete?: () => void
}

export function ScrollSection({ sentences, onComplete }: ScrollSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return

      const rect = sectionRef.current.getBoundingClientRect()
      const viewportHeight = window.innerHeight
      const scrolled = -rect.top
      
      // 각 문장당 100vh이므로 현재 인덱스 계산
      const index = Math.floor(scrolled / viewportHeight)
      const clampedIndex = Math.max(0, Math.min(index, sentences.length - 1))
      
      setCurrentIndex(clampedIndex)
      
      // 섹션이 완전히 지나갔을 때
      if (rect.bottom < viewportHeight) {
        onComplete?.()
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll() // 초기 상태 설정
    return () => window.removeEventListener("scroll", handleScroll)
  }, [onComplete, sentences.length])

  return (
    <div
      ref={sectionRef}
      className="relative"
      style={{
        height: `${sentences.length * 100 + 50}vh`,
      }}
    >
      {/* Content - Sticky positioned */}
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Background Images */}
        {sentences.map((sentence, index) => (
          <div
            key={`bg-${index}`}
            className="absolute inset-0 transition-opacity duration-700"
            style={{
              backgroundImage: `url(${sentence.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: index === currentIndex ? 1 : 0,
              zIndex: index === currentIndex ? 1 : 0,
            }}
          >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/70" />
          </div>
        ))}

        {/* Text Content */}
        <div className="relative z-10 h-full flex items-center justify-center px-8">
          <div className="relative w-full max-w-7xl mx-auto">
            {sentences.map((sentence, index) => (
              <h1
                key={`text-${index}`}
                className="absolute left-0 right-0 text-center px-8 text-4xl md:text-6xl font-bold text-white leading-relaxed transition-all duration-700 ease-in-out"
                style={{
                  top: '50%',
                  transform: `translateY(${
                    index === currentIndex ? '-50%' : 
                    index < currentIndex ? 'calc(-50% - 50px)' : 'calc(-50% + 50px)'
                  })`,
                  opacity: index === currentIndex ? 1 : 0,
                  pointerEvents: index === currentIndex ? 'auto' : 'none',
                  whiteSpace: 'pre-line',
                }}
              >
                {sentence.text}
              </h1>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
