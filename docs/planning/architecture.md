# 🔧 MC Meditation - 기술 아키텍처

> 기술 스택 및 시스템 아키텍처 정의

---

## 1. 기술 스택

### 1.1 프론트엔드

| 계층 | 기술 | 비고 |
|------|------|------|
| 프레임워크 | **Next.js 14+** (App Router) | SSR/SSG 지원 |
| 언어 | **TypeScript** | 타입 안전성 |
| 스타일링 | **Tailwind CSS** | 유틸리티 우선 |
| 상태 관리 | **Zustand** | 경량 상태 관리 |
| 오디오 | **Howler.js** 또는 **Web Audio API** | 오디오 재생 |
| PWA | **next-pwa** | 서비스 워커 (선택) |

### 1.2 백엔드

| 계층 | 기술 | 비고 |
|------|------|------|
| 서버 | **Next.js API Routes** | 서버리스 |
| 인증 | **NextAuth.js** | Google, Apple OAuth |
| 데이터베이스 | **PostgreSQL** + **Prisma** | ORM |
| 스토리지 | **AWS S3** 또는 **Vercel Blob** | 오디오 파일 저장 |
| AI/TTS | **Google Cloud TTS** 또는 **Amazon Polly** | 음성 합성 |

### 1.3 배포/인프라

| 계층 | 기술 | 비고 |
|------|------|------|
| 호스팅 | **Vercel** | Next.js 최적화 |
| 데이터베이스 | **Neon** 또는 **Supabase** | PostgreSQL |
| 모니터링 | **Vercel Analytics** | 기본 분석 |
| CI/CD | **GitHub Actions** | 자동 배포 |

---

## 2. 시스템 아키텍처

```
┌─────────────────────────────────────────────────────────────┐
│                        사용자 (모바일 웹)                     │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTPS
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                      Vercel (Next.js)                        │
│  ┌─────────────┐  ┌──────────────┐  ┌─────────────────────┐ │
│  │   Pages/    │  │   API Routes │  │    Static Assets    │ │
│  │   App Router│  │  (Serverless)│  │    (CDN)            │ │
│  └─────────────┘  └──────┬───────┘  └─────────────────────┘ │
└──────────────────────────┼──────────────────────────────────┘
                           │
           ┌───────────────┼───────────────┐
           ▼               ▼               ▼
   ┌───────────────┐ ┌───────────┐ ┌───────────────┐
   │   PostgreSQL  │ │   S3/Blob │ │   TTS API     │
   │   (Neon/      │ │ (오디오    │ │ (Google/      │
   │    Supabase)  │ │  파일)    │ │   Amazon)     │
   └───────────────┘ └───────────┘ └───────────────┘
```

---

## 3. 프로젝트 디렉토리 구조

```
mc-meditation/
├── app/                        # Next.js App Router
│   ├── (auth)/                 # 인증 관련 라우트
│   │   ├── login/
│   │   └── callback/
│   ├── (main)/                 # 메인 페이지
│   │   ├── page.tsx            # 홈
│   │   ├── guide/              # 가이드 명상
│   │   ├── free/               # 자유 명상
│   │   ├── sleep/              # 수면 가이드
│   │   ├── breath/             # 호흡 명상
│   │   └── my-audio/           # 내 오디오 가이드
│   ├── api/                    # API 라우트
│   │   ├── auth/
│   │   ├── audio/
│   │   └── user/
│   └── layout.tsx
├── components/                 # 재사용 컴포넌트
│   ├── AudioPlayer/
│   ├── Timer/
│   ├── Navigation/
│   └── ...
├── lib/                        # 유틸리티
│   ├── audio/
│   ├── storage/
│   └── utils/
├── stores/                     # Zustand store
│   ├── auth.store.ts
│   ├── audio.store.ts
│   └── ...
├── prisma/                     # Prisma 스키마
│   └── schema.prisma
├── public/                     # 정적 파일
│   ├── audio/
│   └── ...
├── styles/                     # 전역 스타일
└── ...
```

---

## 4. 핵심 기술 결정사항

### 4.1 오디오 처리
- **스트리밍**: 오디오 파일을 전체 다운로드 없이 스트리밍
- **백그라운드 재생**: 오디오 백그라운드 재생 지원
- **믹싱**: 여러 배경음 동시 재생

### 4.2 인증
- **NextAuth.js** 사용
- Google, Apple OAuth 지원
- 세션은 JWT 기반

### 4.3 데이터 저장
- **메타데이터**: PostgreSQL (Prisma ORM)
- **오디오 파일**: S3/Blob 저장소
- **사용자 설정**: 로컬 스토리지 + DB 동기화

### 4.4 AI TTS
- 텍스트 입력 → 음성 변환
- 여러 보이스 옵션
- 속도/피치 조절
