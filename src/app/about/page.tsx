import { Header } from "@/components/header"
import { ScrollSection } from "@/components/scroll-section"
import { HistorySection } from "@/components/history-section"

export default function Home() {
  const sentences = [
    {
      text: "AI로 지키는 디지털 세상",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80",
    },
    {
      text: "우리의 미션은 신뢰할 수 있는 보안 서비스를 \n제공하여 고객의 소중한 데이터와 프라이버시를 지키는 것입니다.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&q=80",
    },
    {
      text: "우리의 비전은 모든 사람들이 안전하게 디지털\n세상을 탐험할 수 있는 환경을 만드는 것입니다.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80",
    },
    {
      text: "이를 위해 우리는 디지털 체인 원리를 이용한\n은닉탐지 원천 기술을 활용해 악성 웹을 감지하고 차단하는 혁신적인 보안 솔루션을 개발합니다.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80",
    },
  ]

  const histories = [
    {
      year: "2024 ~",
      items: [
        { month: "2024.06", content: "중소기업 스마트서비스 지원사업 선정" },
        { month: "2024.06", content: "한국인터넷진흥원 AI 보안시제품 개발 R&D" },
        { month: "2024.05", content: "올빼미 GS(Good Software) 1등급" },
        { month: "2024.05", content: "중소기업벤처부 창업성장디딤돌 R&D 선정" },
        { month: "2024.05", content: "중소기업 클라우드서비스 보급 확산사업 선정" },
        { month: "2024.03", content: "ISO 9001, 14001 인증" },
      ],
    },
    {
      year: "2023",
      items: [
        { month: "2023.12", content: "한국데이터진흥원 데이터바우처 공급기업 선정" },
        { month: "2023.11", content: "국내 특허 1 건 및 국제 PCT 1건 출원" },
        { month: "2023.11", content: "중소기업 R&D 역량제고 연구기획 지원 과제 선정" },
        { month: "2023.11", content: "고대크림슨 해외출원 지원 기업 선정" },
        { month: "2023.08", content: "SBA 서울혁신챌린지(예선) 선정" },
        { month: "2023.08", content: "굿 스타트업 대상 AI 보안솔루션 부문" },
        { month: "2023.07", content: "특허 악성코드 탐지를 위한 시스템 API의 최적 경로 도출 방법 및 시스템 출원" },
        { month: "2023.07", content: "KISA 사이버보안 AI 빅데이터 고도화 계약" },
        { month: "2023.06", content: "KISA 침해사고 분석대응 통합관리시스템 구축 ISP" },
        { month: "2023.05", content: "K-스타트업 정보보호 성장기업 도약 지원 선정" },
        { month: "2023.04", content: "중소벤처기업부 초기창업패키지 지원 기업 선정" },
        { month: "2023.04", content: "중소벤처기업부 창업진흥원 창업중심대학 최우수 평가" },
        { month: "2023.03", content: "클라우드 기반 개발환경 모의실사 수행" },
        { month: "2023.02", content: "벤처기업 인증" },
      ],
    },
    {
      year: "2022",
      items: [
        { month: "2022.12", content: "기업부설연구소 설립" },
        { month: "2022.12", content: "KISA C-TAS 사이버위협정보공유 회원사" },
        { month: "2022.12", content: "한국데이터진흥원 데이터바우처 공급기업 선정" },
        { month: "2022.11", content: "ETRI 오픈소스 검증도구 서버 보안 프로젝트 계약" },
        { month: "2022.10", content: "고려대 정보보호대학원 위협인텔리전스 공동연구 협약" },
        { month: "2022.10", content: "이글루코퍼레이션 금융보안관제 프로젝트 계약 (22.10~)" },
        { month: "2022.07", content: "중소벤처기업부 창업진흥원 창업중심대학 지원 선정" },
        { month: "2022.06", content: "특허 링크 특성 분석 기반의 비정상 컨텐츠 탐지 방법 출원" },
        { month: "2022.05", content: "(주)포테이토넷 설립" },
      ],
    },
  ]

  return (
    <main className="bg-black">
      <ScrollSection sentences={sentences} />
      <HistorySection histories={histories} />
    </main>
  )
}