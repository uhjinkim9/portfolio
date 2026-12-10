# 김어진 포트폴리오

> 백엔드 개발 경험을 바탕으로 클라우드 인프라와 배포 흐름을 설계하는 DevOps 지원자 김어진입니다.

대표 개인 프로젝트는 Mercury Lab의 NHN Cloud → AWS k3s 이전입니다. Private k3s의 진입 경로를 구성하고 PostgreSQL DB 4개를 복원한 뒤 기존 앱의 데이터 쓰기를 확인했습니다. GitHub Actions와 Argo CD로 GitOps 배포 흐름을 구성했고, Terraform state를 age로 암호화해 Cloudflare R2에 백업한 뒤 격리 환경에서 복구를 검증했습니다. 2026년 12월에는 전용 ARM64 EC2에 Prometheus·Grafana·Alertmanager·Blackbox 스택을 올려 5개 서비스의 HTTPS 가용성을 감시하고, 장애 주입으로 알림과 복구 시간까지 확인했습니다. (기준일 2026.12.10)

현업 담당자의 언어를 비즈니스 로직과 데이터 모델로 전환하는 과정부터 프론트엔드, API, 인프라 및 배포까지 제품의 전 과정을 경험해 왔습니다.

이 저장소는 주요 경험과 기술적 의사결정을 웹에서 읽기 좋은 케이스 스터디 형태로 정리한 개인 포트폴리오입니다.

### [포트폴리오 웹사이트 바로가기 →](https://portfolio.mercury-lab.uk)

