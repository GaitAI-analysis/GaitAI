import { productDetailBySlug } from "@/data/product-details";
import { productById } from "@/data/products";
import styles from "./portfolio.module.css";

/**
 * A module's processing workflow and deliverables, read from its own detail
 * record — the architecture of the product, in place of a sample report or a
 * simulated device screen.
 */
export function PipelinePanel({ productId }: { productId: string }) {
  const detail = productDetailBySlug(productId);
  const product = productById(productId);
  if (!detail || !product) return null;
  return (
    <div className="card p-6 sm:p-7">
      <span className={styles.appFamily}>{product.short} · workflow</span>
      <ol className="mt-5 grid gap-2.5" role="list">
        {detail.tech.pipeline.map((step, i) => (
          <li key={step} className="flex items-center gap-3 text-sm text-soft-white">
            <span className={styles.capabilityIndex} style={{ marginBottom: 0 }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            {step}
          </li>
        ))}
      </ol>
      <div className="mt-6 border-t border-white/8 pt-5">
        <span className={styles.appFamily}>Delivers</span>
        <div className={styles.highlights}>
          {detail.receives.slice(0, 6).map((r) => (
            <span key={r} className={styles.chip}>{r}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
