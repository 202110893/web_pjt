"use client"

import { useEffect, useState, useRef } from "react"

interface ScrollSectionProps {
  title: string
  sentences: string[]
  onComplete?: () => void
}

export function ScrollSection({ title, sentences, onComplete }: ScrollSectionProps) {
  const [scrollProgress, setScrollProgress] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return

      const rect = sectionRef.current.getBoundingClientRect()
      const sectionHeight = rect.height
      const viewportHeight = window.innerHeight
      
      // 섹션의 시작점이 화면 상단에 도달했을 때부터 계산
      if (rect.top > 0) {
        setScrollProgress(0)
        return
      }
      
      // 섹션의 끝이 화면 하단에 도달했을 때
      if (rect.bottom < viewportHeight) {
        setScrollProgress(1)
        onComplete?.()
        return
      }
      
      // 스크롤 진행도 계산 (0 ~ 1)
      const progress = Math.abs(rect.top) / (sectionHeight - viewportHeight)
      setScrollProgress(Math.min(Math.max(progress, 0), 1))
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll() // 초기 상태 설정
    return () => window.removeEventListener("scroll", handleScroll)
  }, [onComplete])

  // 현재 보여줄 문장 계산
  const getCurrentSentenceIndex = () => {
    const index = Math.floor(scrollProgress * sentences.length)
    return Math.min(index, sentences.length - 1)
  }

  const currentSentence = getCurrentSentenceIndex()

  return (
    <div
      ref={sectionRef}
      className="relative"
      style={{
        height: `${sentences.length * 100}vh`,
        backgroundImage: "url(/about.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content - Sticky positioned */}
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-8">
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-16 text-balance">
            {title}
          </h1>

          {/* Sentences - All in the same position */}
          <div className="relative min-h-[200px] md:min-h-[250px] flex items-center justify-center">
            {sentences.map((sentence, index) => (
              <p
                key={index}
                className="absolute inset-x-0 px-1 text-2xl md:text-4xl text-white leading-relaxed transition-all duration-700 ease-in-out"
                style={{
                  opacity: index === currentSentence ? 1 : 0,
                  transform: `translateY(${
                    index === currentSentence ? '0px' : 
                    index < currentSentence ? '-50px' : '50px'
                  })`,
                  pointerEvents: index === currentSentence ? 'auto' : 'none',
                  whiteSpace: 'pre-line',
                }}
              >
                {sentence}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
