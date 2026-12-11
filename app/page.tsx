import Image from "next/image";
import { VpcDiagram } from "@/components/VpcDiagram";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Database,
  Download,
  BookOpen,
  Github,
  Layers3,
  Mail,
  ServerCog,
  Sparkles,
} from "lucide-react";
import { Header } from "@/components/header";
import { featuredProjects } from "@/lib/projects";

const skills = [
  "AWS",
  "Kubernetes / k3s",
  "Argo CD",
  "GitHub Actions",
  "Terraform",
  "Prometheus",
  "Grafana",
  "HAProxy",
  "Traefik",
  "Linux / systemd",
  "PostgreSQL",
  "RabbitMQ",
  "Docker",
  "Jenkins",
  "Keycloak",
  "NestJS",
];

export default function Home() {
  return (
    <main id="top" className="overflow-hidden">
      <Header />
      <section className="relative min-h-[760px] border-b border-line pt-16 lg:min-h-screen">
        <div className="absolute inset-y-0 right-0 hidden w-[38%] border-l border-line fine-grid lg:block" />
        <div className="container-grid relative grid min-h-[calc(100vh-64px)] items-center py-20 lg:grid-cols-[1fr_360px] lg:gap-20">
          <div>
            <div className="eyebrow mb-9">김어진 · DevOps 포트폴리오</div>
            <h1 className="max-w-5xl text-[clamp(2.65rem,6.8vw,6.65rem)] font-black leading-[.94] tracking-[-.055em]">
              백엔드 개발에서
              <br />
              <span className="text-ember">인프라 운영으로</span>
            </h1>
            <p className="mt-9 max-w-2xl text-lg font-medium leading-8 text-black/65 md:text-xl">
              백엔드 개발 실무 2년(2024.09–2026.09)을 경험한 김어진입니다.
              <br />
              지금은 Mercury Lab에서 개인 서비스를 운영하며 배포와 인프라를
              배우고 있습니다.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="flex items-center gap-3 bg-ink px-6 py-4 text-sm font-bold text-white transition hover:bg-ember"
              >
                프로젝트 보기 <ArrowDown size={17} />
              </a>
              <a
                href="/kim-eojin-portfolio.pdf"
                download="김어진-포트폴리오.pdf"
                className="flex items-center gap-3 border border-ink px-6 py-4 text-sm font-bold hover:bg-ink hover:text-white"
              >
                PDF 다운로드 <Download size={17} />
              </a>
            </div>
          </div>
          <aside className="mt-16 border-t-2 border-ink lg:mt-0">
            <div className="mercury-portrait" aria-hidden="true" />
            {[
              ["LATEST", "Mercury Lab 독립 모니터링 구축"],
              ["FOCUS", "Cloud · GitOps · Reliability"],
              ["EMAIL", "uhjinkim9@gmail.com"],
              ["GITHUB", "https://github.com/uhjinkim9"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="grid grid-cols-[72px_1fr] gap-5 border-b border-line py-5"
              >
                <span className="text-[10px] font-black tracking-widest text-ember">
                  {k}
                </span>
                {k === "GITHUB" ? (
                  <a
                    href={v}
                    target="_blank"
                    rel="noreferrer"
                    className="min-w-0 break-words text-sm font-bold underline underline-offset-4 hover:text-ember"
                  >
                    {v}
                  </a>
                ) : (
                  <span className="text-sm font-bold">{v}</span>
                )}
              </div>
            ))}
          </aside>
        </div>
      </section>

      <section
        id="about"
        className="border-b border-line bg-ink py-24 text-white md:py-32"
      >
        <div className="container-grid grid gap-16 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <div className="eyebrow">About</div>
            <p className="mt-5 max-w-xs text-sm leading-7 text-white/50">
              회사에서는 애플리케이션 개발과 운영 배포를 경험했고, 개인
              프로젝트에서는 AWS로 서비스를 옮기고 백업과 모니터링을
              실습했습니다.
            </p>
          </div>
          <div>
            <p className="text-[1.6rem] font-bold leading-[1.45] tracking-tight md:text-[2.55rem] md:leading-[1.35]">
              개발한 서비스가 어떤 환경에서 동작하고, 문제가 생기면 어떻게
              확인하는지에 관심이 있습니다.
            </p>
            <div className="mt-16 grid gap-px bg-white/15 sm:grid-cols-2">
              {[
                ["2년의 개발 실무", "MSA 구조 개선과 Kubernetes 배포"],
                ["Cloud Migration", "NHN Cloud → AWS 단계적 전환"],
                [
                  "IaC & Data Protection",
                  "Terraform Plan 검증과 PostgreSQL 복원",
                ],
                ["Observability", "독립 모니터링과 장애 알림 검증"],
              ].map(([n, t]) => (
                <div key={t} className="bg-ink py-7 sm:px-6">
                  <strong className="block text-lg text-white">{n}</strong>
                  <span className="mt-2 block text-sm text-white/50">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-24 md:py-32">
        <div className="container-grid">
          <div className="mb-14 flex items-end justify-between border-b border-ink pb-5">
            <div>
              <div className="eyebrow">Selected Work</div>
              <h2 className="mt-4 text-[1.9rem] font-black tracking-tight md:text-[3.2rem]">
                프로젝트
              </h2>
            </div>
            <span className="hidden text-sm font-bold text-black/40 sm:block">
              2024 — 2026
            </span>
          </div>
          <div className="space-y-20 md:space-y-28">
            {featuredProjects.map((p, i) => (
              <article
                key={p.no}
                className="project-card grid gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <div
                  className={`relative overflow-hidden border border-line bg-white p-5 sm:p-10 lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}
                >
                  <div className="absolute left-0 top-0 z-10 bg-ember px-4 py-2 text-xs font-black text-white">
                    {p.no}
                  </div>
                  <Link
                    href={`/projects/${p.slug}`}
                    className={`project-image relative grid items-center bg-paper fine-grid ${p.heroDiagram ? "min-h-full py-5 px-3" : "aspect-[16/10]"}`}
                  >
                    {p.heroDiagram ? (
                      <VpcDiagram />
                    ) : p.heroImage ? (
                      <Image
                        src={p.heroImage}
                        alt={`${p.title} 대표 이미지`}
                        fill
                        className="object-contain p-4"
                        sizes="(max-width: 1024px) 100vw, 58vw"
                      />
                    ) : (
                      <div className="grid size-full place-items-center">
                        <span className="border border-black/15 bg-paper px-5 py-3 text-xs font-black text-black/40">
                          PROJECT CASE STUDY
                        </span>
                      </div>
                    )}
                  </Link>
                </div>
                <div
                  className={`flex flex-col justify-center lg:col-span-5 ${i % 2 ? "lg:order-1" : ""}`}
                >
                  <p className="text-xs font-black uppercase tracking-[.14em] text-ember">
                    {p.kind} · {p.period}
                  </p>
                  <h3 className="mt-4 text-[1.6rem] font-black tracking-tight md:text-[2.65rem]">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[.95rem] font-bold text-black/50 md:text-base">
                    {p.subtitle}
                  </p>
                  {p.metric && (
                    <div className="my-7 border-y border-line py-5">
                      <strong className="text-3xl font-black text-ember">
                        {p.metric}
                      </strong>
                      <span className="ml-3 text-sm font-bold text-black/50">
                        {p.metricLabel}
                      </span>
                    </div>
                  )}
                  <p className="mt-5 leading-7 text-black/65">
                    {p.description}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-line bg-white px-3 py-2 text-xs font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="mt-7 inline-flex items-center gap-2 self-start text-sm font-black underline decoration-ember decoration-2 underline-offset-4"
                  >
                    프로젝트 자세히 보기 <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <section className="mt-24 border-t-2 border-ink pt-8">
            <div className="eyebrow">Next Step</div>
            <h3 className="mt-4 text-2xl font-black">
              구축 이후에도, 운영하며 배우고 있습니다.
            </h3>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-black/65">
              <li>기존 AWS 리소스의 Terraform 편입 계속 진행</li>
              <li>Ansible을 통한 서버 설정 관리</li>
            </ul>
          </section>
        </div>
      </section>

      <section
        id="strengths"
        className="border-y border-line bg-white py-24 md:py-32"
      >
        <div className="container-grid">
          <div className="eyebrow">Hands-on Experience</div>
          <h2 className="mt-5 max-w-3xl text-[1.9rem] font-black tracking-tight md:text-[3.2rem]">
            인프라 운영에서 해본 일
          </h2>
          <div className="mt-16 grid border-l border-t border-line md:grid-cols-3">
            {[
              [
                Database,
                "01",
                "데이터 이전과 복구",
                "PostgreSQL을 선복원하고 기존 앱의 쓰기를 확인했습니다. R2 백업을 격리 환경에서 복원해 테이블과 행 수를 확인했습니다.",
              ],
              [
                Layers3,
                "02",
                "GitOps 배포",
                "GitHub Actions의 이미지 빌드부터 Helm 태그 갱신과 Argo CD 동기화까지 배포 흐름을 구성했습니다.",
              ],
              [
                ServerCog,
                "03",
                "독립 모니터링",
                "별도 EC2에서 장애·복구 알림과 짧은 장애의 알림 억제 정책을 검증했습니다.",
              ],
            ].map(([Icon, no, title, desc]) => {
              const C = Icon as typeof Database;
              return (
                <div
                  key={String(no)}
                  className="border-b border-r border-line p-8 md:p-10"
                >
                  <div className="flex items-center justify-between">
                    <C className="text-ember" size={30} />
                    <span className="text-xs font-black text-black/30">
                      {String(no)}
                    </span>
                  </div>
                  <h3 className="mt-16 text-2xl font-black">{String(title)}</h3>
                  <p className="mt-4 text-sm leading-7 text-black/55">
                    {String(desc)}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="mt-14 flex flex-wrap gap-x-7 gap-y-4">
            {skills.map((skill, i) => (
              <span
                key={skill}
                className={`text-sm font-black ${i < 6 ? "text-ink" : "text-black/35"}`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative bg-ember py-24 text-white md:py-32"
      >
        <Sparkles
          className="absolute right-[8%] top-16 hidden opacity-30 md:block"
          size={80}
        />
        <div className="container-grid">
          <p className="text-xs font-black uppercase tracking-[.16em]">
            Let&apos;s build something solid.
          </p>
          <h2 className="mt-8 max-w-5xl text-[1.9rem] font-black leading-[1.18] tracking-tight md:text-[3.8rem]">
            함께 풀어낼 문제가 있다면,
            <br />
            이야기를 들려주세요.
          </h2>
          <div className="mt-14 flex flex-wrap gap-4">
            <a
              href="mailto:uhjinkim9@gmail.com"
              className="flex items-center gap-3 bg-ink px-6 py-4 font-bold"
            >
              <Mail size={18} /> 이메일 보내기
            </a>
            <a
              href="https://github.com/uhjinkim9"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 border border-white/60 px-6 py-4 font-bold"
            >
              <Github size={18} /> GitHub
            </a>
            <a
              href="https://blog.naver.com/rtqa"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 border border-white/60 px-6 py-4 font-bold"
            >
              <BookOpen size={18} /> 운영 기록 블로그
            </a>
          </div>
        </div>
      </section>
      <footer className="bg-ink py-7 text-white">
        <div className="container-grid flex flex-col justify-between gap-3 text-xs text-white/40 sm:flex-row">
          <span>© 2026 Kim Uhjin. All rights reserved.</span>
          <span>Built with Next.js & TypeScript</span>
        </div>
      </footer>
    </main>
  );
}
