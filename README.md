# PotatoNet Website

PotatoNet의 공식 웹사이트입니다. 딥웹 위협 인텔리전스 솔루션 **OLPEMI(올빼미)**를 소개하는 인터랙티브 웹 애플리케이션입니다.

## 📋 프로젝트 소개

이 웹사이트는 3D 그래픽과 스크롤 기반 인터랙션을 활용하여 딥웹의 개념과 위험성을 시각적으로 표현하고, OLPEMI 솔루션이 제공하는 보안 기능을 소개합니다.

### 주요 기능

- **3D 인터랙티브 빙산 시각화**: 스크롤에 따라 물 위/물 아래로 이동하며 딥웹의 깊이를 시각화
- **스크롤 기반 스토리텔링**: 단계별로 정보를 전달하는 인터랙티브 경험
- **다국어 지원**: 한국어/영어 자동 전환 기능
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 완벽 지원
- **커스텀 커서**: 도넛 모양의 독특한 커서 디자인

## 🛠 기술 스택

- **Framework**: [Next.js](https://nextjs.org) 15.5.6
- **React**: 19.0.0
- **3D Graphics**: 
  - [Three.js](https://threejs.org) ^0.180.0
  - [@react-three/fiber](https://github.com/pmndrs/react-three-fiber) ^9.4.0
  - [@react-three/drei](https://github.com/pmndrs/drei) ^10.7.6
- **Styling**: 
  - [Tailwind CSS](https://tailwindcss.com) ^4
  - [tw-animate-css](https://www.npmjs.com/package/tw-animate-css) ^1.4.0
- **Language**: TypeScript ^5
- **UI Components**: [Lucide React](https://lucide.dev) ^0.546.0

## 🚀 시작하기

### 필수 조건

- Node.js 18.0 이상
- npm, yarn, pnpm, 또는 bun

### 설치 및 실행

```bash
# 의존성 설치
npm install
# or
yarn install
# or
pnpm install

# 개발 서버 실행
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인하세요.

### 빌드

```bash
npm run build
npm run start
```

## 📁 프로젝트 구조

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # 메인 페이지 (3D 빙산 시각화)
│   ├── about/             # 회사소개 페이지
│   ├── solutions/         # 솔루션 페이지
│   ├── contact/           # 연락처 페이지
│   ├── team/              # 팀 소개 페이지
│   └── en/                # 영어 버전 페이지
├── components/
│   ├── Header.tsx         # 네비게이션 헤더
│   ├── footer.tsx         # 푸터
│   ├── iceberg.tsx        # 3D 빙산 컴포넌트
│   ├── deep-web-scene.tsx # 3D 씬 컨테이너
│   ├── deep-web-overlay.tsx # 2D 오버레이 요소
│   ├── scroll-camera.tsx  # 스크롤 기반 카메라 제어
│   └── ui/                # 재사용 가능한 UI 컴포넌트
├── contexts/
│   └── LanguageContext.tsx # 다국어 컨텍스트
└── globals.css            # 전역 스타일 (커스텀 커서 포함)
```

## 🎨 주요 특징

### 3D 빙산 시각화
- 물 위의 빙산: 공개 웹 (Surface Web)
- 물 아래 빙산: 딥웹 (Deep Web)
- 스크롤에 따라 카메라가 물 위에서 물 아래로 이동하며 둘의 관계를 시각화

### 인터랙티브 스크롤 경험
- 여러 섹션으로 나뉜 스크롤 기반 스토리텔링
- 각 섹션에서 정보 박스가 순차적으로 나타남
- OLPEMI 솔루션 소개 및 CTA 버튼

### 커스텀 커서
- 도넛 모양의 독특한 커서 디자인
- 호버 시 크기 자동 확대
- 흰색/파란색 색상 구분으로 기능별 커서 표시

## 🌐 페이지 구조

- `/` - 메인 페이지 (3D 빙산 인터랙션)
- `/about` - 회사 소개
- `/solutions` - OLPEMI 솔루션 상세 설명
- `/contact` - 연락처
- `/team` - 팀 소개
- `/en/*` - 영어 버전 페이지

## 📝 스크립트

- `npm run dev` - 개발 서버 실행
- `npm run build` - 프로덕션 빌드
- `npm run start` - 프로덕션 서버 실행
- `npm run lint` - ESLint 실행

## 📄 라이선스

MIT License - 자세한 내용은 [LICENSE.txt](LICENSE.txt) 파일을 참조하세요.

## 👥 기여자

- 함은아
- 황준하

---

**PotatoNet** - 딥웹 위협 인텔리전스 솔루션 OLPEMI
