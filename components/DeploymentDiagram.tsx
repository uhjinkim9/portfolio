import styles from "./DeploymentDiagram.module.css";

export function DeploymentDiagram() {
  return (
    <div className={styles.diagram}>
      <ol aria-label="애플리케이션 배포 순서" className={styles.steps}>
        {["Source", "Jenkins", "Helm / Git", "Argo CD", "Kubernetes"].map(step => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  );
}
