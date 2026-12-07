# 🧘 MC Meditation

> 마음을챙기는 명상 앱 (MC = Mindful Care / Meditation Companion)

## 📖 서비스 소개

MC Meditation은 일상의 스트레스를 해소하고 마음의 평화를 찾을 수 있도록 돕는 **모바일 웹 기반 명상 애플리케이션**입니다.

### 핵심 가치
- **스트레스 해소** — 일상 속 스트레스를 명상으로 풀어드립니다
- **마음 평화** — 짧은 시간으로도 마음의 평화를 찾을 수 있습니다
- **수면 개선** — 취침 전 명상으로 더 나은 수면 환경 제공합니다
- **집중력 향상** — 집중력이 필요한 순간에 빠른 명상 가이드를 제공합니다

### 주요 기능
- 🎧 **가이드 명상** — 전문가의 가이드에 따라 명상 수행 (3~60분)
- ⏱️ **자유 명상** — 커스텀 타이머 + 배경음으로 혼자 명상
- 🌙 **수면 가이드** — 바디 스캔, 호흡 가이드, 자동 정지
- 🌬️ **호흡/브리핑 명상** — 1~5분 빠른 명상
- 🎤 **나만의 오디오 가이드** — 녹음, 파일 업로드, AI 음성 변환

### 타겟 사용자
- 모든 연령대의 일반인
- 명상 초보자도 쉽게 시작 가능
- 가족 및 지인과 함께 사용

---

## 🛠️ 기술 스택

| 구분 | 기술 |
|------|------|
| 프레임워크 | Next.js 14+ (App Router) |
| 언어 | TypeScript |
| 스타일링 | Tailwind CSS |
| 상태 관리 | Zustand |
| 인증 | NextAuth.js (Google, Apple OAuth) |
| 데이터베이스 | PostgreSQL + Prisma ORM |
| 파일 스토리지 | Vercel Blob / AWS S3 |
| 호스팅 | Vercel |

---

## 📁 프로젝트 구조

```
mc-meditation/
├── README.md                    # 서비스 소개 및 실행 방법 (이 파일)
├── AGENTS.md                    # 작업 규칙, 기술 조건, 네이밍 규칙
├── docs/                        # 설계, 결정, 문제 해결 문서
│   ├── planning/                # 기획 문서
│   │   ├── architecture.md      # 기술 아키텍처
│   │   ├── database-design.md   # 데이터베이스 설계
│   │   ├── api-design.md        # API 설계
│   │   ├── ui-ux-guide.md       # UI/UX 가이드
│   │   └── content-structure.md # 명상 콘텐츠 구조
│   ├── decisions/               # 결정 사항
│   └── problems/                # 문제 해결 기록
└── ...                          # 소스 코드
```

---

## 🚀 설치 및 실행

### 사전 준비사항

- Node.js 18 이상
- npm 또는 pnpm
- PostgreSQL 데이터베이스 (로컬 또는 클라우드)

### 설치 방법

```bash
# 1. 저장소 클론
git clone <repository-url>
cd mc-meditation

# 2. 의존성 설치
npm install

# 3. 환경 변수 설정
cp .env.example .env.local
# .env.local 파일 편집하여 실제 값으로 설정

# 4. 데이터베이스 마이그레이션
npx prisma migrate dev

# 5. 개발 서버 실행
npm run dev
```

### 실행

```bash
# 개발 서버 (http://localhost:3000)
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버
npm start
```

### 환경 변수

```env
# 데이터베이스
DATABASE_URL="postgresql://..."

# 인증
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
APPLE_CLIENT_ID="..."
APPLE_TEAM_ID="..."
APPLE_KEY_ID="..."
APPLE_PRIVATE_KEY_PATH="..."
NEXTAUTH_SECRET="..."
NEXTAUTH_URL="http://localhost:3000"

# 파일 스토리지
BLOB_READ_WRITE_TOKEN="..."

# TTS API
GOOGLE_TTS_API_KEY="..."
```

---

## 📚 문서

| 분류 | 문서 | 설명 |
|------|------|------|
| **설계** | [기술 아키텍처](docs/planning/architecture.md) | 시스템 아키텍처, 기술 스택 |
| **설계** | [데이터베이스 설계](docs/planning/database-design.md) | ERD, 테이블 구조 |
| **설계** | [API 설계](docs/planning/api-design.md) | 엔드포인트, 데이터 구조 |
| **설계** | [UI/UX 가이드](docs/planning/ui-ux-guide.md) | 디자인 시스템, 화면 구성 |
| **설계** | [콘텐츠 구조](docs/planning/content-structure.md) | 명상 카테고리, 콘텐츠 구조 |
| **결정** | `docs/decisions/` | 기술적 결정 사항 기록 |
| **문제** | `docs/problems/` | 해결한 문제 및 해결책 기록 |

---

## 🗺️ 현재 상태

> **기획 완료** — 모든 기획 및 기술 문서 작성 완료
> **개발 준비** — Next.js 프로젝트 구조 생성 대기 중

---

## 📄 License

MIT
