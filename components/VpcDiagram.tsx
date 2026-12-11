import styles from "./VpcDiagram.module.css";

const subnets = [
  { name: "Public", services: [["Bastion", "HAProxy · NAT · SSH"]] },
  { name: "Private", services: [
    ["k3s Cluster", "Traefik · Applications"],
    ["Monitoring", "Grafana + Prometheus"],
  ] },
  { name: "Data", services: [["Databases", "PostgreSQL"]] },
];

export function VpcDiagram() {
  return (
    <div className={styles.diagram}>
      <div className={styles.vpc}>
        <strong>AWS VPC</strong>
        <div className={styles.subnets}>
          {subnets.map(({ name, services }) => (
            <div className={styles.subnet} key={name}>
              <span>{name} Subnet</span>
              {services.map(([title, description]) => (
                <div key={title} className={name === "Public" ? styles.bastion : undefined}>
                  <strong>{title}</strong>
                  <small>{description}</small>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
