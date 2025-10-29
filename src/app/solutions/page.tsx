"use client"

import { Shield, Eye, Zap, Globe, Search, Lock } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

import { Header } from "@/components/header"


const OlpemiSolutionsPage = () => {
  const solutions = [
    {
      id: "01",
      title: "차단",
      icon: Shield,
      color: "from-red-500 to-red-700",
      bgColor: "bg-red-500/10",
      borderColor: "border-red-500/30",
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
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/30",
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
      color: "from-green-500 to-green-700",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/30",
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
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20">
      <Header />
      <section className="pt-24 pb-16 px-4 md:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white">
                올빼미 위협 인텔리전스
              </h1>
            </div>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            혁신적인 딥웹 탐지 기술로 숨겨진 위협을 찾아내어 안전한 디지털 환경을 제공합니다
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <Card 
              key={solution.id}
              className={`
                backdrop-blur-sm border-2 ${solution.borderColor} ${solution.bgColor} 
                hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500
                transform hover:-translate-y-2 group
              `}
            >
              <CardHeader className="pb-6">
                <div className="flex items-center justify-between mb-4">
                  <Badge 
                    variant="outline" 
                    className={`text-2xl font-bold px-4 py-2 bg-gradient-to-r ${solution.color} text-white border-0`}
                  >
                    {solution.id}
                  </Badge>
                  <div className={`p-3 rounded-full bg-gradient-to-br ${solution.color} group-hover:scale-110 transition-transform duration-300`}>
                    <solution.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-white text-center">
                  {solution.title}
                </h2>
              </CardHeader>

              <CardContent className="space-y-6">
                {solution.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="space-y-4">
                    <h3 className="text-xl font-semibold text-cyan-300 border-l-4 border-cyan-400 pl-4">
                      {item.title}
                    </h3>
                    <div className="space-y-3">
                      {item.description.map((desc, descIndex) => (
                        <div key={descIndex} className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                          <p className="text-gray-300 leading-relaxed">
                            {desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Statistics */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
            <div className="text-4xl font-bold text-cyan-400 mb-2">5,000만</div>
            <div className="text-gray-300">일일 URL 수집</div>
          </div>
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
            <div className="text-4xl font-bold text-blue-400 mb-2">1,200만+</div>
            <div className="text-gray-300">도메인 분석</div>
          </div>
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
            <div className="text-4xl font-bold text-green-400 mb-2">24/7</div>
            <div className="text-gray-300">실시간 모니터링</div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-cyan-600/20 to-blue-600/20 backdrop-blur-sm rounded-2xl p-8 border border-cyan-400/30">
            <h3 className="text-2xl font-bold text-white mb-4">
              올빼미와 함께 더 안전한 디지털 세상을 만들어보세요
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              혁신적인 위협 탐지 기술로 숨겨진 위험으로부터 보호받으세요
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl">
                무료 체험하기
              </button>
              <button className="px-8 py-3 border-2 border-cyan-400 text-cyan-400 rounded-lg font-semibold hover:bg-cyan-400 hover:text-white transition-all duration-300">
                자세히 알아보기
              </button>
            </div>
          </div>
        </div>
      </div>
      </section>
    </div>
  )
}

export default OlpemiSolutionsPage
