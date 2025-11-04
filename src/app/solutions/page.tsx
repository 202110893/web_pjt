"use client"

import { Shield, Eye, Zap, Globe, Search, Lock, Network, Database, Brain, Cloud, Smartphone, Laptop, Activity, Server } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/header"
import { useEffect, useState } from "react"

const OlpemiSolutionsPage = () => {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = Math.max(0, Math.min(1, window.scrollY / scrollHeight))
      setScrollProgress(progress)
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const solutions = [
    {
      id: "01",
      title: "차단",
      icon: Shield,
      color: "from-red-500 to-red-700",
      neonColor: "red",
      bgColor: "bg-red-500/10",
      borderColor: "border-red-500/50",
      glowColor: "shadow-red-500/50",
      items: [
        {
          title: "기업용 악성웹 차단",
          description: [
            "네트워크 수준에서 악성 웹사이트 접속을 통제하여 기업의 데이터를 안전하게 보호합니다.",
            "최첨단 필터링 기술을 사용해 알려진 위협뿐만 아니라 새로운 위협도 실시간으로 차단합니다."
          ]
        },
        {
          title: "개인용 악성웹 차단",
          description: [
            "브라우저 기반의 솔루션으로, 개개인의 인터넷 사용을 안전하게 합니다.",
            "사용자가 악성 웹사이트에 접속하지 못하도록 하여 개인정보 유출과 같은 피해를 미연에 방지합니다."
          ]
        }
      ]
    },
    {
      id: "02",
      title: "헌팅",
      icon: Search,
      color: "from-cyan-500 to-cyan-700",
      neonColor: "cyan",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/50",
      glowColor: "shadow-cyan-500/50",
      items: [
        {
          title: "국가 차원의 딥웹 탐지",
          description: [
            "하루에 5천만 개의 URL을 수집하고, 1,200만 개 이상의 도메인을 분석하여 숨겨진 위협을 찾아냅니다.",
            "딥웹에서 이루어지는 불법 활동을 추적하여 잠재적인 위협을 탐지하고 대응합니다."
          ]
        }
      ]
    },
    {
      id: "03",
      title: "보호",
      icon: Lock,
      color: "from-blue-500 to-blue-700",
      neonColor: "blue",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/50",
      glowColor: "shadow-blue-500/50",
      items: [
        {
          title: "웹사이트 보호 솔루션",
          description: [
            "귀사의 웹사이트 내에서 딥웹 탐지를 수행하며, 사이버 공격 피해 여부와 악용 여부를 실시간으로 모니터링합니다.",
            "웹쉘 탐지 및 대응 기능을 통해 악성 코드 삽입과 같은 공격으로부터 웹사이트를 안전하게 지킵니다."
          ]
        }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* 게임 스타일 배경 효과 */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-cyan-900/10 to-black"></div>
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(0, 212, 255, 0.1) 0%, transparent 50%),
                            radial-gradient(circle at 80% 80%, rgba(0, 136, 255, 0.1) 0%, transparent 50%)`
        }}></div>
        {/* 스캔라인 효과 */}
        <div className="absolute inset-0 opacity-30" style={{
          background: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 212, 255, 0.03) 2px,
            rgba(0, 212, 255, 0.03) 4px
          )`
        }}></div>
      </div>

      <Header />
      
      <section className="relative pt-32 pb-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Hero Section - 게임 스타일 */}
          <div className="text-center mb-20">
            <div className="inline-block relative mb-8">
              
            </div>
            <div className="relative inline-block">
              <p className="text-xl md:text-2xl text-cyan-300 font-semibold max-w-3xl mx-auto leading-relaxed tracking-wider"
                 style={{ textShadow: '0 0 10px rgba(0, 212, 255, 0.5)' }}>
                혁신적인 딥웹 탐지 기술로 숨겨진 위협을 찾아내어 안전한 디지털 환경을 제공합니다
              </p>
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
            </div>
          </div>

          {/* Solutions Grid - 게임 스타일 카드 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            {solutions.map((solution, index) => (
              <div
                key={solution.id}
                className="relative group"
              >
                  <Card 
                  className={`
                    backdrop-blur-sm border-2 ${solution.borderColor} ${solution.bgColor}
                    transition-all duration-500
                    transform hover:-translate-y-3 hover:scale-105 hover:rotate-1
                    relative overflow-hidden group
                  `}
                  style={{
                    boxShadow: `0 0 20px ${solution.neonColor === 'red' ? 'rgba(239, 68, 68, 0.3)' : 
                               solution.neonColor === 'cyan' ? 'rgba(6, 182, 212, 0.3)' : 
                               'rgba(59, 130, 246, 0.3)'}`
                  }}
                  onMouseEnter={(e) => {
                    if (solution.neonColor === 'red') {
                      e.currentTarget.style.boxShadow = '0 0 40px rgba(239, 68, 68, 0.8), 0 0 60px rgba(239, 68, 68, 0.4)'
                    } else if (solution.neonColor === 'cyan') {
                      e.currentTarget.style.boxShadow = '0 0 40px rgba(6, 182, 212, 0.8), 0 0 60px rgba(6, 182, 212, 0.4)'
                    } else {
                      e.currentTarget.style.boxShadow = '0 0 40px rgba(59, 130, 246, 0.8), 0 0 60px rgba(59, 130, 246, 0.4)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (solution.neonColor === 'red') {
                      e.currentTarget.style.boxShadow = '0 0 20px rgba(239, 68, 68, 0.3)'
                    } else if (solution.neonColor === 'cyan') {
                      e.currentTarget.style.boxShadow = '0 0 20px rgba(6, 182, 212, 0.3)'
                    } else {
                      e.currentTarget.style.boxShadow = '0 0 20px rgba(59, 130, 246, 0.3)'
                    }
                  }}
                >
                  {/* 스캔라인 효과 */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                       style={{
                         background: `linear-gradient(
                           transparent 50%,
                           ${solution.neonColor === 'red' ? 'rgba(239, 68, 68, 0.1)' : 
                             solution.neonColor === 'cyan' ? 'rgba(0, 212, 255, 0.1)' : 
                             'rgba(59, 130, 246, 0.1)'} 50%
                         )`,
                         backgroundSize: '100% 4px',
                         animation: 'scan 3s linear infinite'
                       }}></div>
                  
                  {/* 코너 장식 */}
                  <div className={`absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 ${solution.neonColor === 'red' ? 'border-red-400' : 'border-cyan-400'}`}></div>
                  <div className={`absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 ${solution.neonColor === 'red' ? 'border-red-400' : 'border-cyan-400'}`}></div>
                  <div className={`absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 ${solution.neonColor === 'red' ? 'border-red-400' : 'border-cyan-400'}`}></div>
                  <div className={`absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 ${solution.neonColor === 'red' ? 'border-red-400' : 'border-cyan-400'}`}></div>
                  
                  <CardHeader className="pb-6 relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <Badge 
                        variant="outline" 
                        className={`text-2xl font-black px-4 py-2 bg-gradient-to-r ${solution.color} text-white border-0 shadow-lg`}
                        style={{
                          boxShadow: `0 0 15px ${solution.neonColor === 'red' ? 'rgba(239, 68, 68, 0.8)' : 
                                     solution.neonColor === 'cyan' ? 'rgba(6, 182, 212, 0.8)' : 
                                     'rgba(59, 130, 246, 0.8)'}`
                        }}
                      >
                        {solution.id}
                      </Badge>
                      <div 
                        className={`p-4 rounded-xl bg-gradient-to-br ${solution.color} group-hover:scale-125 group-hover:rotate-12 transition-all duration-300 shadow-lg`}
                        style={{
                          boxShadow: `0 0 20px ${solution.neonColor === 'red' ? 'rgba(239, 68, 68, 0.6)' : 
                                     solution.neonColor === 'cyan' ? 'rgba(6, 182, 212, 0.6)' : 
                                     'rgba(59, 130, 246, 0.6)'}`
                        }}
                      >
                        <solution.icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <h2 className="text-3xl font-black text-white text-center tracking-wider group-hover:transition-all"
                        style={{ 
                          textShadow: solution.neonColor === 'red' ? '0 0 10px rgba(239, 68, 68, 0.5)' :
                                     solution.neonColor === 'cyan' ? '0 0 10px rgba(0, 212, 255, 0.5)' :
                                     '0 0 10px rgba(59, 130, 246, 0.5)'
                        }}>
                      {solution.title}
                    </h2>
                  </CardHeader>

                  <CardContent className="space-y-6 relative z-10">
                    {solution.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="space-y-4">
                        <h3 className={`text-xl font-bold border-l-4 pl-4 ${
                          solution.neonColor === 'red' ? 'text-red-300 border-red-400' :
                          solution.neonColor === 'cyan' ? 'text-cyan-300 border-cyan-400' :
                          'text-blue-300 border-blue-400'
                        }`}
                            style={{ 
                              textShadow: solution.neonColor === 'red' ? '0 0 8px rgba(239, 68, 68, 0.6)' :
                                         solution.neonColor === 'cyan' ? '0 0 8px rgba(6, 182, 212, 0.6)' :
                                         '0 0 8px rgba(59, 130, 246, 0.6)'
                            }}>
                          {item.title}
                        </h3>
                        <div className="space-y-3">
                          {item.description.map((desc, descIndex) => (
                            <div key={descIndex} className="flex items-start gap-3">
                              <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 animate-pulse ${
                                solution.neonColor === 'red' ? 'bg-red-400' :
                                solution.neonColor === 'cyan' ? 'bg-cyan-400' :
                                'bg-blue-400'
                              }`}
                                   style={{ 
                                     boxShadow: solution.neonColor === 'red' ? '0 0 8px rgba(239, 68, 68, 0.8)' :
                                               solution.neonColor === 'cyan' ? '0 0 8px rgba(6, 182, 212, 0.8)' :
                                               '0 0 8px rgba(59, 130, 246, 0.8)'
                                   }}></div>
                              <p className="text-gray-300 leading-relaxed text-sm">
                                {desc}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          {/* Statistics - 게임 스타일 */}
          <div className="mt-16">
            <div className="relative bg-black/50 backdrop-blur-sm rounded-2xl border-2 border-cyan-400/50 p-8"
                 style={{
                   boxShadow: '0 0 30px rgba(6, 182, 212, 0.3), inset 0 0 30px rgba(6, 182, 212, 0.1)'
                 }}>
              {/* 코너 장식 */}
              <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-cyan-400"></div>
              <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-cyan-400"></div>
              <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-cyan-400"></div>
              <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-cyan-400"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                {[
                  { value: "5,000만", label: "일일 URL 수집", color: "text-cyan-400" },
                  { value: "1,200만+", label: "도메인 분석", color: "text-cyan-400" },
                  { value: "24/7", label: "실시간 모니터링", color: "text-cyan-400" }
                ].map((stat, index) => (
                  <div key={index} className="text-center relative">
                    <div className={`text-5xl font-black ${stat.color} mb-2 tracking-tighter`}>
                      {stat.value}
                    </div>
                    <div className="text-gray-300 text-lg font-semibold tracking-wider">{stat.label}</div>
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* System Architecture - 게임 스타일 */}
          <div className="mt-20">
            <h2 className="text-5xl font-black text-white text-center mb-12 relative inline-block">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                시스템 아키텍처
              </span>
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 딥웹 탐지 시스템 */}
              <Card className="relative backdrop-blur-sm border-2 border-cyan-400/50 bg-cyan-500/10 hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105"
                    style={{
                      boxShadow: '0 0 20px rgba(6, 182, 212, 0.3)'
                    }}>
                <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-cyan-400"></div>
                <div className="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-cyan-400"></div>
                <div className="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-cyan-400"></div>
                <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-cyan-400"></div>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-400 to-cyan-600">
                      <Search className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-black text-white tracking-wider">딥웹 탐지 시스템</h3>
                  </div>
                  <p className="text-cyan-300 text-sm font-bold tracking-wider">고속 탐지</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-gray-300 text-sm">
                    분산 네트워크를 통한 고속 딥웹 탐지로 숨겨진 위협을 실시간으로 탐지합니다.
                  </p>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Shield className="w-4 h-4 text-green-400" />
                    <span>보안 검증</span>
                    <Shield className="w-4 h-4 text-red-400 ml-4" />
                    <span>위협 탐지</span>
                  </div>
                </CardContent>
              </Card>

              {/* 분산병렬 수집·저장 시스템 */}
              <Card className="relative backdrop-blur-sm border-2 border-blue-400/50 bg-blue-500/10 hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105"
                    style={{
                      boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)'
                    }}>
                <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-blue-400"></div>
                <div className="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-blue-400"></div>
                <div className="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-blue-400"></div>
                <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-blue-400"></div>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600">
                      <Network className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-black text-white tracking-wider">분산병렬 수집·저장 시스템</h3>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-gray-300 text-sm mb-3">
                    대규모 데이터를 분산 병렬 처리로 효율적으로 수집하고 저장합니다.
                  </p>
                  <div className="space-y-2 text-xs text-gray-400">
                    {["DNS-Server-URL", "HTML JavaScript", "File Download", "웹 취약점(웹서버, CA, 웹에디터)"].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* sLLM 기반 위협 인텔리전스 시스템 */}
              <Card className="relative backdrop-blur-sm border-2 border-purple-400/50 bg-purple-500/10 hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105"
                    style={{
                      boxShadow: '0 0 20px rgba(168, 85, 247, 0.3)'
                    }}>
                <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-purple-400"></div>
                <div className="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-purple-400"></div>
                <div className="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-purple-400"></div>
                <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-purple-400"></div>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-black text-white tracking-wider">sLLM 기반 위협 인텔리전스</h3>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-gray-300 text-sm">
                    소형 대규모 언어 모델을 활용한 위협 인텔리전스로 사이버 위협을 분석하고 대응합니다.
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    <div className="p-2 rounded-lg bg-white/5 border border-purple-400/20">
                      <Database className="w-4 h-4 text-purple-400" />
                    </div>
                    <span className="text-xs text-gray-400 font-mono">Cyber Threat Intelligence</span>
                  </div>
                </CardContent>
              </Card>

              {/* 안정적인 빅데이터 시스템 */}
              <Card className="relative backdrop-blur-sm border-2 border-green-400/50 bg-green-500/10 hover:shadow-2xl hover:shadow-green-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105"
                    style={{
                      boxShadow: '0 0 20px rgba(34, 197, 94, 0.3)'
                    }}>
                <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-green-400"></div>
                <div className="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-green-400"></div>
                <div className="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-green-400"></div>
                <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-green-400"></div>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-green-400 to-green-600">
                      <Cloud className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-black text-white tracking-wider">안정적인 빅데이터 시스템</h3>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-gray-300 text-sm mb-3">
                    안정적이고 확장 가능한 빅데이터 처리 파이프라인을 제공합니다.
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {["BigData Collection", "Batch Processing", "BigData Insertion", "BigData Query"].map((item, idx) => (
                      <div key={idx} 
                           className="p-2 bg-white/5 rounded border border-green-400/20 text-center text-gray-300 font-mono">
                        {item}
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 p-2 bg-white/5 rounded border border-green-400/20 text-center text-xs text-gray-300 font-mono">
                    BigData Indexing/Partitioning
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Product Lineup Section */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-5xl font-black text-white mb-4 relative inline-block">
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  올빼미 제품라인
                </span>
                <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
              </h2>
              <p className="text-gray-300 text-lg mt-4">
                딥웹기반의 위협을 탐지, 실시간 신규 위협 탐지, sLM기반 경량 구성
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* TI (Threat Intelligence) */}
              <Card className="relative backdrop-blur-sm border-2 border-cyan-400/50 bg-cyan-500/10 hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105"
                    style={{
                      boxShadow: '0 0 20px rgba(6, 182, 212, 0.3)'
                    }}>
                <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-cyan-400"></div>
                <div className="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-cyan-400"></div>
                <div className="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-cyan-400"></div>
                <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-cyan-400"></div>
                <CardHeader>
                  <div className="flex flex-col items-center gap-4 mb-4">
                    <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-400 to-cyan-600">
                      <Activity className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-2xl font-black text-white tracking-wider">올빼미 TI</h3>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-white/5 rounded-lg border border-cyan-400/20 p-4">
                    <div className="text-center">
                      <h4 className="text-lg font-bold text-white mb-2">위협 인텔리전스</h4>
                      <p className="text-gray-300 text-xs">(실시간 위협 정보 제공)</p>
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-lg border border-cyan-400/20 p-4">
                    <h4 className="text-sm font-bold text-cyan-300 mb-2">고객</h4>
                    <p className="text-gray-300 text-xs leading-relaxed">
                      기업, 보안 전문가
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* SWG (Secure Web Gateway) */}
              <Card className="relative backdrop-blur-sm border-2 border-blue-400/50 bg-blue-500/10 hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105"
                    style={{
                      boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)'
                    }}>
                <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-blue-400"></div>
                <div className="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-blue-400"></div>
                <div className="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-blue-400"></div>
                <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-blue-400"></div>
                <CardHeader>
                  <div className="flex flex-col items-center gap-4 mb-4">
                    <div className="p-4 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600">
                      <Shield className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-2xl font-black text-white tracking-wider">올빼미 SWG</h3>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-white/5 rounded-lg border border-blue-400/20 p-4">
                    <div className="text-center">
                      <h4 className="text-lg font-bold text-white mb-2">보안 웹 게이트웨이</h4>
                      <p className="text-gray-300 text-xs">(웹 트래픽 보안 통제)</p>
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-lg border border-blue-400/20 p-4">
                    <h4 className="text-sm font-bold text-blue-300 mb-2">고객</h4>
                    <p className="text-gray-300 text-xs leading-relaxed">
                      기업, 조직
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* WALL */}
              <Card className="relative backdrop-blur-sm border-2 border-purple-400/50 bg-purple-500/10 hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105"
                    style={{
                      boxShadow: '0 0 20px rgba(168, 85, 247, 0.3)'
                    }}>
                <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-purple-400"></div>
                <div className="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-purple-400"></div>
                <div className="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-purple-400"></div>
                <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-purple-400"></div>
                <CardHeader>
                  <div className="flex flex-col items-center gap-4 mb-4">
                    <div className="p-4 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600">
                      <Lock className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-2xl font-black text-white tracking-wider">올빼미 WALL</h3>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-white/5 rounded-lg border border-purple-400/20 p-4">
                    <div className="text-center">
                      <h4 className="text-lg font-bold text-white mb-2">웹 방화벽</h4>
                      <p className="text-gray-300 text-xs">(웹사이트 보호 솔루션)</p>
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-lg border border-purple-400/20 p-4">
                    <h4 className="text-sm font-bold text-purple-300 mb-2">고객</h4>
                    <p className="text-gray-300 text-xs leading-relaxed">
                      웹사이트 운영 기업
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Mobile */}
              <Card className="relative backdrop-blur-sm border-2 border-green-400/50 bg-green-500/10 hover:shadow-2xl hover:shadow-green-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105"
                    style={{
                      boxShadow: '0 0 20px rgba(34, 197, 94, 0.3)'
                    }}>
                <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-green-400"></div>
                <div className="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-green-400"></div>
                <div className="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-green-400"></div>
                <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-green-400"></div>
                <CardHeader>
                  <div className="flex flex-col items-center gap-4 mb-4">
                    <div className="p-4 rounded-xl bg-gradient-to-br from-green-400 to-green-600">
                      <div className="flex items-center gap-2">
                        <Smartphone className="w-6 h-6 text-white" />
                        <Laptop className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div className="text-center">
                      <h3 className="text-2xl font-black text-white tracking-wider">올빼미 Mobile</h3>
                      <p className="text-green-300 text-xs font-bold mt-1">(PC/Mobile)</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-white/5 rounded-lg border border-green-400/20 p-4">
                    <div className="text-center">
                      <h4 className="text-lg font-bold text-white mb-2">브라우저 익스텐션</h4>
                      <p className="text-gray-300 text-xs">(사용자 PC, 모바일에서 악성URL 탐지)</p>
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-lg border border-green-400/20 p-4">
                    <h4 className="text-sm font-bold text-green-300 mb-2">고객</h4>
                    <p className="text-gray-300 text-xs leading-relaxed">
                      통신사, 금융권 개인(통신사 연계 서비스)
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </div>
  )
}

export default OlpemiSolutionsPage
