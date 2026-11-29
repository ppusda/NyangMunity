# NyangMunity — 현재 구현 상태 (디자인 컨텍스트 자료)

> **작성 목적**: Claude Design 또는 디자이너에게 제공할 프로젝트 현황 문서.  
> 현재 어디까지 구현됐는지, 무엇을 디자인해야 하는지 파악하기 위한 자료.  
> **배포 주소**: https://nyangmunity.bbgk.me

---

## 1. 프로젝트 개요

**NyangMunity**는 고양이 이미지를 공유하고 커뮤니티 활동을 할 수 있는 웹 서비스다.  
사용자는 직접 이미지를 업로드하거나, Tenor 등 외부 GIF API에서 수집된 이미지를 모아보고, 좋아요·태그·게시글로 상호작용할 수 있다.

### 기술 스택

| 구분 | 기술 |
|---|---|
| **Backend** | Java 17, Spring Boot 3.2.1, Spring Security, Spring Data JPA, QueryDSL 5.0, Spring Batch, Spring WebFlux |
| **Frontend** | Vue 3.4 (Composition API), TypeScript 5, Vite 6, Vue Router 4, Pinia / Vuex 4 |
| **DB** | MySQL 8 (AWS RDS), Redis (토큰 캐시, Upstash) |
| **Storage** | AWS S3 (이미지 저장), CloudFront (CDN) |
| **Infra** | AWS EC2, RDS, S3, CloudFront, Lambda |
| **UI 라이브러리** | Tailwind CSS 3 + DaisyUI 4, Element Plus 2.9 |
| **인증** | JWT (Access Token + Refresh Token), Kakao OAuth 2.0, Google OAuth 2.0 |

### 전체 디렉토리 구조 (주요 폴더)

```
NyangMunity/
├── src/main/java/cat/community/nyangmunity/
│   ├── member/           # 회원·인증·토큰 도메인
│   ├── postImage/        # 게시글·이미지·좋아요 도메인
│   │   ├── post/
│   │   └── image/
│   ├── tag/              # 태그 도메인
│   └── global/           # 보안 설정, 예외 처리, JWT 필터
│
├── front/src/
│   ├── views/
│   │   ├── MainView.vue
│   │   ├── post/List.vue
│   │   └── member/       # Login, Join, Member, SocialLoginCallback
│   ├── components/       # Header, UploadModal, ImageCard, ImageModal, TagFilter, TagInput
│   ├── router/           # 라우트 정의
│   ├── stores/           # Vuex 스토어 (회원 상태)
│   └── libs/             # axiosClient, s3Client, toaster
│
└── init_ddl.sql          # DB 스키마
```

---

## 2. 구현된 기능 — 백엔드

### 2-1. Member (회원)

**주요 엔티티 필드**

| 필드 | 설명 |
|---|---|
| id, email, password | 기본 식별 정보 |
| nickname | 표시 이름 |
| provider, providerId | 소셜 로그인 (GOOGLE / KAKAO) |
| createDate | 가입일 |

**API 엔드포인트**

| 메서드 | 경로 | 설명 | 인증 필요 |
|---|---|---|---|
| POST | `/members/join` | 회원가입 | ✗ |
| POST | `/members/login` | 이메일 로그인 | ✗ |
| POST | `/members/logout` | 로그아웃 | ✗ |
| GET | `/members/profile` | 내 정보 조회 | ✓ |
| PATCH | `/members/profile` | 닉네임·비밀번호 수정 | ✓ |
| POST | `/members/cancel` | 회원 탈퇴 | ✓ |
| GET | `/auth/kakao/url` | Kakao OAuth URL 요청 | ✗ |
| GET | `/auth/kakao/callback` | Kakao 로그인 콜백 | ✗ |
| GET | `/auth/google/url` | Google OAuth URL 요청 | ✗ |
| GET | `/auth/google/callback` | Google 로그인 콜백 | ✗ |
| POST | `/tokens` | Access Token 재발급 | ✗ |

**상태**: ✅ 구현 완료

---

### 2-2. Post (게시글)

**주요 엔티티 필드**

| 필드 | 설명 |
|---|---|
| id, content | 게시글 본문 |
| createDate | 작성일 |
| member | 작성자 (FK) |
| postImages | 첨부 이미지 목록 (OneToMany) |

**API 엔드포인트**

| 메서드 | 경로 | 설명 | 인증 필요 |
|---|---|---|---|
| GET | `/posts` | 게시글 목록 (페이징) | 선택 |
| POST | `/posts` | 게시글 작성 | ✓ |
| PATCH | `/posts/{postId}` | 게시글 수정 | ✓ |
| DELETE | `/posts/{postId}` | 게시글 삭제 | ✓ |

