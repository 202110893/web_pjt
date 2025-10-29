"use client"

import { useState } from "react"
import Image from "next/image"

interface TeamMember {
  name: string
  nameEn: string
  position: string
  positionEn: string
  role: string
  roleEn: string
  description: string[]
  descriptionEn: string[]
  image?: string
  category: string
  categoryEn: string
}

export default function TeamPage() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null)

  const teamMembers: TeamMember[] = [
    {
      name: "김일범",
      nameEn: "Kim Il-beom",
      position: "대표이사",
      positionEn: "CEO",
      role: "총괄 관리",
      roleEn: "General Management",
      category: "경영진",
      categoryEn: "Management",
      description: [
        "건국대학교 컴퓨터공학부 석사과정",
        "전략 기획 및 경영 총괄",
        "사업 개발 및 파트너십 관리"
      ],
      descriptionEn: [
        "Master's Program in Computer Engineering, Konkuk University",
        "Strategic Planning and General Management",
        "Business Development and Partnership Management"
      ],
      image: "/team/member1.jpg"
    },
    {
      name: "이건호",
      nameEn: "Lee Geon-ho",
      position: "이사",
      positionEn: "Director",
      role: "개발팀장",
      roleEn: "Development Team Lead",
      category: "경영진",
      categoryEn: "Management",
      description: [
        "보안 시스템 설계 및 개발",
        "기술 전략 수립",
        "개발팀 리더십"
      ],
      descriptionEn: [
        "Security System Design and Development",
        "Technical Strategy Planning",
        "Development Team Leadership"
      ],
      image: "/team/member2.jpg"
    },
    {
      name: "박지용",
      nameEn: "Park Ji-yong",
      position: "이사",
      positionEn: "Director",
      role: "보안분석",
      roleEn: "Security Analysis",
      category: "경영진",
      categoryEn: "Management",
      description: [
        "악성코드 분석 전문가",
        "위협 인텔리전스 연구",
        "보안 솔루션 설계"
      ],
      descriptionEn: [
        "Malware Analysis Expert",
        "Threat Intelligence Research",
        "Security Solution Design"
      ],
      image: "/team/member3.jpg"
    },
    {
      name: "김영은",
      nameEn: "Kim Young-eun",
      position: "선임 연구원",
      positionEn: "Senior Researcher",
      role: "웹 개발",
      roleEn: "Web Development",
      category: "개발팀",
      categoryEn: "Development Team",
      description: [
        "풀스택 웹 개발",
        "UI/UX 설계 및 구현",
        "프론트엔드 아키텍처"
      ],
      descriptionEn: [
        "Full-stack Web Development",
        "UI/UX Design and Implementation",
        "Frontend Architecture"
      ],
      image: "/team/member4.jpg"
    },
    {
      name: "이근채",
      nameEn: "Lee Geun-chae",
      position: "선임 연구원",
      positionEn: "Senior Researcher",
      role: "AI 연구",
      roleEn: "AI Research",
      category: "개발팀",
      categoryEn: "Development Team",
      description: [
        "머신러닝 모델 개발",
        "AI 기반 보안 솔루션",
        "데이터 분석 및 처리"
      ],
      descriptionEn: [
        "Machine Learning Model Development",
        "AI-based Security Solutions",
        "Data Analysis and Processing"
      ],
      image: "/team/member5.jpg"
    },
    {
      name: "변준영",
      nameEn: "Byeon Jun-young",
      position: "연구원",
      positionEn: "Researcher",
      role: "백엔드 개발",
      roleEn: "Backend Development",
      category: "개발팀",
      categoryEn: "Development Team",
      description: [
        "서버 인프라 구축",
        "API 설계 및 개발",
        "데이터베이스 관리"
      ],
      descriptionEn: [
        "Server Infrastructure Development",
        "API Design and Development",
        "Database Management"
      ],
      image: "/team/member6.jpg"
    },
    {
      name: "서철원",
      nameEn: "Seo Cheol-won",
      position: "연구원",
      positionEn: "Researcher",
      role: "보안 분석",
      roleEn: "Security Analysis",
      category: "개발팀",
      categoryEn: "Development Team",
      description: [
        "취약점 분석 및 평가",
        "보안 모니터링",
        "위협 탐지 시스템 개발"
      ],
      descriptionEn: [
        "Vulnerability Analysis and Assessment",
        "Security Monitoring",
        "Threat Detection System Development"
      ],
      image: "/team/member7.jpg"
    }
  ]

  const managementTeam = teamMembers.filter(m => m.categoryEn === "Management")
  const developmentTeam = teamMembers.filter(m => m.categoryEn === "Development Team")

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-white py-24 mt-16">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              MEET OUR TEAM
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Meet the experts driving innovation at PotatoNet
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-6 py-16">
        {/* Management Team - Vertical Card Layout */}
        <section className="mb-24">
          <div className="flex items-center mb-12">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
            <h2 className="text-4xl font-bold text-gray-800 px-8">Management</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {managementTeam.map((member, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer border border-gray-100"
              >
                {/* Image Section */}
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.nameEn}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <svg
                        className="w-32 h-32 text-gray-300"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Info Section */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">
                    {member.nameEn}
                  </h3>
                  <p className="text-orange-600 text-sm font-medium mb-3">
                    {member.positionEn} & {member.roleEn}
                  </p>
                  <div className="space-y-2 mb-4 text-sm text-gray-600">
                    {member.descriptionEn.map((desc, idx) => (
                      <p key={idx} className="leading-relaxed">
                        · {desc}
                      </p>
                    ))}
                  </div>
                  <button
                    onClick={() => setSelectedMember(member)}
                    className="mt-2 text-gray-700 hover:text-gray-900 font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all"
                  >
                    View Details
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Development Team - Horizontal Card Layout */}
        <section className="mb-20">
          <div className="flex items-center mb-12">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
            <h2 className="text-4xl font-bold text-gray-800 px-8">Development Team</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
            {developmentTeam.map((member, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer border border-gray-100"
              >
                <div className="flex flex-col sm:flex-row">
                  {/* Image Section */}
                  <div className="relative w-full sm:w-2/5 aspect-[3/4] sm:aspect-auto overflow-hidden bg-gradient-to-br from-orange-50 to-orange-100">
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={member.nameEn}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <svg
                          className="w-24 h-24 text-orange-200"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Info Section */}
                  <div className="flex-1 p-6 flex flex-col justify-between">
                    <div>
                      <div className="inline-block px-3 py-1 bg-orange-500 text-white text-xs font-semibold rounded-full mb-3">
                        {member.categoryEn}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">
                        {member.nameEn}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4">
                        {member.positionEn}
                      </p>
                      <div className="space-y-1.5 mb-4 text-sm text-gray-600">
                        {member.descriptionEn.map((desc, idx) => (
                          <p key={idx} className="leading-relaxed">
                            · {desc}
                          </p>
                        ))}
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedMember(member)}
                      className="self-start px-6 py-2 border border-gray-300 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all flex items-center gap-2"
                    >
                      View Details
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Modal */}
      {selectedMember && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-8 text-white">
                <button
                  onClick={() => setSelectedMember(null)}
                  className="absolute top-4 right-4 text-white hover:text-gray-200 transition-colors"
                >
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center overflow-hidden">
                    {selectedMember.image ? (
                      <Image
                        src={selectedMember.image}
                        alt={selectedMember.nameEn}
                        width={96}
                        height={96}
                        className="object-cover"
                      />
                    ) : (
                      <svg
                        className="w-14 h-14 text-white"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold mb-2">
                      {selectedMember.nameEn}
                    </h3>
                    <p className="text-xl font-semibold text-blue-100 mb-1">
                      {selectedMember.positionEn}
                    </p>
                    <p className="text-white/90">{selectedMember.roleEn}</p>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <div className="mb-4">
                  <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                    {selectedMember.categoryEn}
                  </span>
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-4">
                  Key Responsibilities
                </h4>
                <ul className="space-y-3">
                  {selectedMember.descriptionEn.map((desc, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg
                        className="w-6 h-6 text-blue-500 flex-shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-gray-700">{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Additional Team Grid Section - Dark Theme */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-white">
            MEET OUR TEAM
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {teamMembers.slice(0, 6).map((member, index) => (
              <div
                key={`grid-${index}`}
                className="group relative bg-slate-900/50 backdrop-blur-sm rounded-2xl border-2 border-cyan-500/30 hover:border-cyan-400 transition-all duration-300 p-8 flex flex-col items-center"
              >
                {/* Animated gradient overlay */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/0 via-emerald-500/0 to-cyan-500/0 group-hover:from-cyan-500/10 group-hover:via-emerald-500/5 group-hover:to-cyan-500/10 transition-all duration-500"></div>
                
                <div className="relative z-10 flex flex-col items-center w-full">
                  {/* Profile Circle */}
                  <div className="w-32 h-32 mb-6 rounded-full border-2 border-slate-600 group-hover:border-cyan-400 transition-all duration-300 flex items-center justify-center overflow-hidden bg-slate-800/50">
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={member.nameEn}
                        width={128}
                        height={128}
                        className="object-cover"
                      />
                    ) : (
                      <svg
                        className="w-16 h-16 text-slate-600 group-hover:text-cyan-400 transition-colors duration-300"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                      </svg>
                    )}
                  </div>

                  {/* Name */}
                  <h3 className="text-2xl font-bold text-white mb-2 tracking-wide">
                    {member.nameEn.toUpperCase()}
                  </h3>

                  {/* Job Title */}
                  <p className="text-slate-300 text-sm mb-4">
                    {member.positionEn}
                  </p>

                  {/* Role descriptions */}
                  <div className="text-center mb-6 space-y-1">
                    <p className="text-slate-400 text-sm">Cybersecurity</p>
                    <p className="text-slate-400 text-sm">Network Analysis</p>
                    <p className="text-slate-400 text-sm">Threat Intelligence</p>
                  </div>

                  {/* Detail Button */}
                  <button
                    onClick={() => setSelectedMember(member)}
                    className="px-8 py-2 border-2 border-cyan-500/50 hover:border-cyan-400 hover:bg-cyan-500/10 text-cyan-400 font-semibold rounded-full transition-all duration-300 group-hover:scale-105"
                  >
                    DETAIL
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
  