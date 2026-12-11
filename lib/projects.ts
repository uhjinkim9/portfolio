import { featuredProjects } from "./featured-projects";

export { featuredProjects } from "./featured-projects";

export type ProjectSection = {
  eyebrow: string;
  title: string;
  body: string[];
  details?: [label: string, text: string, diagram?: "keycloak" | "alerts" | "probe"][];
  diagram?: "notifications" | "deployment" | "cutover" | "monitoring";
  bullets?: string[];
  image?: { src: string; alt: string; caption: string };
};

export type Project = {
  slug: string;
  no: string;
  kind: string;
  title: string;
  subtitle: string;
  period: string;
  team: string;
  role: string;
  metric?: string;
  metricLabel?: string;
  description: string;
  tags: string[];
  heroImage?: string;
  heroDiagram?: "aws-vpc";
  heroCaption?: string;
  liveUrl?: string;
  summary: string;
  sections: ProjectSection[];
  outcomes: { value: string; label: string }[];
};

const legacyProjects: Project[] = [
  {
    slug: "asset-management",
    no: "03",
    kind: "회사 프로젝트 · Solo Enterprise",
    title: "사내 자산 관리 시스템",
    subtitle: "엑셀 프로세스를 자산 중심 시스템으로",
    period: "2024.09 — 2025.02",
    team: "1명",
    role: "요구 분석 · 데이터 모델링 · API · 운영",
    metric: "100%",
    metricLabel: "자산 데이터 정합성",
    description:
      "프로젝트별 엑셀에 흩어진 자산 정보를 통합하고, 관리 기준을 사용자에서 자산 중심으로 전환했습니다. 현업 담당자 요구사항 기반으로 데이터 모델링과 API 구현을 수행했습니다.",
    tags: ["Java", "전자정부프레임워크", "React", "MariaDB", "MyBatis"],
    heroImage: "/images/asset-management-masked.png",
    heroCaption:
      "사내 시스템 화면으로, 보안을 위해 일부 정보와 식별 요소를 마스킹 처리했습니다.",
    summary:
      "입사 후 가장 먼저 맡은 업무입니다. 프로젝트별 엑셀에 흩어진 자산 정보를 하나의 시스템으로 통합하고, 현업 인터뷰부터 데이터 모델링과 API 구현까지 단독 수행하며 업무 언어를 추적 가능한 자산 생애주기로 변환했습니다.",
    sections: [
      {
        eyebrow: "Context",
        title: "엑셀의 행 사이에서 사라지는 자산 이력",
        body: [
          "보유 자산 현황, 렌탈 자산 현황, 프로젝트별 자산 비용 등 여러 엑셀 파일에 자산을 수기로 나눠 관리하고 있어 총무 담당자가 실제 자산의 이동 이력을 추적하기 어려웠습니다.",
          "누락된 데이터와 파일별로 상이한 작성 기준 때문에 프로젝트별 비용 집계에도 반복적인 확인 작업이 필요했습니다.",
        ],
        bullets: [
          "자산 이동·유휴 이력 추적 불가",
          "수기 입력 오류와 데이터 누락",
          "프로젝트별 비용 집계 공수 증가",
        ],
      },
      {
        eyebrow: "Modeling",
        title: "관리의 기준을 사용자에서 자산으로 전환하다",
        body: [
          "사용자가 무엇을 보유했는지 기록하는 방식에서 자산 한 개가 어떤 상태와 위치를 거쳤는지 추적하는 모델로 관점을 전환했습니다.",
          "생성 → 할당 → 회수 → 수리 → 재할당으로 이어지는 생애주기를 정의하고 모든 상태 변화를 자산 고유 키에 연결했습니다.",
        ],
        bullets: [
          "자산 고유 키 기반 이력 관리",
          "상태 변경과 이동 이력 분리",
          "인사 모듈 연계를 통한 입·퇴사 자산 처리 자동화",
        ],
        image: {
          src: "/images/asset-erd.png",
          alt: "자산 관리 시스템 ERD",
          caption: "자산과 이동 이력을 중심으로 재설계한 데이터 모델",
        },
      },
      {
        eyebrow: "Automation",
        title: "자산 흐름이 비용 계산으로 자연스럽게 이어지도록",
        body: [
          "자산 렌탈 계약과 프로젝트 할당 기간을 연결해 프로젝트별 비용이 자동으로 집계되도록 구현했습니다.",
          "임직원별 보유 자산 조회와 이동·퇴사 프로세스를 연동해 별도의 엑셀 대조 없이 시스템 안에서 현황을 확인할 수 있게 했습니다.",
        ],
        bullets: [
          "프로젝트별 렌탈 비용 자동 집계",
          "임직원 보유 자산 실시간 조회",
          "수기 대조와 중복 입력 제거",
        ],
      },
    ],
    outcomes: [
      { value: "100%", label: "자산 데이터 정합성" },
      { value: "6개월", label: "분석부터 구축까지" },
      { value: "1인", label: "전 과정 단독 수행" },
    ],
  },
  {
    slug: "poo-diary",
    no: "04",
    kind: "개인 프로젝트 · MVP",
    title: "Poo Diary",
    subtitle: "식생활과 배변 패턴의 상관관계를 추적하는 PWA",
    period: "2026.08 — 운영 중",
    team: "1명",
    role: "기획 · 아키텍처 · 풀스택 · DevOps",
    metric: "OIDC",
    metricLabel: "점진적 통합 계정 전환",
    description:
      "배변 상태와 음식·컨디션 기록을 연결해 건강 패턴을 돌아보는 모바일 PWA입니다. VOC로 분석 기능을 확장하고 Keycloak 통합 로그인과 NHN Cloud GitOps 배포 환경을 구축했습니다.",
    tags: [
      "Next.js",
      "TanStack Query",
      "NestJS",
      "PostgreSQL",
      "GitHub Actions",
      "GHCR",
      "ArgoCD",
      "Turborepo",
      "k3s",
    ],
    heroImage: "/images/poo-diary.jpeg",
    liveUrl: "https://poo-diary.mercury-lab.uk",
    summary:
      "배변 상태와 음식·컨디션 기록을 바탕으로 건강 패턴을 돌아볼 수 있는 귀여운 디자인의 모바일 중심 PWA입니다. 애플리케이션 구현을 넘어 VOC 기반 분석 기능, Keycloak 통합 로그인, NHN Cloud k3s의 GitOps 배포까지 직접 구성했습니다.",
    sections: [
      {
        eyebrow: "Goal",
        title: "건강 기록을 부담 없이 남기는 모바일 MVP",
        body: [
          "매일 반복되는 건강 신호를 간편하게 기록하고, 음식과 배변 상태의 연관성을 추적할 수 있도록 설계했습니다.",
          "설치 장벽을 낮추기 위해 네이티브 앱 대신 PWA를 선택하고 모바일 화면에서 빠르게 기록하는 흐름에 집중했습니다.",
        ],
        bullets: [
          "모바일 중심 기록 경험",
          "PWA 설치 및 홈 화면 진입",
          "일·주·월·전체 기간별 통계와 패턴 분석",
        ],
        image: {
          src: "/images/poo-diary-input.png",
          alt: "Poo Diary 기록 입력 화면",
          caption: "배변 상태와 식단을 간편하게 남기는 기록 입력 화면",
        },
      },
      {
        eyebrow: "VOC",
        title: "지인 VOC를 기록 항목과 조건별 분석으로 연결하다",
        body: [
          "MVP를 지인에게 공유한 뒤 먹은 메뉴를 더 구체적으로 기록하고 싶고, 생리·과식·수면 여부도 함께 확인하고 싶다는 의견을 받았습니다.",
          "구체 메뉴와 생활 조건을 기록 항목에 추가하고, 단순 항목 추가를 넘어 통계 범위를 확장했습니다. 충분한 표본이 있는 조건만 분석해 결과의 과도한 해석을 방지했습니다.",
        ],
        bullets: [
          "VOC 기반 구체 메뉴 입력과 생활 조건 기록 추가",
          "식품별 평균 브리스톨 스케일·통증 비율 및 빈출 메뉴 분석",
          "생리 일차·수면·과식 여부에 따른 배변 상태 비교",
          "최소 표본 수를 충족한 조건만 분석",
        ],
      },
      {
        eyebrow: "Identity Migration",
        title: "Device ID 사용자를 통합 계정으로 점진적으로 전환하다",
        body: [
          "초기 MVP는 가입 없이 사용할 수 있도록 Device ID로 사용자를 식별했지만, 기기가 바뀌면 기존 기록에 접근하기 어렵고 여러 기기에서 같은 데이터를 이용할 수 없었습니다.",
          "개인 도메인의 Keycloak 기반 통합 로그인 앱을 배포하고 Device ID 세션과 OIDC 계정 로그인을 병행했습니다. 사용자가 연결을 선택한 경우에만 기존 기록을 통합 계정에 연결하고, 실패 시 기존 데이터와 이용 흐름을 유지하도록 구성했습니다.",
        ],
        bullets: [
          "Device ID 세션과 Keycloak(OIDC) 통합 계정 병행",
          "사용자 동의 시 기존 기록을 통합 계정에 연결",
          "Fallback 시 기존 데이터와 이용 흐름 유지",
        ],
      },
      {
        eyebrow: "Delivery",
        title: "NHN Cloud에서 배포 파이프라인을 직접 구성하다",
        body: [
          "NHN Cloud Compute 인스턴스에 k3s 환경을 구성하고, GitHub Actions에서 컨테이너 이미지를 빌드한 뒤 GHCR에 푸시하고 ArgoCD가 변경 사항을 배포하도록 연결했습니다.",
          "Ingress와 Cloudflare 커스텀 도메인을 연결하고 cert-manager로 Let's Encrypt SSL/TLS 인증서의 자동 발급과 갱신 체계를 구축했습니다.",
        ],
        bullets: [
          "NHN Cloud Compute 내 k3s 인프라 환경",
          "GitHub Actions 컨테이너 이미지 빌드 및 GHCR 푸시",
          "ArgoCD 기반 GitOps 자동 배포",
          "Ingress·cert-manager 기반 HTTPS 인증서 자동화",
        ],
      },
    ],
    outcomes: [
      { value: "OIDC", label: "Keycloak 통합 인증" },
      { value: "VOC", label: "조건별 건강 패턴 분석" },
      { value: "GitOps", label: "k3s 자동 배포·HTTPS" },
    ],
  },
];

