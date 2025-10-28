"use client"

import { Button } from "@/components/ui/button"
import { ChevronDown, Shield, Eye, Zap } from "lucide-react"

// 커스텀 애니메이션 스타일
const customPingStyle = `
  @keyframes customPing {
    0% {
      opacity: 0;
      transform: scale(0.8);
    }
    20% {
      opacity: 1;
      transform: scale(1);
    }
    80% {
      opacity: 1;
      transform: scale(1);
    }
    100% {
      opacity: 0;
      transform: scale(1.2);
    }
  }
`

// 스타일을 head에 추가
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style')
  styleElement.textContent = customPingStyle
  if (!document.head.querySelector('style[data-custom-ping]')) {
    styleElement.setAttribute('data-custom-ping', 'true')
    document.head.appendChild(styleElement)
  }
}

// 올빼미 아이콘 컴포넌트
const OlpemiOwlIcon = ({ size = 96, className = "" }) => (
  <img 
    src="/olpemi_img.png" 
    alt="OLPEMI Owl Logo"
    width={size}
    height={size}
    className={className}
  />
)

interface DeepWebOverlayProps {
  scrollProgress: number
}

export default function DeepWebOverlay({ scrollProgress }: DeepWebOverlayProps) {
  const surfaceOpacity = 1 - scrollProgress * 1.5
  const deepOpacity = scrollProgress * 1.5

  return ( 
    <div className="absolute inset-0 pointer-events-none">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between pointer-events-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 border-2 border-primary rounded-sm flex items-center justify-center">
            <span className="text-primary font-mono text-sm font-bold">D</span>
          </div>
          <span className="text-foreground font-mono text-lg tracking-wider">DEEP WEB</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#explore"
            className="text-muted-foreground hover:text-primary transition-colors text-sm tracking-wide"
          >
            탐색
          </a>
          <a
            href="#layers"
            className="text-muted-foreground hover:text-primary transition-colors text-sm tracking-wide"
          >
            레이어
          </a>
          <a href="#about" className="text-muted-foreground hover:text-primary transition-colors text-sm tracking-wide">
            소개
          </a>
        </nav>

        <Button
          variant="outline"
          className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
        >
          시작하기
        </Button>
      </header>

      {/* Main Hero Text - with fade transition */}
      {scrollProgress < 0.45 && (
        <div className={`absolute inset-0 flex items-start justify-start pointer-events-auto pt-[25vh] pl-[10vw] transition-opacity duration-1000 ${
          scrollProgress >= 0.35 ? 'opacity-0' : 'opacity-100'
        }`}>
          <div className="text-left max-w-4xl">
            {/* Main Title */}
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
              세계최초 딥웹 탐지기업
            </h1>
            
            {/* Description */}
            <p className="text-xl md:text-2xl text-white leading-relaxed max-w-2xl">
              PotatoNet은 인터넷에서 숨겨진 악성코드를 찾는 
              <span className="text-cyan-400 font-semibold"> 위협 인텔리전스</span> 기술로 
              국내외 웹사이트 전체를 안전하게 보호합니다
            </p>
          </div>
        </div>
      )}

       {/* All Sections - 35% to 100% scroll with fade */}
       {scrollProgress >= 0.35 && scrollProgress < 1.0 && (
         <div className={`absolute inset-0 flex items-center justify-center pointer-events-auto transition-opacity duration-1000 ${
           scrollProgress >= 0.9 ? 'opacity-0' : 'opacity-100'
         }`}>
          <div className="text-center max-w-7xl relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              {/* Section 1 - 왼쪽 가운데 */}
              <div className={`backdrop-blur-sm rounded-lg p-6 border transition-all duration-1000 ${
                scrollProgress >= 0.38 && scrollProgress < 0.53 
                  ? 'bg-white/10 border-white/50 shadow-lg shadow-white/20' 
                  : 'bg-gray-900/20 border-white/20'
              } ${scrollProgress >= 0.38 ? 'opacity-100' : 'opacity-0'}`}>
                <h3 className="text-2xl md:text-3xl font-bold text-red-300 mb-6 text-left">
                  숨겨진 웹 악성코드, <br />
                  왜 탐지하지 못할까?
                </h3>
                  <div className="space-y-4">
                    <p className="text-base md:text-lg text-white leading-relaxed">
                      숨겨진 악성코드를 공개된 정상 콘텐츠처럼 탐색
                    </p>
                    <p className="text-base md:text-lg text-white leading-relaxed">
                      숨은 악성코드 탐지하지 못해 과거 탐지이력에 의존하여 신규탐지 실패, 속도 저하
                    </p>
                    <p className="text-base md:text-lg text-white leading-relaxed">
                      웹 기반 사이버공격을 예방하지 못하고 사이버 피해 가중됨
                    </p>
                  </div>
              </div>

              {/* 빈 공간 - 가운데 위 */}
              <div></div>

              {/* Section 3 - 오른쪽 위 */}
              <div className={`backdrop-blur-sm rounded-lg p-6 border transition-all duration-1000 ${
                scrollProgress >= 0.5 && scrollProgress < 0.65 
                  ? 'bg-white/10 border-white/50 shadow-lg shadow-white/20' 
                  : 'bg-gray-900/20 border-white/20'
              } ${scrollProgress >= 0.5 ? 'opacity-100' : 'opacity-0'}`}>
                <h3 className="text-2xl md:text-3xl font-bold text-blue-300 mb-6 text-left">
                  빠르고 효율적인 <br /> 
                  웹 악성코드 탐지
                </h3>
                  <div className="space-y-4">
                    <p className="text-base md:text-lg text-white leading-relaxed">
                      분산병렬처리로 일일 최대 URL 5,000만건 수집
                    </p>
                    <p className="text-base md:text-lg text-white leading-relaxed">
                      신규 악성 웹의 분석 시간을 획기적으로 단축(0.004sec)
                    </p>
                    <p className="text-base md:text-lg text-white leading-relaxed">
                      웹 기반 사이버 공격을 선제적으로 예방하고 사이버 피해를 최소
                    </p>
                  </div>
              </div>

              {/* 빈 공간들 */}
              <div></div>
              <div></div>
              <div></div>
              <div></div>

              {/* Section 2 - 가운데 아래 */}
              <div className={`backdrop-blur-sm rounded-lg p-6 border transition-all duration-1000 ${
                scrollProgress >= 0.53 && scrollProgress < 0.68 
                  ? 'bg-white/10 border-white/50 shadow-lg shadow-white/20' 
                  : 'bg-gray-900/20 border-white/20'
              } ${scrollProgress >= 0.53 ? 'opacity-100' : 'opacity-0'}`}>
                <h3 className="text-2xl md:text-3xl font-bold text-blue-300 mb-6 text-left">
                  디지털체인 원리 기반 <br />
                  은닉탐지
                </h3>
                  <div className="space-y-4">
                    <p className="text-base md:text-lg text-white leading-relaxed">
                      디지털환경에서 컨텐츠 간에는 상호 연결된 디지털체인 원리로 동작
                    </p>
                    <p className="text-base md:text-lg text-white leading-relaxed">
                      은닉 특성을 이용하여 월등한 신규 탐지 성능
                    </p>
                  </div>
              </div>

              {/* 빈 공간 - 오른쪽 아래 */}
              <div></div>
            </div>
          </div>
        </div>
      )}

       {/* Final Section - OLPEMI 소개 (100% 이후) */}
       {scrollProgress >= 1.0 && (
         <div className={`absolute inset-0 flex items-center justify-center pointer-events-auto transition-opacity duration-1000 ${
           scrollProgress >= 1.0 ? 'opacity-100' : 'opacity-0'
         }`}>
          <div className="max-w-7xl w-full px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
             {/* 왼쪽: 로고/아이콘 영역 */}
             <div className="flex flex-col items-center justify-center text-center">
               {/* AI 올빼미 아이콘 */}
               <div className="relative mb-8 -mt-8">
                 <div className="w-40 h-40 rounded-full p-3 shadow-2xl shadow-amber-500/10" style={{backgroundColor: '#10122D'}}>
                   <div className="w-full h-full bg-white/5 backdrop-blur-sm rounded-full flex items-center justify-center relative overflow-hidden">
                     {/* 올빼미 아이콘 */}
                     <div className="relative z-10">
                       <OlpemiOwlIcon size={150} className="text-white drop-shadow-lg" />
                     </div>
                     
                     {/* 배경 효과 */}
                     <div className="absolute inset-0 opacity-0">
                       <div className="absolute top-4 left-4 w-2 h-2 bg-white rounded-full"></div>
                       <div className="absolute top-8 right-6 w-1 h-1 bg-cyan-300 rounded-full"></div>
                       <div className="absolute bottom-6 left-8 w-1.5 h-1.5 bg-blue-300 rounded-full"></div>
                     </div>
                   </div>
                 </div>
                 
                 {/* 회전하는 링 애니메이션 */}
                 <div className="absolute inset-0 border-2 border-amber-300/10 rounded-full animate-spin" 
                      style={{animationDuration: '8s'}}></div>
                 <div className="absolute inset-1 border border-orange-300/15 rounded-full animate-spin" 
                      style={{animationDuration: '6s', animationDirection: 'reverse'}}></div>
               </div>

              {/* 기술 특허 뱃지들 */}
              <div className="flex flex-wrap justify-center gap-3 mb-6">
                <div className="px-4 py-2 bg-cyan-500/20 border border-cyan-400/50 rounded-full text-sm text-cyan-300 backdrop-blur-sm">
                  원천기술 관련 특허 국내 6개
                </div>
                <div className="px-4 py-2 bg-blue-500/20 border border-blue-400/50 rounded-full text-sm text-blue-300 backdrop-blur-sm">
                  해외 3개 출원
                </div>
              </div>
            </div>

            {/* 오른쪽: 텍스트 내용 */}
            <div className="text-left space-y-8">
              <div>
                <p className="text-lg text-cyan-400 font-semibold tracking-wider mb-2">
                  Threat Intelligence Solution
                </p>
                <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 bg-gradient-to-r from-white via-cyan-200 to-blue-300 bg-clip-text text-transparent">
                  OLPEMI
                </h1>
              </div>

              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-8 leading-tight">
                혁신적인 은닉탐지원천기술 - 올빼미
              </h2>

              <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
                <p>
                  <span className="text-red-400 font-semibold">공격자가 숨겨둔 랜섬웨어, 나타났다 사라지는 피싱 사이트!</span><br />
                  두더지를 잡는 <span className="text-blue-400 font-semibold">올빼미</span> 처럼 인터넷 구석구석 숨겨진 악성코드를
                  탐지하여 <span className="text-white"><br />숨겨진 인터넷 위험으로부터</span>
                  <span className="text-green-400 font-bold"> 보호해드리겠습니다.</span>
                </p>

               
              </div>

              {/* CTA 버튼 */}
              <div className="pt-6">
                <Button 
                  className="bg-gray-700 hover:bg-gray-600 text-gray-200 hover:text-white px-8 py-3 text-lg font-semibold border border-gray-600 hover:border-gray-500 transition-all duration-300"
                >
                  OLPEMI 체험하기
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Right Tags */}
      <div className="absolute bottom-8 right-8 pointer-events-auto">
        <div className="text-right">
          <p className="text-sm text-gray-400 font-mono tracking-wider">
            위협인텔리전스 | AI 빅데이터 개발 | 보안서비스
          </p>
        </div>
      </div>

      {scrollProgress < 0.1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-auto animate-bounce">
          <span className="text-xs text-muted-foreground tracking-widest">스크롤</span>
          <ChevronDown className="w-5 h-5 text-primary" />
        </div>
      )}

      {/* Corner decorations */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-primary/20" />
      <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-primary/20" />
      <div className="absolute bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-primary/20" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-primary/20" />
    </div>
  )
}
