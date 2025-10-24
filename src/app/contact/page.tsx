"use client"

import { Header } from "@/components/header"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    title: "",
    companyName: "",
    contact: "",
    email: "",
    details: "",
  })
  const [fileName, setFileName] = useState("")
  const [agreed, setAgreed] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFileName(file.name)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!agreed) {
      alert("개인정보 수집 및 이용에 동의해주세요.")
      return
    }
    console.log("Form submitted:", formData)
    // 여기에 실제 폼 제출 로직 추가
    alert("문의가 접수되었습니다. 빠른 시일 내에 연락드리겠습니다.")
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      
      <main className="container mx-auto px-6 pt-32 pb-20">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="mb-16">
            <p className="text-blue-400 text-sm mb-4">솔루션 의뢰하기</p>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Contact Us<span className="text-blue-400">.</span>
            </h1>
          </div>

          {/* Form Section */}
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-8">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-3">
                    이름
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="이름을 입력해주세요"
                    className="w-full bg-transparent border-b border-white/20 py-3 px-0 focus:border-blue-400 focus:outline-none transition-colors placeholder:text-gray-600"
                    required
                  />
                </div>

                {/* Company Name */}
                <div>
                  <label htmlFor="companyName" className="block text-sm font-medium mb-3">
                    업체명
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="업체명 입력해주세요"
                    className="w-full bg-transparent border-b border-white/20 py-3 px-0 focus:border-blue-400 focus:outline-none transition-colors placeholder:text-gray-600"
                    required
                  />
                </div>

                {/* Contact */}
                <div>
                  <label htmlFor="contact" className="block text-sm font-medium mb-3">
                    연락처
                  </label>
                  <input
                    type="tel"
                    id="contact"
                    name="contact"
                    value={formData.contact}
                    onChange={handleInputChange}
                    placeholder="연락처 입력해주세요"
                    className="w-full bg-transparent border-b border-white/20 py-3 px-0 focus:border-blue-400 focus:outline-none transition-colors placeholder:text-gray-600"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-3">
                    이메일
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="이메일 입력해주세요"
                    className="w-full bg-transparent border-b border-white/20 py-3 px-0 focus:border-blue-400 focus:outline-none transition-colors placeholder:text-gray-600"
                    required
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-8">
                {/* Title */}
                <div>
                  <label htmlFor="title" className="block text-sm font-medium mb-3">
                    제목
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="제목을 입력해주세요"
                    className="w-full bg-transparent border-b border-white/20 py-3 px-0 focus:border-blue-400 focus:outline-none transition-colors placeholder:text-gray-600"
                    required
                  />
                </div>

                {/* Details */}
                <div>
                  <label htmlFor="details" className="block text-sm font-medium mb-3">
                    내용
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    value={formData.details}
                    onChange={handleInputChange}
                    placeholder="상세 내용을 입력해주세요"
                    rows={10}
                    className="w-full bg-transparent border border-white/20 rounded-lg py-4 px-4 focus:border-blue-400 focus:outline-none transition-colors placeholder:text-gray-600 resize-none"
                    required
                  />
                </div>

                {/* Attachment */}
                {/* <div>
                  <label className="block text-sm font-medium mb-3">
                    Attachment
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      id="attachment"
                      onChange={handleFileChange}
                      className="hidden"
                      accept=".pdf,.doc,.docx,.zip"
                    />
                    <label
                      htmlFor="attachment"
                      className="flex items-center justify-between w-full bg-transparent border border-white/20 rounded-lg py-3 px-4 cursor-pointer hover:border-blue-400 transition-colors"
                    >
                      <span className="text-gray-500 text-sm">
                        {fileName || "관련 파일 첨부"}
                      </span>
                      <svg
                        className="w-5 h-5 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                    </label>
                  </div>
                </div> */}
              </div>
            </div>

            {/* Privacy Policy Agreement */}
            <div className="flex items-start gap-3 pt-8">
              <input
                type="checkbox"
                id="privacy"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-1 w-4 h-4 accent-blue-400 cursor-pointer"
              />
              <label htmlFor="privacy" className="text-sm text-gray-400 cursor-pointer">
                개인정보 수집 및 이용에 동의합니다.
              </label>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-4">
              <button
                type="submit"
                className="px-12 py-4 bg-white text-black font-semibold rounded-full hover:bg-blue-400 hover:text-white transition-all duration-300 transform hover:scale-105"
              >
                문의하기
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
