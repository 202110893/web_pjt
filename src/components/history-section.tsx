"use client"

import { useEffect, useState, useRef } from "react"

interface HistoryItem {
  month: string
  content: string
}

interface YearHistory {
  year: string
  items: HistoryItem[]
}

interface HistorySectionProps {
  histories: YearHistory[]
}

export function HistorySection({ histories }: HistorySectionProps) {
  const [scrollProgress, setScrollProgress] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return

      const rect = sectionRef.current.getBoundingClientRect()
      const sectionHeight = sectionRef.current.offsetHeight
      const windowHeight = window.innerHeight

      if (rect.top <= windowHeight && rect.bottom >= 0) {
        const scrolled = Math.max(0, Math.min(1, (windowHeight - rect.top) / (sectionHeight + windowHeight)))
        setScrollProgress(scrolled)
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div
      ref={sectionRef}
      className="min-h-screen bg-black text-white py-20 px-6 relative"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-20 text-center">Company History</h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-32 top-0 bottom-0 w-0.5 bg-gray-700">
            {/* <div
              className="w-full bg-blue-600 transition-all duration-300"
              style={{
                height: `${scrollProgress * 100}%`,
              }}
            /> */}
          </div>

          {/* History items */}
          <div className="space-y-16">
            {histories.map((yearHistory, yearIndex) => (
              <div
                key={yearIndex}
                className="relative"
                style={{
                  opacity: scrollProgress > yearIndex / histories.length ? 1 : 0.3,
                  transform: `translateY(${scrollProgress > yearIndex / histories.length ? '0' : '20px'})`,
                  transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
                }}
              >
                {/* Year label */}
                <div className="flex items-start">
                  <div className="w-24 md:w-32 flex-shrink-0 relative">
                    <div className="text-3xl md:text-4xl font-bold text-sky-600 pr-4 text-right">
                      {yearHistory.year}
                    </div>
                    {/* Timeline dot */}
                    <div className="absolute right-0 top-2 -mr-1.5 w-3 h-3 bg-blue-600 rounded-full" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pl-8 md:pl-12">
                    <div className="space-y-8">
                      {yearHistory.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="group">
                          <div className="text-sm md:text-base text-gray-400 mb-2">
                            {item.month}
                          </div>
                          <div className="text-lg md:text-xl text-white leading-relaxed">
                            {item.content}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

