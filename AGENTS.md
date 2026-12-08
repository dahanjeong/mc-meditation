# 📋 AGENTS.md - 작업 규칙

> MC Meditation 프로젝트의 작업 규칙, 기술 조건, 네이밍 규칙을 정의합니다.

---

## 🎯 현재 상태

| 항목 | 상태 |
|------|------|
| 프로젝트 단계 | 기획 완료, 개발 준비 |
| 주요 기술 | Next.js 14+, TypeScript, Tailwind CSS |
| 데이터베이스 | PostgreSQL + Prisma |
| 인증 | NextAuth.js (Google, Apple OAuth) |
| 배포 | Vercel |

---

## 📜 작업 규칙

### 1. 커밋 컨벤션

```
<type>(<scope>): <subject>

type:
  feat:     새로운 기능 추가
  fix:      버그 수정
  docs:     문서 수정
  style:    코드 포맷팅, 세미콜론 누락 등 (코드 변경 없음)
  refactor: 코드 리팩토링
  test:     테스트 코드
  chore:    빌드 업무 수정, 패키지 매니저 설정
  design:   UI 디자인 변경
  remove:   파일 삭제
```

**예시:**
```
feat(auth): 구글 로그인 기능 추가
fix(player): iOS 오디오 재생 버그 수정
docs: README에 설치 가이드 추가
```

### 2. 브랜치 전략

```
main              # 프로덕션 브랜치
├── feature/xxx   # 새 기능 개발
├── fix/xxx       # 버그 수정
└── refactor/xxx  # 리팩토링
```

### 3. 코드 품질

- **TypeScript strict mode** 필수
- **ESLint** linting 통과 필수
- **Prettier** 포맷팅 필수
- **테스트** 핵심 로직은 단위 테스트 필수

---

## ⚙️ 기술 조건

### 필수 기술 스택

| 항목 | 버전/기술 |
|------|----------|
| Node.js | 18+ |
| Next.js | 14+ (App Router) |
| TypeScript | 5+ |
| Tailwind CSS | 3+ |
| Prisma | 5+ |
| PostgreSQL | 15+ |

### 권장 도구

| 항목 | 용도 |
|------|------|
| ESLint | 코드 linting |
| Prettier | 코드 포맷팅 |
| Husky | Git hooks |
| GitHub Actions | CI/CD |

### 브라우저 지원

| 브라우저 | 버전 |
|----------|------|
| Chrome | 최신 2 버전 |
| Safari | 최신 2 버전 |
| Firefox | 최신 2 버전 |
| Edge | 최신 2 버전 |

**주요 타겟:** 모바일 Safari (iOS 15+)

---

## 📛 네이밍 규칙

### 파일명

| 유형 | 규칙 | 예시 |
|------|------|------|
| 컴포넌트 | PascalCase.tsx | `AudioPlayer.tsx` |
| 페이지 | kebab-case.tsx | `sleep-guide.tsx` |
| 훅 | camelCase.ts | `useAudioPlayback.ts` |
| 유틸리티 | camelCase.ts | `formatDuration.ts` |
| 스타일 | kebab-case.css | `sleep-mode.css` |
| 타입 | PascalCase.ts | `types.ts` |

### 폴더명

- **kebab-case** 사용
- 예: `components/audio-player/`, `lib/utils/`

### 변수명

| 유형 | 규칙 | 예시 |
|------|------|------|
| 변수 | camelCase | `sessionCount` |
| 상수 | UPPER_SNAKE_CASE | `MAX_SESSION_DURATION` |
| 타입/인터페이스 | PascalCase | `SessionData` |
| enum | PascalCase | `SessionType` |
| private 메서드 | camelCase | `formatTime()` |

### 컴포넌트

- 파일명과 컴포넌트명 일치
- Props는 별도 파일로 export
- `use` 접두사는 커스텀 훅

```tsx
// ✅ 좋은 예
export function AudioPlayer({ duration }: AudioPlayerProps) {
  return <div>...</div>;
}

// ❌ 나쁜 예
function Audio({ duration }: any) {
  return <div>...</div>;
}
```

---

## 📐 아키텍처 규칙

### 폴더 구조

```
app/
├── (auth)/          # 인증 관련 라우트
├── (main)/          # 메인 라우트
│   ├── page.tsx     # 홈
│   ├── guide/       # 가이드 명상
│   ├── free/        # 자유 명상
│   ├── sleep/       # 수면 가이드
│   ├── breath/      # 호흡 명상
│   └── my-audio/    # 내 오디오
├── api/             # API 라우트
└── layout.tsx

components/          # 재사용 컴포넌트
├── AudioPlayer/
├── Timer/
└── ...

lib/                 # 유틸리티
├── audio/
├── storage/
└── utils/

stores/              # Zustand store
prisma/              # Prisma 스키마
```

### import 규칙

```tsx
// 1. 외부 라이브러리
import { useState } from 'react';
import { useSession } from 'next-auth/react';

// 2. 내부 모듈 (alias 사용)
import { cn } from '@/lib/utils';
import { useAudioStore } from '@/stores/audio.store';

// 3. 상대 경로 (동일 폴더 내)
import { PlayerControls } from './PlayerControls';
```

---

## 🎨 스타일 가이드

### Tailwind CSS

- **클래스 정렬:** 알파벳 순
- **반복 패턴:** `cn()` 유틸리티 사용
- **커스텀 색상:** `tailwind.config.ts`에서 정의

```tsx
// ✅ 좋은 예
<div className={cn(
  "flex items-center justify-center",
  "bg-primary-50 text-primary-900",
  "rounded-xl p-4"
)}>

// ❌ 나쁜 예
<div className="flex items-center justify-center bg-primary-50 text-primary-900 rounded-xl p-4"
```

### CSS 변수

```css
:root {
  --color-primary: #7BA68E;
  --color-secondary: #A89BC9;
  --radius-lg: 16px;
  --shadow-card: 0 2px 8px rgba(0, 0, 0, 0.08);
}
```

---

## 🔒 보안 규칙

1. **환경 변수:** `.env` 파일은 git ignore
2. **API 키:** 클라이언트에서 사용 금지
3. **입력 검증:** 모든 사용자 입력 검증
4. **인증:** NextAuth.js JWT 세션 사용
5. **CSRF:** NextAuth CSRF 토큰 사용

---

## ✅ PR 체크리스트

- [ ] 커밋 컨벤션 준수
- [ ] TypeScript 컴파일 에러 없음
- [ ] ESLint linting 통과
- [ ] Prettier 포맷팅 적용
- [ ] 테스트 통과 (해당 시)
- [ ] 자체 검토 완료
- [ ] 관련 문서 업데이트

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