**상태**: ✅ 구현 완료  
(단, 댓글 기능은 미구현 — `PostChat.vue` 컴포넌트는 존재하나 실제 연동 없음)

---

### 2-3. Image (이미지)

**주요 엔티티 필드**

| 필드 | 설명 |
|---|---|
| id, name, url, thumbnailUrl | 이미지 식별·저장 경로 |
| description | 설명 (최대 500자) |
| provider | 출처 ENUM (NYANGMUNITY / TENOR) |
| uploadDate | 업로드일 |
| likesCount, viewsCount | 인기 지표 |
| expiresAt | 만료일 (좋아요 50↑ = 영구, 10↑ = 90일, 미만 = 30일) |

**API 엔드포인트**

| 메서드 | 경로 | 설명 | 인증 필요 |
|---|---|---|---|
| GET | `/images` | 이미지 목록 (페이징, provider 필터) | ✗ |
| GET | `/images/likes` | 좋아요 최다 이미지 조회 | ✗ |
| GET | `/images/upload` | S3 Presigned URL 발급 | ✓ |
| POST | `/images` | 갤러리 이미지 등록 (imageId + tags) | ✓ |
| POST | `/images/likes` | 이미지 좋아요 토글 | ✓ |
| GET | `/images/providers` | 이미지 제공자 목록 조회 | ✗ |

**상태**: ✅ 구현 완료  
배치(Spring Batch)로 Tenor API 이미지를 주기적으로 수집·저장하는 기능 포함.

---

### 2-4. Tag (태그)

**주요 엔티티 필드**

| 필드 | 설명 |
|---|---|
| id, name | 태그 식별 (name UNIQUE) |
| usageCount | 사용 횟수 (자동 증감) |

**API 엔드포인트**

| 메서드 | 경로 | 설명 | 인증 필요 |
|---|---|---|---|
| GET | `/api/tags/popular` | 인기 태그 목록 (상위 20개) | ✗ |
| GET | `/api/tags/autocomplete` | 태그 자동완성 | ✗ |
| GET | `/api/tags/image` | 특정 이미지의 태그 목록 | ✗ |

**상태**: ✅ 구현 완료

---

## 3. 구현된 화면 — 프론트엔드

### 화면 목록

| 화면 이름 | 라우트 경로 | 상태 |
|---|---|---|
| 메인 | `/` | ✅ 완료 |
| 이미지 갤러리 | `/posts` | ⚠️ 일부 구현 |
| 로그인 | `/member/login` | ✅ 완료 |
| 회원가입 | `/member/join` | ✅ 완료 |
| 마이페이지 | `/member/info` | ✅ 완료 |
| 소셜 로그인 콜백 | `/auth/:provider/callback` | ✅ 완료 |

---

### 3-1. 메인 화면 (`/`)

**목적**: 서비스 소개 + 가장 좋아요가 많은 이미지 노출

**구현된 UI 요소**
- 프로젝트 소개 텍스트 (타이틀)
- 좋아요 1위 이미지 배너 (대형 이미지)
- 갤러리로 이동하는 CTA 버튼

**연결된 API**: `GET /images/likes`

**상태**: ✅ 완료  
**디자인 이슈**: 단순 소개 레이아웃. 비주얼 임팩트가 약하고, 사용자를 유도하는 요소가 부족함.

---

### 3-2. 이미지 갤러리 (`/posts`)

**목적**: 서비스의 핵심 화면 — 이미지 탐색, 필터링, 업로드

**구현된 UI 요소**

| 요소 | 설명 |
|---|---|
| 사이드바 카테고리 (데스크톱) | 전체 / Posts / Images를 Provider별로 분류 |
| 정렬 탭 | 최신순 / 인기순 / 조회순 |
| 태그 필터 | 다중 태그 선택 (TagFilter 컴포넌트) |
| 이미지 그리드 | 반응형 masonry 스타일 (모바일 2열 → 데스크톱 5열) |
| ImageCard | 썸네일 + 좋아요·조회수·저장(북마크) 아이콘 + 태그 칩 |
| 플로팅 업로드 버튼 | 하단 우측 고정 |
| UploadModal | 직접 업로드 / 갤러리 선택 탭 |
| ImageModal | 이미지 확대 상세보기 |
| 무한 스크롤 | 스크롤 시 자동 다음 페이지 로드 |

**연결된 API**
- `GET /posts`, `GET /images` (목록)
- `POST /images/likes` (좋아요 토글)
- `GET /api/tags/popular`, `GET /api/tags/autocomplete` (태그 필터)
- `GET /images/upload`, `POST /images` (업로드)

