# 김어진 포트폴리오

> 백엔드 개발 경험을 바탕으로 인프라 운영을 배우고 있는 김어진입니다.

대표 사례는 MSA 기반 사내 시스템 개발·운영 배포와 Mercury Lab 개인 인프라 운영입니다. Mercury Lab에서는 NHN Cloud에서 AWS k3s로 단계적으로 이전하고, PostgreSQL 외부 백업의 격리 복원과 독립 모니터링의 장애 알림을 검증했습니다. Terraform은 VPC·네트워크·보안 그룹·EC2 3대 등 운영 리소스 34개를 Import-only Gate 검증 후 편입하고 State 복구를 확인했으며, 전체 Plan에서 No Changes를 확인했습니다.

현업 담당자의 언어를 비즈니스 로직과 데이터 모델로 전환하는 과정부터 프론트엔드, API, 인프라 및 배포까지 제품의 전 과정을 경험해 왔습니다.

이 저장소는 주요 경험과 기술적 의사결정을 웹에서 읽기 좋은 케이스 스터디 형태로 정리한 개인 포트폴리오입니다.

### [포트폴리오 웹사이트 바로가기 →](https://portfolio.mercury-lab.uk)

[PDF 포트폴리오](./public/kim-eojin-portfolio.pdf) · [GitHub 프로필](https://github.com/uhjinkim9) · [기술 블로그](https://velog.io/@uhjinkim9)

## 핵심 역량

- **도메인 분석:** 수기·엑셀 기반 업무와 현업 요구사항을 분석해 시스템 정책과 데이터 구조로 정제합니다.
- **아키텍처 설계:** 서비스 규모와 운영 환경을 고려해 확장 가능하면서도 현실적으로 유지할 수 있는 구조를 설계합니다.
- **0 to 1 실행:** 기획과 UI부터 API, 인프라 및 배포 파이프라인까지 제품의 전체 흐름을 주도적으로 완성합니다.

## 주요 프로젝트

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

- **공유 가계부:** 가계 구성원이 수입과 지출을 함께 관리하고, `OWNER`·`MEMBER`·`VIEWER` 역할별 접근 범위를 구분한 개인 프로젝트. 직접 제작한 캘린더 라이브러리를 적용했으며 현재 소수의 지인이 사용 중 — [서비스 바로가기](https://household-budget.mercury-lab.uk/)
- **개인 프로젝트 통합 로그인:** 개인 실험 프로젝트를 `Mercury Lab`으로 브랜딩하고, `mercury-lab.uk` 도메인에 배포한 서비스들을 하나의 계정으로 이용할 수 있도록 Keycloak 중앙 인증 체계를 설계 및 1차 구현. Authorization Code + PKCE 기반 인증, HttpOnly 쿠키 갱신, 기존 계정 연결과 단계적 전환 전략을 구성했으며 운영 검증 진행 중
- **한국형 React 캘린더 라이브러리:** 반응형 UI, 반복 일정과 다중 캘린더 보기를 지원하고 한국 공휴일 데이터 API 키를 이용해 공휴일을 조회·표시할 수 있는 `calendar-mercury-lab`을 제작해 npm에 배포. 공유 가계부에 적용해 실제 서비스에서 사용 중 — [npm 패키지 바로가기](https://www.npmjs.com/package/calendar-mercury-lab)

## Mercury Lab 관측성·성능 검증

Mercury Lab의 AWS k3s 서비스 세 개(씀씀이표·푸 다이어리·Mercury Lab 계정)를 대상으로 메트릭 수집부터 알람, AIOps 원인 분석, 부하 테스트까지 구성하고 실측했습니다.

- **메트릭 수집·대시보드:** 세 서비스의 `/api/metrics`를 Prometheus로 60초 주기 수집(14일 보관)하고, Grafana에 `Service Traffic Analysis`와 `API Load Test (RED)` 대시보드를 프로비저닝했습니다.
- **알람·AIOps 원인 분석:** `APIHighErrorRate`(5xx 5% 초과, 2분)·`APIHighLatency`(p95 1초 초과, 3분)·`ScrapeTargetDown` 규칙을 `promtool`로 검증해 편입했습니다. 원본 알림과 분리된 `aiops-bot`은 Gemini 무료 티어(`gemini-3.5-flash-lite`)로 직전 5~10분 지표를 조회해 원인과 해결 체크리스트를 덧붙이고, Gemini 호출이 실패하면 수집한 지표 요약으로 대체합니다.
- **k6 부하 테스트:** 씀씀이표 API Pod 1대(`0.5코어/512Mi`)에 `sleep(0.1)` 부하로 `82.3 req/s · p95 88.1ms · 5xx 0%`를 기록했습니다. `sleep(0)`으로 전환한 12분 30초 동안 총 `73,526건 · 평균 98.03 req/s · 요청 실패 0%`를 처리했고, 전체 `p95`는 `1.27초`(`/api/dashboard/balance` p95 `1.40초`)까지 올랐습니다. 03:58 KST `[FIRING] APIHighLatency` 알림과 `AIOps Bot`의 원인 분석이 실제 Discord로 전달되는 것을 확인했습니다.

## 기술 스택

| 영역 | 기술 |
| --- | --- |
| Frontend | Next.js, React, TypeScript, Tailwind CSS, TanStack Query |
| Backend | NestJS, Node.js, Java, TypeORM |
| Database | MariaDB, PostgreSQL |
| Infra & DevOps | Docker, Kubernetes, k3s, RabbitMQ, Jenkins, ArgoCD, GitHub Actions, NHN Cloud, AWS, Terraform, Prometheus, Grafana, k6 |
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
- Blog: [velog.io/@uhjinkim9](https://velog.io/@uhjinkim9)

---

좋은 시스템은 기술 선택보다 문제를 정확히 이해하는 것에서 시작한다고 생각합니다.