[PDF 포트폴리오](./public/kim-eojin-portfolio.pdf) · [GitHub 프로필](https://github.com/uhjinkim9)

## 핵심 역량

- **도메인 분석:** 수기·엑셀 기반 업무와 현업 요구사항을 분석해 시스템 정책과 데이터 구조로 정제합니다.
- **아키텍처 설계:** 서비스 규모와 운영 환경을 고려해 확장 가능하면서도 현실적으로 유지할 수 있는 구조를 설계합니다.
- **0 to 1 실행:** 기획과 UI부터 API, 인프라 및 배포 파이프라인까지 제품의 전체 흐름을 주도적으로 완성합니다.

## 주요 프로젝트

### 개인 서비스 AWS k3s 이전

NHN Cloud에서 운영하던 개인 서비스를 AWS k3s로 옮기고, 백업·관측까지 확장한 개인 프로젝트입니다.

- Public Bastion의 HAProxy → Private k3s Traefik 진입 경로 구성, HTTP 308 / HTTPS 200 응답 확인
- AWS PostgreSQL 18.6에 DB 4개 복원, 기존 앱의 실제 데이터 쓰기까지 확인
- GitHub Actions · GHCR · Helm · Argo CD 배포 흐름, Root 및 자식 Application 8개 Synced / Healthy 확인
- Terraform Bootstrap으로 S3 백엔드 리소스 6개 생성, 보안 설정을 AWS API로 확인
- Terraform state를 age로 암호화해 Cloudflare R2에 업로드하고, 격리 디렉터리에서 복호화해 SHA-256 · lineage · serial · 6개 관리 주소 대조
- 전용 Ubuntu 24.04 ARM64 EC2에 Prometheus · Grafana · Alertmanager · Blackbox 스택을 Docker Compose로 구축
- Self 메트릭 3개 + 공개 HTTPS 5개를 60초 주기로 수집, Grafana 대시보드 2개를 JSON provisioning으로 관리
- Prometheus 규칙 · Alertmanager Discord 알림 구성, 장애 주입으로 첫 실패 프로브 58.5초 · Firing 190.1초 · Resolved 48.1초 관측
- Production 리소스는 import block으로 편입 대상을 정의했고, 백엔드 초기화와 실제 import는 진행 전 단계

### 사내 그룹웨어 플랫폼

분산된 협업과 업무 관리 기능을 하나의 서비스로 통합하도록 설계한 MSA 기반 그룹웨어 플랫폼입니다.

- 11개 마이크로서비스 중 유사 도메인을 통합하고 실행 구성과 DB 커넥션 구조를 점검해 개발 환경의 자원 부담 완화
- RabbitMQ를 활용해 메인 API와 알림·메일 후처리 로직 분리
- 인사 담당자와 협업해 연차·반차 및 근태 인정 범위의 기본·예외 규칙을 정리하고, 근태·연차 프로세스를 그룹웨어에 자동 연동
- 메신저의 화면 위치와 필요 기능을 정의하고 AI를 활용해 1:1 채팅·파일 첨부·이미지 붙여넣기 MVP를 **3일 내 구현**
- 주제별 개발 가이드와 참조 경로를 인덱스화해 AI가 필요한 문서만 단계적으로 읽도록 구성하고 컨텍스트 사용 효율 개선
- 인프라팀의 가이드에 따라 Helm 기반 GitOps 배포 구성을 작성하고 `development → stage → production` 브랜치 흐름 정립
- 첫 GitOps 구축 과정에서 AI를 활용해 설정과 오류를 점검하고 Kubernetes 환경 배포 및 가오픈 완료

### Poo Diary

배변 상태와 음식·건강 패턴을 기록하는 모바일 웹 MVP입니다.

- Next.js와 NestJS 기반 프론트엔드·백엔드 구현
- pnpm Workspaces와 Turborepo를 활용한 모노레포 구성
- 공통 DTO와 타입을 `@poo-diary/shared` 패키지로 분리
- 지인 VOC를 반영해 구체 메뉴, 생리 일차, 수면 및 과식 여부 기록 기능 추가
- 식단 상관관계와 생활 조건별 배변 상태를 비교하는 기간별 통계·분석 기능 확장
- Device ID 기반 기존 사용자를 유지하면서 OIDC 통합 계정 생성을 안내하고, 사용자 동의 후 기존 기록을 연결하는 점진적 인증 전환 구현
- NHN Cloud의 k3s 환경에 GitHub Actions·ArgoCD 기반 GitOps 배포 파이프라인 구축
- Ingress, 커스텀 도메인 및 HTTPS 연결

[Poo Diary 서비스 방문하기](https://poo-diary.mercury-lab.uk)

### 사내 자산 관리 시스템

프로젝트별 엑셀에 흩어진 자산 정보를 하나의 시스템으로 통합한 사내 업무 시스템입니다.

- 관리 기준을 사용자에서 **자산 중심 데이터 모델**로 재설계
- 생성·할당·회수·수리·재할당으로 이어지는 자산 생애주기 정의
- 자산 이동 및 상태 변경 이력을 고유 키 기반으로 관리해 데이터 정합성 확보
- 렌탈 계약과 프로젝트 할당 기간을 연결해 비용 집계 자동화
- 요구사항 분석, 데이터 모델링 및 API 구현 전 과정 단독 수행

### 그 외 경험

- **공유 가계부:** 가계 구성원이 수입과 지출을 함께 관리하고, `OWNER`·`MEMBER`·`VIEWER` 역할별 접근 범위를 구분한 개인 프로젝트. 정기 지출·카드 실적 관리에 이어 저축 관리(월 이체액·만기·영업일 이월)와 저축 리포트를 구현했고, 직접 제작한 캘린더 라이브러리를 적용했으며 현재 소수의 지인이 사용 중 — [서비스 바로가기](https://household-budget.mercury-lab.uk/)
- **개인 프로젝트 통합 로그인:** 개인 실험 프로젝트를 `Mercury Lab`으로 브랜딩하고, `mercury-lab.uk` 도메인에 배포한 서비스들을 하나의 계정으로 이용할 수 있도록 Keycloak 중앙 인증 체계를 설계 및 1차 구현. Authorization Code + PKCE 기반 인증, HttpOnly 쿠키 갱신, 기존 계정 연결과 단계적 전환 전략을 구성했으며 운영 검증 진행 중
- **한국형 React 캘린더 라이브러리:** 반응형 UI, 반복 일정과 다중 캘린더 보기를 지원하고 한국 공휴일 데이터 API 키를 이용해 공휴일을 조회·표시할 수 있는 `calendar-mercury-lab`을 제작해 npm에 배포. 공유 가계부에 적용해 실제 서비스에서 사용 중 — [npm 패키지 바로가기](https://www.npmjs.com/package/calendar-mercury-lab)

## 기술 스택

| 영역 | 기술 |
| --- | --- |
| Frontend | Next.js, React, TypeScript, Tailwind CSS, TanStack Query |
| Backend | NestJS, Node.js, Java, TypeORM |
| Database | MariaDB, PostgreSQL |
| Infra & DevOps | Docker, Kubernetes, k3s, Terraform, RabbitMQ, Jenkins, ArgoCD, GitHub Actions, Prometheus, Grafana, Alertmanager, NHN Cloud, AWS |
| Collaboration | Git, GitHub, Figma, AI-assisted Development |

## 포트폴리오 웹 기술 구성

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- 정적 생성(SSG) 기반 프로젝트 상세 페이지
- 반응형 웹 UI
- Docker 기반 Next.js standalone 이미지
- GitHub Actions · GHCR · Helm · ArgoCD 기반 GitOps 배포

포트폴리오 웹사이트 자체는 별도의 백엔드나 데이터베이스 없이 정적으로 동작합니다.

## 배포 흐름

`main` 브랜치에 코드가 반영되면 컨테이너 이미지 빌드부터 Kubernetes 배포까지 자동으로 이어집니다.

```text
GitHub Push → GitHub Actions → GHCR → Helm values 갱신 → ArgoCD → Kubernetes
```

## 로컬 실행

Node.js 22.13 이상과 pnpm 11.16.0을 사용합니다.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

프로덕션 빌드:

```bash
pnpm build
pnpm start
```

## 연락처

- Email: [uhjinkim9@gmail.com](mailto:uhjinkim9@gmail.com)
- GitHub: [github.com/uhjinkim9](https://github.com/uhjinkim9)

---

좋은 시스템은 기술 선택보다 문제를 정확히 이해하는 것에서 시작한다고 생각합니다.
