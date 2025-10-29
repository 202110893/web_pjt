"use client"

import { usePathname } from "next/navigation"
import { Footer } from "@/components/footer"

export default function ConditionalFooter() {
  const pathname = usePathname()
  
  // 루트 페이지에서는 footer를 숨김
  if (pathname === "/" || pathname === "/en") {
    return null
  }
  
  // 다른 페이지에서는 footer 표시
  return <Footer />
}
