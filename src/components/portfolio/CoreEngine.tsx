import { coreEngine } from "@/data/portfolio";
import styles from "./portfolio.module.css";

/**
 * The GaitAI Core Engine as a map of capabilities. Each one says where it is
 * implemented; a capability that is platform design rather than a running
 * implementation is marked "Platform architecture", never "implemented".
 */
export function CoreEngine() {
  return (
    <ul className={styles.engine} role="list">
      {coreEngine.map((c) => (
        <li key={c.id} className={styles.engineItem}>
          <div className={styles.engineTitle}>
            <h3>{c.title}</h3>
            <span className={c.status === "implemented" ? styles.engineStatus : styles.engineStatusArchitecture}>
              {c.status === "implemented" ? "Implemented" : "Platform architecture"}
            </span>
          </div>
          <p className={styles.engineText}>{c.description}</p>
          <p className={styles.engineIn}>
            {c.status === "implemented" ? "In " : "Implemented so far in "}
            {c.in.join(" · ")}
          </p>
        </li>
      ))}
    </ul>
  );
}
