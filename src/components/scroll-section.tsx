"use client"

import { useEffect, useState, useRef } from "react"

interface ScrollSectionProps {
  title: string
  sentences: string[]
  onComplete?: () => void
}

export function ScrollSection({ title, sentences, onComplete }: ScrollSectionProps) {
  const [currentSentence, setCurrentSentence] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (!sectionRef.current) return

      const rect = sectionRef.current.getBoundingClientRect()
      const isInView = rect.top <= 100 && rect.bottom >= window.innerHeight / 2

      if (!isInView) return

      // Scrolling down
      if (e.deltaY > 0 && currentSentence < sentences.length - 1) {
        e.preventDefault()
        setCurrentSentence((prev) => prev + 1)
      }
      // Scrolling up
      else if (e.deltaY < 0 && currentSentence > 0) {
        e.preventDefault()
        setCurrentSentence((prev) => prev - 1)
      }
      // Reached the last sentence and scrolling down
      else if (e.deltaY > 0 && currentSentence === sentences.length - 1 && !isComplete) {
        setIsComplete(true)
        onComplete?.()
      }
    }

    window.addEventListener("wheel", handleWheel, { passive: false })
    return () => window.removeEventListener("wheel", handleWheel)
  }, [currentSentence, sentences.length, isComplete, onComplete])

  return (
    <div
      ref={sectionRef}
      className="min-h-screen flex flex-col items-center justify-center px-6 relative"
      style={{
        backgroundImage: "url(/about.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-16 text-balance">{title}</h1>

        {/* Sentences - All in the same position */}
        <div className="relative min-h-[200px] md:min-h-[250px] flex items-center justify-center">
          {sentences.map((sentence, index) => (
            <p
              key={index}
              className="absolute inset-x-0 px-4 text-2xl md:text-4xl text-white leading-relaxed text-balance transition-all duration-700 ease-in-out"
              style={{
                opacity: index === currentSentence ? 1 : 0,
                transform: `translateY(${index === currentSentence ? '0px' : index < currentSentence ? '-50px' : '50px'})`,
                pointerEvents: index === currentSentence ? 'auto' : 'none',
              }}
            >
              {sentence}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}