**상태**: ⚠️ 일부 구현  
- 북마크(저장) 기능: UI는 존재하나 API 미연동
- ImageModal 상세 화면: 이미지만 표시, 댓글·공유 기능 미구현
- 모바일 사이드바: 데스크톱 전용으로 구현됨 (모바일 카테고리 접근 불편)

---

### 3-3. 로그인 (`/member/login`)

**목적**: 이메일 로그인 + 소셜 로그인 진입

**구현된 UI 요소**
- 이메일 / 비밀번호 입력 폼
- 로그인 버튼
- Kakao 로그인 버튼
- Google 로그인 버튼
- 회원가입 페이지 링크

**연결된 API**: `POST /members/login`, `GET /auth/kakao/url`, `GET /auth/google/url`

**상태**: ✅ 완료  
**디자인 이슈**: 기본 Tailwind 스타일만 적용. 소셜 버튼에 브랜드 컬러/아이콘 미적용.

---

### 3-4. 회원가입 (`/member/join`)

**목적**: 새 계정 생성

**구현된 UI 요소**
- 이메일, 비밀번호, 비밀번호 확인, 닉네임, 생년월일 입력 폼
- 가입 버튼

**연결된 API**: `POST /members/join`

**상태**: ✅ 완료  
**디자인 이슈**: 입력 유효성 피드백 UI 미흡 (에러 메시지 스타일 일관성 없음).

---

### 3-5. 마이페이지 (`/member/info`)

**목적**: 회원 정보 확인 및 수정

**구현된 UI 요소**
- 프로필 이미지 영역 (placeholder, 업로드 기능 없음)
- 이메일 (읽기 전용)
- 닉네임 수정 입력창
- 새 비밀번호 / 현재 비밀번호 확인 입력창
- 저장 버튼
- 회원 탈퇴 버튼 (확인 모달 포함)

**연결된 API**: `GET /members/profile`, `PATCH /members/profile`, `POST /members/cancel`

**상태**: ✅ 완료  
**디자인 이슈**: 프로필 이미지 업로드 기능 없음. 소셜 로그인 사용자는 비밀번호 필드가 불필요하나 동일하게 노출됨.

---

### 3-6. 소셜 로그인 콜백 (`/auth/:provider/callback`)

**목적**: OAuth 인증 후 토큰 처리 및 리다이렉트

**구현된 UI 요소**: 처리 중 로딩 표시 (별도 UI 없음)

**연결된 API**: `GET /auth/kakao/callback`, `GET /auth/google/callback`

**상태**: ✅ 완료

---

## 4. 디자인 시스템 현황

**현재 상태: 디자인 시스템 미정의**

사용 중인 라이브러리는 있으나 통일된 디자인 토큰(컬러, 타이포, 스페이싱 규칙)은 정의되어 있지 않다.

### 사용 중인 UI 라이브러리

| 라이브러리 | 버전 | 사용 용도 |
|---|---|---|
| Tailwind CSS | 3.4.1 | 전체 레이아웃, 스페이싱, 반응형 |
| DaisyUI | 4.6.0 | 버튼, 모달, 드롭다운, 폼 컴포넌트 |
| Element Plus | 2.9.0 | 일부 UI 컴포넌트 (혼용) |
| FontAwesome | 6.5.1 | 아이콘 |

### 현재 사용 중인 컬러 패턴 (비공식)

| 역할 | 값 |
|---|---|
| 배경 (dark) | `zinc-900` |
| 카드 배경 | `zinc-800` |
| 주요 텍스트 | `white` |
| 보조 텍스트 | `gray-400`, `gray-500` |
| Primary 액션 | `blue-600` / hover `blue-700` |
| 좋아요 / 삭제 | `red-500` |
| 그라데이션 포인트 | `blue-600` + `purple-600` |

### 아이콘 현황

- 기존: 이모지 문자 사용 (❤️, 👁️, ⭐ 등)
- 교체 진행 중: Heroicons stroke 스타일 SVG로 교체 계획 수립됨 (`docs/plans/2026-03-09-emoji-to-svg-design.md` 참고)
- 현재 상태: **혼용 중** (일부는 이모지, 일부는 인라인 SVG)

### 타이포그래피

별도 정의 없음. Tailwind 기본값 사용.

---

## 5. 현재 제품의 한계 / 디자인 개선 필요 지점

### 5-1. 일관성 없는 화면

| 문제 | 상세 |
|---|---|
| UI 라이브러리 혼용 | Element Plus + DaisyUI + 순수 Tailwind가 혼재. 버튼, 인풋 스타일이 화면마다 다름 |
| 아이콘 혼용 | 이모지 아이콘과 SVG 아이콘이 혼용되어 시각적 일관성 없음 |
| 다크모드만 존재 | 라이트 모드 지원 없음, 사용자 선택 불가 |

### 5-2. 모바일 반응형 미흡