export const otherExperiences = [
  {
    no: "A",
    kind: "Solo Product · 2026.09",
    title: "공유 가계부",
    description:
      "가계를 워크스페이스 단위로 구성해 구성원이 수입과 지출을 함께 관리하는 웹 애플리케이션입니다. 결제수단·카테고리별 지출 등록과 리포트를 구현했으며, 실제 사용을 통해 신용카드 할인·적립 조건에 대응하는 방법을 검증하고 있습니다.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "Workspace"],
    href: "https://household-budget.mercury-lab.uk/",
    hrefLabel: "서비스 바로가기",
  },
  {
    no: "B",
    kind: "Identity · 2026.09",
    title: "OIDC",
    description:
      "개인 프로젝트를 Mercury Lab으로 브랜딩하고 Keycloak 기반 중앙 인증 체계를 설계했습니다. Realm·Client·Scope·Audience·Role 구조와 Authorization Code + PKCE 기반 BFF 인증, HttpOnly 쿠키 토큰 갱신 및 기존 계정의 단계적 전환을 1차 구현했습니다.",
    tags: ["Keycloak", "OIDC", "PKCE", "BFF", "HttpOnly Cookie"],
    href: undefined,
    hrefLabel: undefined,
  },
  {
    no: "C",
    kind: "NPM Library · 2026.09",
    title: "캘린더 라이브러리",
    description:
      "반응형 UI와 반복 일정·다중 캘린더 보기를 지원하는 TypeScript 기반 React 라이브러리 calendar-mercury-lab을 제작해 npm에 배포했습니다. 한국 공휴일 API 연동을 지원하고 공유 가계부 일정 화면에 직접 적용했습니다.",
    tags: ["React", "TypeScript", "npm", "Korean Holidays"],
    href: "https://www.npmjs.com/package/calendar-mercury-lab",
    hrefLabel: "npm 패키지 바로가기",
  },
];

export const projects = [...featuredProjects, ...legacyProjects];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
