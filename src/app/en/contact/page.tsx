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
      alert("Please agree to the privacy policy.")
      return
    }
    console.log("Form submitted:", formData)
    // Add actual form submission logic here
    alert("Your inquiry has been submitted. We will contact you soon.")
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <main className="container mx-auto px-6 pt-32 pb-20">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="mb-16">
            <p className="text-blue-400 text-sm mb-4">Solution Request</p>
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
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="w-full bg-transparent border-b border-white/20 py-3 px-0 focus:border-blue-400 focus:outline-none transition-colors placeholder:text-gray-600"
                    required
                  />
                </div>

                {/* Company Name */}
                <div>
                  <label htmlFor="companyName" className="block text-sm font-medium mb-3">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="Enter company name"
                    className="w-full bg-transparent border-b border-white/20 py-3 px-0 focus:border-blue-400 focus:outline-none transition-colors placeholder:text-gray-600"
                    required
                  />
                </div>

                {/* Contact */}
                <div>
                  <label htmlFor="contact" className="block text-sm font-medium mb-3">
                    Contact
                  </label>
                  <input
                    type="tel"
                    id="contact"
                    name="contact"
                    value={formData.contact}
                    onChange={handleInputChange}
                    placeholder="Enter contact number"
                    className="w-full bg-transparent border-b border-white/20 py-3 px-0 focus:border-blue-400 focus:outline-none transition-colors placeholder:text-gray-600"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-3">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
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
                    Title
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Enter title"
                    className="w-full bg-transparent border-b border-white/20 py-3 px-0 focus:border-blue-400 focus:outline-none transition-colors placeholder:text-gray-600"
                    required
                  />
                </div>

                {/* Details */}
                <div>
                  <label htmlFor="details" className="block text-sm font-medium mb-3">
                    Details
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    value={formData.details}
                    onChange={handleInputChange}
                    placeholder="Enter detailed information"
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
                        {fileName || "Attach file"}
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
                I agree to the collection and use of personal information.
              </label>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-4">
              <button
                type="submit"
                className="px-12 py-4 bg-white text-black font-semibold rounded-full hover:bg-blue-400 hover:text-white transition-all duration-300 transform hover:scale-105"
              >
                Submit Inquiry
              </button>
            </div>
          </form>
        </div>

        {/* Second Section - Project Request with Map */}
        <div className="max-w-4xl mx-auto mt-32">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-wide">
              Project Request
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
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="w-full bg-transparent border-b border-white/20 py-3 px-0 focus:border-blue-400 focus:outline-none transition-colors placeholder:text-gray-600"
                    required
                  />
                </div>

                {/* Company Name */}
                <div>
                  <label htmlFor="companyName" className="block text-sm font-medium mb-3">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="Enter company name"
                    className="w-full bg-transparent border-b border-white/20 py-3 px-0 focus:border-blue-400 focus:outline-none transition-colors placeholder:text-gray-600"
                    required
                  />
                </div>

                {/* Contact */}
                <div>
                  <label htmlFor="contact" className="block text-sm font-medium mb-3">
                    Contact
                  </label>
                  <input
                    type="tel"
                    id="contact"
                    name="contact"
                    value={formData.contact}
                    onChange={handleInputChange}
                    placeholder="Enter contact number"
                    className="w-full bg-transparent border-b border-white/20 py-3 px-0 focus:border-blue-400 focus:outline-none transition-colors placeholder:text-gray-600"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-3">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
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
                    Title
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Enter title"
                    className="w-full bg-transparent border-b border-white/20 py-3 px-0 focus:border-blue-400 focus:outline-none transition-colors placeholder:text-gray-600"
                    required
                  />
                </div>

                {/* Details */}
                <div>
                  <label htmlFor="details" className="block text-sm font-medium mb-3">
                    Details
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    value={formData.details}
                    onChange={handleInputChange}
                    placeholder="Enter detailed information"
                    rows={10}
                    className="w-full bg-transparent border border-white/20 rounded-lg py-4 px-4 focus:border-blue-400 focus:outline-none transition-colors placeholder:text-gray-600 resize-none"
                    required
                  />
                </div>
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
                I agree to the collection and use of personal information.
              </label>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-4">
              <button
                type="submit"
                className="px-12 py-4 bg-white text-black font-semibold rounded-full hover:bg-blue-400 hover:text-white transition-all duration-300 transform hover:scale-105"
              >
                Submit Inquiry
              </button>
            </div>
          </form>

          {/* Map & Address Section */}
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Map */}
              <div className="relative">
                <div className="bg-gray-800 rounded-2xl overflow-hidden border border-white/10">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3164.289780624983!2d126.97796831531658!3d37.56661797980041!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca2f7b5d0e2e7%3A0x7e3a2a7b5d0e2e7!2sSeoul%2C%20South%20Korea!5e0!3m2!1sen!2sus!4v1234567890"
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="grayscale brightness-90"
                  />
                  <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span className="text-white text-sm font-medium">ALL NEW Gwanak R&D Center</span>
                  </div>
                </div>
                
                {/* Transport Icons */}
                <div className="flex gap-3 mt-4">
                  <div className="bg-zinc-900 border border-white/10 rounded-full px-4 py-2 flex items-center gap-2">
                    <span className="text-white text-xs">🚇 Metro Seoul</span>
                  </div>
                  <div className="bg-zinc-900 border border-white/10 rounded-full px-4 py-2 flex items-center gap-2">
                    <span className="text-white text-xs">🚌 Local Bus</span>
                  </div>
                  <div className="bg-zinc-900 border border-white/10 rounded-full px-4 py-2 flex items-center gap-2">
                    <span className="text-white text-xs">🚗 Google Maps</span>
                  </div>
                  <div className="bg-zinc-900 border border-white/10 rounded-full px-4 py-2 flex items-center gap-2">
                    <span className="text-white text-xs">🚕 TMAP</span>
                  </div>
                </div>
              </div>

              {/* Address & Directions */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-4xl font-bold mb-6">Address</h2>
                  <div className="space-y-3 text-gray-300">
                    <p className="text-lg">Gwanak-gu, Seoul</p>
                    <p className="text-lg">Bongcheon-dong 123-45</p>
                    <p className="text-lg">PotatoNet R&D Center</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-3xl font-bold mb-6">Directions</h3>
                  <div className="space-y-4 text-gray-300">
                    <div>
                      <p className="font-semibold text-white mb-2">🚇 Subway</p>
                      <p className="text-sm">5 min walk from Exit 2 of Bongcheon Station (Line 2)</p>
                    </div>
                    <div>
                      <p className="font-semibold text-white mb-2">🚌 Bus</p>
                      <p className="text-sm">Trunk lines 502, 504, 512 - Get off at Bongcheon Station</p>
                      <p className="text-sm">Branch lines 5511, 5513 - Get off at Bongcheon Intersection</p>
                    </div>
                    <div>
                      <p className="font-semibold text-white mb-2">🚗 By Car</p>
                      <p className="text-sm">Underground parking available</p>
                      <p className="text-sm">Please contact us in advance before visiting</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