| 문제 | 상세 |
|---|---|
| 갤러리 사이드바 카테고리 | 데스크톱에만 표시됨. 모바일에서 카테고리 접근 방법 없음 |
| 태그 필터 레이아웃 | 모바일에서 태그 칩이 넘쳐 스크롤이 어색함 |
| UploadModal | 모바일 화면에서 모달 높이가 화면을 초과할 가능성 |

### 5-3. 사용성 떨어지는 플로우

| 문제 | 상세 |
|---|---|
| 업로드 진입점 | 플로팅 버튼 하나뿐, 미로그인 시 안내 없음 |
| 로그인 유도 부재 | 비로그인 상태에서 좋아요 클릭 시 에러 토스트만 표시. 로그인 유도 UI 없음 |
| 이미지 상세보기 | ImageModal에서 댓글, 공유, 원본 다운로드 등 기능 없음 |
| 회원가입 → 로그인 플로우 | 가입 완료 후 자동 로그인 없이 로그인 페이지로 이동 |
| 마이페이지 | 소셜 로그인 계정인데도 비밀번호 변경 필드 노출 |

### 5-4. 빠진 화면 (있어야 하는데 없는)

| 빠진 화면 | 이유 |
|---|---|
| 비밀번호 찾기 / 재설정 | 이메일 계정 사용자 대상으로 필요 |
| 내가 올린 이미지 목록 | 마이페이지에 내 업로드 이력 없음 |
| 내가 좋아요한 이미지 목록 | 마이페이지 기능 미비 |
| 검색 결과 화면 | 태그 클릭 시 필터는 되지만 독립적인 검색 UX 없음 |
| 404 / 에러 페이지 | 커스텀 에러 화면 없음 |
| 이미지 상세 페이지 | 모달이 아닌 독립 URL로 접근 불가 (공유 불편) |
| 북마크 / 저장 목록 | UI는 존재하나 화면 없음 |

---

## 6. 다음 단계로 추가될 기능

> **참고**: 별도 v2 PRD 파일은 확인되지 않음. 아래는 현재 코드베이스 및 플랜 문서에서 확인한 예정 작업 목록.

| 기능 | 상태 | 비고 |
|---|---|---|
| 아이콘 시스템 통일 (이모지 → SVG) | 🔄 진행 중 | `docs/plans/2026-03-09-emoji-to-svg-design.md` |
| 북마크(저장) 기능 연동 | 📋 예정 | UI는 구현됨, API 미구현 |
| ImageModal 기능 확장 | 📋 예정 | 댓글, 공유, 원본 링크 |
| 댓글 기능 | 📋 예정 | `PostChat.vue` 컴포넌트 존재 |
| 프로필 이미지 업로드 | 📋 예정 | 마이페이지 플레이스홀더만 있음 |
| 태그 기반 검색 강화 | 📋 예정 | 현재 필터만 가능, 검색 UX 없음 |
| 모바일 카테고리 네비게이션 | 📋 예정 | 사이드바 모바일 대응 |

---

## 부록 — 전체 API 엔드포인트 요약

| 도메인 | 메서드 | 경로 | 설명 |
|---|---|---|---|
| **회원** | POST | `/members/join` | 회원가입 |
| | POST | `/members/login` | 로그인 |
| | POST | `/members/logout` | 로그아웃 |
| | GET | `/members/profile` | 내 정보 조회 |
| | PATCH | `/members/profile` | 정보 수정 |
| | POST | `/members/cancel` | 회원 탈퇴 |
| **소셜 인증** | GET | `/auth/kakao/url` | Kakao 로그인 URL |
| | GET | `/auth/kakao/callback` | Kakao 콜백 |
| | GET | `/auth/google/url` | Google 로그인 URL |
| | GET | `/auth/google/callback` | Google 콜백 |
| **토큰** | POST | `/tokens` | 토큰 재발급 |
| **게시글** | GET | `/posts` | 목록 조회 (페이징) |
| | POST | `/posts` | 작성 |
| | PATCH | `/posts/{postId}` | 수정 |
| | DELETE | `/posts/{postId}` | 삭제 |
| **이미지** | GET | `/images` | 목록 조회 |
| | GET | `/images/likes` | 좋아요 최다 이미지 |
| | GET | `/images/upload` | Presigned URL 발급 |
| | POST | `/images` | 갤러리 이미지 등록 |
| | POST | `/images/likes` | 좋아요 토글 |
| | GET | `/images/providers` | 제공자 목록 |
| **태그** | GET | `/api/tags/popular` | 인기 태그 (top 20) |
| | GET | `/api/tags/autocomplete` | 태그 자동완성 |
| | GET | `/api/tags/image` | 이미지별 태그 목록 |
