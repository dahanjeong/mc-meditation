# 🚀 MC Meditation - 배포 및 운영

> 배포 환경 및 운영 전략 정의

---

## 1. 배포 환경

### 1.1 인프라 구조

| 계층 | 서비스 | 비고 |
|------|--------|------|
| 호스팅 | Vercel | Next.js 최적화 |
| 데이터베이스 | Neon (PostgreSQL) | 서버리스 RDS |
| 파일 스토리지 | Vercel Blob / AWS S3 | 오디오 파일 |
| 인증 | NextAuth.js | Google, Apple OAuth |
| TTS API | Google Cloud TTS / Amazon Polly | 음성 합성 |

### 1.2 도메인

| 환경 | 도메인 | 비고 |
|------|--------|------|
| 개발 | `mc-meditation.vercel.app` | 자동 배포 |
| 스테이징 | `staging.mc-meditation.com` | 테스트용 |
| 프로덕션 | `meditation.mc-family.com` | 가족용 |

---

## 2. CI/CD 파이프라인

```
Git Push (main)
    │
    ▼
GitHub Actions
    ├── npm install
    ├── npm run build
    ├── npm run lint
    └── deploy to Vercel
    │
    ▼
Vercel Auto-deploy
    │
    ▼
라이브 배포
```

### 2.1 GitHub Actions 워크플로우

```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - run: npm run lint
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

---

## 3. 모니터링

### 3.1 주요 지표

| 지표 | 도구 | 비고 |
|------|------|------|
| 웹 성능 | Vercel Analytics | Core Web Vitals |
| 오류 추적 | Sentry | 에러 모니터링 |
| 사용자 분석 | Vercel Analytics / Plausible | 페이지 뷰 |
| 서버 로그 | Vercel Function Logs | API 성능 |

### 3.2 Core Web Vitals 목표

| 지표 | 목표 | 설명 |
|------|------|------|
| LCP | < 2.5s | 최대 렌더링 패스 |
| FID | < 100ms | 상호작용까지 |
| CLS | < 0.1 | 시각적 안정성 |

---

## 4. 보안

### 4.1 인증 보안

| 항목 | 설정 |
|------|------|
| 세션 | JWT (HTTP-only cookie) |
| OAuth | Google, Apple official SDK |
| CSP | Strict policy |
| HTTPS | 필수 |

### 4.2 데이터 보안

| 항목 | 설정 |
|------|------|
| DB | VPC 내 배포, 암호화 |
| 파일 | Signed URL, TTL |
| API | Rate limiting |
| 사용자 데이터 | 암호화 저장 |

### 4.3 개인정보

| 항목 | 정책 |
|------|------|
| 수집 최소화 | 최소 정보만 수집 |
| 삭제 권한 | 계정 삭제 시 모든 데이터 삭제 |
| 제3자 공유 | 없음 |
| cookies | 필수 cookie만 |

---

## 5. 운영 전략

### 5.1 백업

| 항목 | 빈도 | 유지기간 |
|------|------|----------|
| 데이터베이스 | 일일 | 30일 |
| 파일 스토리지 | 일일 | 30일 |
| 스키마 | 변경 시 | 영구 |

### 5.2 장애 대응

| 등급 | 설명 | 대응 시간 |
|------|------|----------|
| P0 | 서비스 중단 | 30분 이내 |
| P1 | 주요 기능 불가 | 2시간 이내 |
| P2 | 일부 기능 영향 | 다음 배포 |
| P3 | 경미한 문제 | 다음 sprint |

### 5.3 버전 관리

| 항목 | 전략 |
|------|------|
| Semantic Versioning | major.minor.patch |
| 브랜치 전략 | GitHub Flow |
| 롤백 | Vercel에서 원클릭 |

---

## 6. 비용 예상 (월간)

| 항목 | 비용 | 비고 |
|------|------|------|
| Vercel 호스팅 | Free ~ $20 | 스타트업 허브 무료 |
| Neon DB | Free | 서버리스 PostgreSQL |
| Vercel Blob | $0.23/GB | 오디오 파일 |
| Google TTS | $4/1M 자 | 음성 합성 |
| Sentry | Free | 스타트업 무료 |
| **합계** | **$0 ~ $30** | 초기에는 무료 가능 |

---

## 7. PWA 설정 (선택사항)

### 7.1 PWA 기능

| 기능 | 설명 |
|------|------|
| 설치 | 홈 화면에 추가 |
| 오프라인 | 기본 페이지 캐싱 |
| 푸시 알림 | 명상 리마인더 |
| 백그라운드 재생 | 오디오 백그라운드 |

### 7.2 next-pwa 설정

```typescript
// next.config.js
const withPWA = require('next-pwa')({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development',
  register: true,
  skipWaiting: true,
});

module.exports = withPWA({
  // next config
});
```