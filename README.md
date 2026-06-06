# Weather App

OpenWeather API를 사용한 날씨 정보 조회 웹 애플리케이션

## 기술 스택

- **Frontend / Backend**: Next.js 12
- **API**: GraphQL (apollo-server-micro)
- **Client**: Apollo Client 3
- **스타일**: CSS Modules (Pretendard 폰트)
- **날씨 API**: OpenWeatherMap API

## 설정 및 실행 방법

### 1. 저장소 클론

```bash
git clone <repository-url>
cd weather-app
```

### 2. 의존성 설치

```bash
npm install
```

### 3. 환경변수 설정

`.env.local.example`을 복사하여 `.env.local`을 생성하고 OpenWeather API 키를 입력합니다.

```bash
cp .env.local.example .env.local
```

`.env.local` 파일 내용:
```
OPENWEATHER_API_KEY=여기에_API_키_입력
```

> API 키는 [https://openweathermap.org/api](https://openweathermap.org/api) 에서 무료 발급 가능합니다.

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

### 5. 프로덕션 빌드

```bash
npm run build
npm run start
```

## 페이지 구조

| URL | 설명 |
|-----|------|
| `localhost:3000` | 메인 페이지 (도시 선택) |
| `localhost:3000/Seoul` | 서울 날씨 상세 |
| `localhost:3000/Tokyo` | 도쿄 날씨 상세 |
| `localhost:3000/Paris` | 파리 날씨 상세 |
| `localhost:3000/London` | 런던 날씨 상세 |
| `localhost:3000/api/graphql` | GraphQL Playground |

## 반응형 레이아웃

| 화면 너비 | 레이아웃                       |
|-----------|----------------------------|
| 1280px 이상 | 가운데 정렬 (max-width: 1280px) |
| 800px ~ 1280px | 100%- width                |
| 800px 미만 | 최소 800px 고정, 가로 스크롤        |

## 주요 구현 사항

- **GraphQL 백엔드**: `pages/api/graphql.js`에서 Apollo Server로 구현
- **코드 스플리팅**: `ForecastAccordion` 컴포넌트를 `next/dynamic`으로 동적 임포트
- **Module CSS**: 각 컴포넌트별 `*.module.css` 분리
- **Semantic HTML**: `<header>`, `<section>`, `<article>`, `<nav>`, `<figure>`, `<time>` 등 사용
- **ES6+**: Arrow function, destructuring, template literal, async/await, optional chaining 등
