import Image from "next/image";
import { ArrowRight } from "lucide-react";
import s from "./MercuryDiagram.module.css";

const stages = [
  ["DB 선이전", "기존 앱의 DB 연결 변경"],
  ["신규 환경 병행 구성", "같은 DB로 신규 앱 검증"],
  ["트래픽 전환", "DNS 전환 후 신규 환경 사용"],
];

function Cutover() {
  return (
    <div className={s.stages}>
      {stages.map(([title, caption], i) => (
        <div key={title} className={s.stage}>
          {i > 0 && <ArrowRight className={s.next} />}
          <strong>0{i + 1}. {title}</strong>
          <div className={s.clouds}>
            <div className={i === 2 ? s.old : undefined}>
              <b>NHN Cloud</b>
              <span>Existing Apps</span>
              {i === 2 && <small>Old Env.</small>}
            </div>
            <div className={s.aws}>
              <b>AWS</b>
              {i > 0 && <span>New Apps · k3s</span>}
              <b className={s.db}>PostgreSQL</b>
            </div>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {i < 2 && <><path d="M24 47V78H55"/><polygon points="55,74 55,82 57,78"/></>}
              {i > 0 && <><path d="M76 47V64"/><polygon points="74,60 78,60 76,67"/></>}
            </svg>
          </div>
          {caption}
        </div>
      ))}
    </div>
  );
}

function Monitoring() {
  return (
    <div className={s.monitor}>
      <div className={s.service}>
        <b>Service EC2</b>t3.medium
        <span><b>k3s</b>Traefik<br/>Applications</span>
      </div>
      <div className={s.host}>
        <b>Monitoring EC2</b>t4g.small · 2 vCPU / 2 GiB
        <span className={s.exporter}>Blackbox Exporter</span>
        <b className={s.prom}>Prometheus</b>
        <div className={s.tools}><span>Grafana</span><span>Alertmanager</span></div>
      </div>
      <span className={s.discord}>Discord</span>
    </div>
  );
}

export function MercuryDiagram({ type }: { type: "cutover" | "monitoring" | "keycloak" | "alerts" | "probe" }) {
  return (
    <figure className={s.frame}>
      {type === "cutover" && <Cutover />}
      {type === "monitoring" && <Monitoring />}
      {type === "keycloak" && (
        <div className={s.cluster}>
          <span>NHN Keycloak</span><b aria-label="클러스터 통신 실패">×</b><span>AWS Keycloak</span>
          <strong>PostgreSQL · jgroups_ping</strong>
        </div>
      )}
      {type === "alerts" && (
        <div className={s.alerts}>
          <strong>Prometheus</strong><ArrowRight/><span>Alertmanager</span><ArrowRight/><span>Discord</span>
        </div>
      )}
      {type === "probe" && (
        <div className={s.probe}>
          <strong>Pending → Inactive</strong>
          <div><Image src="/images/mercury-alert-validation.png" width={636} height={221} unoptimized alt="HTTP 503으로 잠시 Pending 상태에 진입한 뒤 2분 이내에 정상화되어 알림이 발송되지 않은 기록" /></div>
        </div>
      )}
    </figure>
  );
}
