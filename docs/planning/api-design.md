# 🔌 MC Meditation - API 설계

> 엔드포인트 및 데이터 구조 정의

---

## 1. API 구조

### 1.1 기본 정보

| 항목 | 값 |
|------|-----|
| Base URL | `/api/v1` |
| Auth | Bearer Token (JWT) |
| Format | JSON |
| Encoding | UTF-8 |

---

## 2. 인증 API

### 2.1 로그인/인가

| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/auth/login` | 로그인 페이지 리디렉션 |
| GET | `/auth/callback/[provider]` | OAuth 콜백 |
| POST | `/auth/logout` | 로그아웃 |
| GET | `/auth/me` | 현재 사용자 정보 |

### 2.2 사용자 정보 응답

```json
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "홍길동",
  "avatarUrl": "https://...",
  "provider": "google"
}
```

---

## 3. 오디오 가이드 API

### 3.1 오디오 목록 조회

| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/audios` | 오디오 목록 조회 |
| GET | `/api/audios/:id` | 오디오 상세 조회 |
| POST | `/api/audios` | 오디오 생성 (내 오디오) |
| PUT | `/api/audios/:id` | 오디오 수정 |
| DELETE | `/api/audios/:id` | 오디오 삭제 |

### 3.2 조회 파라미터

```
GET /api/audios?category=sleep&duration=10&sort=popular
```

| 파라미터 | 타입 | 설명 |
|----------|------|------|
| `category` | string | 카테고리 필터 |
| `duration` | number | 분 단위 필터 |
| `sort` | string | popular/new/duration |
| `q` | string | 검색어 |
| `page` | number | 페이지 번호 |
| `limit` | number | 페이지 크기 |

### 3.3 오디오 상세 응답

```json
{
  "id": "uuid",
  "title": "스트레스 해소 10분 명상",
  "description": "외출 후 집으로 돌아와...",
  "duration": 600,
  "audioUrl": "https://...",
  "category": {
    "id": "uuid",
    "name": "스트레스 해소",
    "type": "stress"
  },
  "voiceType": "ko-KR-Wavenet-A",
  "creator": {
    "name": "홍길동"
  },
  "isPublic": false,
  "createdAt": "2024-01-01T00:00:00Z"
}
```

---

## 4. 세션 기록 API

| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/sessions` | 세션 목록 조회 |
| POST | `/api/sessions` | 세션 기록 저장 |
| GET | `/api/sessions/stats` | 통계 조회 |

### 4.1 세션 기록 요청

```json
{
  "type": "guide",
  "audioId": "uuid",
  "duration": 300,
  "completedAt": "2024-01-01T10:00:00Z"
}
```

### 4.2 통계 응답

```json
{
  "totalSessions": 42,
  "totalMinutes": 315,
  "currentStreak": 7,
  "longestStreak": 14,
  "byCategory": {
    "stress": 15,
    "sleep": 10,
    "focus": 10,
    "breath": 7
  }
}
```

---

## 5. 즐겨찾기 API

| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/favorites` | 즐겨찾기 목록 |
| POST | `/api/favorites` | 즐겨찾기 추가 |
| DELETE | `/api/favorites/:id` | 즐겨찾기 제거 |

---

## 6. 배경음 API

| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/sounds` | 배경음 목록 |
| GET | `/api/sounds/:id` | 배경음 상세 |

---

## 7. 에러 응답 형식

```json
{
  "error": {
    "code": "AUDIO_NOT_FOUND",
    "message": "오디오를 찾을 수 없습니다.",
    "details": {}
  }
}
```

| HTTP Code | 의미 |
|-----------|------|
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |
