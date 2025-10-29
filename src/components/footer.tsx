"use client"

import Image from "next/image"
import { useLanguage } from "@/contexts/LanguageContext"

export function Footer() {
  const { language } = useLanguage()

  const footerContent = {
    ko: {
      representative: "대표 : 신경아",
      businessNumber: "사업자등록번호 : 469-88-02199",
      address: "주소 : 서울특별시 광진구 광장로 120 (건국대학교) 창의관동 312호",
      email: "email: everska@potatonet.ai",
      tel: "TEL : 02-468-0118",
      fax: "FAX:",
      copyright: "Copyright © Potatonet all right reserved",
    },
    en: {
      representative: "CEO : Shin Kyung-ah",
      businessNumber: "Business Registration No. : 469-88-02199",
      address: "Address : Room 312, Gwangjin-gu, Seoul, Korea (Konkuk University) Creative Building",
      email: "email: everska@potatonet.ai",
      tel: "TEL : 02-468-0118",
      fax: "FAX:",
      copyright: "Copyright © Potatonet all right reserved",
    },
  }

  const content = footerContent[language]

  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-6">
      <div className="container mx-auto px-6">
        <div className="flex items-start justify-between">
          {/* Left Section - Logo and Company Info */}
          <div className="flex items-start gap-8">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <img 
                src="/ponet_logo.png" 
                alt="PotatoNet Logo" 
                className="h-12 w-auto object-contain drop-shadow-lg brightness-150 filter contrast-125"
              />
              
            </div>

            {/* Company Information */}
            <div className="text-sm space-y-1 text-white/90">
              <p>{content.representative} | {content.businessNumber}</p>
              <p>{content.address}</p>
              <p>{content.email} | {content.tel} | {content.fax}</p>
              <p className="pt-2">{content.copyright}</p>
            </div>
          </div>

          {/* Right Section - Map Button */}
          <button
            onClick={() => window.open("https://maps.google.com", "_blank")}
            className="bg-white p-4 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="지도 보기"
          >
            <svg
              className="w-8 h-8 text-blue-500"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}

