import type { Project } from "./projects";

export const featuredProjects: Project[] = [
  {
    slug: "groupware",
    no: "01",
    kind: "개발 실무 경험",
    title: "MSA 기반 사내 시스템 개발 · 배포",
    subtitle: "RabbitMQ 알림 구조 개선과 Kubernetes 운영 배포",
    period: "2025.03 — 2026.09",
    team: "인프라팀 협업",
    role: "기술 도입 결정 · 애플리케이션 설계 및 구현 · 배포 및 운영",
    metric: "RabbitMQ",
    metricLabel: "알림 발송 책임 일원화",
    description: "서비스별 푸시·메일 발송을 알림 서비스로 모으고, Jenkins 빌드부터 Helm·Argo CD 배포, Pod 진단과 배포 실패 복구까지 담당했습니다.",
    summary: "사내 그룹웨어의 알림 발송 구조를 개선하고 테스트 환경에서 운영 배포까지 확장했습니다. 기반 인프라와 운영 RabbitMQ 구축은 인프라팀이 맡았습니다.",
    tags: ["TypeScript", "RabbitMQ", "Docker", "Jenkins", "Helm", "Argo CD", "Kubernetes"],
    heroImage: "/images/gw-screen-design.png",
    sections: [
      {
        eyebrow: "Architecture",
        title: "알림 발송 구조의 결합도를 낮추다",
        body: [
          "마이크로서비스마다 푸시·메일 발송 모듈이 있어 각 서비스가 발송 로직에 직접 의존했습니다. RabbitMQ를 도입해 개별 서비스의 Publisher는 요청만 전달하고 알림 서비스가 실제 발송을 맡도록 재설계했습니다.",
          "서비스별 발송 모듈 의존성은 제거했지만 Publisher 모듈의 중복은 남았습니다. 다시 설계한다면 내부 패키지로 배포해 공통 코드를 관리할 계획입니다.",
        ],
      },
      {
        eyebrow: "Delivery & Operations",
        title: "빌드에서 운영 배포와 장애 대응까지",
        body: [
          "인프라팀이 마련한 테스트 환경을 바탕으로 운영 배포 권한을 요청했습니다. Dockerfile과 Jenkins 파이프라인을 작성하고, Helm 차트와 환경별 설정을 Git으로 관리해 Argo CD가 Kubernetes에 반영하도록 구성했습니다.",
          "배포 후 Pod를 진단하고 배포 실패를 복구했습니다. 개발 환경과 배포 환경의 차이가 서비스 동작에 영향을 주는 것을 경험하며 실행 환경의 일관성과 배포 재현성을 중요하게 보게 됐습니다.",
        ],
      },
    ],
    outcomes: [
      { value: "Publisher", label: "발송 요청과 실제 처리 분리" },
      { value: "GitOps", label: "Helm · Argo CD 배포 구성" },
      { value: "운영 대응", label: "Pod 진단 및 배포 실패 복구" },
    ],
  },
  {
    slug: "aws-k3s-migration",
    no: "02",
    kind: "Mercury Lab · 개인 인프라 운영",
    title: "Mercury Lab 클라우드 이전과 운영",
    subtitle: "AWS 이전 · 데이터 보호 · 코드 기반 관리 · 독립 모니터링",
    period: "2026.10 — 2026.12",
    team: "1명",
    role: "인프라 설계 · 이전 · 백업 및 복원 검증 · 모니터링",
    metric: "DB 4개",
    metricLabel: "암호화 백업 및 격리 환경 복원 검증",
    description: "소규모 개인 서비스의 데이터와 트래픽을 단계적으로 AWS에 이전했습니다. 외부 백업을 복원하고, Terraform 계획과 독립 모니터링의 장애 알림을 검증했습니다.",
    summary: "사용자 규모와 운영 비용을 기준으로 이전 방식과 인프라를 선택했습니다. AWS 이전 후에는 데이터 보호, 배포 구성의 재현성, 서비스 장애와 분리된 감시 환경을 보강했습니다.",
    tags: ["AWS", "k3s", "PostgreSQL", "HAProxy", "Terraform", "Helm", "Argo CD", "Prometheus", "Grafana"],
    heroImage: "/images/mercury-aws-architecture.png",
    sections: [
      {
        eyebrow: "Cloud Migration · 2026.10",
        title: "데이터와 애플리케이션의 이전 시점을 나누다",
        body: [
          "사용자 규모와 추가 도구의 운영 부담을 고려해 Dump & Restore를 선택했습니다. 사전 공지 후 사용량이 적은 새벽에 백업과 복원을 진행하고, 최초 덤프와 재덤프를 비교해 변경 데이터를 추가 반영했습니다.",
          "AWS PostgreSQL을 먼저 복원해 기존 앱과 신규 k3s 앱이 같은 데이터 소스를 사용하게 했습니다. 신규 환경을 병행 검증한 뒤 DNS를 전환해 AWS 이전을 완료했습니다.",
          "Keycloak의 JOIN timeout과 readiness 503을 로그와 jgroups_ping으로 추적해 교차 환경 노드 탐색 및 클러스터 통신 문제를 확인했습니다. Local Cache를 임시 적용한 뒤 이전이 끝나고 Infinispan 모드를 복원해 단일 노드 클러스터 형성을 확인했습니다.",
          "사전 공지와 재덤프만으로 전환 직전까지의 데이터 일관성을 보장하기 어려웠습니다. 데이터 일관성 요구가 높아지면 쓰기 제어와 CDC 기반 동기화를 검토할 계획입니다.",
        ],
      },
      {
        eyebrow: "Infrastructure & Data Protection · 2026.10",
        title: "운영 비용과 복구 가능성을 함께 고려하다",
        body: [
          "관리형 로드밸런서 대신 HAProxy를 선택하고 Public Bastion에 SSH·NAT·L4 프록시 역할을 통합했습니다. k3s는 Private Subnet에 배치했습니다. 고정 비용을 줄이는 대신 장애 영향과 운영 부담이 Bastion에 집중됩니다.",
          "systemd 타이머로 PostgreSQL DB 4개와 전역 객체를 백업하고, age로 암호화해 운영 환경과 분리된 Cloudflare R2에 저장하도록 자동화했습니다. 7일 삭제 보호와 30일 보관 정책, SHA-256 검증, 완료 마커 및 Discord 실패 알림을 적용했습니다.",
          "암호화 파일 5개의 체크섬 일치를 확인했습니다. R2에서 백업을 회수해 격리 PostgreSQL 환경에 복원한 뒤 테이블과 행 수를 확인했습니다. 정기 복원 테스트와 복구 시간 측정은 후속 과제입니다.",
        ],
      },
      {
        eyebrow: "IaC & GitOps · 2026.11–12",
        title: "인프라 변경과 앱 배포를 코드로 관리하다",
        body: [
          "콘솔에서 구성한 AWS 리소스를 Terraform 코드로 옮기고 S3 원격 백엔드에 버전 관리와 네이티브 잠금 파일을 적용했습니다. age로 State 백업을 암호화하고 무결성을 검증했습니다.",
          "기존 VPC의 Import-only Plan에서 Import 1 · Add 0 · Change 0 · Destroy 0을 확인했습니다. 운영 리소스의 실제 Import는 실행 전 단계입니다.",
          "Argo CD에 App of Apps 패턴을 적용했습니다. Git에 저장한 Application 매니페스트와 Helm 차트를 Root Application에서 동기화해 자식 Application 9개의 수동 등록을 없앴습니다.",
        ],
      },
      {
        eyebrow: "Observability · 2026.12",
        title: "독립 모니터링 환경에서 장애와 알림 정책을 검증하다",
        body: [
          "서비스 EC2의 CPU 사용량 16%, 가용 메모리 약 680 MiB, 디스크 여유 6.4 GiB를 확인했습니다. 자원 여유와 장애 영역을 고려해 별도 t4g.small EC2에 Blackbox Exporter·Prometheus·Alertmanager·Grafana를 구성했습니다.",
          "구축 후 모니터링 인스턴스에 가용 메모리 1,069 MiB와 디스크 여유 14 GiB가 있음을 확인했습니다. 장애 영역 분리로 월 약 17달러의 추가 비용을 예상했고, 모니터링 서버 자체는 단일 장애점으로 남아 있습니다.",
          "Grafana가 4분 57초 동안 중단된 테스트에서도 Prometheus와 Alertmanager를 통해 Discord 장애·복구 알림이 전달됐습니다. API Pod 삭제 테스트에서는 HTTP 503과 Probe 실패로 Pending에 진입했지만 2분 지속 조건 전에 정상화돼 알림이 발송되지 않았습니다.",
        ],
        image: { src: "/images/mercury-alert-validation.png", alt: "API Pod 삭제 후 HTTP 503과 Pending 상태를 관측한 그래프", caption: "2분 지속 조건 충족 전 정상화되어 알림을 보내지 않은 단기 장애 테스트" },
      },
    ],
    outcomes: [
      { value: "DB 4개", label: "격리 환경에서 복원 확인" },
      { value: "Import 1", label: "VPC Plan 검증 · 추가·변경·삭제 0" },
      { value: "4m 57s", label: "Grafana 중단 중 장애 및 복구 알림 확인" },
    ],
  },
];
