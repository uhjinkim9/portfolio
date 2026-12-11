import { ArrowDown, ArrowRight } from "lucide-react";
import styles from "./NotificationDiagram.module.css";

export function NotificationDiagram() {
  return (
    <figure className={styles.diagram} role="img" aria-label="변경 전에는 각 서비스가 푸시와 메일을 직접 보냈습니다. 변경 후에는 두 서비스의 Publisher가 RabbitMQ에 요청을 보내고 알림 서비스의 Consumer가 받아 발송합니다.">
      <div className={styles.flow}>
        <div className={styles.before}>
          <h3>Before</h3>
          <div className={styles.pair}>
            {[1, 2].map(id => (
              <div key={id}>
                <strong>Service {id}</strong>
                <span>Push</span>
                <span>Mail</span>
              </div>
            ))}
          </div>
        </div>
        <ArrowRight className={styles.change} strokeWidth={3} />
        <div className={styles.after}>
          <h3>After</h3>
          <div className={styles.pair}>
            {[1, 2].map(id => (
              <div key={id}>
                <strong>Service {id}</strong>
                <span>Publisher</span>
              </div>
            ))}
          </div>
          <ArrowDown className={styles.arrow} strokeWidth={3} />
          <strong className={styles.queue}>RabbitMQ</strong>
          <ArrowDown className={styles.arrow} strokeWidth={3} />
          <div className={styles.consumer}>
            <strong>Notification Service</strong>
            <span>Consumer</span>
            Push · Mail
          </div>
        </div>
      </div>
    </figure>
  );
}
