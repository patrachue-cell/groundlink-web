# 🌱 그라운드링크 (GroundLink) — 융합 비즈니스 플랫폼

> **Creative North Star**: "밝고 신뢰감 있는 하이테크 공간과 유기적 가치의 연결"

그라운드링크(GroundLink)는 가치 있는 터전(Ground)을 발굴하는 부동산 개발 및 스마트팜 시설 농업과, 기업의 성장을 스마트하게 연결(Link)하는 경영 컨설팅 및 AI/핀옵스 솔루션(SaaS Warden)을 아우르는 미래 융합 비즈니스 플랫폼입니다.

---

## 🛠️ 기술 스택 (Tech Stack)

- **Frontend**: HTML5, Vanilla CSS3, JavaScript (ES6+)
- **Font**: Google Fonts (Outfit, Inter)
- **Deployment**: Cloudflare Workers Assets (Wrangler CLI)

---

## 📂 프로젝트 구조 (Project Directory Structure)

```text
웹사이트생성그라운드링크/
│
├── public/                 # 정적 리소스 및 웹 에셋 폴더
│   ├── assets/             # 브랜드 로고 및 이미지 자산
│   │   └── logo.png
│   ├── index.html          # 메인 랜딩 페이지 (Home, Sectors, Dashboard, Vision, Contact)
│   ├── mwbp-saas-warden.html # SaaS Warden 독자 브랜드 페이지 (특화 Hero & 시뮬레이터 탑재)
│   ├── style.css           # 브랜드 디자인 시스템 CSS (가변 로고 및 크롭 최적화 적용)
│   └── app.js              # 인터랙션 및 시뮬레이션 JS (다중 페이지 안전 가드 및 캐시 버스팅 적용)
│
├── DESIGN.md               # 브랜드 가이드라인 및 디자인 스펙
├── wrangler.toml           # Cloudflare Workers 배포 설정 파일
└── README.md               # 프로젝트 개요 및 가이드 (본 문서)
```

---

## 🚀 주요 기능 및 디자인 특징 (Key Features & Design)

### 1. 극대화된 브랜드 로고 및 여백 최적화 (Logo & Header Optimization)
- 로고 이미지 파일 자체에 포함된 위아래 흰색 공백을 제거하기 위해, `.logo-link`에 `overflow: hidden`을 부여하고 이미지 높이를 `130px`로 확대 후 음수 마진(`margin-top/bottom: -29px`)을 적용하여 핵심 심볼이 크게 부각되도록 처리했습니다.
- 헤더 컨테이너의 상하 여백을 `4px`로 좁혀 세련되고 쾌적한 비주얼 밸런스를 잡았습니다.

### 2. SaaS Warden™ 독립 페이지 및 비용 진단 플레이그라운드
- 메인 페이지에 혼재되어 있던 **SaaS Warden**의 브랜드를 분리하여 별도의 독자 페이지(`mwbp-saas-warden.html`)로 개설했습니다.
- 조직의 유령 계정과 비활성 라이선스를 탐지하는 **실시간 비용 최적화(FinOps) 가상 시뮬레이터**가 탑재되어 있습니다:
  - **Slack, Notion, Figma, Zoom**의 처방 적용 시 월 구독료 삭감 및 최적화 금액이 애니메이션과 함께 실시간 업데이트됩니다.
  - 적용 완료된 사용자는 취소선(`resolved`) 처리가 되며, 전체 완료 시 성공 배너가 나타납니다.

### 3. 다중 페이지 안전 가드 스크립트 (Safe Multi-page Scripting)
- 메인 랜딩 페이지와 SaaS Warden 전용 페이지가 공통 스크립트(`app.js`)를 로드할 때 요소 누락으로 인한 JS 런타임 에러(TypeError)를 방지하기 위해, 모든 DOM 조작 및 리스너 등록부를 **방어적 조건 가드**(`if (element)`)로 감싸 안정성을 극대화했습니다.
- 브라우저 정적 파일 캐시로 인한 스크립트 미갱신 문제를 해결하고자 HTML 로더 내에 캐시 버스팅 파라미터(`app.js?v=2`)를 추가했습니다.

---

## 💻 로컬 개발 환경 실행 방법 (Local Development)

### 방법 A. Python 내장 서버 실행
터미널에서 아래 명령을 실행하고 `http://localhost:8080`으로 접속합니다:
```bash
python -m http.server 8080
```

### 방법 B. Cloudflare Wrangler 개발 서버 실행
Cloudflare 에뮬레이터 환경에서 미리보려면 아래 명령을 실행하고 `http://localhost:8787`로 접속합니다:
```bash
npx wrangler dev
```

---

## ☁️ Cloudflare Workers 배포 방법 (Deployment)

본 프로젝트는 Cloudflare Workers의 차세대 정적 호스팅 기능인 **Workers Assets**를 사용하도록 구성되어 있습니다.

### 1단계: Cloudflare 로그인
```bash
npx wrangler login
```
*실행 시 웹 브라우저 창이 열리며, 본인의 Cloudflare 계정으로 로그인 및 토큰 권한을 승인합니다.*

### 2단계: 서버리스 배포 실행
```bash
npx wrangler deploy
```
*배포가 완료되면 터미널에 생성된 임시 주소(`https://groundlink-web.<본인서브도메인>.workers.dev`) 또는 본인이 지정한 도메인으로 즉시 전 세계에 호스팅됩니다.*
