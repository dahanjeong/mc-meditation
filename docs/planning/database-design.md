# 🗄️ MC Meditation - 데이터베이스 설계

> 테이블 구조 및 관계 정의

---

## 1. ERD (개념적 모델)

```
┌──────────┐     ┌──────────────┐     ┌──────────────┐
│  User    │     │   Session    │     │    Audio     │
├──────────┤     ├──────────────┤     ├──────────────┤
│ id (PK)  │◂──┬─│ user_id(FK)  │     │ id (PK)      │
│ email    │   │ │ session_type │     │ title        │
│ name     │   │ │ start_time   │     │ description  │
│ provider │   │ │ duration     │     │ duration     │
│ avatar   │   │ │ completed_at │     │ audio_url    │
└──────────┘   │ │ created_at   │     │ category     │
               └─┤              │     │ voice_type   │
                 └──────────────┘     │ tts_text     │
                                      │ creator_id   │
                 ┌──────────────┐     └──────────────┘
                 │   Favorite   │            │
                 ├──────────────┤            │
                 │ id (PK)      │            │
                 │ user_id(FK)  │            │
                 │ audio_id(FK) │────────────┘
                 │ created_at   │
                 └──────────────┘


┌──────────────┐     ┌──────────────┐
│  Category    │     │  SoundTrack  │
├──────────────┤     ├──────────────┤
│ id (PK)      │     │ id (PK)      │
│ name         │     │ name         │
│ type         │     │ audio_url    │
│ icon         │     │ type         │
└──────────────┘     └──────────────┘
         │                    │
         │                    │
         ▼                    ▼
   ┌──────────────┐     ┌──────────────┐
   │  Audio       │     │ AudioSound   │
   ├──────────────┤     ├──────────────┤
   │ id (PK)      │     │ audio_id(FK) │
   │ title        │     │ sound_id(FK) │
   │ description  │     │ volume       │
   │ duration     │     │ order        │
   │ audio_url    │     └──────────────┘
   │ category_id  │
   │ voice_type   │
   │ tts_text     │
   │ creator_id   │
   │ is_public    │
   │ created_at   │
   └──────────────┘
```

---

## 2. 테이블 상세

### 2.1 Users (사용자)

| 컬럼 | 타입 | 설명 |
|------|------|------|
| `id` | UUID | 기본키 |
| `email` | VARCHAR(255) | 이메일 |
| `name` | VARCHAR(100) | 이름 |
| `provider` | VARCHAR(50) | Google/Apple |
| `provider_id` | VARCHAR(255) | SNS 제공자 ID |
| `avatar_url` | VARCHAR(500) | 프로필 이미지 |
| `created_at` | TIMESTAMP | 생성일 |
| `updated_at` | TIMESTAMP | 수정일 |

### 2.2 Sessions (명상 세션 기록)

| 컬럼 | 타입 | 설명 |
|------|------|------|
| `id` | UUID | 기본키 |
| `user_id` | UUID | FK → Users |
| `audio_id` | UUID | FK → Audios (자유명상일 때 NULL) |
| `type` | ENUM | guide/free/breath/sleep |
| `duration` | INT | 실제 수행 시간 (초) |
| `completed_at` | TIMESTAMP | 완료 시각 |
| `created_at` | TIMESTAMP | 생성일 |

### 2.3 Audios (오디오 가이드)

| 컬럼 | 타입 | 설명 |
|------|------|------|
| `id` | UUID | 기본키 |
| `title` | VARCHAR(200) | 제목 |
| `description` | TEXT | 설명 |
| `duration` | INT | 전체 시간 (초) |
| `audio_url` | VARCHAR(500) | 오디오 파일 URL |
| `category_id` | UUID | FK → Categories |
| `voice_type` | VARCHAR(50) | TTS 보이스 타입 |
| `tts_text` | TEXT | TTS 원문 |
| `creator_id` | UUID | FK → Users |
| `is_public` | BOOLEAN | 공개 여부 |
| `created_at` | TIMESTAMP | 생성일 |

### 2.4 Categories (카테고리)

| 컬럼 | 타입 | 설명 |
|------|------|------|
| `id` | UUID | 기본키 |
| `name` | VARCHAR(100) | 카테고리명 |
| `type` | VARCHAR(50) | stress/sleep/focus/relax |
| `icon` | VARCHAR(50) | 아이콘 이름 |

### 2.5 Favorites (즐겨찾기)

| 컬럼 | 타입 | 설명 |
|------|------|------|
| `id` | UUID | 기본키 |
| `user_id` | UUID | FK → Users |
| `audio_id` | UUID | FK → Audios |
| `created_at` | TIMESTAMP | 생성일 |

### 2.6 SoundTracks (배경음)

| 컬럼 | 타입 | 설명 |
|------|------|------|
| `id` | UUID | 기본키 |
| `name` | VARCHAR(100) | 배경음 이름 |
| `audio_url` | VARCHAR(500) | 오디오 파일 URL |
| `category` | VARCHAR(50) | 자연/도시/무음 |

---

## 3. Prisma 스키마 (예상)

```prisma
model User {
  id            String    @id @default(uuid())
  email         String    @unique
  name          String?
  provider      String
  providerId    String    @map("provider_id")
  avatarUrl     String?   @map("avatar_url")
  sessions      Session[]
  audios        Audio[]
  favorites     Favorite[]

  createdAt     DateTime  @default(now()) @map("created_at")
  updatedAt     DateTime  @updatedAt @map("updated_at")
}

model Audio {
  id          String   @id @default(uuid())
  title       String
  description String?
  duration    Int
  audioUrl    String   @map("audio_url")
  categoryId  String?  @map("category_id")
  category    Category? @relation(fields: [categoryId], references: [id])
  voiceType   String?  @map("voice_type")
  ttsText     String?  @map("tts_text")
  creatorId   String   @map("creator_id")
  creator     User     @relation("AudioCreator", fields: [creatorId], references: [id])
  isPublic    Boolean  @default(false) @map("is_public")
  sounds      AudioSound[]
  favorites   Favorite[]
  sessions    Session[]

  createdAt   DateTime @default(now()) @map("created_at")
}
```

---

## 4. 초기 카테고리 데이터

| ID | 이름 | 타입 | 아이콘 |
|----|------|------|--------|
| 1 | 스트레스 해소 | stress | 🌿 |
| 2 | 수면 가이드 | sleep | 🌙 |
| 3 | 집중력 | focus | 🎯 |
| 4 | 전신 이완 | relax | 🧘 |
| 5 | 호흡 명상 | breath | 🌬️ |
| 6 | 감정 관리 | emotion | 💚 |
